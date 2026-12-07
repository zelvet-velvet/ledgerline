import type { Bars } from "./chart";

// Score (#32, Vellum screen "Score", built 2026-12-04): every single-stock trade replayed as the same money in the benchmark
// (0050) on the same day. A buy of 15,000 on a day 0050 closed at 150.00 buys 100 benchmark shares; a sale of a third of what
// is held sells a third of the benchmark shares at that day's close. At the end: what the stock side has (what is held now +
// what the sales brought) against what the benchmark side would have (its shares at the last price + its sales).
// Money whole base currency, prices hundredths, shares × 10,000.
export interface ScoreTrade { date: string; type: "BUY" | "SELL"; cash: number; q: number }   // cash: buy −(gross + fee), sale +; q: shares × 10,000

// the benchmark's close on a day, else the last close before it (a holiday); null before its first bar
export const closeOn = (b: Bars | null | undefined, date: string): number | null => {
    if (!b?.c.length) return null;
    let at: number | null = null;
    for (let i = 0; i < b.d.length && b.d[i].slice(0, 10) <= date; i++) at = b.c[i];
    return at;
};

export interface Score { stock: number; bench: number; diff: number; pct: number; put: number }   // put: money put in (buys)
// trades oldest first; value: what is held of the stock now; last: the benchmark's last price. null when a trade's day has no close
export const replay = (trades: ScoreTrade[], close: (date: string) => number | null, value: number, last: number): Score | null => {
    let held = 0, bq = 0, sold = 0, bsold = 0, put = 0;
    for (const tr of trades) {
        const c = close(tr.date);
        if (!c || c <= 0) return null;
        if (tr.type === "BUY") {
            put += -tr.cash;
            bq += Math.round((-tr.cash * 100 * 10000) / c);
            held += tr.q;
        } else if (held > 0) {
            const q = Math.min(tr.q, held), out = q === held ? bq : Math.round((bq * q) / held);
            bsold += Math.round((out * c) / 1e6);
            bq -= out; held -= q; sold += tr.cash;
        }
    }
    if (!put) return null;
    const stock = value + sold, bench = Math.round((bq * last) / 1e6) + bsold;
    return { stock, bench, diff: stock - bench, pct: bench > 0 ? ((stock - bench) / bench) * 100 : 0, put };
};
// many tickers: the sums, the % against the benchmark side
export const total = (list: Score[]): Score | null => {
    if (!list.length) return null;
    const s = list.reduce((a, b) => ({ stock: a.stock + b.stock, bench: a.bench + b.bench, put: a.put + b.put }), { stock: 0, bench: 0, put: 0 });
    return { ...s, diff: s.stock - s.bench, pct: s.bench > 0 ? ((s.stock - s.bench) / s.bench) * 100 : 0 };
};
