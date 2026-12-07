// PLAN (owner, 2026-12-04, Vellum "Plan · hub", "Theses", "Caps", "Score"): what to buy and why, one tap from Invest home.
// The hub: what needs you today, then four square cards (ZONES, THESES, MIX, RULES), each with its answer, two short lines
// and a small picture; a tap opens its page. THESES lists every followed single stock's thesis (#30, #33), CAPS the
// single-stock cap and the themes that share one (#31), SCORE every single-stock trade against the same money in 0050 (#32).
import { Component, MarkdownRenderer, TFile } from "obsidian";
import { FILES } from "../data/store";
import { isTwEtf, journalPath, toP } from "../calc/invest";
import { investBuckets } from "../calc/log";
import { isTwSym } from "../calc/quotes";
import { checkState, daysBetween, readThesis, Thesis } from "../calc/thesis";
import { readZone, zoneOf } from "../calc/zones";
import { readThemes, Theme, themeCap, themeOf, themeRow, ThemeRow } from "../calc/caps";
import { closeOn, replay, Score, ScoreTrade, total } from "../calc/score";
import { num, shortDate, today } from "../format";
import { t } from "../i18n";
import { h, page } from "../ui";
import { bline, budgetBar, figures, Fig, gridOf, sec, summary } from "../ui/c";
import { sprite } from "../ui/pixel";
import type { PageOut } from "./index";
import { MINUS, PLAN_KEY, pctS, signed, warnText, X } from "./invest-shared";
import { BENCH, thesisCard, vs0050 } from "./invest-thesis";
import { planPrice } from "./invest-notes";

// ---------- what the PLAN pages share ----------
// the single stocks followed: held, then watched (ETFs and bonds have no thesis or zone)
export const singles = (x: X): string[] => {
    const pr = x.ctx.plugin.prices, held = x.P.positions.filter((p) => p.shares > 0);
    const etf = (tk: string) => { const c = held.find((p) => p.ticker === tk)?.category; return c === "etf" || c === "bond" || (isTwSym(pr.symbol(tk)) ? isTwEtf(tk) : x.ctx.plugin.search.isEtf(tk)); };
    return [...new Set([...held.map((p) => p.ticker), ...x.P.watch])].filter((tk) => !etf(tk));
};
const fmOf = (x: X, tk: string) => x.ctx.plugin.store.fm(journalPath(tk));
const lastP = (x: X, tk: string): number | null => { const v = x.ctx.plugin.prices.price(tk); return v ? toP(v) : null; };
const buysOf = (x: X, tk: string) => (x.P.positions.find((q) => q.ticker === tk)?.trades ?? []).filter((tr) => tr.type === "BUY");

export const themesOf = (x: X): Theme[] => readThemes(x.ctx.plugin.store.fm(x.ctx.plugin.store.path(FILES.invest)));
export const themeRows = (x: X): ThemeRow[] => {
    const bucket = x.capBase.cash + x.capBase.cost;
    return themesOf(x).map((th) => themeRow(th, themeCap(th, bucket, x.cap), (tk) => x.P.positions.find((p) => p.ticker === tk && p.shares > 0)?.cost ?? 0, (tk) => {
        const z = readZone(fmOf(x, tk));
        return z ? { batches: z.batches, bought: buysOf(x, tk).length } : null;
    }));
};

