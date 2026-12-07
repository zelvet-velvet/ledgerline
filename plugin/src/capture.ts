import { Notice, normalizePath, Platform, TFile, TFolder, type App } from "obsidian";

// Capture the app's pages as Vellum screens (Docs/Design/Ledgerline, one JSON file per screen, see github.com/zelvet-velvet/vellum):
// what is on screen, measured from the page itself: the top bar, each section of the page, the dock and the tab bar become
// blocks; inside them every text (its size, weight, colour, font) and every box with a fill or an outline. Run it on the
// phone for the real device; on a computer the app pane must be about a phone's width. Digits are swapped for others (the
// layout, not your numbers; a number pad's keys keep theirs); names stay (the vault is private). With a sheet open (the search,
// a sheet, its number pad or text window: view.ts overlays()) only those are captured, one screen each, drawn over the page.
export const SCREENS = "Docs/Design/Ledgerline";
const DEVICES: [string, number, number][] = [["iphone-12-pro-max", 428, 926], ["iphone-16-pro-max", 440, 956], ["iphone-16-pro", 402, 874], ["iphone-16", 393, 852], ["iphone-14", 390, 844], ["iphone-12-mini", 375, 812], ["iphone-se", 375, 667]];
const TOP = 47;   // the iPhone 12 Pro Max status bar: on a computer the app starts under it

// a part: [name, Vellum kind, element, shallow?] (shallow = the element's own fill and rules only, its children are parts of
// their own: a sheet's panel under its rows)
export type Part = [string, string, HTMLElement, boolean?];
export interface Shot { appEl: HTMLElement; parts: Part[]; id: string; name: string; parent?: string; link?: string; layers?: HTMLElement[] }
type Item = Record<string, unknown>;

// digits are scrambled (a capture on the phone shows real money); years stay, and a 0 stays 0 while 1-9 stay 1-9, so a
// number never starts with a 0 it did not have ("+1.36%" read "+0…%" on Holdings' split-flaps; owner, 2026-12-04)
const mask = (s: string) => { let i = 0; return s.replace(/\b20\d\d\b|\d/g, (d) => d.length > 1 || d === "0" ? d : String(((Number(d) * 7 + 3 + i++) % 9) + 1)); };
const r1 = (v: number) => Math.round(v * 10) / 10;
const rgb = (c: string): number[] | null => { const m = /rgba?\(([^)]+)\)/.exec(c); if (!m) return null; const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return p.length >= 3 && (p[3] ?? 1) > 0.02 ? p : null; };
const hex = (p: number[]) => "#" + p.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, "0")).join("") + (p[3] !== undefined && p[3] < 1 ? Math.round(p[3] * 255).toString(16).padStart(2, "0") : "");

// the colour names: first the screens' own (`_doc.json`: `colors` and the theme the app shows now, light or dark), then
// Vellum's settings; a colour is the nearest name within a small distance, its opacity counted (the dim behind a sheet)
function palette(app: App, host: HTMLElement, doc: Record<string, string>): [string, number[]][] {
    const out: [string, number[]][] = [];
    let colors: Record<string, string> = {};
    try { colors = (app as unknown as { plugins: { plugins: Record<string, { settings?: { colors?: Record<string, string> } }> } }).plugins.plugins.vellum?.settings?.colors ?? {}; } catch { /* */ }
    const probe = host.createDiv(); probe.style.display = "none";
    for (const [name, css] of [...Object.entries(doc), ...Object.entries(colors)]) { probe.style.color = ""; probe.style.color = css; const p = rgb(getComputedStyle(probe).color); if (p) out.push([name, p]); }
    probe.remove();
    return out;
}
const named = (pal: [string, number[]][], p: number[]) => {
    let best = "", d = 1e9;
    for (const [n, q] of pal) { const e = Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]) + Math.abs(p[2] - q[2]) + Math.abs((p[3] ?? 1) - (q[3] ?? 1)) * 255; if (e < d) { d = e; best = n; } }
    return d <= 12 ? best : hex(p);
};
// the screens' colours for the theme on show: the light or dark palette first (its ink is the page's `text`, which turns
// with the theme, even where a flap colour has the same value), then the shared `colors`
const docColors = (doc: { colors?: Record<string, string>; themes?: Record<string, Record<string, string>> }): Record<string, string> =>
    ({ ...(doc.themes?.[document.body.classList.contains("theme-dark") ? "dark" : "light"] ?? {}), ...Object.fromEntries(Object.entries(doc.colors ?? {}).filter(([k]) => !(k in (doc.themes?.dark ?? {})))) });

