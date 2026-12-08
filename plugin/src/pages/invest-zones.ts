// Zones (#28, Vellum screens "Zones" and "Zones folded", owner picked 2026-12-03): every followed ticker against its batch prices
// and cap. A C list: one card per planned ticker (a tap on its head opens it in place), then the ETFs and the ones with no
// zone. The plan is the notes page's (Invest/<ticker>.md `plan`, calc/zones.ts); working it out stays outside the app.
import { isTwEtf, journalPath, toP } from "../calc/invest";
import { isTwSym } from "../calc/quotes";
import { readThesis } from "../calc/thesis";
import { fromNow, ladder, multiple, readZone, sortZones, Zone, zoneOf, ZonePlan, ZoneSort, zoneState } from "../calc/zones";
import { t } from "../i18n";
import { h, page } from "../ui";
import { figures, pinTop, sec, segment } from "../ui/c";
import { tick } from "../ui/haptic";
import { sprite } from "../ui/pixel";
import type { PageOut } from "./index";
import { alignChg, chgEl, chgOf, lastOf, openKey, pctS, qty, todayOf, X } from "./invest-shared";
import { editBatchPlan, planPrice } from "./invest-notes";
import { themesOf } from "./invest-plan";
import { themeOf } from "../calc/caps";
import { dragRow } from "./invest-watch";

type Tab = "sat" | "tw" | "us";
interface Prefs { tab: Tab; sort: ZoneSort; order: string[]; open: Record<string, boolean> }
const KEY = "ledgerline-zones";
let PREFS: Prefs | null = null;
let ORDER = false;   // the drag handles are out (this visit only)
const RULES = new Set<string>();   // folded texts that are open: kept here, so a price update does not close them
let HOW = false;
// the tab drawn last: a switch (SATELLITE / TW / US) swaps the lists at once, its rows drawn as kept, not revealed (Rules -
// Motion: a switch that swaps the list shows the other rows at once; owner, 2026-12-07: VOO and QQQ blinked in on US)
let SHOWN_TAB: Tab | null = null;
const prefs = (x: X): Prefs => {
    if (!PREFS) {
        const p = (x.ctx.app.loadLocalStorage(KEY) ?? {}) as Partial<Prefs>;
        PREFS = { tab: p.tab === "tw" || p.tab === "us" ? p.tab : "sat", sort: p.sort === "near" || p.sort === "today" || p.sort === "az" ? p.sort : "mine", order: Array.isArray(p.order) ? p.order : [], open: p.open ?? {} };
    }
    return PREFS;
};
const keep = (x: X) => x.ctx.app.saveLocalStorage(KEY, PREFS);

