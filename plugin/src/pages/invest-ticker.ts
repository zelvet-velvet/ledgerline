// Invest chart pages: a holding (asset), any ticker, a holding's trades and journal
import { journalPath, minorOf, nextDca, Position, Trade } from "../calc/invest";
import { num, shortDate, today } from "../format";
import { t } from "../i18n";
import { adopt, empty, h, page } from "../ui";
import { figures, sec, summary, tileGrid } from "../ui/c";
import { holdingChart, liveOf, price2, shownTime } from "../ui/chart";
import { Flap } from "../ui/flap";
import { Drawing, readPrefs } from "../calc/chart";
import { DrawingsSheet } from "./drawings";
import { flowModes, sectorLine } from "./invest-flow";
import { flowCodes, flowsTile } from "./flows";
import type { PageOut } from "./index";
import { signed, pctS, qty, X, todayOf, atNow, flowTickers, guessCur, tickerBadge } from "./invest-shared";
import { thesisLine, thesisOf } from "./invest-thesis";
import { planNow, planPrice } from "./invest-notes";
import { checkState } from "../calc/thesis";
import { revenueTile } from "./invest-revenue";

// TRADE on a chart page: the rules check first (a buy), then the trade sheet (x.buy, the same from every page)
const tradeFab = (x: X, tk: string) => ({ icon: "plus", text: t("iTrade").toUpperCase(), label: t("iTrade"), onTap: () => x.buy(tk) });

export const LAST = new Map<string, Flap>();   // the last price split-flap per ticker: a new price flips from the old one

// S7: when the prices are from: "13:30" today, else "Nov 3 13:30"
export const asOfText = (ms: number | null): string => {
    if (!ms) return "";
    const d = new Date(ms), hm = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
    const day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    return t("iAsOf", { t: day === today() ? hm : `${shortDate(day)} ${hm}` });
};

// the watchlist heart (masthead, owner 2026-12-03): empty adds the ticker, filled removes it
const heartAct = (x: X, tk: string) => {
    const on = x.P.watch.includes(tk);
    return { icon: on ? "heart" : "heartempty", cls: "is-heart" + (on ? " is-on" : ""), pressed: on, label: t(on ? "iHeartOn" : "iHeartOff", { tk }), onTap: () => { void (on ? x.dropWatch(tk) : x.watchOn(tk)); } };
};

// the four tiles, the same on every ticker's page and always in the same place (owner, 2026-12-03: each page had its own set).
// One with nothing behind it (a US stock's 法人, an ETF's revenue, no trades yet) stays, dim and without a tap.
const tickerTiles = (x: X, el: HTMLElement, tk: string, p?: Position): void => {
    const { ctx } = x, thoughts = x.journal(tk);
    // an empty tile shows a dash and says why (owner picked "Ticker · option quiet controls", 2026-12-07: a big 0 read as a number)
    const none = (k: string, icon: string, why: string) => ({ k, icon, v: "\u2013", s: why, dim: true, off: true, onTap: () => undefined });
    const st = checkState(thesisOf(x, tk)?.check ?? "", today()), due = st === "due" || st === "soon";
    const off = !!p && p.trades.some((tr) => { const l = x.links.get(tr.id); return !l || !!l.diff; });   // a trade not booked, or off
    tileGrid(h(el, "div", "zl-c-group zl-tstrip"), [   // a ruled strip, not boxes (Vellum tiles E4a, owner 2026-11-18)
        flowsTile(ctx, tk, flowCodes(ctx, flowTickers(x.P))) ?? none(t("fRowK"), "flows", t("iTileTwOnly")),
        revenueTile(x, tk) ?? none(t("rvTile"), "receipt", t("iTileNoRev")),
        p?.trades.length ? { k: t("iTrades"), icon: "list", v: String(p.trades.length), s: "\u00a0", hot: off, onTap: () => ctx.push({ key: "trades:" + tk, title: t("iTrades") }) } : none(t("iTrades"), "list", t("iTileNoTrades")),
        // the notes page (thesis, batch plan, journal); loud while the thesis check is due or within 7 days
        { k: t("iJournal"), icon: "receipt", v: thoughts.length ? String(thoughts.length) : "\u2013", s: thoughts.length ? "\u00a0" : t("iTileNoThoughts"), dim: !thoughts.length && !due, hot: due, onTap: () => ctx.push({ key: "notes:" + tk, title: t("nTitle") }) },
    ]);
};

