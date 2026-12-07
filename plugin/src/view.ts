import { ItemView, Platform, TFile, WorkspaceLeaf } from "obsidian";
import type LedgerlinePlugin from "./main";
import { t } from "./i18n";
import { Action, PAGES, PageCtx, PageOut } from "./pages";
import { padPage } from "./pages/amount";
import type { Frame } from "./router";
import type { Part, Shot } from "./capture";
import type { TabId } from "./settings";
import { h, icon, skeleton, titleText, unstand } from "./ui";
import { calm, hasSprite, sprite } from "./ui/pixel";
import { dock, liveTick } from "./ui/c";
import { morph } from "./ui/morph";

export const VIEW_TYPE = "ledgerline";

interface Entry { out: PageOut; scroll: number; stale: boolean }

// The app screen: top bar, page area, tab bar. Only this code changes what is on screen, and a page is always swapped in one step:
// a cached page (or a skeleton on a first visit) appears in the same task as the tap, the fresh page replaces it when it is ready.
export class LedgerView extends ItemView {
    private appEl!: HTMLElement;
    private topEl!: HTMLElement;
    private backEl!: HTMLButtonElement;
    private topTitleEl!: HTMLElement;
    private actsEl!: HTMLElement;
    private scrollEl!: HTMLElement;
    private tabsEl!: HTMLElement;
    private fabEl!: HTMLElement;
    private cache = new Map<string, Entry>();
    private tokens = new Map<string, number>();
    private shown = "";   // key of the page on screen

    constructor(leaf: WorkspaceLeaf, private plugin: LedgerlinePlugin) { super(leaf); }

    getViewType(): string { return VIEW_TYPE; }
    getDisplayText(): string { return t("appName"); }
    getIcon(): string { return "wallet"; }

    private get router() { return this.plugin.router; }
    private key(tab: TabId = this.router.tab, f: Frame = this.router.top(tab)): string { return `${tab}/${f.key}`; }

    async onOpen(): Promise<void> {
        const c = this.contentEl;
        c.empty();
        c.addClass("zl-host");
        this.appEl = h(c, "div", "zl-app");
        this.setFull();
        this.topEl = h(this.appEl, "div", "zl-top");
        this.backEl = h(this.topEl, "button", "zl-btn zl-back");
        sprite(this.backEl, "back");
        this.backEl.setAttribute("aria-label", t("back"));
        this.backEl.addEventListener("click", (e) => { e.preventDefault(); this.back(); });
        this.topTitleEl = h(this.topEl, "div", "zl-top-title");
        this.actsEl = h(this.topEl, "div", "zl-acts");
        this.scrollEl = h(this.appEl, "div", "zl-scroll");
        this.registerDomEvent(this.scrollEl, "scroll", () => this.topEl.toggleClass("is-scrolled", this.sc().scrollTop > 36), { passive: true, capture: true });   // capture: a pinned page's own scroller too
        // D9 probe (debug log on): a scroll up that no finger made (none down, the last lift over 2 s ago, so no momentum)
        this.registerDomEvent(this.scrollEl, "touchstart", () => { this.finger = true; }, { passive: true });
        for (const ev of ["touchend", "touchcancel"] as const) this.registerDomEvent(this.scrollEl, ev, () => { this.finger = false; this.lifted = performance.now(); }, { passive: true });
        this.registerDomEvent(this.scrollEl, "scroll", () => {
            const top = this.sc().scrollTop, was = this.lastTop;
            this.lastTop = top;
            if (!this.plugin.settings.debugLog || this.finger || performance.now() - this.lifted < 2000 || top >= was - 0.5) return;
            this.plugin.debug.note(`unasked scroll up ${was.toFixed(1)} -> ${top.toFixed(1)} on ${this.key()}, ${this.probeAt()}, last redraw ${this.redrawAt ? Math.round(performance.now() - this.redrawAt) + "ms ago" : "none"}`);
        }, { passive: true, capture: true });
        // and once a second on a list page: where the last row ends on screen, when that changed (a list that moves with no
        // scroll at all shows here)
        let lastEnd = "";
        this.registerInterval(window.setInterval(() => {
            if (!this.plugin.settings.debugLog || !this.onList() || this.finger) { lastEnd = ""; return; }
            const rows = this.scrollEl.querySelectorAll<HTMLElement>("[data-k]"), row = rows[rows.length - 1];
            if (!row) return;
            const sb = this.sc().getBoundingClientRect().bottom, end = `last row ${row.dataset.k} ends ${Math.round(row.getBoundingClientRect().bottom - sb)} from the scroller's foot`;
            if (lastEnd && end !== lastEnd) this.plugin.debug.note(`list moved on ${this.key()}: ${lastEnd} -> ${end}, ${this.probeAt()}, last redraw ${this.redrawAt ? Math.round(performance.now() - this.redrawAt) + "ms ago" : "none"}`);
            lastEnd = end;
        }, 1000));
        this.fabEl = h(this.appEl, "div", "zl-fab");
        this.tabsEl = h(this.appEl, "div", "zl-tabs");
        // a turned phone: the dock lines up with the left column of a two-column page (CSS reads --zl-dock-x / --zl-dock-w)
        const ro = new ResizeObserver(() => this.placeDock());
        ro.observe(this.scrollEl);
        this.register(() => ro.disconnect());
        // Drags reach Obsidian: pull down opens the command palette, the edge swipes open the sidebars (owner, 2026-11-03).
        // no double-tap zoom / text selection on the app chrome; a dblclick never does anything here
        this.registerDomEvent(this.appEl, "dblclick", (e) => { e.preventDefault(); e.stopPropagation(); });
        // except on chart pages (owner, 2026-11-04): there a drag is the chart's, so Obsidian never hears the touch
        for (const t of ["touchstart", "touchmove", "touchend"] as const) this.registerDomEvent(this.appEl, t, (e) => { if (this.appEl.hasClass("is-still")) e.stopPropagation(); }, { passive: true });
        this.buildTabs();
        this.plugin.debug.note(`view open, tab ${this.router.tab}`);
        this.draw();
        window.setTimeout(() => this.logLayout(), 1000);
        // a turn of the phone: the layout is logged again once it settles (sideways spacing is checked from the log)
        let turnT = 0;
        if (Platform.isMobile) this.registerDomEvent(window, "resize", () => { window.clearTimeout(turnT); turnT = window.setTimeout(() => { this.placeDock(); this.logLayout(); }, 1200); });
    }