const MON = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
type Buy = { p: number; date: string; shares: number; n: number; el: HTMLElement; x: number };
function buyHold(ld: HTMLElement, area: HTMLElement[], an: HTMLElement, anT: HTMLElement, anS: HTMLElement, buys: Buy[], nb: number, last: number | null): void {
    let timer = 0, start: { x: number; y: number } | null = null, on: Buy | null = null, was: { t: string; s: string; at: boolean } | null = null;
    const near = (cx: number): Buy => {
        const r = ld.getBoundingClientRect(), v = ((cx - r.left) / Math.max(1, r.width)) * 100;
        return buys.reduce((a, q) => (Math.abs(q.x - v) < Math.abs(a.x - v) ? q : a));
    };
    const show = (q: Buy) => {
        if (q === on) return;
        on?.el.removeClass("is-on"); on = q; q.el.addClass("is-on");
        const [, mm, dd] = q.date.split("-");
        anT.setText(t("znBuyAt", { b: q.n <= nb ? `B${q.n}` : `#${q.n}`, n: qty(q.shares), p: planPrice(q.p) }));
        anS.setText(`${MON[Number(mm) - 1] ?? ""} ${Number(dd)}${last ? ` \u00b7 ${one(((last - q.p) / q.p) * 100)}` : ""}`);
        tick();
    };
    const end = () => {
        window.clearTimeout(timer); start = null;
        if (!was) return;
        on?.el.removeClass("is-on"); on = null;
        anT.setText(was.t); anS.setText(was.s); an.toggleClass("is-at", was.at); an.removeClass("is-buy"); ld.removeClass("is-held"); was = null;
    };
    // the hold can start on the bar or on the prices under it (you, 2026-12-08: the bar alone was too small to hit)
    const on2 = (k: string, f: (e: PointerEvent) => void) => area.forEach((a) => a.addEventListener(k, f as EventListener));
    on2("pointerdown", (e) => {
        if (e.button > 0) return;
        const tgt = e.currentTarget as HTMLElement;
        start = { x: e.clientX, y: e.clientY };
        const id = e.pointerId;
        window.clearTimeout(timer);
        timer = window.setTimeout(() => {
            if (!start) return;
            was = { t: anT.getText(), s: anS.getText(), at: an.hasClass("is-at") };
            an.removeClass("is-at"); an.addClass("is-buy"); ld.addClass("is-held");
            try { tgt.setPointerCapture(id); } catch { /* the finger is already gone */ }
            show(near(start.x));
        }, 350);
    });
    on2("pointermove", (e) => {
        if (was) { show(near(e.clientX)); return; }
        if (start && Math.hypot(e.clientX - start.x, e.clientY - start.y) > 12) { window.clearTimeout(timer); start = null; }   // a scroll, not a hold
    });
    for (const k of ["pointerup", "pointercancel", "lostpointercapture"]) on2(k, end);
    for (const a of area) {
        a.addEventListener("touchmove", (e) => { if (was) e.preventDefault(); }, { passive: false });   // held: the page does not scroll
        // Obsidian mobile turns a still 0.8 s touch into a contextmenu event and buzzes (vibrate 200) when it is cancelled:
        // the second tick you felt while holding (2026-12-08). Its listener is on the window: the touch stops here. Passive,
        // so a swipe still scrolls.
        a.addEventListener("touchstart", (e) => e.stopPropagation(), { passive: true });
        a.addEventListener("contextmenu", (e) => e.preventDefault());
    }
}

const one = (n: number): string => `${n > 0 ? "+" : n < 0 ? "−" : ""}${Math.abs(n).toFixed(1)}%`;
const tagOf = (z: Zone): string => (z.kind === "batch" ? t("znBatch", { n: z.n }) : t(z.kind === "under" ? "znUnder" : z.kind === "over" ? "znOver" : z.kind === "wait" ? "znWait" : "znNoPrice")).toUpperCase();

interface Row { tk: string; z: ZonePlan; last: number | null; zone: Zone }