// One-screen chart page (owner, 2026-11-04: nothing much below the fold): last price, one strip with what you hold, the chart
// taking the room left, then tiles to the rest (法人 flows, trades, plan, journal)
export const assetPage = (x: X, p: Position): PageOut => {
    const { ctx } = x;
    const el = page(p.ticker);
    el.addClass("zl-c-stack");
    const costP = p.q > 0 ? p.avgP : null;   // cost per share in the asset's own currency, from its trades (calc/invest.ts: today's FX never moves it)
    // the thesis lives on the notes page (#25): the Journal tile opens it
    chartBlock(x, el, p.ticker, p.currency, costP);
    // the hold strip, four across (owner picked mock B, 2026-11-18): PLAN joined it from the tiles; a tap on it opens the plan sheet
    const next = nextDca(p.dca, today());
    // a single stock's PLAN is its batch plan (#25): batches bought / batches · the next batch's price; a tap opens its notes.
    // An ETF keeps its monthly plan (the next date; a tap opens the plan sheet).
    const stock = p.category === "stock", bp = stock ? planNow(x, p.ticker) : null;
    // (as the VALUE cell: the count with the label, PLAN 1/3, and the next batch's price as the value; all bought: 3/3)
    const nb = bp?.plan.batches.length ?? 0;
    const planK = stock && nb ? `${t("iPlanT")} ${bp!.s.bought}/${nb}` : t("iPlanT");
    const planV = !stock ? (next ? shortDate(next).toUpperCase() : "-") : !nb ? "-" : bp!.s.next ? planPrice(bp!.s.next.at) : `${nb}/${nb}`;
    const notes = () => ctx.push({ key: "notes:" + p.ticker, title: t("nTitle") });
    const hold = h(el, "div", "zl-c-group zl-hold is-4");
    // right under the last price, above the chart (owner's edit of Vellum C1, 2026-11-18): the price, then what you hold at it
    el.insertBefore(hold, el.querySelector(":scope > .zl-chartg"));
    // a quarter of the row: whole percents from 10 % up (+111%, not +110.78%), one decimal under it
    const valueK = (pl: number, cost: number) => { const v = cost > 0 ? (pl / cost) * 100 : 0, a = Math.abs(v); return `${t("iValueShort")} ${v > 0 ? "+" : v < 0 ? "\u2212" : ""}${a.toFixed(a >= 10 ? 0 : 1)}%`; };
    const items: [string, string, boolean][] = [
        [t("iYouHold"), qty(p.shares), false],
        [t("iAvgShort"), costP !== null ? price2(costP) : "-", false],
        [p.price !== null ? valueK(p.pl, p.cost) : t("iValueShort"), num(p.value), p.pl < 0],
        [planK, planV, false],
    ];
    const r = h(hold, "div", "zl-sum-items");
    const vals = items.map(([k, v, hot]) => { const it = h(r, "div"); return [h(it, "span", "zl-sum-k", k.toUpperCase()), h(it, "span", "zl-sum-v" + (hot ? " is-hot" : ""), v)]; });
    const plan = r.lastElementChild as HTMLElement;
    plan.addClass("zl-hold-go"); plan.toggleClass("is-dim", stock ? !bp?.plan.batches.length : !p.dca);
    plan.setAttr("role", "button"); plan.setAttr("aria-label", t("iPlanT"));
    plan.addEventListener("click", (e) => { e.preventDefault(); if (stock) notes(); else x.editPlan(p); });
    // VALUE NOW ±% follows each new quote in place (the page is not redrawn while it is open)
    const pr = ctx.plugin.prices, sym = pr.symbol(p.ticker);
    pr.onQuote((s) => {
        if (!el.isConnected) return false;
        if (s !== sym) return true;
        const q = atNow(pr, p.ticker, p);
        if (q.price === null) return true;
        vals[2][0].setText(valueK(q.pl, q.cost).toUpperCase());
        vals[2][1].setText(num(q.value));
        vals[2][1].toggleClass("is-hot", q.pl < 0); vals[2][1].toggleClass("is-up", q.pl > 0);
        return true;
    });
    tickerTiles(x, el, p.ticker, p);
    return { title: p.ticker, el, still: true, actions: [heartAct(x, p.ticker), drawAct(x, p.ticker)], fab: tradeFab(x, p.ticker), badge: tickerBadge(x, p.ticker) };
};

