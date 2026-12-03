import type { FM } from "../data/store";
import { toP } from "./invest";

// A single stock's batch plan (#25, owner picked Vellum "Ticker notes" mock C, 2026-12-01): the prices to buy at in batches
// and a cap, the highest price to buy at. Kept in the ticker's note (Invest/<ticker>.md) beside its thesis and journal:
//   plan: { batches: [1000, 950, 900], cap: 1050 }   (prices as typed; held here in hundredths)
// Batch n is bought by the n-th buy of the ticker (its price and date come from that trade); the rules check before a buy
// counts the batches from here (else 3).
export interface Plan { batches: number[]; cap: number | null }   // hundredths
export const readPlan = (fm: FM | null): Plan | null => {
    const x = fm?.plan as FM | undefined;
    if (!x || typeof x !== "object") return null;
    const list = (Array.isArray(x.batches) ? x.batches : []).map((v: unknown) => toP(v)).filter((p: number) => p > 0);
    const cap = toP(x.cap);
    return list.length || cap > 0 ? { batches: list, cap: cap > 0 ? cap : null } : null;
};
// the note's frontmatter value for a plan (prices as typed: hundredths back to the price)
export const planFm = (p: Plan): FM => ({ batches: p.batches.map((v) => v / 100), ...(p.cap ? { cap: p.cap / 100 } : {}) });

export interface Batch { n: number; at: number; bought: { p: number; date: string } | null; away: number | null }   // away: % from the last price to `at`
export interface PlanState { rows: Batch[]; bought: number; next: Batch | null; over: boolean | null }   // over: the last price is above the cap
// buys: the ticker's buys, oldest first (price in hundredths); last: the last price in hundredths, or null
export const planState = (plan: Plan, buys: { p: number; date: string }[], last: number | null): PlanState => {
    const rows = plan.batches.map((at, i): Batch => {
        const b = buys[i];
        return { n: i + 1, at, bought: b ? { p: b.p, date: b.date } : null, away: !b && last && last > 0 ? ((at - last) / last) * 100 : null };
    });
    const bought = rows.filter((r) => r.bought).length;
    return { rows, bought, next: rows.find((r) => !r.bought) ?? null, over: plan.cap && last ? last > plan.cap : null };
};