// a broken rule with what to do about it; the "no reason" ones are one row
export interface Broken { k: string; s: string; v: string; icon: string; onTap?: () => void }
export const brokenRules = (x: X): Broken[] => {
    const { ctx } = x, out: Broken[] = [];
    for (const w of x.warns.filter((q) => q.rule === "cap")) out.push({ k: warnText(w), s: t("ruDoCap"), v: `+${num(w.over)}`, icon: "invest", onTap: () => ctx.push({ key: "asset:" + w.key, title: w.key }) });
    for (const r of themeRows(x).filter((q) => q.room < 0)) out.push({ k: t("ruTheme", { th: r.name, n: num(-r.room) }), s: t("ruDoTheme", { tks: r.tickers.join(", ") }), v: `+${num(-r.room)}`, icon: "percent", onTap: () => ctx.push({ key: "caps", title: t("cpTitle") }) });
    for (const w of x.warns.filter((q) => q.rule === "mix")) out.push({ k: warnText(w), s: t(w.over > 0 ? "ruDoMixOver" : "ruDoMixUnder"), v: `${w.over > 0 ? "+" : MINUS}${Math.abs(w.over)}%`, icon: "percent", onTap: () => ctx.push({ key: "mix", title: t("iMixT") }) });
    const why = x.warns.filter((q) => q.rule === "reason");
    if (why.length) out.push({ k: t("ruReason", { n: why.length }), s: why.map((w) => w.key).slice(0, 4).join(", ") + (why.length > 4 ? " …" : ""), v: t("ruWrite").toUpperCase(), icon: "list", onTap: () => ctx.push({ key: "theses", title: t("thsTitle") }) });
    return out;
};

// the theses of the followed single stocks: the check due first, then by check day; none written at the foot
interface ThRow { tk: string; th: Thesis | null; st: ReturnType<typeof checkState> }
const thesisRows = (x: X): ThRow[] => {
    const day = today(), rank = { due: 0, soon: 1, later: 2, none: 3 } as const;
    return singles(x).map((tk) => { const th = readThesis(fmOf(x, tk)); return { tk, th, st: th ? checkState(th.check, day) : "none" as const }; })
        .sort((a, b) => (a.th ? 0 : 1) - (b.th ? 0 : 1) || rank[a.st] - rank[b.st] || (a.th?.check || "9").localeCompare(b.th?.check || "9") || a.tk.localeCompare(b.tk));
};

// this month's buying: what is still to buy, per bucket
const monthBuy = (x: X) => {
    const { store } = x.ctx.plugin, d = new Date(), mk = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    const { plan, month } = store.monthData(d.getFullYear(), d.getMonth());
    const amt = Number(month?.[PLAN_KEY] ?? plan[PLAN_KEY]) || 0;
    const bs = investBuckets(store.fm(store.path(FILES.invest)), amt, mk, x.fx, x.cur);
    return { amt, bs, left: bs ? bs.reduce((s, b) => s + Math.max(0, b.target - b.bought), 0) : null };
};

// a small picture: one cell per item, its tone (loud / ink / dim)
const cells = (parent: HTMLElement, tones: ("hot" | "on" | "off")[]): void => {
    const r = h(parent, "div", "zl-pl-cells");
    for (const k of tones.slice(0, 12)) h(r, "i", `is-${k}`);
};
// a small bar: how full, the mark where it should stop
const meter = (parent: HTMLElement, pct: number, hot: boolean, mark?: number): void => {
    const r = h(parent, "div", "zl-pl-meter" + (hot ? " is-hot" : ""));
    h(r, "i").style.width = `${Math.max(0, Math.min(100, pct))}%`;
    if (mark !== undefined) h(r, "b").style.left = `${Math.max(0, Math.min(100, mark))}%`;
};