    // Debug: where the screen and each wrapper around it start, and the spacing they add (for layout gaps on phones)
    private logLayout(): void {
        const lines: string[] = [`layout: window ${window.innerWidth}x${window.innerHeight}, body ${document.body.className.split(" ").filter((c) => /mobile|phone|ios|floating|zl-|ze-/.test(c)).join(" ")}`];
        for (let el: HTMLElement | null = this.topEl; el && el !== document.documentElement; el = el.parentElement) {
            const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
            lines.push(`  ${el.tagName.toLowerCase()}.${[...el.classList].slice(0, 4).join(".")} top ${Math.round(r.top)} h ${Math.round(r.height)} pad-top ${cs.paddingTop} margin-top ${cs.marginTop} pos ${cs.position}${cs.transform !== "none" ? " transform " + cs.transform : ""}`);
        }
        const tr = this.topEl.getBoundingClientRect(), tt = this.scrollEl.querySelector(".zl-title")?.getBoundingClientRect();
        lines.push(`  top bar ${Math.round(tr.top)}-${Math.round(tr.bottom)}, large title at ${tt ? Math.round(tt.top) : "-"}, tabs at ${Math.round(this.tabsEl.getBoundingClientRect().top)}`);
        // across (a turned phone): the safe insets, where the app, the left column and the dock sit
        const probe = h(document.body, "div");
        probe.style.cssText = "position:fixed;visibility:hidden;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)";
        const ps = getComputedStyle(probe), ins = `safe l ${ps.paddingLeft} r ${ps.paddingRight} b ${ps.paddingBottom}`;
        probe.remove();
        const box = (el: Element | null) => { if (!el) return "-"; const b = el.getBoundingClientRect(); return `${Math.round(b.left)}..${Math.round(b.right)} y ${Math.round(b.top)}..${Math.round(b.bottom)}`; };
        const as = getComputedStyle(this.appEl);
        lines.push(`  across: ${ins}; app ${box(this.appEl)} pad-l ${as.paddingLeft} app-x ${as.getPropertyValue("--zl-app-x")}; left col ${box(this.scrollEl.querySelector(".zl-page > .zl-c-top"))}; dock ${box(this.fabEl)}; tabs ${box(this.tabsEl)}`);
        for (let el: HTMLElement | null = this.appEl.parentElement; el && el !== document.documentElement; el = el.parentElement) {
            const cs = getComputedStyle(el);
            if (cs.paddingLeft !== "0px" || cs.marginLeft !== "0px") lines.push(`  ${el.tagName.toLowerCase()}.${[...el.classList].slice(0, 3).join(".")} pad-l ${cs.paddingLeft} margin-l ${cs.marginLeft}`);
        }
        this.plugin.debug.note(lines.join("\n"));
        void this.plugin.debug.flush();
    }

    async onClose(): Promise<void> { this.fitRO?.disconnect(); this.cache.clear(); this.plugin.debug.note("view closed"); }

    // Phone full screen is a property of the screen itself (set when it is built), not of which tab Obsidian says is active:
    // that news arrives a moment after the screen shows, and the layout jumped in between.
    private setFull(): void { this.appEl.toggleClass("is-full", Platform.isMobile && this.plugin.settings.fullScreen); }