// C list: one holding's trades, newest first (the list grows: it may scroll), with realized profit and fees in the summary
export const tradesPage = (x: X, p: Position): PageOut => {
    const title = t("iTrades");
    const el = page(title);
    el.addClass("zl-c-list");
    summary(el, { key: "trades-" + p.ticker, label: `${p.ticker} · ${t("iRealized")}`, value: signed(p.realized), hot: p.realized < 0, items: [[t("iFees"), num(p.fees)], [t("iTrades"), String(p.trades.length)], ...(p.dropped > 0 ? [[t("iDropped"), qty(p.dropped), true] as [string, string, boolean]] : [])] });
    const g = h(el, "div", "zl-c-group");
    // S2: a trade whose Accounts entries do not add up to it says so (not booked at all, or off by how much)
    const gap = (tr: Trade): string => { const l = x.links.get(tr.id); return !l || !l.diff ? "" : ` · ${l.booked ? t("iBooksOff", { n: num(l.diff) }) : t("iNotBooked")}`; };
    figures(g, [...p.trades].sort((a, b) => b.date.localeCompare(a.date) || b.index - a.index).map((tr) => ({
        icon: tr.type === "SELL" ? "up" : "down", k: `${tr.type === "SELL" ? t("iSell") : t("iBuy")} ${qty(tr.shares)}`.toUpperCase(), s: `${tr.date ? shortDate(tr.date) : t("noDate")} · @ ${tr.price.toLocaleString()} ${p.currency}${tr.fee + tr.tax ? ` · ${t("iFeeN", { n: ((tr.fee + tr.tax) / minorOf(p.currency)).toLocaleString() })}` : ""}${tr.pending ? ` · ${t("iPending")}` : ""}${gap(tr)}`,
        v: num(Math.abs(tr.cash)), hot: !!gap(tr), onTap: () => x.editTrade(p, tr),
    })));
    return { title, el, fab: { icon: "plus", text: t("iTrade").toUpperCase(), label: t("iTrade"), onTap: () => x.buy(p.ticker) } };
};