// ---------- the hub ----------
export const planPage = (x: X): PageOut => {
    const { ctx } = x, title = t("plTitle"), el = page(title);
    el.addClass("zl-c-stack", "zl-pl");
    // ZONES: the planned tickers at a batch price now
    const zs = singles(x).map((tk) => { const z = readZone(fmOf(x, tk)); return z ? { tk, zone: zoneOf(z, lastP(x, tk)) } : null; }).filter((q): q is { tk: string; zone: ReturnType<typeof zoneOf> } => !!q);
    const at = zs.filter((q) => q.zone.kind === "batch");
    // THESES: the checks due within 7 days, the theses not written (no thesis, or no EXPECT)
    const ths = thesisRows(x), due = ths.filter((q) => q.st === "due" || q.st === "soon"), missing = ths.filter((q) => !q.th || !q.th.expect);
    // MIX and RULES
    const mb = monthBuy(x), broken = brokenRules(x);
    const drift = [...x.P.buckets].sort((a, b) => Math.abs(b.drift) - Math.abs(a.drift))[0];

    // what needs you today: one line each, the count beside the head
    const needs: string[] = [];
    if (at.length) needs.push(t("plNeedZones", { tks: at.map((q) => q.tk).join(t("plAnd")), n: Math.min(...at.map((q) => q.zone.n)) }));
    for (const q of due) needs.push(q.st === "due" ? t("plNeedDue", { tk: q.tk }) : t("plNeedCheck", { tk: q.tk, d: shortDate(q.th!.check) }));
    if (broken.length) needs.push(t("plNeedRules", { n: broken.length }));
    const ng = h(el, "div", "zl-c-group zl-pl-needs" + (needs.length ? " is-hot" : ""));
    const nh = h(ng, "div", "zl-pl-nh");
    h(nh, "span", "zl-pl-nn", String(needs.length));
    h(nh, "span", "zl-pl-nk", (needs.length ? t("plNeeds") : t("plNeedsNone")).toUpperCase());
    for (const n of needs.slice(0, 3)) { const r = h(ng, "div", "zl-pl-nl"); h(r, "i"); h(r, "span", "", n); }

    // the four cards, 2 × 2
    const grid = h(el, "div", "zl-c-group zl-pl-grid");
    const card = (k: string, v: string, unit: string, hot: boolean, lines: string[], pic: (b: HTMLElement) => void, go: () => void, big = false) => {
        const b = h(grid, "button", "zl-pl-card" + (hot ? " is-hot" : ""));
        const hd = h(b, "span", "zl-pl-k"); h(hd, "span", "", k.toUpperCase()); sprite(hd, "back", "zl-px zl-pl-go");
        h(b, "span", "zl-pl-v" + (big ? " is-long" : ""), v);
        h(b, "span", "zl-pl-u", unit.toUpperCase());
        const ls = h(b, "span", "zl-pl-ls");
        for (const l of lines.slice(0, 2)) h(ls, "span", "", l || " ");
        pic(b);
        b.addEventListener("click", (e) => { e.preventDefault(); go(); });
    };
    // the columns: THESES | ZONES, RULES | MIX (you, 2026-12-07: the two columns swapped)
    card(t("thsLink"), String(due.length), t("plCheckDue"), due.length > 0, [due[0] ? t("plCheckOn", { tk: due[0].tk, d: shortDate(due[0].th!.check) }) : t("plNoCheck"), missing.length ? t("plNotWritten", { n: missing.length }) : t("plAllWritten")],
        (b) => cells(b, ths.map((q) => (q.st === "due" || q.st === "soon" ? "hot" : q.th && q.th.expect ? "on" : "off"))), () => ctx.push({ key: "theses", title: t("thsTitle") }));
    card(t("znLink"), String(at.length), t("plAtBatch"), at.length > 0, [at.length ? at.map((q) => q.tk).join(" · ") : t("plNoneAt"), t("plPlanned", { n: zs.length })],
        (b) => cells(b, zs.map((q) => (q.zone.kind === "batch" ? "hot" : q.zone.kind === "under" ? "on" : "off"))), () => ctx.push({ key: "zones", title: t("znTitle") }));
    const tr = themeRows(x), worst = [...tr].sort((a, b) => b.used - a.used)[0];
    card(t("iRules"), String(broken.length), t("plBroken"), broken.length > 0, [broken[0]?.k ?? t("iRulesOk"), worst ? t("plThemeUsed", { th: worst.name, n: worst.used }) : t("plCapIs", { n: num(x.cap) })],
        (b) => meter(b, worst ? worst.used : 0, !!worst && worst.used > 100, 100), () => ctx.push({ key: "rules", title: t("iRules") }));
    card(t("iMixLink"), mb.left !== null ? num(mb.left) : "-", t("plToBuy"), false, [t("plCashWait", { n: num(x.cash) }), drift && Math.abs(drift.drift) >= 1 ? t("plDrift", { b: drift.label, n: Math.abs(Math.round(drift.drift)), w: drift.drift > 0 ? t("plOver") : t("plUnder") }) : t("plOnTarget")],
        (b) => { for (const k of x.P.buckets.slice(0, 3)) meter(b, k.pct, Math.abs(k.drift) > x.P.threshold, k.target); }, () => ctx.push({ key: "mix", title: t("iMixT") }), (mb.left ?? 0) >= 10000);
    return { title, el, fab: { icon: "plus", text: t("iTrade").toUpperCase(), label: t("iTrade"), onTap: () => x.buy(undefined, el) } };
};