    // ---- capture for Vellum (capture.ts): the page on screen as named parts, and where it sits in the screen map
    shot(): Shot {
        const tab = this.router.tab, stack = this.router.stack(tab), f = this.router.top(tab);
        const idOf = (fr: Frame | undefined) => fr && fr.key !== "root" ? `${tab}-${fr.key.split(":")[0].replace(/[^a-z0-9-]+/gi, "-")}` : tab;
        // the page's sections: its children (through any single wrapper), named by their first words or their class
        let pageEl = this.scrollEl.firstElementChild as HTMLElement | null;
        while (pageEl && pageEl.children.length === 1) pageEl = pageEl.firstElementChild as HTMLElement;
        const nameOf = (el: HTMLElement) => (el.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 24) || ([...el.classList].find((c) => c.startsWith("zl-")) ?? "section").replace(/^zl-/, "");
        const kindOf = (el: HTMLElement) => el.querySelector("canvas, svg.zl-chart, .zl-fchart") ? "card" : el.querySelector(".zl-flap, .zl-board") ? "hero" : el.querySelector("button, input") && !el.querySelector(".zl-row") ? "action" : "list";
        const parts: [string, string, HTMLElement][] = [["Top bar", "nav", this.topEl]];
        // a pinned list page (ui/c.ts pinTop): the parts in its own scroller are the page's parts too
        const kids = (el: Element | null): HTMLElement[] => Array.from(el?.children ?? []).flatMap((c) => (c.hasClass("zl-pin-body") ? kids(c) : [c as HTMLElement]));
        for (const c of kids(pageEl)) parts.push([nameOf(c), kindOf(c), c]);
        parts.push(["Dock", "action", this.fabEl], ["Tab bar", "nav", this.tabsEl]);
        const below = stack.length > 1 ? stack[stack.length - 2] : undefined;
        return { appEl: this.appEl, parts, id: idOf(f), name: f.key === "root" ? t(PAGES[tab].label) : f.title || f.key, parent: f.key === "root" ? undefined : idOf(below) };
    }
    // the layers open over the page, bottom to top, each one screen drawn over the ones below it (Vellum shows every sheet):
    // the ticker search, a sheet (Obsidian modal: its dim, its panel, the title and each row), the pad or the text window
    // over a sheet or straight over the page. A sheet's screen is one per tab and title ("sheet-invest-trade"), whatever ticker opened it; the page it was opened
    // from is its parent, a pad's or text window's parent is its sheet.
    overlays(): Shot[] {
        const base = this.shot(), out: Shot[] = [], parts: Part[] = [...base.parts], layers: HTMLElement[] = [];
        const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "sheet";
        const first = (s: string) => s.replace(/\s+/g, " ").trim().split(" · ")[0].replace(/ \(.*\)$/, "");
        const kids = (el: HTMLElement | null) => (Array.from(el?.children ?? []) as HTMLElement[]).filter((c) => c.offsetWidth > 0 || c.offsetHeight > 0);
        let parent = base.id;
        const push = (id: string, name: string, own: Part[], layer: HTMLElement) => {
            parts.push(...own); layers.push(layer);
            out.push({ appEl: this.appEl, parts: [...parts], id, name, parent, layers: [...layers] });
            parent = id;
        };
        // the number pad (zl-drw) or the text window (zl-txt) open in a host: over a sheet, or straight over the page
        const layersIn = (host: HTMLElement, id: string, name: string) => {
            for (const layer of Array.from(host.querySelectorAll<HTMLElement>(":scope > .zl-drw-wrap.is-in, :scope > .zl-txt"))) {
                const pad = layer.classList.contains("zl-drw-wrap");
                const scrim = layer.querySelector<HTMLElement>(":scope > .zl-drw-scrim, :scope > .zl-txt-scrim");
                const card = layer.querySelector<HTMLElement>(":scope > .zl-drw, :scope > .zl-txt-card");
                if (!card) continue;
                const label = pad ? "Pad" : "Text";
                const lp: Part[] = [...(scrim ? [["Dim", "float", scrim, true] as Part] : []), [label, "float", card, true]];
                for (const c of kids(card)) lp.push([(c.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 24) || label, c.querySelector("button, textarea") || c.tagName === "TEXTAREA" ? "action" : "card", c]);
                push(`${id}-${pad ? "pad" : "text"}`, `${name} · ${pad ? "Number pad" : "Text input"}`, lp, layer);
            }
        };
        const search = this.appEl.querySelector<HTMLElement>(":scope > .zl-search.is-on");
        if (search) push(`${base.id}-search`, `${base.name} · Search`, kids(search).map((c): Part => [c.classList.contains("zl-sbar") ? "Search bar" : "Results", c.classList.contains("zl-sbar") ? "action" : "list", c]), search);
        // a pad or text window straight over the page (a daily item's amount): named by the kind of page, not its title (a
        // day page's title is its date)
        const kind = base.parent ? base.id.replace(/^[a-z]+-/, "").replace(/-/g, " ") : base.name;
        layersIn(this.appEl, base.id, kind.charAt(0).toUpperCase() + kind.slice(1));
        for (const host of Array.from(document.body.querySelectorAll<HTMLElement>(":scope > .modal-container"))) {
            const modal = host.querySelector<HTMLElement>(":scope > .modal.zl-sheet, :scope > .modal");
            if (!modal || !(host.classList.contains("zl-sheet-host") || modal.classList.contains("zl-sheet"))) continue;
            const title = first(modal.querySelector(".modal-title")?.textContent ?? "") || "Sheet";
            const bg = host.querySelector<HTMLElement>(":scope > .modal-bg"), head = modal.querySelector<HTMLElement>(":scope > .modal-header");
            const own: Part[] = [...(bg ? [["Dim", "float", bg, true] as Part] : []), ["Sheet", "float", modal, true]];
            if (head) own.push(["Title", "nav", head]);
            for (const c of kids(modal.querySelector<HTMLElement>(":scope > .modal-content") ?? modal)) {
                const words = (c.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 24);
                own.push([words || ([...c.classList].find((x) => x.startsWith("zl-")) ?? "row").replace(/^zl-/, ""), c.querySelector("button, input, textarea") ? "action" : "list", c]);
            }
            // one screen per tab and title: Log's and Goals' "Add expense" are different sheets
            const sid = `sheet-${base.id.split("-")[0]}-${slug(title)}`;
            push(sid, title, own, host);
            layersIn(host, sid, title);
        }
        return out;
    }
    // every enabled tab's first page in turn (for capture): calls back once each page has drawn and settled
    async eachTab(cb: () => Promise<void>): Promise<void> {
        for (const id of this.plugin.enabledTabs()) {
            this.go(id);
            await new Promise((r) => window.setTimeout(r, 2500));
            await cb();
        }
    }

