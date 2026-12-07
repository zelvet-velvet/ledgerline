// A live redraw in place (#19): the page on screen takes the text and attributes of the page just built, so nothing under
// the scroller is replaced (on the phone, swapping the whole page on a price tick threw a long Watchlist back to the top,
// which desktop Chromium never did). Only when both pages have the same shape: rows with a key (data-k) may change order,
// anything else that differs (a row added or gone, another element) leaves the page as it is and returns false, and the
// caller swaps the page as before. The page on screen keeps its own buttons and their taps: only for a redraw whose data
// did not change (a price), never after a note changed.

// the still copy adopt() puts in the page being built for a kept part (a split-flap, a board) that is on the page on screen:
// in a morph the part on screen stays and the copy is dropped
export const STILL_ATTR = "data-zl-still";
let standOf: (el: Element) => HTMLElement | undefined = () => undefined;
export const setStandOf = (f: typeof standOf): void => { standOf = f; };

// the page on screen that stands in for a page built but never shown (a morph kept the old one): a tap on the new page's
// buttons (search, + TRADE) finds the app through it
const STAND_IN = new WeakMap<Element, HTMLElement>();
export const onScreen = (el: HTMLElement): HTMLElement => { let e = el; for (let i = 0; i < 50 && !e.isConnected && STAND_IN.has(e); i++) e = STAND_IN.get(e) as HTMLElement; return e; };

type Op = () => void;

const plan = (o: Element, n: Element, ops: Op[]): boolean => {
    if (n.hasAttribute(STILL_ATTR)) { const real = standOf(n); if (real && real !== o) ops.push(() => o.replaceWith(real)); return !!real; }
    if (o.tagName !== n.tagName) return false;
    // a canvas is drawn, not described by its attributes: the new one takes its place (same size: the same part redrawn)
    if (o instanceof HTMLCanvasElement) { ops.push(() => o.replaceWith(n)); return true; }
    if ((o as HTMLElement).dataset?.k !== (n as HTMLElement).dataset?.k) return false;
    // attributes: the new page's exactly
    const oa = Array.from(o.attributes), na = Array.from(n.attributes);
    if (oa.length !== na.length || na.some((a) => o.getAttribute(a.name) !== a.value)) {
        ops.push(() => {
            oa.forEach((a) => { if (!n.hasAttribute(a.name)) o.removeAttribute(a.name); });
            na.forEach((a) => { if (o.getAttribute(a.name) !== a.value) o.setAttribute(a.name, a.value); });
        });
    }
    const oc = Array.from(o.childNodes), nc = Array.from(n.childNodes);
    if (oc.length !== nc.length) return false;
    // rows with a key, in a new order (CHG % sort on a price tick): the old rows move to it, each then matched by its key
    const keyed = (l: ChildNode[]) => l.length > 1 && l.every((c) => c instanceof HTMLElement && c.dataset.k !== undefined);
    let olds = oc;
    if (keyed(oc) && keyed(nc)) {
        const by = new Map(oc.map((c) => [(c as HTMLElement).dataset.k, c]));
        if (by.size !== oc.length) return false;
        const order = nc.map((c) => by.get((c as HTMLElement).dataset.k));
        if (order.some((c) => !c)) return false;
        olds = order as ChildNode[];
        if (olds.some((c, i) => c !== oc[i])) ops.push(() => { (o as HTMLElement).append(...olds); });
    }
    for (let i = 0; i < nc.length; i++) {
        const a = olds[i], b = nc[i];
        if (a.nodeType !== b.nodeType) return false;
        if (a.nodeType === Node.TEXT_NODE) { if (a.nodeValue !== b.nodeValue) ops.push(() => { a.nodeValue = b.nodeValue; }); continue; }
        if (a.nodeType !== Node.ELEMENT_NODE) continue;
        if (!plan(a as Element, b as Element, ops)) return false;
    }
    return true;
};

// the page on screen (o) made like the page just built (n), or false (and nothing changed) when their shapes differ
export const morph = (o: HTMLElement, n: HTMLElement): boolean => {
    const ops: Op[] = [];
    if (!plan(o, n, ops)) return false;
    ops.forEach((op) => op());
    STAND_IN.set(n, o);
    return true;
};
