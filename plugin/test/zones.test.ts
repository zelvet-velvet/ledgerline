import { test } from "node:test";
import assert from "node:assert/strict";
import { fromNow, ladder, multiple, readZone, sortZones, zoneOf, zoneState } from "../src/calc/zones";

// made-up prices only
const fm = { plan: { batches: [100, 95, 90], cap: 110, basis: { label: "EPS", value: 5.2, note: "next year" }, medianMultiple: 21.5, confirmed: false, next: "Batch 1 after the report" } };
test("zones: the plan with its basis, the batches from dear to cheap", () => {
    assert.equal(readZone(null), null);
    assert.equal(readZone({ plan: { cap: 110 } }), null);   // a cap alone is no zone
    assert.deepEqual(readZone(fm), { batches: [10000, 9500, 9000], cap: 11000, basis: { label: "EPS", value: 520, note: "next year" }, median: 21.5, draft: true, next: "Batch 1 after the report" });
    assert.deepEqual(readZone({ plan: { batches: [90, 100] } }), { batches: [10000, 9000], cap: null, basis: null, median: null, draft: false, next: "" });
    assert.equal(readZone({ plan: { batches: [90], basis: { value: 0 } } })?.basis, null);
});
test("zones: the zone at each edge", () => {
    const z = readZone(fm)!, at = (p: number | null) => { const q = zoneOf(z, p); return q.kind + q.n; };
    assert.deepEqual([8000, 9000, 9001, 9500, 9501, 10000, 10001, 11000, 11001, null, 0].map(at), ["batch3", "batch3", "batch2", "batch2", "batch1", "batch1", "under0", "under0", "over0", "none0", "none0"]);
    assert.equal(zoneOf({ ...z, cap: null }, 10001).kind, "wait");
});
test("zones: multiple, distance, the next batch", () => {
    const z = readZone(fm)!;
    assert.equal(multiple(z, 10400), 20);
    assert.equal(multiple({ ...z, basis: null }, 10400), null);
    assert.equal(Math.round(fromNow(9500, 10000)! * 10) / 10, -5);
    assert.equal(fromNow(9500, null), null);
    const s = zoneState(z, [{ p: 9980, date: "2026-10-14" }], 10000);
    assert.equal(s.bought, 1);
    assert.equal(s.next?.n, 2);
    assert.equal(Math.round(s.next!.away!), -5);
});
test("zones: the ladder keeps its order, leaves out what is far off", () => {
    const z = readZone(fm)!, l = ladder(z, 10400, 9800);
    assert.equal(l.segs.map((s) => s.k + s.n).join(), "b3,b2,b1,under0,over0");
    l.segs.forEach((s, i) => { assert.ok(s.to >= s.from); if (i) assert.equal(s.from, l.segs[i - 1].to); });
    assert.equal(l.segs[4].to, 100);
    assert.deepEqual(l.keys.map((k) => k.k), ["B3", "B2", "B1", "CAP"]);
    assert.ok(l.cost !== null && l.now !== null && l.cost < l.now);
    assert.equal(ladder(z, 10400, 100).cost, null);   // a cost far off the plan
    assert.equal(ladder(z, 90000, null).now, 100);
    assert.equal(ladder(z, null, null).now, null);
    assert.deepEqual(ladder({ ...z, cap: null }, 10400, null).segs.map((s) => s.k), ["b", "b", "b", "under"]);
    // a buy's line sits where its price is: on B1's mark at B1, clamped to the ends when far off
    assert.equal(l.pos(z.batches[0]), l.keys.find((k) => k.k === "B1")!.at);
    assert.equal(l.pos(1), 0);
    assert.equal(l.pos(1e9), 100);
});
test("zones: sorts", () => {
    const o = { order: ["C", "A"], near: (t: string) => ({ A: 5, B: -3 } as Record<string, number>)[t] ?? null, today: (t: string) => ({ B: 1, C: 2 } as Record<string, number>)[t] ?? null };
    assert.deepEqual(sortZones(["A", "B", "C"], "mine", o), ["C", "A", "B"]);
    assert.deepEqual(sortZones(["A", "B", "C"], "near", o), ["B", "A", "C"]);
    assert.deepEqual(sortZones(["A", "B", "C"], "today", o), ["C", "B", "A"]);
    assert.deepEqual(sortZones(["C", "B", "A"], "az", o), ["A", "B", "C"]);
});