    // ---- tab bar
    buildTabs(): void {
        this.router.fix();
        this.tabsEl.empty();
        const on = this.plugin.enabledTabs();
        this.tabsEl.style.setProperty("--n", String(on.length));
        for (const id of on) {
            const def = PAGES[id];
            const b = h(this.tabsEl, "button", "zl-tab" + (id === this.router.tab ? " is-on" : ""));
            b.dataset.tab = id;
            sprite(b, id);
            h(b, "span", "zl-tab-l", t(def.label));
            b.addEventListener("click", (e) => { e.preventDefault(); this.tapTab(id); });
        }
    }

    private markTab(): void {
        this.tabsEl.querySelectorAll<HTMLElement>(".zl-tab").forEach((b) => b.toggleClass("is-on", b.dataset.tab === this.router.tab));
    }

    // Open a tab (on its first page, or with one page on top), e.g. from a daily note
    go(tab: TabId, f?: Frame): void {
        const kind = tab !== this.router.tab ? "tab" : f ? "push" : "pop";
        this.router.setTab(tab);
        this.router.popToRoot();
        if (f) this.router.push(f);
        this.markTab();
        this.move(kind, () => this.draw());
    }

    tapTab(id: TabId): void {
        this.plugin.debug.note(`tab tap ${id} (on ${this.router.tab}, depth ${this.router.depth()})`);
        if (id === this.router.tab) {
            if (this.router.popToRoot()) this.move("pop", () => this.draw());
            else this.sc().scrollTo({ top: 0, behavior: "smooth" });
            return;
        }
        this.router.setTab(id);
        this.markTab();
        this.move("tab", () => this.draw());
    }

    // Design Rules, moving between pages (round 3): no cover over the page. The old page goes at once; the new page's groups
    // come in one after another with a short move (deeper: from the right, Back: from the left, tab: up) and a fade, about 0.3 s
    // in all. Applied when the page mounts (also when the fresh page replaces the skeleton a moment later).
    private scrollSaved = false;   // the page being left already gave its scroll position
    private enter: "push" | "pop" | "tab" | null = null;
    private enterT = 0;
    private move(kind: "push" | "pop" | "tab", swap: () => void): void {
        const prev = this.cache.get(this.shown);
        if (prev) prev.scroll = this.sc().scrollTop;
        this.scrollSaved = true;
        this.enter = calm() ? null : kind;
        window.clearTimeout(this.enterT);
        this.enterT = window.setTimeout(() => { this.enter = null; }, 300);
        // deeper / Back (owner, 2026-11-05: sub pages need a transition): a still copy of the page being left stays in place;
        // deeper, the new page slides in from the right over it while it eases left and dims; Back, the copy slides off to the
        // right and uncovers the page below easing back in. A tab change has no slide (the page fades, the board sweeps).
        // Settings › Page move: "cascade" keeps no copy, the new page's rows come in one after another instead (c.css)
        const ghost = kind !== "tab" && !calm() && document.body.dataset.zlMove !== "cascade" ? this.ghostOf() : null;
        swap();
        if (!ghost) return;
        const s = this.scrollEl;
        this.appEl.appendChild(ghost);
        s.removeClass("is-push", "is-pop"); void s.offsetWidth;
        ghost.addClass(kind === "push" ? "is-under" : "is-over");
        s.addClass(kind === "push" ? "is-push" : "is-pop");
        window.clearTimeout(this.slideT);
        this.slideT = window.setTimeout(() => { s.removeClass("is-push", "is-pop"); this.appEl.querySelectorAll(".zl-ghost").forEach((g) => g.remove()); }, 340);
    }
    private slideT = 0;
    private fitRO: ResizeObserver | null = null;   // re-fits the one-screen page on screen when a part of it grows
    private ghostOf(): HTMLElement | null {
        const s = this.scrollEl, pg = s.firstElementChild as HTMLElement | null;
        if (!pg) return null;
        this.appEl.querySelectorAll(".zl-ghost").forEach((g) => g.remove());
        const g = document.createElement("div");
        g.className = "zl-ghost";
        if (s.hasClass("is-pin-over")) g.addClass("is-pin-over");   // the copy keeps the fixed line at its foot
        const cs = getComputedStyle(s);
        Object.assign(g.style, { top: `${s.offsetTop}px`, left: `${s.offsetLeft}px`, width: `${s.offsetWidth}px`, height: `${s.offsetHeight}px`, right: "auto", padding: cs.padding, boxSizing: cs.boxSizing });
        const c = pg.cloneNode(true) as HTMLElement;
        c.removeClass("zl-enter");
        c.style.transform = `translateY(${-s.scrollTop}px)`;
        // a pinned page scrolls inside: its copy's own scroller starts where the page's was
        const pb = pg.querySelector<HTMLElement>(":scope > .zl-pin-body"), cb = c.querySelector<HTMLElement>(":scope > .zl-pin-body");
        if (pb && cb && pb.scrollTop) { const t = pb.scrollTop; window.requestAnimationFrame(() => { cb.scrollTop = t; }); cb.scrollTop = t; }
        // a clone keeps no canvas drawing (the big number board, charts): copy each one, or the copy shows holes as it moves
        const from = pg.querySelectorAll("canvas"), to = c.querySelectorAll("canvas");
        to.forEach((cv, i) => { const src = from[i]; if (src?.width && src.height) cv.getContext("2d")?.drawImage(src, 0, 0); });
        g.appendChild(c);
        return g;
    }
    private animateIn(el: HTMLElement): void {
        if (!this.enter) return;
        el.dataset.enter = this.enter;
        let i = 0;
        for (const c of Array.from(el.children) as HTMLElement[]) {
            if (c.hasClass("zl-title-row")) continue;
            c.style.setProperty("--e", String(Math.min(i++, 6)));
        }
        el.removeClass("zl-enter"); void el.offsetWidth; el.addClass("zl-enter");
        // a tab change also refreshes the page's big number board (Design Rules, Motion: the board sweeps in again)
        if (this.enter === "tab") el.querySelectorAll(".zl-board").forEach((b) => b.dispatchEvent(new Event("zl-replay")));
        // every split-flap on a page coming on screen (open, tab) appears again from blank cards (owner, 2026-11-06); not on Back
        // (owner, 2026-12-03: laggy on Invest home, whose marquee holds two flaps per ticker): its cards stand as they were
        if (this.enter === "pop") return;
        // the big number's flap already replays with its board above
        el.querySelectorAll(".zl-flap").forEach((f) => { if (!(this.enter === "tab" && f.closest(".zl-board"))) f.dispatchEvent(new Event("zl-flap-replay")); });
    }

