// Invest MIX and RULES pages
import { FILES } from "../data/store";
import { investBuckets } from "../calc/log";
import { num, parseNum } from "../format";
import { FormSheet } from "../ui/sheet";
import { toast } from "../ui/toast";
import { t } from "../i18n";
import { empty, h, page } from "../ui";
import { bline, Fig, figures, sec, summary, tileGrid } from "../ui/c";
import type { PageOut } from "./index";
import { PLAN_KEY, X, findAct } from "./invest-shared";
import { brokenRules, themeRows, themesOf } from "./invest-plan";
import { themeOf } from "../calc/caps";

// MIX (owner, 2026-12-04, Vellum "Mix · option allocation only"; under PLAN): this month's buy as the one number (cash waiting
// beside it), one row per bucket with both answers (now against its target on one bar; this month's buy on its line), then
// one loud line for the rules broken, opening RULES
export const mixPage = (x: X): PageOut => {
    const { ctx, P } = x;
    const title = t("iMixT");
    const el = page(title);
    el.addClass("zl-c-stack", "zl-pl");
    const fab = { icon: "plus", text: t("iTrade").toUpperCase(), label: t("iTrade"), onTap: () => x.buy(undefined, el) };
    const sel = new Date(), mk = `${sel.getFullYear()}-${String(sel.getMonth() + 1).padStart(2, "0")}`;
    const { plan, month } = ctx.plugin.store.monthData(sel.getFullYear(), sel.getMonth());
    const amt = Number(month?.[PLAN_KEY] ?? plan[PLAN_KEY]) || 0;
    const bs = investBuckets(ctx.plugin.store.fm(ctx.plugin.store.path(FILES.invest)), amt, mk, x.fx, x.cur);
    const toBuy = bs ? bs.reduce((s, b) => s + Math.max(0, b.target - b.bought), 0) : null;
    summary(el, { key: "mix", label: t("mxToBuy"), value: toBuy !== null ? num(toBuy) : "-", dim: !toBuy, items: [[t("mxCash"), num(x.cash)], [t("mxPlan"), num(amt)]] });
    if (P.buckets.length && P.value > 0) {
        const g = h(el, "div", "zl-c-group");
        sec(g, t("mxVs").toUpperCase());
        for (const b of P.buckets) {
            const m = bs?.find((q) => q.label === b.label || q.key === b.key);
            const left = m ? Math.max(0, m.target - m.bought) : 0;
            bline(g, { name: b.label, spent: b.pct, quota: 100, pace: b.target / 100, value: `${Math.round(b.pct)}%`, of: `${t("iTargetN", { n: b.target })}${m ? ` · ${left ? t("mxBuy", { n: num(left) }) : t("mxDone")}` : ""}`, hot: Math.abs(b.drift) > P.threshold, mix: true, onTap: () => x.buy(undefined, el) });
        }
    }
    const broken = brokenRules(x);
    if (broken.length) {
        const g = h(el, "div", "zl-c-group");
        figures(g, [{ icon: "percent", k: t("mxBroken", { n: broken.length }), s: broken[0].k, v: "", hot: true, onTap: () => ctx.push({ key: "rules", title: t("iRules") }) }]);
        g.querySelector(".zl-fig")?.addClass("is-loud");
    }
    if (!P.buckets.length && !bs?.length) empty(el, { icon: "trending-up", title: t("iNone"), text: t("iNoneSub") });
    return { title, el, fab, actions: [findAct(x, el)] };
};