const card = (x: X, parent: HTMLElement, r: Row): HTMLElement => {
    const { tk, z, last, zone } = r, P = prefs(x), p = x.P.positions.find((q) => q.ticker === tk);
    const c = h(parent, "div", "zl-zn" + (P.open[tk] ? " is-open" : "") + (RULES.has(tk) ? " is-rules" : ""));
    c.dataset.k = tk;
    const hd = h(c, "div", "zl-zn-h");
    sprite(hd, "grip", "zl-px zl-zn-grip");
    const b = h(hd, "button", "zl-zn-hb");
    b.setAttribute("aria-expanded", String(!!P.open[tk]));
    // two lines: ticker and name | price; the tag and the multiple | today's change on the small split-flap
    const l1 = h(b, "span", "zl-zn-l");
    h(l1, "span", "zl-zn-tk", tk);
    h(l1, "span", "zl-zn-nm", x.ctx.plugin.search.nameOf(tk) || p?.name || " ");
    h(l1, "span", "zl-zn-px", lastOf(x, tk));
    const l2 = h(b, "span", "zl-zn-l");
    h(l2, "span", `zl-zn-tag is-${zone.kind}`, tagOf(zone));
    if (z.draft) h(l2, "span", "zl-zn-tag is-draft", t("znDraft").toUpperCase());
    // #31: a themed ticker's cap is the theme's; its tag is in the open card, not on this line (owner, 2026-12-07: with
    // DRAFT and a theme, 2382's line ran 37 px past the card and cut TODAY off)
    const tm = themeOf(themesOf(x), tk);
    const m = multiple(z, last);
    h(l2, "span", "zl-zn-m", m === null ? " " : `${m.toFixed(1)}x`);
    h(l2, "span", "zl-zn-pm");
    chgEl(x, l2, chgOf(x, tk), "zl-zn-c", `zones|${tk}`);
    b.addEventListener("click", (e) => {
        e.preventDefault();
        if (c.closest(".is-order")) return;
        P.open[tk] = !c.hasClass("is-open");
        c.toggleClass("is-open", P.open[tk]);
        b.setAttribute("aria-expanded", String(P.open[tk]));
        c.closest(".zl-page")?.dispatchEvent(new Event("zl-zn-fold"));
        keep(x);
    });

    const bd = h(c, "div", "zl-zn-b");
    // the answer first: how far the next batch is, and how many are bought (the n-th buy fills batch n, as on NOTES)
    const buys = (p?.trades ?? []).filter((tr) => tr.type === "BUY").sort((a, q) => a.date.localeCompare(q.date) || a.index - q.index).map((tr) => ({ p: tr.p, date: tr.date, shares: tr.shares }));
    const s = zoneState(z, buys, last), nx = s.next, at = !!nx && !!last && last <= nx.at;
    const an = h(bd, "div", "zl-zn-a" + (at ? " is-at" : ""));
    const anT = h(an, "span", "zl-zn-at", !nx ? t("znAll") : !last ? t("znNoPrice") : at ? t("znAt", { n: nx.n }) : t("znAway", { n: nx.n, p: `${Math.abs(nx.away ?? 0).toFixed(1)}%` }));
    const anS = h(an, "span", "zl-zn-as", t("znBought", { n: s.bought, of: s.rows.length }));

    // the ladder: B3 loud, lighter up to batch 1, grey under the cap, fainter above it (owner, 2026-12-04: no dots for the last closes, they read as noise)
    const held = !!p && p.shares > 0;
    const L = ladder(z, last, held ? p.avgP : null), ld = h(bd, "div", "zl-zn-ld");
    const put = (cls: string, left: number, text?: string) => { const e = h(ld, "span", cls, text); e.style.left = `${left}%`; return e; };
    for (const g of L.segs) { const e = put(`zl-zn-sg is-${g.k}${g.n ? ` is-${z.batches.length - g.n}` : ""}`, g.from); e.style.width = `${Math.round((g.to - g.from) * 10) / 10}%`; }
    const far = L.cost !== null && (L.now === null || Math.abs(L.cost - L.now) > 30);
    put("zl-zn-cl" + (L.cost === null ? " is-off" : ""), L.cost ?? 0);
    const ct = put("zl-zn-t is-cost" + (far ? "" : " is-off"), L.cost ?? 0); h(ct, "small", "", t("znCost").toUpperCase()); h(ct, "span", "", held ? planPrice(p.avgP) : "");
    put("zl-zn-nl" + (L.now === null ? " is-off" : ""), L.now ?? 0);
    const nt = put("zl-zn-t is-now" + (L.now === null ? " is-off" : ""), L.now ?? 0); h(nt, "small", "", t("znNow").toUpperCase()); h(nt, "b", "", last ? planPrice(last) : "-");
    for (const k of ["B3", "B2", "B1", "CAP"]) { const q = L.keys.find((v) => v.k === k); put("zl-zn-k" + (q ? "" : " is-off"), q?.at ?? 0, k); }
    // the buys (Vellum "Zones · option buys hold", picked 2026-12-07): a thin dashed line at each buy's price; held 0.35 s,
    // the buy nearest the finger turns loud and the answer line above reads it out (B1 · 10 @ 1,290 · OCT 15 · +7.4%), where the
    // thumb does not cover it; a drag snaps from buy to buy with a tick, letting go puts the answer back. No buys, no hold.
    const bl = buys.map((q, i) => ({ ...q, n: i + 1, el: put("zl-zn-bl", L.pos(q.p)), x: L.pos(q.p) }));

    // each price once: its multiple, how far it is and its state
    const g = h(bd, "div", "zl-zn-cols");
    const col = (k: string, v: number, st: string, cls = "") => {
        const e = h(g, "div", "zl-zn-col" + cls), mm = multiple(z, v), d = fromNow(v, last);
        h(e, "span", "zl-zn-ck", k); h(e, "span", "zl-zn-cv", planPrice(v));
        h(e, "span", "zl-zn-cm", `${mm === null ? "" : `${mm.toFixed(1)}x `}${d === null ? "-" : one(d)}`);
        h(e, "span", "zl-zn-cs", st.toUpperCase());
    };
    [...s.rows].reverse().forEach((q) => col(`B${q.n}`, q.at, q.bought ? t("znGot", { p: planPrice(q.bought.p) }) : q === nx ? t("znNext") : t("znWaiting"), (last && last <= q.at ? " is-hit" : "") + (q.bought ? " is-got" : q === nx ? " is-next" : "")));
    if (z.cap) col("CAP", z.cap, t("znLimit"));
    if (bl.length) buyHold(ld, [ld, g], an, anT, anS, bl, z.batches.length, last);

    if (tm) {   // the theme: its tag, and the tickers it shares one cap with
        const e = h(bd, "div", "zl-zn-th"), others = tm.tickers.filter((q) => q !== tk.toUpperCase());
        h(e, "span", "zl-zn-tag is-theme", tm.name.toUpperCase());
        h(e, "span", "", others.length ? t("znThemeWith", { tks: others.join(" \u00b7 ") }) : t("znThemeOne"));
    }
    if (held) {
        const rp = p.price !== null && p.cost > 0 ? (p.pl / p.cost) * 100 : null, e = h(bd, "div", "zl-zn-hold");
        h(e, "span", "", t("znHold", { n: qty(p.shares), c: planPrice(p.avgP) }));
        h(e, "b", rp === null ? "" : rp < 0 ? "is-hot" : "is-up", rp === null ? "-" : pctS(rp));
    }
    // EDIT PLAN: the batch plan's sheet, right here (owner, 2026-12-04, Vellum "Zones · option edit on the card")
    const ep = h(bd, "button", "zl-zn-rb zl-zn-edit", t("znEditPlan").toUpperCase());
    sprite(ep, "back", "zl-px zl-zn-go");
    ep.addEventListener("click", (e) => { e.preventDefault(); editBatchPlan(x, tk); });
    if (z.next) { const e = h(bd, "div", "zl-zn-next"); h(e, "span", "", t("znNext").toUpperCase()); h(e, "span", "", z.next); }
    // the basis and the sell rule (the thesis's), folded; NOTES › to change them
    const rb = h(bd, "button", "zl-zn-rb", t("znRules").toUpperCase());
    sprite(rb, "back", "zl-px zl-zn-go");
    const rl = h(bd, "div", "zl-zn-rl"), th = readThesis(x.ctx.plugin.store.fm(journalPath(tk)));
    h(rl, "p", "", z.basis ? t("znBasis", { l: z.basis.label, v: planPrice(z.basis.value), s: z.basis.note ? `, ${z.basis.note}` : "" }) : t("znNoBasis"));
    if (z.median) h(rl, "p", "", t("znMedian", { m: z.median.toFixed(1) }));
    h(rl, "p", "", th?.sell ? t("znSell", { s: th.sell }) : t("znNoSell"));
    const nb = h(rl, "button", "zl-zn-rb", t("nTitle").toUpperCase());
    sprite(nb, "back", "zl-px zl-zn-go");
    nb.addEventListener("click", (e) => { e.preventDefault(); x.ctx.push({ key: "notes:" + tk, title: t("nTitle") }); });
    rb.addEventListener("click", (e) => { e.preventDefault(); if (!RULES.delete(tk)) RULES.add(tk); c.toggleClass("is-rules", RULES.has(tk)); });
    return c;
};