    private openSettings(): void {
        const s = (this.app as unknown as { setting?: { open(): void; openTabById(id: string): void } }).setting;
        if (!s) return;
        s.open();
        s.openTabById(this.plugin.manifest.id);
    }

    // ---- page stack
    push(f: Frame): void {
        this.plugin.debug.note(`push ${this.router.tab}/${f.key}`);
        if (this.router.push(f)) this.move("push", () => this.draw());
    }

    replace(f: Frame): void {
        this.plugin.debug.note(`replace ${this.router.tab}/${f.key}`);
        if (this.router.replace(f)) this.draw();
    }

    back(): void {
        this.plugin.debug.note(`back on ${this.key()}`);
        if (this.router.pop()) this.move("pop", () => this.draw());
    }

    // ---- drawing
    // Synchronous: what is on screen changes in this task (cached page or skeleton); a fresh page follows when needed.
    draw(): void {
        const key = this.key();
        const hit = this.cache.get(key);
        if (hit) this.mount(key, hit, true);
        else this.mountSkeleton(key);
        // Back to a page with old numbers: it is built again once the move is over, not in the middle of it (owner, 2026-12-03)
        if (hit?.stale && this.enter === "pop") this.renderAfterMove(key);
        else if (!hit || hit.stale) void this.render(key);
    }
    private renderAfterMove(key: string): void {
        window.setTimeout(() => {
            if (this.key() !== key || !this.cache.get(key)?.stale) return;   // left again, or drawn meanwhile
            if (this.scrollEl.querySelector(".zl-touching, .zl-qrows.is-reorder")) { this.renderAfterMove(key); return; }   // never under a finger
            void this.render(key);
        }, 340);
    }

    // Data changed (a config or log note): every cached page is out of date; the one on screen is redrawn in place.
    dataChanged(): void {
        this.cache.forEach((e) => { e.stale = true; });
        this.plugin.debug.note(`data changed, redraw ${this.key()}`);
        void this.render(this.key());
    }

    onList(): boolean { return /^invest\/(holdings|watch|zones)$/.test(this.key()); }

    // A background quote moved while its market trades: Invest pages redraw so every total and percent follows (rows stay
    // still, only changed numbers flip); chart and holding pages change in place (their quote listeners)
    // opening: the market just opened (or closed: false) — a normal redraw; true at the open also sweeps the board once
    // (the opening bell); undefined = a price update: the live tick (Design Rules › Motion › Live tick)
    pricesMoved(opening?: boolean): void {
        const k = this.key();
        // only the pages that show live prices (owner, 2026-11-05: nothing under Invest may blink on a tick): home, holdings,
        // watchlist. Chart and holding pages change in place; flows, brokers, trades, journal and rules show no live price
        // (redrawing them every 5 s re-lit their bars). The others are only marked stale for their next visit.
        // a watchlist row being dragged, a finger on Invest home's chart or marquee (zl-touching): no redraw under the finger (the drop saves the order, and that redraws)
        if (this.scrollEl.querySelector(".zl-qrows.is-reorder, .zl-touching")) { this.cache.forEach((e) => { e.stale = true; }); return; }
        if (!/^invest\/(root|holdings|watch|zones)$/.test(k)) { if (k.startsWith("invest")) this.cache.forEach((e) => { e.stale = true; }); return; }
        this.cache.forEach((e) => { e.stale = true; });
        liveTick(opening === undefined);
        void this.render(k, true).finally(() => {
            liveTick(false);
            if (opening && this.key() === k) this.scrollEl.querySelectorAll(".zl-board").forEach((b) => b.dispatchEvent(new Event("zl-replay")));
        });
    }

    // Settings changed: tabs may differ and every page may look different.
    settingsChanged(): void {
        this.setFull();
        this.cache.clear();
        this.buildTabs();
        this.draw();
    }

