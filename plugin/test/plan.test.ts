import { test } from "node:test";
import assert from "node:assert/strict";
import { planFm, planState, readPlan } from "../src/calc/plan";

// made-up prices only
test("plan: read from the note, prices in hundredths", () => {
    assert.equal(readPlan(null), null);
    assert.equal(readPlan({ plan: {} }), null);
    assert.equal(readPlan({ plan: "x" }), null);
    assert.deepEqual(readPlan({ plan: { batches: [100, 95.5, 90], cap: 110 } }), { batches: [10000, 9550, 9000], cap: 11000 });
    assert.deepEqual(readPlan({ plan: { batches: [100, 0, "x"] } }), { batches: [10000], cap: null });
    assert.deepEqual(readPlan({ plan: { cap: 110 } }), { batches: [], cap: 11000 });
    assert.deepEqual(planFm({ batches: [10000, 9550], cap: 11000 }), { batches: [100, 95.5], cap: 110 });
    assert.deepEqual(planFm({ batches: [10000], cap: null }), { batches: [100] });
});

test("plan: batch n is the n-th buy; the rest are a distance from the last price", () => {
    const plan = { batches: [10000, 9500, 9000], cap: 10500 };
    const s = planState(plan, [{ p: 9980, date: "2026-10-14" }], 10250);
    assert.equal(s.bought, 1);
    assert.deepEqual(s.rows[0].bought, { p: 9980, date: "2026-10-14" });
    assert.equal(s.rows[0].away, null);
    assert.equal(s.next?.n, 2);
    assert.equal(Math.round(s.rows[1].away! * 10) / 10, -7.3);   // 95 against 102.50
    assert.equal(Math.round(s.rows[2].away! * 10) / 10, -12.2);
    assert.equal(s.over, false);
    assert.equal(planState(plan, [], 10600).over, true);
    assert.equal(planState(plan, [], null).rows[0].away, null);
    assert.equal(planState({ batches: [10000], cap: null }, [], 10000).over, null);
    const all = planState(plan, [{ p: 1, date: "a" }, { p: 2, date: "b" }, { p: 3, date: "c" }, { p: 4, date: "d" }], 9000);
    assert.equal(all.bought, 3);
    assert.equal(all.next, null);
});
