// The ticker's notes (#25, owner picked Vellum "Ticker notes" mock C, 2026-12-01): one screen behind the chart page's JOURNAL
// tile with the thesis (the THESIS card: why, next check, sell if, vs 0050, DID IT HOLD? on its day), the batch plan (three
// batch prices and a cap as a ruled strip: each batch bought, with its price, or how far the last price is from it) and the
// journal, newest first, with ALL › to the whole list. Kept in Invest/<ticker>.md: `thesis`, `plan`, `journal`.
import { journalPath, toP } from "../calc/invest";
import { planFm, planState, readPlan, type Plan } from "../calc/plan";
import { parseNum, shortDate } from "../format";
import { t } from "../i18n";
import { h, page } from "../ui";
import { figures, sec, tileGrid } from "../ui/c";
import { FormSheet } from "../ui/sheet";
import type { PageOut } from "./index";
import { pctS, tickerBadge, X } from "./invest-shared";
import { thesisCard } from "./invest-thesis";

export const planOf = (x: X, tk: string): Plan | null => readPlan(x.ctx.plugin.store.fm(journalPath(tk)));
// a price as the plan shows it: whole when it is whole (1,000), else with its cents (95.50)
export const planPrice = (p: number): string => (p / 100).toLocaleString(undefined, { minimumFractionDigits: p % 100 ? 2 : 0, maximumFractionDigits: 2 });
// the ticker's buys, oldest first (each one fills the next batch), and its last price, both in hundredths
const buysOf = (x: X, tk: string) => (x.P.positions.find((q) => q.ticker === tk)?.trades ?? []).filter((tr) => tr.type === "BUY").sort((a, b) => a.date.localeCompare(b.date) || a.index - b.index).map((tr) => ({ p: tr.p, date: tr.date }));
const lastOf = (x: X, tk: string): number | null => { const v = x.ctx.plugin.prices.price(tk); return v ? toP(v) : null; };
export const planNow = (x: X, tk: string) => { const plan = planOf(x, tk); return plan ? { plan, s: planState(plan, buysOf(x, tk), lastOf(x, tk)) } : null; };

// the plan sheet: three batch prices and the cap, with the pad; SAVE writes `plan` into the ticker's note
export const editBatchPlan = (x: X, tk: string): void => {
    const now = planOf(x, tk), store = x.ctx.plugin.store;
    const at = (i: number) => (now?.batches[i] ? now.batches[i] / 100 : "");
    new FormSheet(x.ctx.app, {
        title: t("pnTitle"), subtitle: tk, submitText: t("save"),
        fields: [
            ...[0, 1, 2].map((i) => ({ key: `b${i}`, label: t("pnPrice", { n: i + 1 }), type: "number" as const, dec: 2, value: at(i), required: i === 0, note: () => t("pnNote", { n: i + 1 }) })),
            { key: "cap", label: t("pnCapL"), type: "number" as const, dec: 2, value: now?.cap ? now.cap / 100 : "", note: () => t("pnCapNote") },
        ],
        onSubmit: async (v) => {
            const batches = [v.b0, v.b1, v.b2].map((s) => Math.round(parseNum(s) * 100)).filter((p) => p > 0);
            const cap = Math.round(parseNum(v.cap) * 100);
            await store.update(journalPath(tk), (f) => { f.ticker = tk; const old = { ...(f.plan && typeof f.plan === "object" ? (f.plan as Record<string, unknown>) : {}) }; delete old.cap; f.plan = { ...old, ...planFm({ batches, cap: cap > 0 ? cap : null }) }; });   // the zone fields beside the prices stay (#28)
        },
    }).open();
};

export const notesPage = (x: X, tk: string): PageOut => {
    const { ctx } = x;
    const el = page(t("nTitle"));
    el.addClass("zl-c-stack");
    // the thesis: the shared THESIS card (EDIT opens its sheet; with none written, one loud line to write it)
    thesisCard(x, el, tk);
    // the batch plan: a ruled strip of the batches and the cap, the bars under it filled for each batch bought
    const pg = h(el, "div", "zl-c-group zl-tstrip zl-pn");
    sec(pg, t("pnHead").toUpperCase(), () => editBatchPlan(x, tk), t("thEdit").toUpperCase());
    const now = planNow(x, tk);
    if (!now || !now.plan.batches.length) {
        figures(pg, [{ icon: "plus", k: t("pnSet").toUpperCase(), v: "", onTap: () => editBatchPlan(x, tk) }]);
    } else {
        const { plan, s } = now, edit = () => editBatchPlan(x, tk);
        tileGrid(pg, [
            ...s.rows.map((r) => ({
                k: t("pnBatch", { n: r.n }), v: planPrice(r.at), dim: !r.bought && r !== s.next, onTap: edit,
                s: r.bought ? t("pnBought", { p: planPrice(r.bought.p) }) : r.away !== null ? t("pnAway", { p: pctS(r.away) }) : t("pnNotYet"),
            })),
            ...(plan.cap ? [{ k: t("pnCap"), v: planPrice(plan.cap), hot: s.over === true, onTap: edit, s: s.over === null ? "" : t(s.over ? "pnOver" : "pnUnder") }] : []),
        ]);
        const bars = h(pg, "div", "zl-pn-bars");
        s.rows.forEach((r) => h(bars, "i", r.bought ? "is-on" : ""));
    }
    // the journal, newest first: what fits on the screen, ALL › for the whole list (and the note itself)
    const js = [...x.journal(tk)].sort((a, b) => b.date.localeCompare(a.date) || b.index - a.index);
    const jg = h(el, "div", "zl-c-group zl-pn-jr");
    sec(jg, t("nJournal", { n: js.length }).toUpperCase(), () => ctx.push({ key: "journal:" + tk, title: t("iJournal") }), t("nAll").toUpperCase());
    figures(jg, js.length ? js.slice(0, 4).map((j) => ({ icon: j.trade ? "invest" : "list", k: j.date ? shortDate(j.date).toUpperCase() : t("noDate").toUpperCase(), s: j.why, v: "" }))
        : [{ k: t("iJournalNone").toUpperCase(), v: "-", dim: true }]);
    // too tall for the screen: the oldest journal lines go first (ALL › keeps them one tap away)
    const trim = (): boolean => { const rows = jg.querySelectorAll(".zl-fig"); if (rows.length < 2) return false; rows[rows.length - 1].remove(); return true; };
    const badge = tickerBadge(x, tk);
    return { title: t("nTitle"), el, trim, badge: badge ? { ...badge, text: `${tk} · ${badge.text}` } : { text: tk, live: false }, fab: { icon: "plus", text: t("iThought").toUpperCase(), label: t("iThought"), onTap: () => x.addThought(tk) } };
};