    // live: a price redraw (no note changed): the page on screen may be patched in place (mount)
    private async render(key: string, live = false): Promise<void> {
        const [tab, ...rest] = key.split("/") as [TabId, ...string[]];
        const frame = this.router.stack(tab).find((f) => f.key === rest.join("/")) ?? { key: "root", title: "" };
        const mine = (this.tokens.get(key) ?? 0) + 1;
        this.tokens.set(key, mine);
        let out: PageOut;
        try {
            const ctx: PageCtx = { app: this.app, plugin: this.plugin, frame, push: (f) => this.push(f), replace: (f) => this.replace(f), pop: () => this.back(),
                redraw: () => { void this.render(this.key()); },
                goTab: (id) => { this.router.popToRoot(); if (id !== this.router.tab) this.tapTab(id); else this.draw(); },
                openNote: (path) => { void this.plugin.openPath(path); },
            };
            // a number pad page ("pad:…", opened by openPad on any tab) is drawn the same way everywhere
            out = frame.key.startsWith("pad:") ? padPage(ctx) : await PAGES[tab].render(ctx);
        } catch (e) {
            this.plugin.debug.error(`render ${key}`, e);
            out = this.errorPage(e, key);
        }
        if (this.tokens.get(key) !== mine) return;   // a newer render of this page started meanwhile: it wins
        const old = this.cache.get(key);
        const entry: Entry = { out, scroll: old?.scroll ?? 0, stale: false };
        this.cache.set(key, entry);
        if (this.key() === key) this.mount(key, entry, false, live);
    }

    private mount(key: string, e: Entry, restoreScroll: boolean, live = false): void {
        const prev = this.cache.get(this.shown);
        if (prev && this.shown !== key && !this.scrollSaved) prev.scroll = this.sc().scrollTop;
        this.scrollSaved = false;
        const same = this.shown === key;
        const keep = this.sc().scrollTop;
        // a redraw of the page on screen (new data, a watchlist add): rows that were already there stay still, only new
        // ones reveal (Design Rules › Motion: nothing re-enters); a row is known by its key (data-k: a ticker row's numbers change
        // with every live price), else its name
        if (same) {
            // a kept row trades zl-in for zl-kept, so the next redraw still finds it (owner, 2026-11-05: Watchlist rows blinked on
            // every second tick and on a sort change: kept rows had lost zl-in and were not matched any more). The class list
            // without those two, plus the key, says which row it is (Design Rules › Motion › Rows).
            const sig = (r: Element) => `${Array.from(r.classList).filter((c) => c !== "zl-in" && c !== "zl-kept").join(" ")}|${(r as HTMLElement).dataset.k ?? r.querySelector(".zl-fig-k")?.textContent ?? r.textContent}`;
            const had = new Set(Array.from(this.scrollEl.querySelectorAll(".zl-in, .zl-kept"), sig));
            if (had.size) e.out.el.querySelectorAll(".zl-in").forEach((r) => { if (had.has(sig(r))) { r.removeClass("zl-in"); r.addClass("zl-kept"); } });
        }
        // the page's key on its element: the open search bar (ui/search.ts) tells a redraw of the same page from a new page
        e.out.el.dataset.page = key;
        e.out.el.toggleClass("zl-invest", this.router.tab === "invest");   // Invest pages: market mode's up / down colours
        // a live price on Holdings or Watchlist (#19): the page on screen takes the new numbers in place, the scroller keeps its
        // content (swapping the page threw a long list back to the top on the phone); a page of another shape is swapped
        const cur = this.scrollEl.firstElementChild;
        if (same && live) this.probeScroll(key);
        if (same && live && !restoreScroll && /^invest\/(holdings|watch|zones)$/.test(key) && cur instanceof HTMLElement && cur !== e.out.el && cur.dataset.page === key) {
            // the page's own classes set after it was mounted (is-short) are not the new page's: leave them out of the match
            const short = cur.hasClass("is-short");
            cur.removeClass("is-short");
            if (morph(cur, e.out.el)) e.out = { ...e.out, el: cur };
            else { cur.toggleClass("is-short", short); this.plugin.debug.note(`live ${key}: swapped (shape changed)`); }
        }
        // a redraw of the page on screen keeps the spacing it was fitted to: fit only tightens, so the new page starting loose
        // would open every gap again while you look (owner, 2026-12-03: nothing moves when data arrives; 0050 moved 10 px)
        if (same && cur instanceof HTMLElement && cur !== e.out.el && cur.dataset.page === key)
            for (const step of ["is-tight", "is-tighter"]) if (cur.hasClass(step)) e.out.el.addClass(step);
        if (this.scrollEl.firstElementChild !== e.out.el) {
            unstand(e.out.el);   // the kept parts (flaps, boards) still on the page leaving come into this one
            this.scrollEl.replaceChildren(e.out.el);
            this.animateIn(e.out.el);
        }
        this.scrollEl.toggleClass("is-fit", e.out.el.hasClass("zl-c-stack"));
        this.appEl.toggleClass("is-still", !!e.out.still);
        this.shown = key;
        // the same page redrawn: write the scroll back only if it moved. Writing the value it already has is a no-op in
        // Chromium, but on the iPhone a list at the very bottom (a fractional top, 1116.8) moved up a little on every live
        // price (D9, owner 2026-12-07: Watchlist TW, only at the bottom, every 5 s)
        const to = same && !restoreScroll ? keep : e.scroll;
        const sc = this.sc();
        if (Math.abs(sc.scrollTop - to) >= 1) sc.scrollTop = to;
        this.topEl.toggleClass("is-scrolled", sc.scrollTop > 36);
        const acts = e.out.actions ?? [];
        this.setBar(e.out.title, acts.filter((a) => !a.dock), e.out.badge);
        this.setFab(e.out.fab, acts.filter((a) => a.dock));
        // fit now when the view has its size: the page move reads the layout next anyway, so both share one layout; in the next
        // frame it laid the page out a second time (the flaps had started), about 40 ms more as the slide began (owner,
        // 2026-11-18: page to sub page felt laggy). Not yet sized (the view opening): the next frame, as before.
        this.fitRO?.disconnect(); this.fitRO = null;
        if (e.out.el.hasClass("zl-c-stack")) {
            if (this.scrollEl.clientHeight > 0) this.fit(e.out.el, key, e.out.trim);
            else window.requestAnimationFrame(() => this.fit(e.out.el, key, e.out.trim));
            // and again when a part grows on the page (a chart switched to W gains its date row: owner, 2026-11-18, 2330 ran 3 px
            // over); fit only ever tightens, so this settles
            const el = e.out.el;
            let q = 0;
            this.fitRO = new ResizeObserver(() => { window.cancelAnimationFrame(q); q = window.requestAnimationFrame(() => { if (el.isConnected && el.scrollHeight > this.scrollEl.clientHeight) this.fit(el, key, e.out.trim); }); });
            for (const c of Array.from(el.children)) this.fitRO.observe(c);
        }
        else {   // Balance: a short list page centres its content in the room under the masthead
            const el = e.out.el;
            el.removeClass("is-short");
            window.requestAnimationFrame(() => { if (el.isConnected && el.scrollHeight < this.scrollEl.clientHeight * 0.7) el.addClass("is-short"); });
        }
        this.watchPin();
        if (!this.firstShown) { this.firstShown = true; this.plugin.debug.note(`first page shown ${key}`); }
    }
    private firstShown = false;

