// The ticker's notes (#25, owner picked Vellum "Ticker notes" mock C, 2026-12-01; in tabs since 2026-12-04): the page behind
// the chart page's JOURNAL tile. Kept in Invest/<ticker>.md: `thesis`, `plan` (the batch plan, edited from Zones), `journal`,
// and the note's own body (research). The batch plan's sheet and state live here, shared with Zones.
import { journalPath, toP } from "../calc/invest";
import { planFm, planState, readPlan, type Plan } from "../calc/plan";
import { parseNum, shortDate } from "../format";
import { t } from "../i18n";
import { h, page } from "../ui";
import { figures, sec, segment } from "../ui/c";
import { FormSheet } from "../ui/sheet";
import type { PageOut } from "./index";
import { tickerBadge, X } from "./invest-shared";
import { thesisCard } from "./invest-thesis";
import { research } from "./invest-plan";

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

// NOTES in three tabs (owner, 2026-12-04, Vellum "Ticker notes · tabs"): THESIS (the card, EXPECT under WHY, then the checks
// it went through), RESEARCH (the note's body by its headings, #33) and JOURNAL (the whole journal, newest first). The dock's
// main button is the tab's own: EDIT THESIS, OPEN NOTE, ADD THOUGHT. The batch plan is edited on Zones (EDIT PLAN on a card).
type NTab = "thesis" | "research" | "journal";
let NTAB: NTab = "thesis";
const CHECK = /^Check (.+?): it (held|did not hold)\.\s*(.*)$/;
export const notesPage = (x: X, tk: string): PageOut => {
    const { ctx } = x;
    const el = page(t("nTitle"));
    el.addClass("zl-c-list", "zl-nt");
    const js = [...x.journal(tk)].sort((a, b) => b.date.localeCompare(a.date) || b.index - a.index);
    const top = h(el, "div", "zl-c-group zl-nt-tabs");
    segment(top, ([["thesis", t("thHead")], ["research", t("rsHead")], ["journal", t("nJournal", { n: js.length })]] as [NTab, string][]).map(([k, l]): [NTab, string] => [k, l.toUpperCase()]), NTAB, (k) => { if (NTAB === k) return; NTAB = k; ctx.redraw(); }, { wide: true });
    let fab;
    if (NTAB === "thesis") {
        thesisCard(x, el, tk);
        // the checks it went through: each DID IT HOLD? answer (kept in the journal), newest first
        const cs = js.map((j) => ({ j, m: CHECK.exec(j.why) })).filter((q) => q.m);
        if (cs.length) {
            const g = h(el, "div", "zl-c-group");
            sec(g, t("ntChecks", { n: cs.length }).toUpperCase());
            figures(g, cs.map(({ j, m }) => ({ icon: m![2] === "held" ? "check" : "close", k: m![3] || m![1], s: shortDate(j.date).toUpperCase(), v: (m![2] === "held" ? t("ntHeld") : t("ntNotHeld")).toUpperCase(), hot: m![2] !== "held" })));
        }
        fab = { icon: "receipt", text: t("ntEdit").toUpperCase(), label: t("ntEdit"), onTap: () => x.editThesis(tk) };
    } else if (NTAB === "research") {
        research(x, el, tk, { head: false });
        fab = { icon: "receipt", text: t("rsOpen").toUpperCase(), label: t("rsOpen"), onTap: () => ctx.openNote(journalPath(tk)) };
    } else {
        const g = h(el, "div", "zl-c-group");
        figures(g, js.length ? js.map((j) => ({ icon: j.trade ? "invest" : "list", k: j.date ? shortDate(j.date).toUpperCase() : t("noDate").toUpperCase(), s: j.why, v: "" }))
            : [{ k: t("iJournalNone").toUpperCase(), v: "-", dim: true }]);
        fab = { icon: "plus", text: t("iThought").toUpperCase(), label: t("iThought"), onTap: () => x.addThought(tk) };
    }
    const badge = tickerBadge(x, tk);
    return { title: t("nTitle"), el, badge: badge ? { ...badge, text: `${tk} · ${badge.text}` } : { text: tk, live: false }, fab };
};