// chart page (approved mock K): last price with today's change, then the chart. The drawing belongs to the open page (its
// frame: kept through redraws, gone once the page is left; owner, 2026-11-04); chart settings come from the ticker's note
// (Invest/<ticker>.md, beside its journal) and are changed in its settings sheet.
export const DRAWN = new WeakMap<object, Drawing[]>();
export const chartBlock = (x: X, el: HTMLElement, tk: string, currency: string, cost: number | null): void => {
    const { ctx } = x;
    // today's change always from the day bars (whatever interval the chart shows)
    const prices = ctx.plugin.prices, q = prices.get(tk), bars = prices.series(tk, "D")?.bars, live = liveOf(prices, tk);
    prices.refreshSeries(tk, "D");
    const lastP = live?.price ?? bars?.c[bars.c.length - 1] ?? null;
    const td = todayOf(prices, tk), ch = td?.ch ?? null;
    // the top as Vellum "2330 · top A ruled rows" (owner picked 2026-11-18): the price row (label, today's change a size up,
    // the split-flap), then the market around it in one ruled row of three cells
    const top = h(el, "div", "zl-c-group zl-c-top zl-lastp is-a");
    const row = h(top, "div", "zl-lastp-row");
    const lt = h(row, "div", "zl-lastp-l");
    // CURRENT PRICE while its market trades (prices.isOpen: clock + market calendar; before the open TWSE's fresh quote is
    // only yesterday's close), else LAST PRICE
    const isOpen = () => prices.isOpen(tk);
    // where the price is from, at the market's time (FUGLE · 11:43:53): its own line above the chart (owner, 2026-11-05: it
    // was cut beside the label)
    const kText = () => t(isOpen() ? "iNowPrice" : "iLastPrice");
    const srcText = () => { const q2 = prices.get(tk), a = q2?.asOf; const tm = a ? shownTime(prices.symbol(tk), a) : ""; return q2?.source ? `${q2.source.toUpperCase()}${tm ? ` · ${tm}` : ""}` : "\u00a0"; };
    const kEl = h(lt, "div", "zl-lastp-k", kText());
    h(lt, "div", "zl-lastp-s" + (ch !== null && ch < 0 ? " is-hot" : ch !== null && ch > 0 ? " is-up" : ""), !td ? asOfText(q?.asOf ?? null) : t("iToday", { n: `${td.ch > 0 ? "+" : td.ch < 0 ? "\u2212" : ""}${price2(Math.abs(td.ch))}`, p: pctS(td.pct) }));
    let f = LAST.get(tk);
    if (!f) { f = new Flap("md"); LAST.set(tk, f); }
    adopt(row, f.el);
    // no price yet (a first look at a ticker; owner, 2026-11-05: the top sat empty while it loaded): dark blank tiles with a
    // light running across them, the lines under the label dim bars; the first quote flips the tiles to the price
    let loading = lastP === null;
    f.set(lastP !== null ? price2(lastP) : "\u00a0".repeat(6));
    const flap = f, todayEl = lt.lastElementChild as HTMLElement;
    sectorLine(x, top, tk);   // 半導體 +1.20% | TAIEX +0.85% | REL +0.35% (Taiwan stocks)
    const loaded = (text: string) => { if (!loading) return; loading = false; top.removeClass("is-loading"); flap.set(text); };
    if (loading) {
        top.addClass("is-loading");
        // nothing after 15 s (no source has it): the dash, as before
        window.setTimeout(() => { if (!loading) return; loaded("-"); if (prices.failed(tk)) srcEl.setText(t("iNoSource")); }, 15000);
    }
    // live: a quote every 5 s while this page is on screen and its market trades (the exchanges publish about every 5 s;
    // faster only repeats the same number and risks being turned away), every 60 s while it is shut. The split-flap
    // and today's change update in place; the chart redraws itself.
    prices.onQuote((sym) => {
        if (!el.isConnected) return false;
        if (sym !== prices.symbol(tk)) return true;
        const lv = liveOf(prices, tk);
        if (!lv) return true;
        if (loading) loaded(price2(lv.price)); else flap.set(price2(lv.price));
        kEl.setText(kText()); srcEl.setText(srcText());
        const d = todayOf(prices, tk);
        if (d) { todayEl.setText(t("iToday", { n: `${d.ch > 0 ? "+" : d.ch < 0 ? "\u2212" : ""}${price2(Math.abs(d.ch))}`, p: pctS(d.pct) })); todayEl.toggleClass("is-hot", d.ch < 0); todayEl.toggleClass("is-up", d.ch > 0); }
        return true;
    });
    // with a Fugle key, Taiwan tickers stream their trades instead (polling stops while the stream is up)
    prices.watch(tk);
    let tick = 0;
    const poll = window.setInterval(() => {
        if (!el.isConnected) { window.clearInterval(poll); prices.unwatch(tk); return; }
        if (document.hidden || (!prices.isOpen(tk) && tick++ % 12)) return;
        void prices.live(tk);
    }, 5000);
    const cg = h(el, "div", "zl-c-group zl-c-fill zl-chartg");
    const srcRow = h(cg, "div", "zl-flow-top");
    const srcEl = h(srcRow, "div", "zl-ch-src", srcText());
    const memo = DRAWN.get(ctx.frame) ?? [];
    DRAWN.set(ctx.frame, memo);
    const cv = holdingChart(cg, { ticker: tk, currency, prices, prefs: readPrefs(ctx.plugin.store.fm(journalPath(tk))), cost, memo, height: 0, onLeave: () => ctx.pop(), fullLine: thesisLine(x, tk) });
    flowModes(x, srcRow, cg, tk, cv.el);   // Taiwan stocks: CANDLE · FOOTPRINT · VOLUME HEAT
    // Vellum "2330 · page D2 controls under the chart" (owner picked 2026-11-18): the readout line, the MA line, the source over
    // the plot, the plot, then by the thumb the ranges and one row of CANDLE · FOOTPRINT · HEAT and FIB · LINE · LEVEL. The chart
    // only refills these rows, never replaces them, so they can move (css .zl-ch.is-d2 orders them)
    // the kind / draw row hangs on the chart group, not the chart: FOOTPRINT and HEAT hide the candle chart, and the switch must
    // stay to come back (owner, 2026-11-18: no way back to the chart); the draw tools hide while it is not the candles
    const box = cv.el, dock = h(cg, "div", "zl-ch zl-ch-dock");   // zl-ch: the tool buttons keep their look
    const fm = srcRow.querySelector(":scope > .zl-fmode"), tools = box.querySelector(":scope > .zl-ch-tools");
    // Vellum "Chart · view and draw row" R4 (owner picked 2026-11-18): the views as a compact switch, one DRAW button; DRAW swaps
    // the row for FIB · LINE · LEVEL and DONE while drawing (DONE also puts down a tool still armed)
    if (fm) dock.appendChild(fm);
    // quiet controls (owner picked Vellum "Ticker · option quiet controls", 2026-12-07): DRAW is a dim word, no frame
    const drawB = h(dock, "button", "zl-ch-drawb", t("dDraw").toUpperCase());
    if (tools) dock.appendChild(tools);
    const doneB = h(dock, "button", "zl-ch-doneb", t("done").toUpperCase());
    drawB.addEventListener("click", (e) => { e.preventDefault(); dock.addClass("is-drawing"); });
    doneB.addEventListener("click", (e) => {
        e.preventDefault();
        (tools?.querySelector("button.zl-ch-tool.is-on") as HTMLElement | null)?.click();
        dock.removeClass("is-drawing");
    });
    // leaving the candles (FOOTPRINT, HEAT) closes the tools
    fm?.addEventListener("click", () => dock.removeClass("is-drawing"));
    box.insertBefore(srcRow, box.querySelector(":scope > .zl-ch-plot"));
    box.addClass("is-d2");
};
// the thesis on a chart page (owner picked mock B, 2026-11-18: the chart takes the room): the full chart's one line (next check,
// what must hold, vs 0050); a tap floats the whole card over the chart
// the sliders (masthead, beside the heart): the settings sheet (Fib levels, snap, cost line, MA), kept in the ticker's note
export const drawAct = (x: X, tk: string) => ({ icon: "settings", cls: "is-chartset", label: t("dTitle", { tk }), onTap: () => new DrawingsSheet(x.ctx.app, x.ctx.plugin.store, tk, () => x.addThought(tk)).open() });