    // D9 (owner, 2026-12-04, again 2026-12-07 after d48841b): on the phone a list at the very bottom moves up a little every
    // 5 s, not seen in desktop Chromium. With the debug log on, a live redraw writes the scroller, the masthead, the dock and
    // the window before and after, then each change in the next 1.5 s (pixels only, no amounts).
    // what scrolls the page on screen: a pinned list page's own scroller (ui/c.ts pinTop, upright), else the view's
    private sc(): HTMLElement {
        const b = this.scrollEl.querySelector<HTMLElement>(":scope > .zl-page > .zl-pin-body");
        return b && b.scrollHeight > 0 && getComputedStyle(b).overflowY !== "visible" ? b : this.scrollEl;
    }
    // a pinned list page (ui/c.ts pinTop) whose rows overflow gets the fixed line at the foot of its scroller (is-pin-over, on the
    // view: a live redraw in place takes the page's classes from the page just built). Decided without the line's own effect
    // (the scroller's bottom padding and the line's 2 px), so it cannot flip back and forth near the edge
    private pinRO: ResizeObserver | null = null;
    private watchPin(): void {
        this.pinRO?.disconnect(); this.pinRO = null;
        const body = () => this.scrollEl.querySelector<HTMLElement>(":scope > .zl-page.is-pinned > .zl-pin-body");
        const b = body();
        if (!b) { this.scrollEl.removeClass("is-pin-over"); return; }
        const set = () => {
            const bb = body();
            if (!bb) return;
            const on = this.scrollEl.hasClass("is-pin-over"), cs = getComputedStyle(bb);
            if (cs.overflowY === "visible") { this.scrollEl.removeClass("is-pin-over"); return; }   // turned: no pinned scroller
            const need = bb.scrollHeight - parseFloat(cs.paddingBottom), room = bb.clientHeight + (on ? 2 : 0);
            this.scrollEl.toggleClass("is-pin-over", need > room + 1);
        };
        this.pinRO = new ResizeObserver(() => set());
        this.pinRO.observe(b);
        for (const c of Array.from(b.children)) this.pinRO.observe(c);
        set();
    }
    private finger = false;
    private lifted = 0;
    private lastTop = 0;
    private redrawAt = 0;
    // the scroller and what sets its room: top (1 decimal), content height, room, the masthead's and the dock's place, the window
    private probeAt(): string {
        const s = this.sc(), tb = this.topEl.getBoundingClientRect(), fb = this.fabEl.getBoundingClientRect();
        return `top ${s.scrollTop.toFixed(1)} h ${s.scrollHeight} room ${s.clientHeight} bar ${Math.round(tb.height)} dock ${Math.round(fb.top)}-${Math.round(fb.bottom)} win ${window.innerHeight}/${Math.round(window.visualViewport?.height ?? 0)}`;
    }
    private probeScroll(key: string): void {
        this.redrawAt = performance.now();
        if (!this.plugin.settings.debugLog) return;
        const at = () => this.probeAt();
        const t0 = performance.now(), out = [`live ${key} before: ${at()}`];
        queueMicrotask(() => out.push(`after mount: ${at()}`));
        let last = "";
        const step = () => {
            const now = at();
            if (now !== last) { out.push(`+${Math.round(performance.now() - t0)}ms ${now}`); last = now; }
            if (performance.now() - t0 < 1500) window.requestAnimationFrame(step);
            else this.plugin.debug.note(out.join(" | "));
        };
        window.requestAnimationFrame(step);
    }

    // A one-screen page must never scroll (Design Rules, Room). Phones differ by a few px, so after it is drawn: if it is taller
    // than the room, tighten its spacing one step at a time (gaps, then row padding) until it fits; only past the last step does
    // it scroll. The step is kept on the page, so a redraw starts from it.
    private fit(el: HTMLElement, key: string, trim?: () => boolean): void {
        const s = this.scrollEl;
        if (!el.isConnected) return;
        const over = () => el.scrollHeight - s.clientHeight;
        for (const step of ["", "is-tight", "is-tighter"]) {
            if (step) el.addClass(step);
            if (over() <= 0) break;
        }
        // still too tall at the tightest: the page drops items it can do without (e.g. holdings past the first few)
        for (let i = 0; i < 20 && over() > 0 && trim?.(); i++) { /* drop one more */ }
        s.toggleClass("is-fit", over() <= 0);   // fits: no scrolling at all; still over: it may scroll rather than cut rows
        s.scrollTop = 0;
        this.plugin.debug.note(`fit ${key}: content ${el.scrollHeight} / room ${s.clientHeight}${el.hasClass("is-tighter") ? " (tighter)" : el.hasClass("is-tight") ? " (tight)" : ""}`);
    }