// a flow Vellum can hold: a box (or a button) laid out as one flex row of words and sprites only (a button with its icon
// and label, a chip, a segment): a `row` with the box's look and the page's own spacing, so it stays centred or in line
// however wide Vellum draws the words. Each part of it is its own item.
const FLOW_MAIN: Record<string, string> = { center: "center", "flex-end": "end", end: "end", right: "end", "space-between": "between" };
const FLOW_CROSS: Record<string, string> = { "flex-end": "end", end: "end", "flex-start": "start", start: "start" };
const flowParts = (n: HTMLElement, boxed: boolean): (Node & ChildNode)[] | null => {
    const cs = getComputedStyle(n);
    const flex = /flex/.test(cs.display) && !cs.flexDirection.startsWith("column");
    // a block holding one line of words (an outlined button like THESIS ›): the line keeps the box's text alignment
    const fs = parseFloat(cs.fontSize) || 14, inner = n.clientHeight - (parseFloat(cs.paddingTop) || 0) - (parseFloat(cs.paddingBottom) || 0);
    const centred = boxed && !flex && /block|grid/.test(cs.display) && inner < fs * 2.2;
    if (!flex && !centred) return null;
    const parts = Array.from(n.childNodes).filter((c) => c.nodeType === 3 ? !!(c.textContent ?? "").trim() : c instanceof SVGElement ? !!c.dataset.px : c instanceof HTMLElement && getComputedStyle(c).display !== "none" && (c.offsetWidth > 0 || c.offsetHeight > 0));
    if (!parts.length || parts.length > 4) return null;
    // only words and sprites: a part that is a box of its own, or holds more than words, keeps the usual walk
    for (const c of parts) {
        if (c.nodeType === 3 || c instanceof SVGElement) continue;
        const e = c as HTMLElement, ecs = getComputedStyle(e);
        if (e.children.length) return null;
        // an empty mark beside the words (a chart line's colour in its chip) is a swatch in the row; a box with words is not
        if ((rgb(ecs.backgroundColor) || (parseFloat(ecs.borderTopWidth) || 0) > 0) && (e.textContent ?? "").trim()) return null;
    }
    // with no box of its own, only a line of two or more parts is a flow (a label and its value, TODAY and the date)
    if (!boxed && parts.length < 2) return null;
    return centred && parts.length > 1 ? null : parts;
};
// a stack: two or three lines one under another, each only words (or a line of words and sprites), with no box of its own
const stackParts = (n: HTMLElement): HTMLElement[] | null => {
    if (Array.from(n.childNodes).some((c) => c.nodeType === 3 && (c.textContent ?? "").trim())) return null;
    const kids = (Array.from(n.children) as HTMLElement[]).filter((c) => getComputedStyle(c).display !== "none" && (c.offsetWidth > 0 || c.offsetHeight > 0));
    if (kids.length < 2 || kids.length > 3) return null;
    for (const c of kids) {
        const ccs = getComputedStyle(c);
        if (rgb(ccs.backgroundColor) || (parseFloat(ccs.borderTopWidth) || 0) > 0 || c instanceof SVGElement || c.tagName === "CANVAS" || c.tagName === "INPUT") return null;
        if (c.children.length && !flowParts(c, true)) return null;
        if (!(c.textContent ?? "").trim()) return null;
    }
    for (let i = 1; i < kids.length; i++) if (kids[i].getBoundingClientRect().top < kids[i - 1].getBoundingClientRect().bottom - 2) return null;
    return kids;
};