// C detail: any ticker not held (watchlist rows, the scope): the same page as a holding's, its strip in dashes until you buy
export const tickerPage = (x: X, tk: string): PageOut => {
    const { ctx, P } = x;
    const prices = ctx.plugin.prices, p = P.positions.find((q) => q.ticker === tk);   // sold out: its trades are still there
    prices.refresh([prices.symbol(tk)]);
    const el = page(tk);
    el.addClass("zl-c-stack");
    chartBlock(x, el, tk, guessCur(prices.symbol(tk)), null);
    // the hold strip keeps its place, so the chart never moves between tickers; a batch plan written before the first buy shows
    const bp = planNow(x, tk), nb = bp?.plan.batches.length ?? 0;
    const r = h(h(el, "div", "zl-c-group zl-hold is-4 is-none"), "div", "zl-sum-items");
    el.insertBefore(r.parentElement!, el.querySelector(":scope > .zl-chartg"));
    for (const k of [t("iYouHold"), t("iAvgShort"), t("iValueShort")]) { const it = h(r, "div"); h(it, "span", "zl-sum-k", k.toUpperCase()); h(it, "span", "zl-sum-v", "-"); }
    const plan = h(r, "div", "zl-hold-go" + (nb ? "" : " is-dim"));
    h(plan, "span", "zl-sum-k", (nb ? `${t("iPlanT")} ${bp!.s.bought}/${nb}` : t("iPlanT")).toUpperCase());
    h(plan, "span", "zl-sum-v", !nb ? "-" : bp!.s.next ? planPrice(bp!.s.next.at) : `${nb}/${nb}`);
    plan.setAttr("role", "button"); plan.setAttr("aria-label", t("iPlanT"));
    plan.addEventListener("click", (e) => { e.preventDefault(); ctx.push({ key: "notes:" + tk, title: t("nTitle") }); });
    tickerTiles(x, el, tk, p);
    return { title: tk, el, still: true, actions: [heartAct(x, tk), drawAct(x, tk)], fab: tradeFab(x, tk), badge: tickerBadge(x, tk) };
};

// S4 C list: the holding's journal, newest first (each trade's "why" and loose thoughts); the last row opens the note itself
export const journalPage = (x: X, tk: string): PageOut => {
    const { ctx } = x;
    const title = t("iJournal");
    const el = page(title);
    el.addClass("zl-c-list");
    const g = h(el, "div", "zl-c-group");
    sec(g, tk);
    const js = x.journal(tk);
    figures(g, [
        ...(js.length ? js.map((j) => ({ icon: j.trade ? "invest" : "list", k: j.date ? shortDate(j.date).toUpperCase() : t("noDate").toUpperCase(), s: j.why, v: "" })) : [{ k: t("iJournalNone").toUpperCase(), v: "-", dim: true }]),
        ...(ctx.plugin.store.file(journalPath(tk)) ? [{ icon: "receipt", k: t("iOpenNote").toUpperCase(), v: "", onTap: () => { void ctx.plugin.openPath(journalPath(tk)); } }] : []),
    ]);
    return { title, el, fab: { icon: "plus", text: t("iThought").toUpperCase(), label: t("iThought"), onTap: () => x.addThought(tk) } };
};