// ---------- research: the note's body folded by its headings (#33) ----------
const MD = new Component();
MD.load();
const OPEN = new Map<string, string>();   // ticker → the heading open (one at a time), kept while the app runs
export const research = (x: X, parent: HTMLElement, tk: string, o: { head?: boolean } = {}): void => {
    const { app } = x.ctx, path = journalPath(tk), g = h(parent, "div", "zl-c-group zl-rs");
    if (o.head !== false) sec(g, t("rsHead").toUpperCase(), () => x.ctx.openNote(path), t("rsOpen").toUpperCase());
    const box = h(g, "div", "zl-rs-box");
    const f = app.vault.getAbstractFileByPath(path);
    const none = () => { box.empty(); const b = h(box, "button", "zl-rs-none"); h(b, "span", "", t("rsEmpty")); b.addEventListener("click", (e) => { e.preventDefault(); x.ctx.openNote(path); }); };
    if (!(f instanceof TFile)) { none(); return; }
    // the space is kept while the body loads (nothing moves when it arrives)
    box.addClass("is-loading");
    void app.vault.cachedRead(f).then((text) => {
        box.removeClass("is-loading");
        const body = text.replace(/^---\n[\s\S]*?\n---\n?/, "").replace(/^#\s.*\n?/, "").trim();
        const parts = body.split(/^(?=##+\s)/m).map((p) => p.trim()).filter(Boolean);
        const heads = parts.filter((p) => /^##+\s/.test(p));
        const intro = parts.find((p) => !/^##+\s/.test(p));
        if (!heads.length && !intro) { none(); return; }
        box.empty();
        h(box, "div", "zl-rs-src", t("rsFrom", { d: shortDate(new Date(f.stat.mtime).toISOString().slice(0, 10)).toUpperCase() }));
        if (intro) h(box, "p", "zl-rs-intro", intro.split("\n")[0]);
        for (const p of heads) {
            const name = p.split("\n")[0].replace(/^##+\s*/, "").trim(), rest = p.split("\n").slice(1).join("\n").trim();
            const row = h(box, "div", "zl-rs-h" + (OPEN.get(tk) === name ? " is-open" : ""));
            const b = h(row, "button", "zl-rs-hb");
            h(b, "span", "zl-rs-pm", OPEN.get(tk) === name ? "−" : "+");
            h(b, "span", "zl-rs-t", name);
            const md = h(row, "div", "zl-rs-md markdown-rendered");
            if (OPEN.get(tk) === name) void MarkdownRenderer.render(app, rest || "-", md, path, MD);
            b.addEventListener("click", (e) => {
                e.preventDefault();
                const on = !row.hasClass("is-open");
                box.querySelectorAll(".zl-rs-h.is-open").forEach((n) => { n.removeClass("is-open"); (n.querySelector(".zl-rs-pm") as HTMLElement).setText("+"); });
                if (on) { row.addClass("is-open"); (b.querySelector(".zl-rs-pm") as HTMLElement).setText("−"); OPEN.set(tk, name); md.empty(); void MarkdownRenderer.render(app, rest || "-", md, path, MD); }
                else OPEN.delete(tk);
            });
        }
    });
};

// ---------- THESES ----------
// THESES (owner picked Vellum "Theses · option rows", 2026-12-07): one screen. Each written thesis is one row, its state on the
// line under (check due, no EXPECT, the next check) and vs 0050 on the right; a tap opens its notes (the card and the research
// are there). The tickers with none are tiles, a tap writes one; past 8 the last tile is +N. ALL › opens every thesis in full.
const thState = (q: ThRow): { s: string; hot: boolean } => {
    const th = q.th!;
    if (q.st === "due") return { s: t("thsDueS"), hot: true };
    if (!th.expect) return { s: t("thsNoExpectS"), hot: true };
    if (!th.check) return { s: t("thsNoCheckS"), hot: false };
    return { s: `${t("thsCheckS", { d: shortDate(th.check) })} \u00b7 ${t("thDays", { n: daysBetween(today(), th.check) })}`, hot: q.st === "soon" };
};
export const thesesPage = (x: X): PageOut => {
    const { ctx } = x, title = t("thsTitle"), el = page(title);
    el.addClass("zl-c-stack", "zl-ths", "zl-loudsum");
    const rows = thesisRows(x), wr = rows.filter((q) => q.th), none = rows.filter((q) => !q.th);
    const due = wr.filter((q) => q.st === "due" || q.st === "soon").length, noExp = wr.filter((q) => !q.th!.expect).length;
    const all = () => ctx.push({ key: "theses:all", title: t("thsTitle") });
    summary(el, { key: "theses", label: t("thsWritten"), value: `${wr.length}`, items: [[t("plCheckDue"), String(due), due > 0], [t("thsNoExpect"), String(noExp), noExp > 0], [t("thsNone"), String(none.length)]] });
    let figs: HTMLElement | null = null, shown = wr.length;
    const wg = h(el, "div", "zl-c-group zl-ths-rows");
    const head = sec(wg, `${t("thsWrittenS")} \u00b7 ${wr.length}`.toUpperCase(), all, t("thsAll").toUpperCase());
    if (wr.length) {
        figs = figures(wg, wr.map((q) => {
            const st = thState(q), d = q.th!.since ? vs0050(x, q.tk, q.th!.since) : null;
            return { icon: "receipt", k: `${q.tk} \u00b7 ${ctx.plugin.search.nameOf(q.tk) || ""}`.replace(/ \u00b7 $/, ""), s: st.s, sHot: st.hot,
                v: q.st === "due" ? t("thsDue").toUpperCase() : d ? pctS(d.diff) : "-", hot: q.st === "due",
                tone: q.st === "due" || !d ? undefined : d.diff > 0 ? "up" as const : d.diff < 0 ? "down" as const : undefined,
                vs: q.st === "due" ? "" : t("thVsShort", { b: BENCH }), onTap: () => ctx.push({ key: "notes:" + q.tk, title: t("nTitle") }) };
        }));
    } else figures(wg, [{ k: t("thsNoneWritten"), v: "-", dim: true }]);
    if (none.length) {
        const g = h(el, "div", "zl-c-group zl-ths-none");
        sec(g, `${t("thsNone")} \u00b7 ${none.length}`.toUpperCase(), all, t("thsAll").toUpperCase());
        const grid = h(g, "div", "zl-ths-tiles");
        for (const it of gridOf<{ tk: string; more?: number }>(none.map((q) => ({ tk: q.tk })), 8, (n) => ({ tk: `+${n}`, more: n }))) {
            const b = h(grid, "button", "zl-ths-tile" + (it.more ? " is-more" : ""));
            h(b, "span", "", it.tk);
            if (!it.more) sprite(b, "plus", "zl-px");
            b.addEventListener("click", (e) => { e.preventDefault(); if (it.more) all(); else x.editThesis(it.tk); });
        }
    }
    // still too tall (a small phone, many theses): the last row goes and the head counts what is left out
    const trim = (): boolean => {
        const last = figs?.lastElementChild;
        if (!figs || shown <= 1 || !last) return false;
        last.remove(); shown--;
        const go = head.querySelector(".zl-sec-go");
        if (go) go.firstChild!.textContent = t("thsMore", { n: wr.length - shown }).toUpperCase();
        return true;
    };
    return { title, el, trim, fab: { icon: "plus", text: t("thsWrite").toUpperCase(), label: t("thsWrite"), onTap: () => x.search(el, (tk) => x.editThesis(tk), t("thsWhich")) } };
};

// ALL › on THESES: every followed single stock's thesis in full, with its research (a C list)
export const thesesAllPage = (x: X): PageOut => {
    const { ctx } = x, title = t("thsTitle"), el = page(title);
    el.addClass("zl-c-list", "zl-ths", "zl-loudsum");
    const rows = thesisRows(x), wr = rows.filter((q) => q.th), none = rows.filter((q) => !q.th);
    const due = wr.filter((q) => q.st === "due" || q.st === "soon").length, noExp = wr.filter((q) => !q.th!.expect).length;
    summary(el, { key: "theses", label: t("thsWritten"), value: `${wr.length}`, items: [[t("plCheckDue"), String(due), due > 0], [t("thsNoExpect"), String(noExp), noExp > 0], [t("thsNone"), String(none.length)]] });
    for (const q of wr) {
        const c = h(el, "div", "zl-c-group zl-ths-card");
        thesisCard(x, c, q.tk, { head: `${q.tk} · ${x.ctx.plugin.search.nameOf(q.tk) || ""}`.replace(/ · $/, "") });
        research(x, c, q.tk);
        const nb = h(c, "button", "zl-zn-rb", t("nTitle").toUpperCase());
        sprite(nb, "back", "zl-px zl-zn-go");
        nb.addEventListener("click", (e) => { e.preventDefault(); ctx.push({ key: "notes:" + q.tk, title: t("nTitle") }); });
    }
    if (none.length) {
        const g = h(el, "div", "zl-c-group");
        sec(g, `${t("thsNone")} · ${none.length}`.toUpperCase());
        figures(g, none.map((q) => ({ icon: "receipt", k: q.tk, s: x.ctx.plugin.search.nameOf(q.tk) || t("thsWriteS"), v: t("ruWrite").toUpperCase(), hot: x.P.positions.some((p) => p.ticker === q.tk && p.shares > 0), onTap: () => x.editThesis(q.tk) })));
    }
    if (!rows.length) figures(h(el, "div", "zl-c-group"), [{ k: t("thsEmpty"), v: "-", dim: true }]);
    return { title, el, fab: { icon: "plus", text: t("thsWrite").toUpperCase(), label: t("thsWrite"), onTap: () => x.search(el, (tk) => x.editThesis(tk), t("thsWhich")) } };
};

// ---------- CAPS ----------
export const capsPage = (x: X, editCap: () => void): PageOut => {
    const { ctx } = x, title = t("cpTitle"), el = page(title);
    el.addClass("zl-c-list");
    summary(el, { key: "caps", label: t("iRuleCap"), value: num(x.cap), items: [[t("cpHow"), x.capShare !== null ? `${x.capShare}%` : t("cpFlat")], [t("cpBase"), num(x.capBase.cash + x.capBase.cost)]] });
    const rows = themeRows(x), themes = themesOf(x);
    const tg = h(el, "div", "zl-c-group");
    sec(tg, `${t("cpThemes")} · ${rows.length}`.toUpperCase(), () => void x.ctx.plugin.openPath(x.ctx.plugin.store.path(FILES.invest)), t("cpEdit").toUpperCase());
    if (!rows.length) figures(tg, [{ k: t("cpNoThemes"), s: t("cpNoThemesS"), v: "-", dim: true }]);
    for (const r of rows) {
        const c = h(tg, "div", "zl-cp-theme" + (r.room < 0 ? " is-hot" : ""));
        bline(c, { name: r.name, spent: r.cost, quota: r.cap, pace: 0, value: `${r.used}%`, of: r.tickers.join(" · "), hot: r.room < 0, onTap: () => ctx.push({ key: "zones", title: t("znTitle") }) });
        const ln = h(c, "div", "zl-cp-l");
        h(ln, "span", "", t("cpCost", { c: num(r.cost), cap: num(r.cap) }));
        h(ln, "b", r.room < 0 ? "is-hot" : "", r.room < 0 ? t("cpOver", { n: num(-r.room) }) : t("cpRoom", { n: num(r.room) }));
        if (r.left.length) h(c, "div", "zl-cp-split", t("cpSplit", { n: num(r.per) }) + " " + r.left.map((l) => `${l.tk} B${l.n} ${l.shares}`).join(" · "));
    }
    const own = singles(x).filter((tk) => !themeOf(themes, tk) && x.P.positions.some((p) => p.ticker === tk && p.shares > 0));
    if (own.length) {
        const g = h(el, "div", "zl-c-group");
        sec(g, `${t("cpOwn")} · ${own.length}`.toUpperCase());
        for (const tk of own) {
            const p = x.P.positions.find((q) => q.ticker === tk)!;
            const b = h(g, "button", "zl-bline");
            const top = h(b, "span", "zl-bline-t"); h(top, "span", "zl-bline-n", tk);
            const v = h(top, "span", "zl-bline-v"); h(v, "strong", p.cost > x.cap ? "is-hot" : "", num(p.cost)); h(v, "span", "zl-bline-of", " " + t("cpOf", { n: num(x.cap) }));
            budgetBar(b, p.cost, x.cap, 0, 40, 7, 10, true, `cap:${tk}`).classList.add("zl-bline-bar");
            b.addEventListener("click", (e) => { e.preventDefault(); ctx.push({ key: "asset:" + tk, title: tk }); });
        }
    }
    h(el, "div", "zl-field-note", t("cpFoot"));
    return { title, el, fab: { icon: "settings", text: t("cpSet").toUpperCase(), label: t("cpSet"), onTap: editCap } };
};

// ---------- SCORE ----------
// every single-stock trade against the same money in 0050 (the day bars load in the background: null until then)
export const scoreOf = (x: X) => {
    const pr = x.ctx.plugin.prices;
    pr.refreshSeries(BENCH, "D");
    const bars = pr.series(BENCH, "D")?.bars, last = lastP(x, BENCH);
    const per: { tk: string; s: Score; from: string }[] = [];
    let gaps = 0;
    for (const p of x.P.positions.filter((q) => q.category === "stock" && q.trades.some((tr) => tr.type === "BUY"))) {
        const trs: ScoreTrade[] = [...p.trades].sort((a, b) => a.date.localeCompare(b.date) || a.index - b.index).map((tr) => ({ date: tr.date, type: tr.type, cash: tr.cash, q: tr.q }));
        const s = last ? replay(trs, (d) => closeOn(bars, d), p.shares > 0 ? p.value : 0, last) : null;
        if (s) per.push({ tk: p.ticker, s, from: trs[0].date }); else gaps++;
    }
    return { per, gaps, ready: !!bars && !!last, all: total(per.map((q) => q.s)) };
};
export const scorePage = (x: X): PageOut => {
    const { ctx } = x, pr = ctx.plugin.prices, title = t("scTitle"), el = page(title);
    el.addClass("zl-c-list");
    const { per, gaps, ready, all } = scoreOf(x), bars = ready;

    summary(el, { key: "score", label: t("scHead", { b: BENCH }), value: all ? pctS(all.pct) : "-", hot: !!all && all.diff < 0, dim: !all,
        items: all ? [[all.diff >= 0 ? t("scAhead") : t("scBehind"), signed(all.diff), all.diff < 0], [t("scYou"), num(all.stock)], [t("scBench", { b: BENCH }), num(all.bench)]] : [] });
    const g = h(el, "div", "zl-c-group");
    sec(g, t("scPer").toUpperCase());
    const rows: Fig[] = per.sort((a, b) => b.s.pct - a.s.pct).map((q) => ({ icon: "invest", k: q.tk, s: t("scSince", { d: shortDate(q.from), n: num(q.s.put) }), v: pctS(q.s.pct), hot: q.s.pct < 0, onTap: () => ctx.push({ key: "asset:" + q.tk, title: q.tk }) }));
    figures(g, rows.length ? rows : [{ k: bars ? t("scNone") : t("scLoading"), v: "-", dim: true }]);
    h(el, "div", "zl-field-note", t("scFoot", { b: BENCH }) + (gaps ? " " + t("scGaps", { n: gaps }) : ""));
    // the day bars arrive later: draw again once (nothing here moves; the numbers fill in)
    if (!ready) pr.onSeries(() => { if (!el.isConnected) return false; ctx.redraw(); return false; });
    return { title, el };
};