function block(el: HTMLElement, name: string, kind: string, origin: { x: number; y: number }, k: number, pal: [string, number[]][], view: DOMRect, shallow = false, under?: number): Record<string, unknown> | null {
    const br = el.getBoundingClientRect();
    if (br.width < 2 || br.height < 2 || br.bottom < view.top || br.top > view.bottom) return null;
    const bx = br.left, by = Math.max(br.top, view.top), items: Item[] = [], shapes: Item[] = [];
    const at = (r: DOMRect) => ({ g: "tl", dx: Math.round((r.left - bx) * k), dy: Math.round((r.top - by) * k) });
    // a text at the same place with the same words goes in once (a split-flap card holds its digit in each half and on the
    // turning leaf; a chart is two canvases on top of each other; a field and its placeholder layer)
    const addText = (t: Item) => { if (!items.some((o) => o.type === "text" && o.v === t.v && Math.abs(Number(o.dx) - Number(t.dx)) < 3 && Math.abs(Number(o.dy) - Number(t.dy)) < 3)) items.push(t); };
    // where an element's own words are drawn (not its box)
    const glyphs = (e: HTMLElement): DOMRect | null => {
        const tn = Array.from(e.childNodes).filter((c) => c.nodeType === 3 && (c.textContent ?? "").trim());
        if (!tn.length) return null;
        const rg = document.createRange(); rg.setStart(tn[0], 0); rg.setEnd(tn[tn.length - 1], (tn[tn.length - 1].textContent ?? "").length);
        const gr = rg.getBoundingClientRect(); return gr.width > 0 ? gr : null;
    };
    // a text item from an element's words in its own style (no position): used inside rows and stacks
    const textOf = (host: HTMLElement, raw: string, scope: HTMLElement): Item => {
        const tcs = getComputedStyle(host);
        let words = tcs.textTransform === "uppercase" ? raw.toUpperCase() : raw;
        // a line cut with "…" in the app is cut the same here, and takes the room left in its row
        // measured on the words, not the box: a " ›" drawn after them (::after, the ticker page's tile labels) widens the
        // box's scrollWidth while the words still fit, and they were written "三大…" (owner, 2026-12-04)
        const wr = document.createRange(); wr.selectNodeContents(host);
        const textW = wr.getBoundingClientRect().width;
        const cut = tcs.textOverflow === "ellipsis" && host.clientWidth > 0 && textW > host.clientWidth + 1;
        if (cut) words = words.slice(0, Math.max(1, Math.floor(words.length * host.clientWidth / textW) - 1)).trimEnd() + "…";
        const t: Item = { type: "text", v: scope.closest(".zl-drw-pad, .zl-pad") ? words : mask(words), size: r1(parseFloat(tcs.fontSize) * k) };
        const wt = Number(tcs.fontWeight); if (wt && wt !== 400) t.wt = wt;
        if (/anton/i.test(tcs.fontFamily)) t.font = "display";
        else if (/silkscreen/i.test(tcs.fontFamily)) t.font = '"ZL Silkscreen", monospace';   // pixel labels (WHY, SELL IF): kept, else Vellum drew them in Plex
        // a left-set label in a column wider than its words (the thesis rows' WHY / NEXT CHECK / SELL IF): the column's width
        // is kept, so the values beside it start on one line in Vellum as in the app (owner, 2026-12-04)
        const gw = glyphs(host)?.width ?? 0, bw = host.getBoundingClientRect().width;
        if (!cut && host !== scope && /^(start|left)$/.test(tcs.textAlign) && gw > 0 && bw - gw > 6 && getComputedStyle(host.parentElement ?? host).display.includes("flex")) t.w = Math.round(bw * k);
        const col = rgb(tcs.color); if (col) { const nm = named(pal, col); if (nm !== "text") t.color = nm; }
        const ls = parseFloat(tcs.letterSpacing); if (ls) t.ls = r1(ls / parseFloat(tcs.fontSize) * 100) / 100;
        if (cut && host !== scope) t.w = "fill";
        // the app's line height (a big value is drawn at 1, not Vellum's default): its box is as tall as in the app, so a
        // value hung from the bottom of its cell never reaches up into the label over it
        const tlh = parseFloat(tcs.lineHeight); if (tlh) t.lh = r1(tlh / parseFloat(tcs.fontSize));
        // words that run onto two lines or more in the app (by the words, not their box) keep their width: Vellum wraps them there
        const gl = glyphs(host), lh = parseFloat(tcs.lineHeight) || parseFloat(tcs.fontSize) * 1.2;
        if (gl && gl.height > lh * 1.5) t.w = Math.round(gl.width * k);
        return t;
    };
    const walk = (n: HTMLElement) => {
        const cs = getComputedStyle(n);
        if (cs.display === "none" || cs.visibility === "hidden" || Number(cs.opacity) < 0.05) return;
        const r = n.getBoundingClientRect();
        if (r.width < 1 || r.height < 1 || r.bottom < view.top || r.top > view.bottom) return;
        // a row scrolled under the masthead, or a page row under the dock floating over it: not on screen, not drawn
        if (n !== el && ((r.top < view.top - 1 && r.bottom > view.top) || (under !== undefined && r.top >= under))) return;
        if (n.classList.contains("zl-tab")) return;   // the tab bar's buttons: one row of centred columns, below
        if (shallow && n !== el) return;   // a panel: its own look only, its rows (boxes, fields, words) are parts of their own
        // a box: a fill, an outline, or an icon / chart drawing
        // borders side by side: four equal sides are the box's outline, single sides are rule lines of their own
        const side = (s: "Top" | "Right" | "Bottom" | "Left") => { const w = parseFloat(cs.getPropertyValue(`border-${s.toLowerCase()}-width`)) || 0; const c = w ? rgb(cs.getPropertyValue(`border-${s.toLowerCase()}-color`)) : null; return c ? { w, c } : null; };
        const sides = { Top: side("Top"), Right: side("Right"), Bottom: side("Bottom"), Left: side("Left") };
        const all4 = sides.Top && sides.Right && sides.Bottom && sides.Left && [sides.Right, sides.Bottom, sides.Left].every((x) => x!.w === sides.Top!.w && x!.c.join() === sides.Top!.c.join());
        if (!all4) for (const [nm, b] of Object.entries(sides)) {   // the block's own rules too (the line under the title, over the tabs)
            if (!b) continue;
            const hz = nm === "Top" || nm === "Bottom";
            const lr = new DOMRect(nm === "Right" ? r.right - b.w : r.left, nm === "Bottom" ? r.bottom - b.w : r.top, hz ? r.width : b.w, hz ? b.w : r.height);
            shapes.push({ type: "rect", ...at(lr), w: Math.max(1, Math.round(lr.width * k)), h: Math.max(1, Math.round(lr.height * k)), fill: named(pal, b.c) });
        }
        const fill = rgb(cs.backgroundColor), sw = all4 ? sides.Top!.w : 0, stroke = all4 ? sides.Top!.c : null;
        const drawn = n instanceof SVGElement || n.tagName === "CANVAS" || n.tagName === "IMG";
        // a split-flap card (ui/flap.ts: two halves and the turning leaf, each holding the character): one row in the card's
        // colour with its character centred in it, as Vellum draws a tile
        if (n !== el && n.matches(".t[data-ch]") && n.closest(".zl-flap")) {
            const half = n.querySelector<HTMLElement>(":scope > .st"), u = half?.querySelector<HTMLElement>("u");
            const hcs = half ? getComputedStyle(half) : cs, ucs = u ? getComputedStyle(u) : hcs, bg = rgb(hcs.backgroundColor), col = rgb(ucs.color);
            const ch = (u?.textContent ?? n.dataset.ch ?? "").trim();
            const t: Item = { type: "text", v: n.closest(".zl-drw-pad, .zl-pad") ? ch : mask(ch), size: r1(parseFloat(ucs.fontSize) * k) };
            if (/anton/i.test(ucs.fontFamily)) t.font = "display";
            if (col) t.color = named(pal, col);
            const card: Item = { type: "row", ...at(r), w: Math.round(r.width * k), h: Math.round(r.height * k), main: "center", cross: "center", items: ch ? [t] : [] };
            if (bg) card.fill = named(pal, bg);
            const rad = parseFloat(hcs.borderTopLeftRadius) || 0; if (rad) card.r = Math.round(rad * k);
            items.push(card);
            return;
        }
        // a button, chip or segment: one row with the box's look, its words and sprites in it (flowParts above)
        const button = n.tagName === "BUTTON" || n.getAttribute("role") === "button";
        // (also a line of a sprite and its words with no box: the sprite stays in line with them)
        const sprite = Array.from(n.children).some((c) => c instanceof SVGElement && !!c.dataset.px);
        const parts = n !== el && !drawn && !(n instanceof HTMLInputElement) ? flowParts(n, !!(fill || stroke || button || sprite)) : null;
        // one flow (a row of words, sprites, swatches) as a Vellum row with the element's own look and spacing; placed by the caller
        const rowOf = (fe: HTMLElement, fparts: (Node & ChildNode)[]): Item => {
            const fcs = getComputedStyle(fe), fr = fe.getBoundingClientRect();
            const ffill = rgb(fcs.backgroundColor), fsw = parseFloat(fcs.borderTopWidth) || 0, fstroke = fsw ? rgb(fcs.borderTopColor) : null;
            const flow: Item = { type: "row", w: Math.round(fr.width * k), h: Math.round(fr.height * k), main: FLOW_MAIN[fcs.justifyContent] ?? FLOW_MAIN[fcs.textAlign] ?? "start", cross: FLOW_CROSS[fcs.alignItems] ?? "center", items: [] };
            const gap = parseFloat(fcs.columnGap) || 0; if (gap) flow.gap = r1(gap * k);
            const pad = parseFloat(fcs.paddingLeft) || 0; if (pad && flow.main !== "center") flow.pad = r1(pad * k);
            if (ffill) flow.fill = named(pal, ffill);
            if (fstroke) { flow.stroke = named(pal, fstroke); flow.sw = r1(fsw * k); }
            const rad = parseFloat(fcs.borderTopLeftRadius) || 0; if (rad) flow.r = Math.round(Math.min(rad, fr.height / 2, fr.width / 2) * k);
            for (const c of fparts) {
                if (c instanceof SVGElement) {
                    const ir = c.getBoundingClientRect(), ics = getComputedStyle(c), col = rgb(ics.color), flip = /^matrix\(-/.test(ics.transform), p = c.dataset.px!;
                    (flow.items as Item[]).push({ type: "icon", name: `zlpx-${p === "back" && flip ? "go" : p}`, size: Math.round(Math.max(ir.width, ir.height) * k), color: col ? named(pal, col) : "text" });
                    continue;
                }
                const host = c.nodeType === 3 ? fe : c as HTMLElement, tcs = getComputedStyle(host);
                if (c.nodeType !== 3 && !(c.textContent ?? "").trim()) {
                    // a swatch: its colour from its fill, else its top line (a dashed or solid rule)
                    const sr = host.getBoundingClientRect(), sc = rgb(tcs.backgroundColor) ?? rgb(tcs.borderTopColor);
                    const swt: Item = { type: "rect", w: Math.max(1, Math.round(sr.width * k)), h: Math.max(1, Math.round(sr.height * k)) };
                    if (sc) swt.fill = named(pal, sc);
                    (flow.items as Item[]).push(swt);
                    continue;
                }
                (flow.items as Item[]).push(textOf(host, (c.textContent ?? "").replace(/\s+/g, " ").trim(), fe));
            }
            return flow;
        };
        if (parts) { items.push({ ...rowOf(n, parts), ...at(r) }); return; }
        // a stack of two or three lines with no box (a label over its value, a tile's name, number and date): a group, its top
        // line hanging from the top and its last from the bottom, each on the side it keeps in the app (left, centre, right),
        // so a big value never rides up into its label when Vellum's line height differs
        const lines = n !== el && !drawn && !fill && !stroke ? stackParts(n) : null;
        if (lines) {
            const g: Item = { type: "group", ...at(r), w: Math.round(r.width * k), h: Math.round(r.height * k), items: [] };
            lines.forEach((c, i) => {
                const cr = c.getBoundingClientRect(), fp = flowParts(c, true);
                const it: Item = c.children.length && fp ? rowOf(c, fp) : textOf(c, (c.textContent ?? "").replace(/\s+/g, " ").trim(), c);
                const ccs = getComputedStyle(c), inner = c.children.length ? cr : glyphs(c) ?? cr;
                const mid = Math.abs((inner.left + inner.right) / 2 - (r.left + r.right) / 2) < 2 && inner.width < r.width - 4;
                const right = !mid && (Math.abs(inner.right - r.right) < 3 || /^(right|end)$/.test(ccs.textAlign)) && inner.left > r.left + 3;
                const h2 = mid ? "" : right ? "r" : "l", last = i === lines.length - 1 && lines.length > 1;
                it.g = (last ? "b" : "t") + h2;
                it.dx = mid ? 0 : Math.round((right ? r.right - inner.right : inner.left - r.left) * k);
                it.dy = Math.round((last ? r.bottom - cr.bottom : cr.top - r.top) * k);
                if (it.type === "row") { it.w = Math.round(cr.width * k); if (mid) it.dx = 0; }
                (g.items as Item[]).push(it);
            });
            items.push(g);
            return;
        }
        // an app sprite: Vellum draws it by name (Ledgerline registers each as the icon "zlpx-<name>"); the back sprite turned
        // round is the › at the end of a row (zlpx-go)
        const px = n instanceof SVGElement ? n.dataset.px : undefined;
        if (px && n !== el) {
            const flip = /^matrix\(-/.test(cs.transform), col = rgb(cs.color);
            items.push({ type: "icon", ...at(r), name: `zlpx-${px === "back" && flip ? "go" : px}`, size: Math.round(Math.max(r.width, r.height) * k), color: col ? named(pal, col) : "text" });
            return;
        }
        if (n !== el && (fill || stroke || drawn) && r.width * k >= 2 && r.height * k >= 1) {
            const s: Item = { type: "rect", ...at(r), w: Math.round(r.width * k), h: Math.round(r.height * k) };
            if (fill) s.fill = named(pal, fill);
            if (stroke) { s.stroke = named(pal, stroke); s.sw = r1(sw * k); }
            const big = r.width * k >= 60 && r.height * k >= 40;
            const what = !big ? "icon" : n.closest("[class*='board'], [class*='flip'], [class*='dot']") ? "board" : "chart";
            if (drawn && !fill && !stroke) { if (big) { s.stroke = "dim"; s.sw = 1; s.op = 60; } else { s.fill = "dim"; s.op = 30; s.r = 2; } s.note = what; }
            const rad = parseFloat(cs.borderTopLeftRadius) || 0; if (rad) s.r = Math.round(Math.min(rad, r.height / 2, r.width / 2) * k);
            // a drawing Vellum cannot hold (the flip-dot board, a chart): a box with its name centred in it
            // (a chart is two canvases on top of each other: one placeholder)
            if (drawn && big) { if (!shapes.some((o) => o.type === "row" && o.dx === s.dx && o.dy === s.dy && o.w === s.w && o.h === s.h)) shapes.push({ ...s, type: "row", main: "center", cross: "center", items: [{ type: "text", v: what.toUpperCase(), size: 12, wt: 600, ls: 0.1, color: "dim" }] }); }
            else shapes.push(s);
        }
        if (drawn) return;
        // a field: what is typed in it, else its placeholder, dim (a text input window, the search bar)
        if (n instanceof HTMLInputElement || n instanceof HTMLTextAreaElement) {
            if (n instanceof HTMLInputElement && ["checkbox", "radio", "range", "hidden"].includes(n.type)) return;
            const typed = n.value.trim(), v = typed || n.placeholder.trim();
            if (v) { const col = rgb(cs.color); const t: Item = { type: "text", v: mask(v), g: "tl", dx: Math.round((r.left - bx + (parseFloat(cs.paddingLeft) || 0)) * k), dy: Math.round((r.top - by + (parseFloat(cs.paddingTop) || 0)) * k), size: r1(parseFloat(cs.fontSize) * k) }; if (!typed) t.color = "dim"; else if (col) { const c = named(pal, col); if (c !== "text") t.color = c; } addText(t); }
            return;
        }
        // its own words (not its children's): one text item
        const own = Array.from(n.childNodes).filter((c) => c.nodeType === 3).map((c) => c.textContent ?? "").join("").replace(/\s+/g, " ").trim();
        if (own) {
            // a scaled part (the pad's split-flap row is drawn at half size by a transform): its text at the size it shows
            const shown = n.offsetHeight > 0 && r.height > 0 ? r.height / n.offsetHeight : 1, sc = Math.abs(shown - 1) > 0.05 ? shown : 1;
            const size = parseFloat(cs.fontSize) * sc * k, col = rgb(cs.color);
            // where the words really sit: centred or right-aligned text (a button's label, a total) is placed by its glyphs,
            // not at the box's corner; text that starts at the box's content edge keeps the box's position
            let tr = r;
            const tn = Array.from(n.childNodes).filter((c) => c.nodeType === 3 && (c.textContent ?? "").trim());
            if (tn.length) {
                const rg = document.createRange(); rg.setStart(tn[0], 0); rg.setEnd(tn[tn.length - 1], (tn[tn.length - 1].textContent ?? "").length);
                const gr = rg.getBoundingClientRect(), left = r.left + (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.borderLeftWidth) || 0);
                if (gr.width > 0 && Math.abs(gr.left - left) > 2) tr = gr;
            }
            let words = cs.textTransform === "uppercase" ? own.toUpperCase() : own;
            // a line cut with "…" (text-overflow) is drawn as cut: only what fits, so it never runs under its neighbour
            // (measured on the words, not the box: a " ›" drawn after them widens scrollWidth while they fit)
            const ww = glyphs(n)?.width ?? 0;
            if (cs.textOverflow === "ellipsis" && n.clientWidth > 0 && ww > n.clientWidth + 1) words = words.slice(0, Math.max(1, Math.floor(words.length * n.clientWidth / ww) - 1)).trimEnd() + "…";
            // a number pad's keys are labels, not your numbers: they keep their digits
            const t: Item = { type: "text", v: n.closest(".zl-drw-pad, .zl-pad") ? words : mask(words), ...at(tr), size: r1(size) };
            // right-aligned words (a price, a value, a total at a column's edge) hang from the right, so a column of them
            // keeps one edge however wide Vellum draws each
            if (/^(right|end)$/.test(cs.textAlign) || /^(end|flex-end|right|self-end)$/.test(cs.justifySelf)) { t.g = "tr"; t.dx = Math.max(0, Math.round((br.right - tr.right) * k)); }
            const wt = Number(cs.fontWeight); if (wt && wt !== 400) t.wt = wt;
            if (/anton/i.test(cs.fontFamily)) t.font = "display";
            else if (/silkscreen/i.test(cs.fontFamily)) t.font = '"ZL Silkscreen", monospace';
            if (col) { const c = named(pal, col); if (c !== "text") t.color = c; }
            const ls = parseFloat(cs.letterSpacing); if (ls) t.ls = r1(ls / parseFloat(cs.fontSize) * 100) / 100;
            const lh = parseFloat(cs.lineHeight); if (lh) t.lh = r1(lh / parseFloat(cs.fontSize));
            // words that wrap onto more lines in the app keep their width, so Vellum wraps them at the same place
            if (tr.height > (lh || parseFloat(cs.fontSize) * 1.2) * 1.5) t.w = Math.round((r.width - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0)) * k);
            addText(t);
        }
        for (const c of Array.from(n.children)) walk(c as HTMLElement);
    };
    walk(el);
    // the tab bar: its buttons as a row of columns, each the tab's sprite over its label, centred
    const tabs = Array.from(el.querySelectorAll<HTMLElement>(":scope > .zl-tab"));
    let row: Item | null = null;
    if (tabs.length) {
        // a turned phone: the tabs stand in a column down the side
        const tr = tabs[0].getBoundingClientRect(), down = tabs.length > 1 && tabs[1].getBoundingClientRect().top > tr.bottom - 1;
        const last = tabs[tabs.length - 1].getBoundingClientRect();
        row = { id: "tabs", type: "group", ...at(tr), w: Math.round((down ? tr.width : br.width) * k), h: Math.round((down ? last.bottom - tr.top : tr.height) * k), items: tabs.map((b) => {
            const tab = b.dataset.tab ?? "tab", ic = b.querySelector<SVGElement>("svg"), lb = b.querySelector<HTMLElement>(".zl-tab-l");
            const ir = ic?.getBoundingClientRect(), icol = ic ? rgb(getComputedStyle(ic).color) : null, lcol = lb ? rgb(getComputedStyle(lb).color) : null;
            const col: Item[] = [];
            if (ic && ir) col.push({ id: `tab-${tab}-ic`, type: "icon", name: `zlpx-${ic.dataset.px ?? tab}`, size: Math.round(ir.width * k), color: icol ? named(pal, icol) : "dim" });
            if (lb) col.push({ id: `tab-${tab}-l`, type: "text", v: (lb.textContent ?? "").toUpperCase(), size: r1(parseFloat(getComputedStyle(lb).fontSize) * k), color: lcol ? named(pal, lcol) : "dim" });
            const bb = b.getBoundingClientRect();
            return { id: `tab-${tab}`, type: "col", g: "tl", dx: Math.round((bb.left - tr.left) * k), dy: Math.round((bb.top - tr.top) * k), w: r1(bb.width * k), h: r1(bb.height * k), main: "center", cross: "center", gap: r1((parseFloat(getComputedStyle(b).rowGap) || 0) * k), items: col };
        }) };
    }
    const all = [...shapes, ...items].slice(0, 160);
    const pre = name.toLowerCase().replace(/[^a-z0-9]+/g, "").slice(0, 6) || "b";
    all.forEach((it, i) => { it.id = `${pre}${i}`; (it.items as Item[] | undefined)?.forEach((c, j) => { c.id = `${pre}${i}-${j}`; }); });
    if (row) all.push(row);
    const ecs = getComputedStyle(el), ef = rgb(ecs.backgroundColor);
    if (ef && Number(ecs.opacity) < 1) ef[3] = (ef[3] ?? 1) * Number(ecs.opacity);   // a dim drawn faint by its opacity
    if (ef) all.unshift({ id: `${pre}-bg`, type: "rect", g: "tl", dx: 0, dy: 0, w: "fill", h: "fill", fill: named(pal, ef) });
    return { id: (name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "b") + "-" + Math.round(by), name, kind, x: Math.round((bx - origin.x) * k), y: Math.round((by - origin.y) * k), w: Math.round(br.width * k), h: Math.round((Math.min(br.bottom, view.bottom) - by) * k), items: all };
}