export const zonesPage = (x: X): PageOut => {
    const { ctx, P } = x, { prices: pr, search, store } = ctx.plugin, pf = prefs(x);
    const title = t("znTitle"), el = page(title);
    el.addClass("zl-c-list");
    const held = P.positions.filter((p) => p.shares > 0), all = [...new Set([...held.map((p) => p.ticker), ...P.watch])];
    const isEtf = (tk: string) => { const c = held.find((p) => p.ticker === tk)?.category; return c === "etf" || c === "bond" || (isTwSym(pr.symbol(tk)) ? isTwEtf(tk) : search.isEtf(tk)); };
    const lastP = (tk: string) => { const v = pr.price(tk); return v ? toP(v) : null; };
    pr.refresh(all.map((tk) => pr.symbol(tk)));
    const sat = new Set(held.filter((p) => !isEtf(p.ticker)).map((p) => p.ticker));   // SATELLITE: the single stocks held; TW / US: the rest
    const rows = new Map<string, Row>();
    for (const tk of all) { const z = isEtf(tk) ? null : readZone(store.fm(journalPath(tk))); if (z) { const last = lastP(tk); rows.set(tk, { tk, z, last, zone: zoneOf(z, last) }); } }

    // the page's top: the counts over every ticker, the tabs, the sort, FOLD ALL and ORDER
    const top = h(el, "div", "zl-c-group zl-c-top zl-wtop zl-zn-top");
    const R = [...rows.values()], cn = h(top, "div", "zl-zn-n");
    const count = (n: number, k: string, cls = "") => { h(cn, "b", cls, String(n)); h(cn, "span", "", k.toUpperCase()); };
    count(R.filter((r) => r.zone.kind === "batch").length, t("znNAt"), "is-hot");
    count(R.filter((r) => r.zone.kind === "over").length, t("znNOver"));
    count(all.filter((tk) => !rows.has(tk) && !isEtf(tk)).length, t("znNNone"));
    const when = Math.max(0, ...all.map((tk) => { const q = pr.get(tk); return q ? q.asOf ?? q.time : 0; })), d = new Date(when), p2 = (n: number) => String(n).padStart(2, "0");
    h(cn, "span", "zl-zn-when", when ? `${p2(d.getMonth() + 1)}-${p2(d.getDate())} ${p2(d.getHours())}:${p2(d.getMinutes())}` : " ");
    segment(top, ([["sat", t("znSat")], ["tw", t("iMktTw")], ["us", t("iMktUs")]] as [Tab, string][]).map(([k, l]): [Tab, string] => [k, l.toUpperCase()]), pf.tab, (k) => { if (pf.tab === k) return; pf.tab = k; keep(x); ctx.redraw(); }, { wide: true });
    const tools = h(top, "div", "zl-zn-tools");
    segment(tools, ([["mine", t("znMine")], ["near", t("znNear")], ["today", t("chgToday")], ["az", "A–Z"]] as [ZoneSort, string][]).map(([k, l]): [ZoneSort, string] => [k, l.toUpperCase()]), pf.sort, (k) => { pf.sort = k; if (k !== "mine") ORDER = false; keep(x); ctx.redraw(); });
    const acts = h(tools, "div", "zl-fmode"), fold = h(acts, "button", "zl-fmode-b"), ord = h(acts, "button", "zl-fmode-b", t("znOrder").toUpperCase());

    const mine = all.filter((tk) => (pf.tab === "sat" ? sat.has(tk) : !sat.has(tk) && isTwSym(pr.symbol(tk)) === (pf.tab === "tw")));
    const near = (tk: string) => { const r = rows.get(tk); return r?.last ? r.last / r.z.batches[0] : null; };
    const cards = sortZones(mine.filter((tk) => rows.has(tk)), pf.sort, { order: pf.order, near, today: (tk) => todayOf(pr, tk)?.pct ?? null });
    const box = h(el, "div", "zl-c-group zl-qrows zl-zns"), els = cards.map((tk) => card(x, box, rows.get(tk) as Row));
    alignChg(x, box);
    els.forEach((c) => dragRow(box, c, c.querySelector(".zl-zn-grip") as HTMLElement, els, () => {
        const now = els.map((e) => e.dataset.k ?? "");
        pf.order = [...now, ...pf.order.filter((tk) => !now.includes(tk))];
        keep(x);
    }));
    const anyOpen = () => cards.some((tk) => pf.open[tk]);
    const sync = () => {
        fold.setText(t(anyOpen() || !cards.length ? "znFold" : "znOpen").toUpperCase());
        ord.toggleClass("is-on", ORDER); ord.toggleClass("is-dim", pf.sort !== "mine" || cards.length < 2); ord.setAttribute("aria-pressed", String(ORDER));
        box.toggleClass("is-order", ORDER);
    };
    sync();
    el.addEventListener("zl-zn-fold", sync);
    fold.addEventListener("click", (e) => { e.preventDefault(); const o = !anyOpen(); cards.forEach((tk) => { pf.open[tk] = o; }); els.forEach((c) => { c.toggleClass("is-open", o); c.querySelector(".zl-zn-hb")?.setAttribute("aria-expanded", String(o)); }); keep(x); sync(); });
    ord.addEventListener("click", (e) => { e.preventDefault(); if (pf.sort !== "mine" || cards.length < 2) return; ORDER = !ORDER; sync(); });
    if (!cards.length) figures(box, [{ k: t("znEmpty"), s: t("znEmptyS"), v: "-", dim: true }]);

    const list = (head: string, tks: string[], s: string, key: (tk: string) => { key: string; title: string }, tap?: (tk: string) => void) => {
        if (!tks.length) return;
        const g = h(el, "div", "zl-c-group");
        sec(g, `${head} · ${tks.length}`.toUpperCase());
        figures(g, tks.map((tk) => ({ icon: "eye", k: tk, s: [search.nameOf(tk), s].filter(Boolean).join(" \u00b7 "), v: lastOf(x, tk), onTap: () => (tap ? tap(tk) : ctx.push(key(tk))) })));
    };
    list(t("znEtfs"), mine.filter(isEtf), t("znEtfsS"), (tk) => openKey(x, tk));
    list(t("znNone"), mine.filter((tk) => !rows.has(tk) && !isEtf(tk)), t("znNoneS"), (tk) => ({ key: "", title: tk }), (tk) => editBatchPlan(x, tk));
    const how = h(el, "div", "zl-c-group"), hb = h(how, "button", "zl-zn-rb", t("znHow").toUpperCase());
    sprite(hb, "back", "zl-px zl-zn-go");
    const ht = h(how, "div", "zl-field-note zl-zn-how" + (HOW ? " is-on" : ""), t("znHowS"));
    hb.addEventListener("click", (e) => { e.preventDefault(); HOW = !HOW; ht.toggleClass("is-on", HOW); });
    if (SHOWN_TAB !== null && SHOWN_TAB !== pf.tab) el.querySelectorAll(".zl-in").forEach((r) => { r.removeClass("zl-in"); r.addClass("zl-kept"); });
    SHOWN_TAB = pf.tab;
    pinTop(el, top);
    return { title, el };
};