    private mountSkeleton(key: string): void {
        const prev = this.cache.get(this.shown);
        if (prev && this.shown !== key && !this.scrollSaved) prev.scroll = this.sc().scrollTop;
        this.scrollSaved = false;
        const f = this.router.top();
        const def = PAGES[this.router.tab];
        const title = f.key === "root" ? t(def.label) : f.title;
        this.scrollEl.replaceChildren(skeleton(title));
        this.shown = key;
        this.scrollEl.scrollTop = 0;
        this.topEl.removeClass("is-scrolled");
        this.setBar(title, []);
        // the bottom bar keeps its buttons until the page is there (a few ms), then swaps them in one frame
    }

    // the bottom bar: Back on deeper pages (to the page below), the page's action beside it
    private setFab(a: Action | undefined, side: Action[] = []): void {
        const depth = this.router.depth(), st = this.router.stack();
        const below = depth > 1 ? st[st.length - 2] : depth === 1 ? { key: "root", title: "" } : undefined;
        const to = below ? (below.key === "root" ? t(PAGES[this.router.tab].label) : below.title) : "";
        dock(this.fabEl, {
            back: depth > 0 ? { to: `${t("back")} · ${to}`, onTap: () => this.back() } : undefined,
            act: a ? { text: a.text ?? a.label, label: a.label, hint: a.hint, loud: a.loud, onTap: () => { this.plugin.debug.note(`dock ${a.label}`); a.onTap(); } } : undefined,
            side: side.map((s) => ({ icon: s.icon ?? "coin", label: s.label, onTap: () => { this.plugin.debug.note(`dock ${s.label}`); s.onTap(); } })),
        });
        this.appEl.toggleClass("has-fab", this.fabEl.hasClass("is-on"));
        window.requestAnimationFrame(() => this.placeDock());
    }

    // the left column's edges, measured (its width depends on the page, the notch side and the rail)
    private placeDock(): void {
        // the page's top, else (a page without one) its first group, which then takes the left column
        // where the app starts on the screen: a turned phone pads only the notch space the app does not already start past
        const a = this.appEl.getBoundingClientRect();
        this.appEl.style.setProperty("--zl-app-x", `${Math.max(0, Math.round(a.left))}px`);
        const col = this.scrollEl.querySelector<HTMLElement>(".zl-page > .zl-c-top") ?? this.scrollEl.querySelector<HTMLElement>(".zl-page.zl-c-list > .zl-title-row + .zl-c-group");
        if (!col) return;
        const r = col.getBoundingClientRect();
        if (!r.width) return;
        this.appEl.style.setProperty("--zl-dock-x", `${Math.round(r.left - a.left)}px`);
        this.appEl.style.setProperty("--zl-dock-w", `${Math.round(r.width)}px`);
    }

    private setBar(title: string, actions: Action[], badge?: PageOut["badge"]): void {
        titleText(this.topTitleEl, title);
        // a new badge each time: its dot blinks once per redraw (a live update)
        if (badge) h(this.topTitleEl, "span", "zl-live" + (badge.live ? " is-on" : ""), badge.text);
        this.topEl.toggleClass("has-back", this.router.depth() > 0);
        // redesign C: the masthead is always there (title, Back on deeper pages, the page's actions, the gear on first pages)
        const first = this.router.depth() === 0;
        this.appEl.addClass("has-bar");
        this.topEl.toggleClass("is-first", first);
        const fill = (host: HTMLElement) => {
            host.empty();
            for (const a of actions) {
                const b = h(host, "button", `zl-btn${a.text && !a.icon ? " is-text" : ""}${a.cls ? ` ${a.cls}` : ""}`);
                b.setAttribute("aria-label", a.label);
                if (a.pressed !== undefined) b.setAttribute("aria-pressed", String(a.pressed));
                if (a.icon) { if (hasSprite(a.icon)) sprite(b, a.icon); else icon(b, a.icon); }
                if (a.text) h(b, "span", "", a.text);
                if (a.count) h(b, "span", "zl-btn-n", String(Math.min(99, a.count)));
                b.addEventListener("click", (ev) => { ev.preventDefault(); this.plugin.debug.note(`action ${a.label}`); a.onTap(); });
            }
            if (first && this.router.tab === "log") {   // settings only on Log's first page (owner, 2026-11-03)
                const g = h(host, "button", "zl-btn zl-gear");
                g.setAttribute("aria-label", t("settings"));
                sprite(g, "settings");
                g.addEventListener("click", (ev) => { ev.preventDefault(); this.openSettings(); });
            }
        };
        fill(this.actsEl);
    }

    private errorPage(e: unknown, key: string): PageOut {
        const el = h(null, "div", "zl-page");
        const box = h(el, "div", "zl-empty");
        icon(box, "alert-triangle", "zl-empty-ic");
        h(box, "div", "zl-empty-t", t("pageFailed"));
        h(box, "div", "zl-empty-s", String(e instanceof Error ? e.message : e).slice(0, 200));
        const retry = h(box, "button", "zl-btn", t("retry"));
        retry.addEventListener("click", () => { void this.render(key); });
        return { title: t("pageFailed"), el };
    }
}