// one screen's file: its fields on the first line, then one block per line (as Vellum writes it)
// (portrait blocks, then the landscape ones as "land", each one per line: as Vellum writes it)
const pageText = (p: Record<string, unknown> & { blocks: unknown[]; land?: unknown[] }) => {
    const { blocks, land, ...meta } = p;
    const list = (l: unknown[]) => l.length ? "[\n" + l.map((b) => "  " + JSON.stringify(b)).join(",\n") + "\n]" : "[]";
    return `${JSON.stringify(meta).slice(0, -1)}, "blocks": ${list(blocks)}` + (land ? `, "land": ${list(land)}` : "") + "}\n";
};
const fileName = (name: string) => name.replace(/[\\/:*?"<>|#^[\]]/g, "-").replace(/\s+/g, " ").trim().slice(0, 80) || "Screen";

export async function capture(app: App, shot: Shot): Promise<string | null> {
    // the screens' colours (read first: nothing on the page may move between the measuring below)
    const docFile = app.vault.getAbstractFileByPath(`${SCREENS}/_doc.json`);
    let docCols: Record<string, string> = {};
    if (docFile instanceof TFile) { try { docCols = docColors(JSON.parse(await app.vault.read(docFile))); } catch { /* none */ } }
    // a page still coming in (its groups rise and fade in) is measured as it ends: in a window in the background the
    // moves never run, so the groups would be caught at opacity 0 (a loop, e.g. a loading light, cannot finish: skipped)
    for (const l of [shot.appEl, ...(shot.layers ?? [])]) for (const a of l.getAnimations({ subtree: true })) { try { a.finish(); } catch { /* endless */ } }
    const ar = shot.appEl.getBoundingClientRect();
    if (ar.width < 1) { new Notice("Capture: the Ledgerline pane is not on screen."); return null; }
    if (!Platform.isMobile && (ar.width < 340 || ar.width > 480)) { new Notice(`Capture: make the Ledgerline pane about a phone's width (it is ${Math.round(ar.width)} px; 360–470), or capture on the phone.`); return null; }
    const W = Platform.isMobile ? window.innerWidth : 428, H = Platform.isMobile ? window.innerHeight : 926;
    // a phone turned sideways: this capture is the screen's landscape layout (its portrait one is kept), and the reverse
    const land = Platform.isMobile && W > H;
    const emuLand = land && W === 832 && H === 407;   // a computer's sideways emulation of the 12 Pro Max (its room only)
    const [PW, PH] = emuLand ? [428, 926] : land ? [H, W] : [W, H];
    const dev = DEVICES.find(([, w, h]) => w === PW && h === PH)?.[0] ?? (Platform.isMobile ? DEVICES.find(([, w]) => w === PW)?.[0] : null) ?? "iphone-12-pro-max";
    const [, DW] = DEVICES.find(([d]) => d === dev)!;
    const k = Platform.isMobile ? 1 : DW / ar.width;
    // on the phone the screen is the window (status bar included); on a computer, and in a computer's phone emulation (no
    // safe areas: make the window the phone's room, 428 × 845), the app starts under a status bar
    const probe = shot.appEl.createDiv(); probe.style.cssText = "position:absolute;visibility:hidden;padding-top:env(safe-area-inset-top)";
    const safe = parseFloat(getComputedStyle(probe).paddingTop) || 0; probe.remove();
    const emu = Platform.isMobile && !safe;
    // the pane's top goes just under the status bar (Obsidian's own header above the pane, if shown, is not the app)
    // (sideways in emulation: the window is the room beside the side insets, 832 × 407 on the 12 Pro Max, and the app sits
    // one inset in from the left edge)
    const origin = !Platform.isMobile ? { x: ar.left, y: ar.top - TOP / k } : emu ? (land ? { x: ar.left - TOP, y: ar.top } : { x: 0, y: ar.top - TOP }) : { x: 0, y: Math.max(0, ar.top - safe) };
    const view = new DOMRect(ar.left, ar.top, ar.width, Platform.isMobile ? Math.min(ar.height, H) : Math.min(ar.height, (H - TOP) / k));
    const pal = palette(app, shot.appEl, docCols);
    // the page's parts stop at the dock's top (the dock floats over the page's last rows); the dock, the tab bar and
    // anything over the page (a sheet: from its Dim on) are drawn whole
    const dockEl = shot.parts.find(([nm]) => nm === "Dock")?.[2], dockTop = dockEl && dockEl.offsetHeight ? dockEl.getBoundingClientRect().top : undefined;
    const dimAt = shot.parts.findIndex(([nm]) => nm === "Dim");
    const blocks = shot.parts.map(([name, kind, el, shallow], i) => block(el, name, kind, origin, k, pal, view, shallow, name === "Dock" || name === "Tab bar" || (dimAt >= 0 && i >= dimAt) ? undefined : dockTop)).filter((b): b is Record<string, unknown> => !!b);
    // ids are unique in the screen (Vellum: references and marks point at them): a block or item whose id is taken (two
    // blocks of the same name, a sheet's and its pad's title) gets its block's number added
    const seen = new Set<string>();
    const uniq = (o: Record<string, unknown>, bi: number) => { let id = String(o.id); if (seen.has(id)) { id = `${id}-${bi}`; let n = 2; while (seen.has(id)) id = `${o.id}-${bi}-${n++}`; o.id = id; } seen.add(id); for (const c of (o.items as Record<string, unknown>[] | undefined) ?? []) uniq(c, bi); };
    blocks.forEach((bl, bi) => uniq(bl, bi));
    const page: Record<string, unknown> & { blocks: unknown[]; land?: unknown[] } = { id: shot.id, name: mask(shot.name), ...(shot.parent ? { parent: shot.parent } : {}), ...(shot.link ? { link: mask(shot.link) } : {}), note: `Captured from the app ${new Date().toISOString().slice(0, 10)}${Platform.isMobile ? " on the phone" : ""}.`, blocks };
    // the file: this screen's own (by its id), else a new one by its name; _doc.json keeps the device and the order
    const v = app.vault;
    if (!(v.getAbstractFileByPath(SCREENS) instanceof TFolder)) await v.createFolder(SCREENS);
    const folder = v.getAbstractFileByPath(SCREENS) as TFolder;
    let file: TFile | null = null;
    for (const f of folder.children) if (f instanceof TFile && f.extension === "json" && f.name !== "_doc.json" && (await v.read(f)).startsWith(`{"id":${JSON.stringify(shot.id)},`)) file = f;
    let path = file?.path ?? normalizePath(`${SCREENS}/${fileName(String(page.name))}.json`), n = 2;
    while (!file && v.getAbstractFileByPath(path)) path = normalizePath(`${SCREENS}/${fileName(String(page.name))} ${n++}.json`);
    let had: { blocks?: unknown[]; land?: unknown[] } = {};
    if (file) { try { had = JSON.parse(await v.read(file)); } catch { /* rewritten */ } }
    if (land) { page.land = page.blocks; page.blocks = had.blocks ?? []; } else if (had.land) page.land = had.land;
    if (file) await v.modify(file, pageText(page)); else await v.create(path, pageText(page));
    const dp = `${SCREENS}/_doc.json`, df = v.getAbstractFileByPath(dp);
    let meta: { id: string; device: string; order: string[] } = { id: "ledgerline", device: dev, order: [] };
    if (df instanceof TFile) { try { meta = { ...meta, ...JSON.parse(await v.read(df)) }; } catch { /* rewritten */ } }
    if (!meta.order.includes(shot.id)) meta.order.push(shot.id);
    if (Platform.isMobile) meta.device = dev;
    const text = JSON.stringify(meta, null, 2) + "\n";
    if (df instanceof TFile) await v.modify(df, text); else await v.create(dp, text);
    return path;
}