// RULES (owner, 2026-12-04, Vellum "Rules · option what to do"; under PLAN, the caps folded in): how many are broken as the
// one number, a row per broken rule with what to do, the caps (each theme and each single stock against its cap; THEMES › to
// the Caps page), then your rules as a strip of three, each opening its sheet
// RULES (owner picked Vellum "Rules · option one screen", 2026-12-07): one screen. BROKEN NOW is a line, not the big flap;
// WHAT TO DO shows four rows at most (past that three and "N more"); CAPS the two fullest, THEMES › for all of them.
export const rulesPage = (x: X): PageOut => {
    const { ctx, P } = x;
    const title = t("iRules");
    const el = page(title);
    el.addClass("zl-c-stack", "zl-ru", "zl-loudsum");
    const broken = brokenRules(x);
    summary(el, { key: "rules", size: "lg", label: t("ruBrokenNow"), value: String(broken.length), hot: broken.length > 0, dim: !broken.length });
    const g = h(el, "div", "zl-c-group");
    sec(g, t("ruDo").toUpperCase());
    const shown = broken.length > 4 ? broken.slice(0, 3) : broken;
    const rows: Fig[] = shown.map((b) => ({ icon: b.icon, k: b.k, s: b.s, v: b.v, hot: true, onTap: b.onTap }));
    if (broken.length > shown.length) rows.push({ icon: "list", k: t("ruMore", { n: broken.length - shown.length }), v: "", dim: true });
    const figs = figures(g, rows.length ? rows : [{ k: t("iRulesOk").toUpperCase(), v: "-", dim: true }]);
    // the caps: themes and single stocks together, the fullest first; CAPS has them all
    const caps = () => ctx.push({ key: "caps", title: t("cpTitle") });
    const cg = h(el, "div", "zl-c-group zl-ru-caps");
    sec(cg, t("cpTitle").toUpperCase(), caps, t("cpThemesLink").toUpperCase());
    const themes = themesOf(x);
    const capRows = [
        ...themeRows(x).map((r) => ({ name: r.name, spent: r.cost, quota: r.cap, used: r.used, of: r.cap, hot: r.room < 0 })),
        ...P.positions.filter((q) => q.shares > 0 && q.category === "stock" && !themeOf(themes, q.ticker))
            .map((p) => ({ name: p.ticker, spent: p.cost, quota: x.cap, used: x.cap > 0 ? Math.round((p.cost / x.cap) * 100) : 0, of: x.cap, hot: p.cost > x.cap })),
    ].sort((a, b) => b.used - a.used).slice(0, 2);
    for (const r of capRows) bline(cg, { name: r.name, spent: r.spent, quota: r.quota, pace: 0, value: `${r.used}%`, of: t("cpOf", { n: num(r.of) }), hot: r.hot, onTap: caps });
    const r = h(el, "div", "zl-c-group zl-tstrip");
    sec(r, t("iRulesT").toUpperCase());
    tileGrid(r, [
        { k: t("ruCapK"), v: num(x.cap), s: x.capShare !== null ? t("ruCapShare", { p: x.capShare }) : t("cpFlat"), icon: "percent", onTap: () => editCap(x) },
        { k: t("ruMixK"), v: `\u00b1${P.threshold}%`, s: t("ruMixS"), icon: "percent", onTap: () => void ctx.plugin.openPath(ctx.plugin.store.path(FILES.invest)) },
        { k: t("ruReasonK"), v: t("ruReasonV"), s: t("ruReasonS"), icon: "list", onTap: () => ctx.push({ key: "theses", title: t("thsTitle") }) },
    ]);
    // still too tall (a small phone): a cap row goes first, then the last thing to do
    const trim = (): boolean => {
        const bl = cg.querySelectorAll(".zl-bline");
        if (bl.length > 1) { bl[bl.length - 1].remove(); return true; }
        if (figs.children.length > 2) { figs.lastElementChild!.remove(); return true; }
        return false;
    };
    return { title, el, trim };
};

// the single-stock cap, edited in the app (owner picked the Vellum mock "Single-stock cap · share", 2026-11-20): Share of
// stock | Flat amount, one number (a whole % with the pad, or whole TWD; a decimal share can be typed into the config), what it comes to now under it; SAVE writes
// single_stock_cap ("40%" or 15000) into Investment Config. The maths: capRule in calc/invest.ts.
export const editCap = (x: X): void => {
    const { store } = x.ctx.plugin, base = x.capBase, bucket = base.cash + base.cost;
    const share = x.capShare ?? 40, flat = x.capShare === null ? x.cap : 15000;
    const pctOf = (v: Record<string, string>) => Math.min(100, parseNum(v.share));
    new FormSheet(x.ctx.app, {
        title: t("iRuleCap"), subtitle: t("iCapSub"),
        submitText: (v) => `${t("save").toUpperCase()} ${v.mode === "share" ? `${pctOf(v) || 0}%` : num(parseNum(v.amount) || 0)} →`,
        fields: [
            { key: "mode", label: t("iCapMode"), type: "select", value: x.capShare === null ? "flat" : "share", options: [["share", t("iCapShareOpt")], ["flat", t("iCapFlatOpt")]] },
            { key: "share", label: t("iCapShareL"), type: "number", value: Math.round(share), required: true, showIf: (v) => v.mode === "share",
                note: (v) => t("iCapNow", { n: num(Math.round(bucket * pctOf(v) / 100)), p: pctOf(v) || 0, c: num(base.cash), k: num(base.cost) }) },
            { key: "amount", label: t("iCapAmountL", { cur: x.cur }), type: "number", value: flat, required: true, showIf: (v) => v.mode === "flat", note: () => t("iCapFlatNote") },
        ],
        validate: (v) => (v.mode === "share" ? (parseNum(v.share) > 0 && parseNum(v.share) <= 100 ? null : t("invalidNumber")) : parseNum(v.amount) > 0 ? null : t("invalidAmount")),
        onSubmit: async (v) => {
            const next: string | number = v.mode === "share" ? `${pctOf(v)}%` : Math.round(parseNum(v.amount));
            await store.update(store.path(FILES.invest), (f) => { f.single_stock_cap = next; });
            toast(t("iCapSaved", { v: typeof next === "string" ? next : num(next) }));
        },
    }).open();
};
