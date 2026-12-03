import type { FM } from "../data/store";
import { toP } from "./invest";
import { planState, readPlan, type PlanState } from "./plan";

// The Zones page's maths (#28): where the last price sits against a ticker's batch prices and cap. Read from the `plan` of #25
// in Invest/<ticker>.md, with the fields a chat writes there: basis { label, value, note }, medianMultiple, confirmed, next.
// Prices and the basis are held in hundredths; the batches from dear to cheap (batch 1 is the highest).
export interface ZonePlan {
    batches: number[]; cap: number | null;
    basis: { label: string; value: number; note: string } | null;
    median: number | null; draft: boolean; next: string;
}
const str = (v: unknown): string => (typeof v === "string" ? v.trim() : "");
export const readZone = (fm: FM | null): ZonePlan | null => {
    const p = readPlan(fm);
    if (!p || !p.batches.length) return null;
    const x = fm?.plan as FM, b = x.basis && typeof x.basis === "object" ? (x.basis as FM) : null, value = b ? toP(b.value) : 0, m = Number(x.medianMultiple);
    return {
        batches: [...p.batches].sort((a, c) => c - a), cap: p.cap,
        basis: b && value > 0 ? { label: str(b.label) || "EPS", value, note: str(b.note) } : null,
        median: Number.isFinite(m) && m > 0 ? m : null, draft: x.confirmed === false, next: str(x.next),
    };
};

// batch n: at or under batch n's price (the cheapest one reached); under: above batch 1, not above the cap; over: above the
// cap; wait: above batch 1 with no cap written
export type ZoneKind = "batch" | "under" | "over" | "wait" | "none";
export interface Zone { kind: ZoneKind; n: number }
export const zoneOf = (z: ZonePlan, last: number | null): Zone => {
    if (!last || last <= 0) return { kind: "none", n: 0 };
    const n = z.batches.filter((b) => last <= b).length;
    if (n) return { kind: "batch", n };
    return { kind: z.cap === null ? "wait" : last <= z.cap ? "under" : "over", n: 0 };
};
// price ÷ basis, one decimal as it is shown (null without a basis)
export const multiple = (z: ZonePlan, p: number | null): number | null => (z.basis && p ? Math.round((p / z.basis.value) * 10) / 10 : null);
// % from the last price to a price (negative: cheaper)
export const fromNow = (p: number, last: number | null): number | null => (last && last > 0 ? ((p - last) / last) * 100 : null);
// the batches as bought (the n-th buy fills batch n, as on NOTES) and the next one to buy
export const zoneState = (z: ZonePlan, buys: { p: number; date: string }[], last: number | null): PlanState => planState(z, buys, last);

// the ladder: each part as % of its width. Its scale covers the plan and the price; a cost or a past price far off the plan is
// left out (a wide scale would squeeze the bands), a price far off sits at the edge.
export interface Ladder { segs: { from: number; to: number; k: "b" | "under" | "over"; n: number }[]; keys: { k: string; at: number }[]; now: number | null; cost: number | null; dots: number[] }
export const ladder = (z: ZonePlan, last: number | null, cost: number | null, past: number[]): Ladder => {
    const low = z.batches[z.batches.length - 1], top = Math.max(z.cap ?? 0, z.batches[0]);
    const span = Math.max(top - low, top * 0.04), near = (v: number) => v >= low - span && v <= top + span;
    const dots = past.filter((v) => v > 0 && near(v)), c = cost && near(cost) ? cost : null;
    const all = [low, top, ...dots, ...(c ? [c] : []), ...(last ? [Math.min(Math.max(last, low - span), top + span)] : [])];
    const a = Math.min(...all) - span * 0.12, b = Math.max(...all) + span * 0.12;
    const at = (v: number) => Math.round(Math.min(100, Math.max(0, ((v - a) / (b - a)) * 100)) * 10) / 10;
    const segs: Ladder["segs"] = [];
    let from = 0;
    for (let n = z.batches.length; n >= 1; n--) { const to = at(z.batches[n - 1]); segs.push({ from, to, k: "b", n }); from = to; }
    if (z.cap && z.cap > z.batches[0]) { const to = at(z.cap); segs.push({ from, to, k: "under", n: 0 }); from = to; }
    segs.push({ from, to: 100, k: z.cap ? "over" : "under", n: 0 });
    // a label too close to the one before it is left out
    const keys: Ladder["keys"] = [];
    for (const k of [...z.batches.map((v, i) => ({ k: `B${i + 1}`, at: at(v) })).reverse(), ...(z.cap ? [{ k: "CAP", at: at(z.cap) }] : [])]) if (!keys.length || k.at - keys[keys.length - 1].at >= 7) keys.push(k);
    return { segs, keys, now: last ? at(last) : null, cost: c ? at(c) : null, dots: dots.map(at) };
};

// the page's order, kept per device: MINE (dragged; a new ticker comes last), NEAR batch 1 (cheapest against it first), TODAY
// (biggest rise first), A–Z; without a price: last
export type ZoneSort = "mine" | "near" | "today" | "az";
export const sortZones = (tks: string[], by: ZoneSort, o: { order: string[]; near: (tk: string) => number | null; today: (tk: string) => number | null }): string[] => {
    if (by === "az") return [...tks].sort((a, b) => a.localeCompare(b));
    const pos = new Map(o.order.map((tk, i) => [tk, i]));
    const key = (tk: string): number => (by === "mine" ? pos.get(tk) ?? 1e6 : by === "near" ? o.near(tk) ?? 1e6 : -(o.today(tk) ?? -1e6));
    return tks.map((tk, i) => ({ tk, i, k: key(tk) })).sort((a, b) => a.k - b.k || a.i - b.i).map((r) => r.tk);
};
