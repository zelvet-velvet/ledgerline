import type { FM } from "../data/store";

// Themes (#31, Vellum screens "Caps" and "Rules · option what to do", built 2026-12-04): tickers that rise and fall together
// share one cap, so filling a batch of one leaves less room on the others. Kept in Investment Config:
//   themes:
//     - name: AI server
//       tickers: ["2382", "2308"]
//       cap: 40%          (a share of the stock bucket, as single_stock_cap; or a flat amount; left out = the single-stock cap)
// Money in whole base currency, prices in hundredths.
export interface Theme { name: string; tickers: string[]; cap: string | number | null }
const arr = (v: unknown): FM[] => (Array.isArray(v) ? v : v ? [v] : []).filter((x) => x && typeof x === "object") as FM[];
export const readThemes = (fm: FM | null): Theme[] => arr(fm?.themes).map((t) => ({
    name: String(t.name ?? "").trim(),
    tickers: (Array.isArray(t.tickers) ? t.tickers : []).map((x: unknown) => String(x).trim().toUpperCase()).filter(Boolean),
    cap: typeof t.cap === "number" || (typeof t.cap === "string" && t.cap.trim()) ? (t.cap as string | number) : null,
})).filter((t) => t.name && t.tickers.length);
export const themeOf = (themes: Theme[], tk: string): Theme | null => themes.find((t) => t.tickers.includes(tk.toUpperCase())) ?? null;

// the theme's cap in whole money: "40%" of the stock bucket (stock cash + stock cost), a flat amount, else the single-stock cap
export const themeCap = (t: Theme, bucket: number, single: number): number => {
    if (t.cap === null) return single;
    const s = String(t.cap).trim();
    if (s.endsWith("%")) { const p = Number(s.slice(0, -1)); return p > 0 ? Math.round((bucket * Math.min(100, p)) / 100) : single; }
    const n = Math.round(Number(s));
    return n > 0 ? n : single;
};

// one batch still to buy: its ticker, its number, its price, and how many shares the room left gives it
export interface Left { tk: string; n: number; at: number; shares: number }
export interface ThemeRow { name: string; tickers: string[]; cap: number; cost: number; room: number; used: number; per: number; left: Left[] }
// cost: what is held of each ticker (whole money); plan: each ticker's batch prices and how many are bought.
// The room is split evenly over every batch not bought yet; each batch's share count is that money at its price, rounded down.
export const themeRow = (t: Theme, cap: number, cost: (tk: string) => number, plan: (tk: string) => { batches: number[]; bought: number } | null): ThemeRow => {
    const spent = t.tickers.reduce((s, tk) => s + Math.max(0, cost(tk)), 0);
    const room = cap - spent;
    const open: { tk: string; n: number; at: number }[] = [];
    for (const tk of t.tickers) { const p = plan(tk); if (p) p.batches.forEach((at, i) => { if (i >= p.bought && at > 0) open.push({ tk, n: i + 1, at }); }); }
    const per = room > 0 && open.length ? Math.floor(room / open.length) : 0;
    return { name: t.name, tickers: t.tickers, cap, cost: spent, room, used: cap > 0 ? Math.round((spent / cap) * 100) : 0, per,
        left: open.map((b) => ({ ...b, shares: Math.floor((per * 100) / b.at) })) };
};
