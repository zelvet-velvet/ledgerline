import { test } from "node:test";
import assert from "node:assert/strict";
import { readThemes, themeCap, themeOf, themeRow } from "../src/calc/caps";
import { closeOn, replay, total } from "../src/calc/score";

// made-up numbers only
test("caps: themes read from the config, a ticker finds its theme", () => {
    const th = readThemes({ themes: [{ name: "AI server", tickers: [2382, "2308"], cap: "40%" }, { name: "", tickers: ["1"] }, { name: "Empty" }] });
    assert.deepEqual(th, [{ name: "AI server", tickers: ["2382", "2308"], cap: "40%" }]);
    assert.equal(themeOf(th, "2308")?.name, "AI server");
    assert.equal(themeOf(th, "2330"), null);
    assert.deepEqual(readThemes(null), []);
});
test("caps: the theme's cap is a share, a flat amount, else the single-stock cap", () => {
    const t = (cap: string | number | null) => ({ name: "x", tickers: ["1"], cap });
    assert.equal(themeCap(t("40%"), 50000, 12000), 20000);
    assert.equal(themeCap(t(15000), 50000, 12000), 15000);
    assert.equal(themeCap(t(null), 50000, 12000), 12000);
    assert.equal(themeCap(t("0%"), 50000, 12000), 12000);
    assert.equal(themeCap(t("250%"), 50000, 12000), 50000);
});
test("caps: one cap shared, its room split over the batches not bought", () => {
    const r = themeRow({ name: "AI", tickers: ["A", "B"], cap: null }, 20000, (tk) => (tk === "A" ? 8000 : 0),
        (tk) => (tk === "A" ? { batches: [29000, 26500, 24000], bought: 1 } : { batches: [120000, 110000], bought: 0 }));
    assert.equal(r.cost, 8000);
    assert.equal(r.room, 12000);
    assert.equal(r.used, 40);
    assert.equal(r.per, 3000);   // 12,000 over A's B2, B3 and B's B1, B2
    assert.deepEqual(r.left.map((l) => `${l.tk}${l.n}:${l.shares}`), ["A2:11", "A3:12", "B1:2", "B2:2"]);
    const over = themeRow({ name: "AI", tickers: ["A"], cap: null }, 5000, () => 8000, () => ({ batches: [100], bought: 0 }));
    assert.equal(over.room, -3000);
    assert.equal(over.per, 0);
    assert.equal(over.left[0].shares, 0);
});
test("score: the benchmark's close on a day, or the last before it", () => {
    const b = { d: ["2026-10-01", "2026-10-02", "2026-10-05"], o: [], h: [], l: [], c: [15000, 15100, 15300], v: [], ohlc: false };
    assert.equal(closeOn(b, "2026-10-02"), 15100);
    assert.equal(closeOn(b, "2026-10-04"), 15100);
    assert.equal(closeOn(b, "2026-09-30"), null);
    assert.equal(closeOn(null, "2026-10-02"), null);
});
test("score: each trade replayed as the benchmark on its day", () => {
    const c: Record<string, number> = { "2026-10-01": 15000, "2026-11-01": 20000 };
    // buy 15,000 at a 150.00 close: 100 benchmark shares; sell half on a 200.00 close: 50 sold for 10,000
    const s = replay([{ date: "2026-10-01", type: "BUY", cash: -15000, q: 20000 }, { date: "2026-11-01", type: "SELL", cash: 9000, q: 10000 }], (d) => c[d] ?? null, 8000, 18000)!;
    assert.deepEqual(s, { stock: 17000, bench: 19000, diff: -2000, pct: (-2000 / 19000) * 100, put: 15000 });
    assert.equal(replay([{ date: "2026-09-01", type: "BUY", cash: -100, q: 10000 }], () => null, 100, 100), null);   // no close that day
    assert.equal(replay([], () => 1, 0, 1), null);
    const t = total([s, { stock: 3000, bench: 1000, diff: 2000, pct: 200, put: 1000 }])!;
    assert.equal(t.diff, 0);
    assert.equal(t.stock, 20000);
});
