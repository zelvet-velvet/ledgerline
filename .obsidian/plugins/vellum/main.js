"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/main.ts
var main_exports = {};
__export(main_exports, {
  default: () => VellumPlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian6 = require("obsidian");

// src/editor.ts
var import_obsidian3 = require("obsidian");

// src/devices.ts
var KINDS = [["phone", "Phone"], ["tablet", "Tablet"], ["window", "Window"], ["web", "Web page"]];
var DEVICES = [
  { id: "iphone-air", brand: "Apple", name: "iPhone Air", w: 420, h: 912, radius: 62, kind: "phone", cut: "island", top: 68, bottom: 34, side: { left: 68, bottom: 21 } },
  { id: "iphone-16-pro", brand: "Apple", name: "iPhone 16 Pro / 17 / 17 Pro", w: 402, h: 874, radius: 62, kind: "phone", cut: "island", top: 62, bottom: 34, side: { left: 62, bottom: 21 } },
  { id: "iphone-16-pro-max", brand: "Apple", name: "iPhone 16 Pro Max / 17 Pro Max", w: 440, h: 956, radius: 62, kind: "phone", cut: "island", top: 62, bottom: 34, side: { left: 62, bottom: 21 } },
  { id: "iphone-16", brand: "Apple", name: "iPhone 16", w: 393, h: 852, radius: 55, kind: "phone", cut: "island", top: 59, bottom: 34, side: { left: 59, bottom: 21 } },
  { id: "iphone-14", brand: "Apple", name: "iPhone 13 / 14", w: 390, h: 844, radius: 47, kind: "phone", cut: "notch", top: 47, bottom: 34, side: { left: 47, bottom: 21 } },
  { id: "iphone-12-pro-max", brand: "Apple", name: "iPhone 12 Pro Max", w: 428, h: 926, radius: 53, kind: "phone", cut: "notch", top: 47, bottom: 34, side: { left: 47, bottom: 21 } },
  { id: "iphone-12", brand: "Apple", name: "iPhone 12 / 12 Pro", w: 390, h: 844, radius: 47, kind: "phone", cut: "notch", top: 47, bottom: 34, side: { left: 47, bottom: 21 } },
  { id: "iphone-12-mini", brand: "Apple", name: "iPhone 12 mini", w: 375, h: 812, radius: 44, kind: "phone", cut: "notch", top: 50, bottom: 34, side: { left: 50, bottom: 21 } },
  { id: "iphone-se", brand: "Apple", name: "iPhone SE", w: 375, h: 667, radius: 0, kind: "phone", cut: "none", top: 20, bottom: 0, side: { left: 0, bottom: 0 } },
  { id: "pixel-8", brand: "Google", name: "Pixel 8", w: 412, h: 915, radius: 40, kind: "phone", cut: "hole", top: 32, bottom: 24, side: { left: 32, bottom: 24 } },
  { id: "galaxy-s24", brand: "Samsung", name: "Galaxy S24 / S25", w: 360, h: 780, radius: 36, kind: "phone", cut: "hole", top: 32, bottom: 24, side: { left: 32, bottom: 24 } }
];
DEVICES.push({ id: "galaxy-s25-ultra", brand: "Samsung", name: "Galaxy S25 Ultra", w: 412, h: 891, radius: 24, kind: "phone", cut: "hole", top: 32, bottom: 24, side: { left: 32, bottom: 24 } });
var customDevice = (w, h, kind = "phone") => {
  const id = `custom-${w}x${h}${kind === "phone" ? "" : `-${kind}`}`, name = `Custom ${w} \xD7 ${h}`;
  if (kind === "phone") return { id, brand: "Custom", name, kind, w, h, radius: 40, cut: "none", top: 44, bottom: 24, side: { left: 0, bottom: 20 } };
  if (kind === "tablet") return { id, brand: "Custom", name, kind, w, h, radius: 18, cut: "none", top: 24, bottom: 20, side: { left: 0, bottom: 20 } };
  return { id, brand: "Custom", name, kind, w, h, radius: 0, cut: "none", top: 0, bottom: 0, side: { left: 0, bottom: 0 } };
};
var deviceOf = (id) => {
  const m = /^custom-(\d{3,4})x(\d{3,4})(?:-(tablet|window|web))?$/.exec(id ?? "");
  if (m) return customDevice(Number(m[1]), Number(m[2]), m[3] ?? "phone");
  return DEVICES.find((d) => d.id === id) ?? DEVICES[0];
};
var barOf = (d) => d.kind === "phone" || d.kind === "tablet" ? "ios" : "none";
var framed = (d, radius) => radius === void 0 ? d : { ...d, radius };
var screenOf = (d, side) => side ? { W: d.h, H: d.w, safe: { top: 0, left: d.side.left, right: d.side.left, bottom: d.side.bottom } } : { W: d.w, H: d.h, safe: { top: d.top, left: 0, right: 0, bottom: d.bottom } };

// src/model.ts
var frameOfDoc = (v, doc) => {
  if (typeof v.radius === "number" && v.radius >= 0) doc.radius = v.radius;
  const b = v.bar;
  if (b && typeof b === "object") {
    const bar = {};
    if (b.style === "ios" || b.style === "android" || b.style === "none") bar.style = b.style;
    for (const k of ["fill", "ink", "time"]) if (typeof b[k] === "string" && b[k]) bar[k] = b[k];
    if (Object.keys(bar).length) doc.bar = bar;
  }
};
var GRAVITIES = ["tl", "t", "tr", "l", "c", "r", "bl", "b", "br"];
var uid = () => Math.random().toString(36).slice(2, 8);
var parseDoc = (source) => {
  const empty = { id: uid(), device: "iphone-16-pro", pages: [] };
  if (!source.trim()) return { doc: empty };
  try {
    const v = JSON.parse(source);
    if (!v || typeof v !== "object" || !Array.isArray(v.pages)) return { doc: empty, error: "A vellum block is a JSON object with a pages list." };
    const ok = (list) => list.filter((b) => b && typeof b.x === "number").map((b) => ({ ...b, items: Array.isArray(b.items) ? b.items : [] }));
    const pages = v.pages.filter((p) => p && typeof p.id === "string" && Array.isArray(p.blocks)).map((p) => {
      const q = { ...p, name: String(p.name ?? "Page"), blocks: ok(p.blocks) };
      if (Array.isArray(p.land)) q.land = ok(p.land);
      else delete q.land;
      if (q.side) {
        if (!q.land) {
          q.land = q.blocks;
          q.blocks = [];
        }
        delete q.side;
      }
      if (q.inherit !== true) delete q.inherit;
      if (Array.isArray(p.marks)) {
        q.marks = p.marks.filter((m) => m && typeof m.id === "string" && ["note", "area", "line"].includes(m.kind) && typeof m.x === "number" && typeof m.y === "number");
        if (!q.marks.length) delete q.marks;
        for (const m of q.marks ?? []) {
          for (const k of ["tx", "ty"]) if (m[k] !== void 0 && (typeof m[k] !== "number" || m.kind !== "note")) delete m[k];
          if (m.side !== void 0 && (m.kind !== "note" || !["left", "right", "above", "below"].includes(m.side))) delete m.side;
        }
      } else delete q.marks;
      return q;
    });
    const doc = { id: typeof v.id === "string" ? v.id : uid(), device: typeof v.device === "string" ? v.device : empty.device, pages };
    const sf = insetsOf(v.safe), sl = insetsOf(v.safeLand);
    if (sf) doc.safe = sf;
    if (sl) doc.safeLand = sl;
    frameOfDoc(v, doc);
    coloursOfDoc(v, doc);
    if (v.build === true) doc.build = true;
    return { doc };
  } catch (e) {
    return { doc: empty, error: `The vellum JSON could not be read: ${e.message}` };
  }
};
var serialiseDoc = (d) => `{"id": ${JSON.stringify(d.id)}, "device": ${JSON.stringify(d.device)}, ` + (d.safe ? `"safe": ${JSON.stringify(d.safe)}, ` : "") + (d.safeLand ? `"safeLand": ${JSON.stringify(d.safeLand)}, ` : "") + (d.radius !== void 0 ? `"radius": ${d.radius}, ` : "") + (d.bar ? `"bar": ${JSON.stringify(d.bar)}, ` : "") + (d.colors ? `"colors": ${JSON.stringify(d.colors)}, ` : "") + (d.themes ? `"themes": ${JSON.stringify(d.themes)}, ` : "") + (d.theme ? `"theme": ${JSON.stringify(d.theme)}, ` : "") + (d.build ? `"build": true, ` : "") + `"pages": [
` + d.pages.map((p) => "  " + JSON.stringify(p)).join(",\n") + "\n]}";
var paletteOf = (v) => {
  if (!v || typeof v !== "object" || Array.isArray(v)) return void 0;
  const out = {};
  for (const [k, c] of Object.entries(v)) if (k && typeof c === "string" && c.trim()) out[k] = c.trim();
  return Object.keys(out).length ? out : void 0;
};
var coloursOfDoc = (v, doc) => {
  const c = paletteOf(v.colors);
  if (c) doc.colors = c;
  if (v.themes && typeof v.themes === "object" && !Array.isArray(v.themes)) {
    const t = {};
    for (const [k, p] of Object.entries(v.themes)) if (k && p && typeof p === "object" && !Array.isArray(p)) t[k] = paletteOf(p) ?? {};
    if (Object.keys(t).length) doc.themes = t;
  }
  if (typeof v.theme === "string" && v.theme) doc.theme = v.theme;
};
var themeOn = (doc, dark, pick) => {
  const t = doc.themes;
  if (!t) return void 0;
  let n = pick ?? doc.theme;
  if (!n) return void 0;
  if (n === "auto") n = dark ? "dark" : "light";
  return n in t ? n : void 0;
};
var hasAuto = (doc) => !!doc.themes?.light && !!doc.themes?.dark;
var docColours = (doc, theme) => ({ ...doc.colors, ...theme ? doc.themes?.[theme] : void 0 });
var insetsOf = (v) => {
  if (!v || typeof v !== "object") return void 0;
  const out = {};
  for (const k of ["top", "bottom", "left", "right"]) {
    const n = v[k];
    if (typeof n === "number" && n >= 0 && n <= 400) out[k] = n;
  }
  return Object.keys(out).length ? out : void 0;
};
var axes = (g = "tl") => [g.includes("l") ? -1 : g.includes("r") ? 1 : 0, g.includes("t") ? -1 : g.includes("b") ? 1 : 0];
var gravityOf = (x, y) => GRAVITIES[(y + 1) * 3 + (x + 1)];
var findItem = (items2, id) => {
  for (const it of items2) {
    if (it.id === id) return { item: it, list: items2 };
    if (it.items) {
      const f = findItem(it.items, id);
      if (f) return f;
    }
  }
  return null;
};
var parentOf = (items2, id, up = null) => {
  for (const it of items2) {
    if (it.id === id) return up;
    if (it.items) {
      const f = parentOf(it.items, id, it);
      if (f !== void 0) return f;
    }
  }
  return void 0;
};
var cloneItem = (it) => ({ ...JSON.parse(JSON.stringify(it)), id: uid(), ...it.items ? { items: it.items.map(cloneItem) } : {} });
var newItem = (type) => {
  const id = uid();
  switch (type) {
    case "text":
      return { id, type, v: "Text", size: 15, g: "tl", dx: 16, dy: 16 };
    case "rect":
      return { id, type, g: "tl", dx: 16, dy: 16, w: 80, h: 48, fill: "tile", r: 8 };
    case "ellipse":
      return { id, type, g: "tl", dx: 16, dy: 16, w: 48, h: 48, fill: "tile" };
    case "line":
      return { id, type, g: "t", dx: 0, dy: 16, w: "fill", h: 1, fill: "line" };
    case "row":
      return { id, type, g: "tl", dx: 16, dy: 16, gap: 8, cross: "center", items: [{ id: uid(), type: "text", v: "One", size: 13 }, { id: uid(), type: "text", v: "Two", size: 13 }] };
    case "col":
      return { id, type, g: "tl", dx: 16, dy: 16, gap: 4, items: [{ id: uid(), type: "text", v: "Line one", size: 15 }, { id: uid(), type: "text", v: "Line two", size: 13, color: "dim" }] };
    case "img":
      return { id, type, g: "tl", dx: 16, dy: 16, w: 120, h: 80, src: "", fit: "cover", r: 8 };
    case "icon":
      return { id, type, g: "tl", dx: 16, dy: 16, name: "sparkles", size: 20 };
    case "group":
      return { id, type, g: "tl", dx: 16, dy: 16, w: 80, h: 48, items: [] };
  }
};
var childrenOf = (pages, id) => pages.filter((p) => id ? p.parent === id : !p.parent || !pages.some((q) => q.id === p.parent));
var subtreeOf = (pages, id) => {
  const out = /* @__PURE__ */ new Set([id]);
  for (let grew = true; grew; ) {
    grew = false;
    for (const p of pages) if (p.parent && out.has(p.parent) && !out.has(p.id)) {
      out.add(p.id);
      grew = true;
    }
  }
  return out;
};
var frameOf = (pages, p) => p.inherit && p.parent ? pages.find((q) => q.id === p.parent && q.id !== p.id) : void 0;
var layersOf = (pages, p, land, seen = /* @__PURE__ */ new Set()) => {
  const own = (land ? p.land : p.blocks) ?? [], par = frameOf(pages, p);
  if (!par || seen.has(p.id)) return own.map((block) => ({ block }));
  seen.add(p.id);
  const base = layersOf(pages, par, land, seen).map((l) => ({ block: l.block, from: l.from ?? par.id }));
  const mine = new Map(own.map((b) => [b.id, b]));
  const out = base.map((l) => {
    const b = mine.get(l.block.id);
    return b ? { block: b, over: l.from } : l;
  });
  for (const b of own) if (!base.some((l) => l.block.id === b.id)) out.push({ block: b });
  return out;
};
var drawnBlocks = (pages, p, land) => layersOf(pages, p, land).map((l) => l.block);
var bgOf = (pages, p, seen = /* @__PURE__ */ new Set()) => {
  if (p.bg || seen.has(p.id)) return p.bg;
  seen.add(p.id);
  const f = frameOf(pages, p);
  return f ? bgOf(pages, f, seen) : void 0;
};

// src/render.ts
var import_obsidian = require("obsidian");
var BASE_THEME = {
  colors: {
    paper: "var(--background-primary)",
    text: "var(--text-normal)",
    dim: "var(--text-muted)",
    line: "var(--background-modifier-border)",
    tile: "var(--background-secondary)",
    loud: "var(--color-red)",
    accent: "var(--interactive-accent)"
  },
  fonts: { ui: "var(--font-interface)", display: "var(--font-interface)", mono: "var(--font-monospace)" }
};
var UI_COLORS = [
  { id: "panels", name: "Panels", group: "Surfaces", vars: ["--background-primary"] },
  { id: "side", name: "Side areas", group: "Surfaces", vars: ["--background-secondary"] },
  { id: "hover", name: "Hover", group: "Surfaces", vars: ["--background-modifier-hover"] },
  { id: "device", name: "Device area", group: "Surfaces", vars: ["--vlu-device"], follow: "var(--background-secondary)" },
  // under the screens list; side areas until set
  { id: "field", name: "Input boxes", group: "Surfaces", vars: ["--background-modifier-form-field"] },
  { id: "border", name: "Borders", group: "Lines", vars: ["--background-modifier-border"] },
  { id: "borderh", name: "Borders on hover", group: "Lines", vars: ["--background-modifier-border-hover"] },
  { id: "text", name: "Text", group: "Text", vars: ["--text-normal"] },
  { id: "muted", name: "Secondary text", group: "Text", vars: ["--text-muted"] },
  { id: "faint", name: "Faint text", group: "Text", vars: ["--text-faint"] },
  { id: "onaccent", name: "Text on accent", group: "Text", vars: ["--text-on-accent"] },
  { id: "accent", name: "Accent", group: "Accent", vars: ["--interactive-accent"] },
  { id: "accenth", name: "Accent hover", group: "Accent", vars: ["--interactive-accent-hover"] },
  { id: "red", name: "Warnings", group: "Signals", vars: ["--color-red", "--text-error"] },
  { id: "guide", name: "Snap guides", group: "Signals", vars: ["--vlu-guide"], follow: "var(--color-pink, #e93147)" },
  // its own variable: block kinds use Obsidian's pink too
  { id: "measure", name: "Measure", group: "Signals", vars: ["--vlu-measure"], follow: "var(--interactive-accent)" },
  // M + drag: the area, frames, gaps and sizes
  { id: "mock", name: "Mock screens", group: "Signals", vars: ["--vlu-mock"], follow: "var(--color-orange, #ec7500)" },
  // a proposal's frame, tag and name, everywhere it shows
  { id: "changed", name: "Agent", group: "Signals", vars: ["--vlu-changed"], follow: "var(--color-yellow, #e0ac00)" },
  // the agent: a screen it changed (waiting for Keep or Undo), its rounds in History
  { id: "edited", name: "Not built", group: "Signals", vars: ["--vlu-edited"], follow: "var(--color-green, #08b94e)" }
  // you: a screen you edited since it was built (waiting for the agent), your rounds in History
];
var EDITOR_THEMES = {
  Light: {
    panels: "#ECE9E1",
    side: "#E3DFD5",
    hover: "#1C1B1914",
    device: "#E3DFD5",
    field: "#F6F3EC",
    border: "#D5D1C7",
    borderh: "#6D6A63",
    text: "#1C1B19",
    muted: "#6D6A63",
    faint: "#8C887F",
    onaccent: "#F6F3EC",
    accent: "#E8461F",
    accenth: "#D13C17",
    red: "#C4314B",
    mock: "#4F7FEA",
    changed: "#D69E00",
    edited: "#2C9A55"
    // apart from the accent; darkened where they are text (styles.css)
  },
  Dark: {
    panels: "#1F1F22",
    side: "#18181B",
    hover: "#E6E3DC14",
    device: "#18181B",
    field: "#18181B",
    border: "#36363B",
    borderh: "#96969B",
    text: "#E6E3DC",
    muted: "#96969B",
    faint: "#77777C",
    onaccent: "#1F1F22",
    accent: "#FF5C38",
    accenth: "#FF7552",
    red: "#E5484D",
    mock: "#7FA6FF",
    changed: "#F2C94C",
    edited: "#5DD39E"
  }
};
var UI_DERIVED = {
  "--background-primary-alt": "var(--background-secondary)",
  "--background-secondary-alt": "var(--background-secondary)",
  "--interactive-normal": "color-mix(in srgb, var(--text-normal) 7%, var(--background-primary))",
  "--interactive-hover": "color-mix(in srgb, var(--text-normal) 12%, var(--background-primary))",
  "--background-modifier-active-hover": "color-mix(in srgb, var(--interactive-accent) 15%, transparent)",
  "--icon-color": "var(--text-muted)",
  "--icon-color-hover": "var(--text-normal)",
  "--icon-color-active": "var(--interactive-accent)",
  "--icon-color-focused": "var(--text-normal)",
  "--text-accent": "var(--interactive-accent)",
  "--text-accent-hover": "var(--interactive-accent-hover)",
  "--text-selection": "color-mix(in srgb, var(--interactive-accent) 30%, transparent)",
  "--scrollbar-bg": "transparent",
  "--scrollbar-thumb-bg": "color-mix(in srgb, var(--text-normal) 16%, transparent)",
  "--scrollbar-active-thumb-bg": "color-mix(in srgb, var(--text-normal) 28%, transparent)",
  "--background-modifier-border-focus": "var(--text-muted)",
  "--caret-color": "var(--text-normal)"
};
var modeOf = (ui) => {
  const m = /^#([0-9a-f]{6})/i.exec(ui.panels ?? "");
  if (!m) return void 0;
  const n = parseInt(m[1], 16), y = 0.299 * (n >> 16) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255);
  return y < 128 ? "dark" : "light";
};
var BASE_KINDS = [
  { id: "hero", icon: "hash", name: "summary / number", color: "var(--color-blue)" },
  { id: "nav", icon: "heading", name: "title / nav", color: "var(--text-faint)" },
  { id: "card", icon: "square", name: "card", color: "var(--color-purple)" },
  { id: "list", icon: "list", name: "list", color: "var(--color-yellow)" },
  { id: "tiles", icon: "layout-grid", name: "tiles / grid", color: "var(--color-green)" },
  { id: "action", icon: "pointer", name: "input / action", color: "var(--color-pink)" },
  { id: "float", icon: "layers", name: "floating", color: "var(--color-cyan)" }
];
var colorOf = (t, c) => !c || c === "none" ? "transparent" : t.colors[c] ?? c;
var fontOf = (t, f) => f ? t.fonts[f] ?? f : t.fonts.ui;
var resolve = (src) => src;
var setPictureResolver = (fn) => {
  resolve = fn;
};
var pictureUrl = (src) => {
  const s = (src ?? "").trim();
  return !s ? "" : /^(https?|data|app|blob|file):/i.test(s) ? s : resolve(s.replace(/^\/+/, ""));
};
var loaded = /* @__PURE__ */ new Set();
var applyLook = (t, s, o) => {
  const fill = o.fill && o.fill !== "none" ? colorOf(t, o.fill) : "";
  if (fill) s.background = fill;
  if (o.r) s.borderRadius = radiusOf(o.r);
  if (o.sw) {
    const c = colorOf(t, o.stroke ?? "line"), w = px(o.sw), sd = o.sides || "trbl";
    if (["t", "r", "b", "l"].every((x) => sd.includes(x))) {
      s.setProperty("--vl-own", `inset 0 0 0 ${w} ${c}`);
      return;
    }
    const at = { t: `top / 100% ${w}`, b: `bottom / 100% ${w}`, l: `left / ${w} 100%`, r: `right / ${w} 100%` };
    const lines = ["t", "b", "l", "r"].filter((x) => sd.includes(x)).map((x) => `linear-gradient(${c}, ${c}) ${at[x]} no-repeat`);
    s.background = [...lines, fill].filter(Boolean).join(", ");
  }
};
var radiusOf = (r) => Array.isArray(r) ? [0, 1, 2, 3].map((i) => px(Number(r[i] ?? r[0]) || 0)).join(" ") : px(r ?? 0);
var px = (v) => `${Math.round(v * 100) / 100}px`;
var place = (el, it) => {
  const [ax, ay] = axes(it.g);
  const dx = it.dx ?? 0, dy = it.dy ?? 0, s = el.style;
  let tx = "0", ty = "0";
  if (it.w === "fill") {
    s.left = px(Math.abs(dx));
    s.right = px(Math.abs(dx));
  } else {
    if (ax < 0) s.left = px(dx);
    else if (ax > 0) s.right = px(dx);
    else {
      s.left = "50%";
      tx = `calc(-50% + ${px(dx)})`;
    }
    if (typeof it.w === "number") s.width = px(it.w);
  }
  if (it.h === "fill") {
    s.top = px(Math.abs(dy));
    s.bottom = px(Math.abs(dy));
  } else {
    if (ay < 0) s.top = px(dy);
    else if (ay > 0) s.bottom = px(dy);
    else {
      s.top = "50%";
      ty = `calc(-50% + ${px(dy)})`;
    }
    if (typeof it.h === "number") s.height = px(it.h);
  }
  if (tx !== "0" || ty !== "0") s.transform = `translate(${tx}, ${ty})`;
};
var flow = (el, it, dir) => {
  const main = dir === "row" ? it.w : it.h, cross = dir === "row" ? it.h : it.w, s = el.style;
  if (main === "fill") s.flex = "1 1 0";
  else if (typeof main === "number") s[dir === "row" ? "width" : "height"] = px(main);
  if (cross === "fill") s.alignSelf = "stretch";
  else if (typeof cross === "number") s[dir === "row" ? "height" : "width"] = px(cross);
  s.flexShrink = main === "fill" ? "1" : "0";
};
var drawItem = (t, parent, it, inFlow, lineUp = "left", inGroup = false) => {
  const el = parent.createDiv({ cls: `vl-it vl-i-${it.type}` + (it.lock ? " is-lock" : ""), attr: { "data-id": it.id } });
  if (inFlow) flow(el, it, inFlow);
  else {
    el.addClass("is-abs");
    place(el, it);
  }
  const s = el.style;
  if (it.op !== void 0 && it.op < 100) s.opacity = String(it.op / 100);
  switch (it.type) {
    case "text": {
      el.setText(it.v ?? "");
      s.fontFamily = fontOf(t, it.font);
      s.fontSize = px(it.size ?? 15);
      if (it.wt) s.fontWeight = String(it.wt);
      s.color = colorOf(t, it.color ?? "text");
      const ax = axes(it.g)[0];
      s.textAlign = inFlow ? lineUp : ax < 0 ? "left" : ax > 0 ? "right" : "center";
      if (it.ls) s.letterSpacing = `${it.ls}em`;
      s.lineHeight = String(it.lh ?? 1.2);
      if (it.upper) s.textTransform = "uppercase";
      s.whiteSpace = typeof it.w === "number" || it.w === "fill" ? "pre-wrap" : "pre";
      if (it.fill || it.sw || it.pad) {
        applyLook(t, s, it);
        if (it.pad) s.padding = px(it.pad);
        if (typeof it.h === "number" || it.h === "fill") {
          s.display = "flex";
          s.alignItems = "center";
          s.justifyContent = s.textAlign === "center" ? "center" : s.textAlign === "right" ? "flex-end" : "flex-start";
        }
      }
      break;
    }
    case "rect":
    case "ellipse": {
      s.background = colorOf(t, it.fill);
      if (it.sw) s.border = `${px(it.sw)} solid ${colorOf(t, it.stroke ?? "line")}`;
      s.borderRadius = it.type === "ellipse" ? "50%" : radiusOf(it.r);
      if (it.w === "hug" || it.w === void 0) s.width = "40px";
      if (it.h === "hug" || it.h === void 0) s.height = "40px";
      break;
    }
    case "line": {
      s.background = colorOf(t, it.fill ?? "line");
      if (it.h === "hug" || it.h === void 0) s.height = "1px";
      if (it.w === "hug" || it.w === void 0) s.width = "40px";
      break;
    }
    case "img": {
      s.borderRadius = radiusOf(it.r);
      if (it.w === "hug" || it.w === void 0) s.width = "80px";
      if (it.h === "hug" || it.h === void 0) s.height = "80px";
      (0, import_obsidian.setIcon)(el.createDiv({ cls: "vl-imgph" }), "image");
      const url = pictureUrl(it.src);
      if (!url) break;
      const im = el.createEl("img", { attr: { alt: "", draggable: "false", decoding: "async" } });
      im.style.objectFit = it.fit ?? "cover";
      im.style.objectPosition = it.pos?.trim() || "center";
      const ok = () => {
        loaded.add(url);
        el.addClass("is-loaded");
      };
      const bad = () => {
        loaded.delete(url);
        im.remove();
        el.removeClass("is-loaded");
        el.addClass("is-broken");
        const ph = el.querySelector(".vl-imgph");
        if (ph) {
          ph.empty();
          (0, import_obsidian.setIcon)(ph, "image-off");
        }
      };
      im.addEventListener("load", ok, { once: true });
      im.addEventListener("error", bad, { once: true });
      if (loaded.has(url)) el.addClass("is-loaded");
      im.src = url;
      if (im.complete && im.naturalWidth) ok();
      break;
    }
    case "icon": {
      const sz = px(it.size ?? 20);
      s.width = sz;
      s.height = sz;
      s.color = colorOf(t, it.color ?? "text");
      s.setProperty("--icon-size", sz);
      if (it.sw) s.setProperty("--icon-stroke", px(it.sw));
      const name = (it.name ?? "").trim();
      if (name) (0, import_obsidian.setIcon)(el, name);
      if (!el.querySelector("svg")) {
        el.empty();
        el.addClass("is-unknown");
        el.setText("?");
      }
      break;
    }
    case "row":
    case "col": {
      s.display = "flex";
      s.flexDirection = it.type === "row" ? "row" : "column";
      s.gap = px(it.gap ?? 0);
      if (it.pad) s.padding = px(it.pad);
      s.alignItems = { start: "flex-start", center: "center", end: "flex-end" }[it.cross ?? "start"];
      s.justifyContent = { start: "flex-start", center: "center", end: "flex-end", between: "space-between" }[it.main ?? "start"];
      if (it.fill) s.background = colorOf(t, it.fill);
      if (it.sw) s.border = `${px(it.sw)} solid ${colorOf(t, it.stroke ?? "line")}`;
      if (it.r) s.borderRadius = radiusOf(it.r);
      const up = it.type === "col" ? { start: "left", center: "center", end: "right" }[it.cross ?? "start"] : "left";
      for (const c of it.items ?? []) drawItem(t, el, c, it.type, up);
      break;
    }
    case "group": {
      if (typeof it.w !== "number" && it.w !== "fill") s.width = "40px";
      if (typeof it.h !== "number" && it.h !== "fill") s.height = "40px";
      for (const c of it.items ?? []) drawItem(t, el, c, void 0, "left", true);
      break;
    }
  }
  if (inGroup) el.setAttr("data-in-group", "1");
  else if (!inFlow) el.setAttr("data-top", "1");
  return el;
};

// src/local.ts
var app = null;
var useApp = (a) => {
  app = a;
};
var getLocal = (key) => {
  try {
    const v = app?.loadLocalStorage(key);
    if (v !== null && v !== void 0) return typeof v === "string" ? v : JSON.stringify(v);
    const old = window.localStorage.getItem(key);
    if (old !== null && app) {
      app.saveLocalStorage(key, old);
      window.localStorage.removeItem(key);
    }
    return old;
  } catch {
    return null;
  }
};
var setLocal = (key, value) => {
  try {
    app?.saveLocalStorage(key, value);
  } catch {
  }
};

// src/store.ts
var import_obsidian2 = require("obsidian");
var srcOf = (source) => {
  const m = /^\s*src:\s*(.+?)\s*$/m.exec(source);
  return m && !source.trim().startsWith("{") ? (0, import_obsidian2.normalizePath)(m[1].replace(/^["']|["']$/g, "")) : null;
};
var DOC = "_doc.json";
var BEFORE = "_before";
var EDITED = "_edited";
var storeHooks = {};
var pageText = (p) => {
  const { blocks: blocks2, land, ...meta } = p;
  const list = (l) => l.length ? "[\n" + l.map((b) => "  " + JSON.stringify(b)).join(",\n") + "\n]" : "[]";
  return `${JSON.stringify(meta).slice(0, -1)}, "blocks": ${list(blocks2)}` + (land ? `, "land": ${list(land)}` : "") + "}\n";
};
var tidy = (text) => {
  const p = parseDoc(`{"pages": [${text}]}`).doc.pages[0];
  return p ? pageText(p) : text;
};
var fileName = (name) => name.replace(/[\\/:*?"<>|#^[\]]/g, "-").replace(/\s+/g, " ").trim().slice(0, 80) || "Screen";
var FolderStore = class {
  // our own writes, not outside changes
  constructor(app2, dir) {
    this.app = app2;
    this.dir = dir;
    this.files = /* @__PURE__ */ new Map();
    // page id → its file, as loaded or last saved
    this.befores = /* @__PURE__ */ new Map();
    // page id → its copy in _before/, read with the folder
    this.edits = /* @__PURE__ */ new Map();
    // page id → its copy in _edited/: the user's edits waiting to be built
    this.ownUntil = 0;
  }
  watches(path) {
    return path === this.dir || path.startsWith(this.dir + "/");
  }
  async load() {
    const folder = this.app.vault.getAbstractFileByPath(this.dir);
    this.files.clear();
    const id = this.dir.split("/").pop() || uid();
    if (!(folder instanceof import_obsidian2.TFolder)) return { doc: { id, device: "iphone-16-pro", pages: [] } };
    let meta = {};
    const pages = [], bad = [];
    for (const f of folder.children) {
      if (!(f instanceof import_obsidian2.TFile) || f.extension !== "json") continue;
      const text = await this.app.vault.read(f);
      if (f.name === DOC) {
        try {
          meta = JSON.parse(text);
        } catch {
          bad.push(f.name);
        }
        continue;
      }
      const { doc: doc2, error } = parseDoc(`{"pages": [${text}]}`);
      if (error || !doc2.pages[0]) {
        bad.push(f.name);
        continue;
      }
      pages.push(doc2.pages[0]);
      this.files.set(doc2.pages[0].id, f.path);
    }
    this.befores.clear();
    const bf = this.app.vault.getAbstractFileByPath(`${this.dir}/${BEFORE}`);
    if (bf instanceof import_obsidian2.TFolder) for (const f of bf.children) {
      if (!(f instanceof import_obsidian2.TFile) || f.extension !== "json") continue;
      const text = await this.app.vault.read(f), { doc: doc2, error } = parseDoc(`{"pages": [${text}]}`), p = doc2.pages[0];
      if (!error && p && pages.some((q) => q.id === p.id)) this.befores.set(p.id, { path: f.path, page: p, text });
    }
    this.edits.clear();
    const ef = this.app.vault.getAbstractFileByPath(`${this.dir}/${EDITED}`);
    if (ef instanceof import_obsidian2.TFolder) for (const f of ef.children) {
      if (!(f instanceof import_obsidian2.TFile) || f.extension !== "json") continue;
      const text = await this.app.vault.read(f);
      let raw = {};
      try {
        raw = JSON.parse(text);
      } catch {
        continue;
      }
      if (typeof raw.id !== "string") continue;
      const own = pages.find((q) => q.id === raw.id);
      if (raw.new === true) {
        if (own) this.edits.set(raw.id, { path: f.path, name: own.name, text, kind: "new" });
        continue;
      }
      this.edits.set(raw.id, { path: f.path, name: own?.name ?? (typeof raw.name === "string" ? raw.name : f.basename), text, kind: own ? "edited" : "removed" });
    }
    const order2 = meta.order ?? [];
    const at = (p) => {
      const i = order2.indexOf(p.id);
      return i < 0 ? order2.length : i;
    };
    pages.sort((a, b) => at(a) - at(b) || a.name.localeCompare(b.name));
    const doc = { id: meta.id ?? id, device: meta.device ?? "iphone-16-pro", pages };
    const sf = insetsOf(meta.safe), sl = insetsOf(meta.safeLand);
    if (sf) doc.safe = sf;
    if (sl) doc.safeLand = sl;
    frameOfDoc(meta, doc);
    coloursOfDoc(meta, doc);
    if (meta.build === true) doc.build = true;
    return { doc, error: bad.length ? `Not read (fix the JSON): ${bad.join(", ")}` : void 0 };
  }
  // the change to a screen kept: its copy goes
  async keep(id) {
    const b = this.befores.get(id);
    if (!b) return;
    this.ownUntil = Date.now() + 2e3;
    const f = this.app.vault.getAbstractFileByPath(b.path);
    if (f instanceof import_obsidian2.TFile) await this.app.fileManager.trashFile(f);
    this.befores.delete(id);
    this.ownUntil = Date.now() + 1500;
  }
  // the change undone: the copy written back as the screen's file, then the copy goes (to the trash, as a kept one)
  async restore(id) {
    const b = this.befores.get(id);
    if (!b) return;
    const v = this.app.vault, path = this.files.get(id) ?? (0, import_obsidian2.normalizePath)(`${this.dir}/${fileName(b.page.name)}.json`);
    this.ownUntil = Date.now() + 2e3;
    const f = v.getAbstractFileByPath(path), text = pageText(b.page);
    if (f instanceof import_obsidian2.TFile) await v.modify(f, text);
    else await v.create(path, text);
    await this.keep(id);
  }
  // edits built (or not to be): their copies go
  async built(ids) {
    this.ownUntil = Date.now() + 2e3;
    for (const id of ids) {
      const e = this.edits.get(id);
      if (!e) continue;
      const f = this.app.vault.getAbstractFileByPath(e.path);
      if (f instanceof import_obsidian2.TFile) await this.app.fileManager.trashFile(f);
      this.edits.delete(id);
    }
    this.ownUntil = Date.now() + 1500;
  }
  // a screen's copy in _edited/, named as its file (a name another screen's copy has: a number)
  async editCopy(id, file, name, text, kind) {
    const v = this.app.vault, dir = `${this.dir}/${EDITED}`;
    if (!(v.getAbstractFileByPath(dir) instanceof import_obsidian2.TFolder)) await v.createFolder(dir);
    const base = file.split("/").pop().replace(/\.json$/, "");
    let path = (0, import_obsidian2.normalizePath)(`${dir}/${base}.json`), n = 2;
    while (v.getAbstractFileByPath(path)) path = (0, import_obsidian2.normalizePath)(`${dir}/${base} ${n++}.json`);
    await v.create(path, text);
    this.edits.set(id, { path, name, text, kind });
  }
  // only the colours and themes into _doc.json (the Colours window's Save); the rest of the file as it is. No
  // _doc.json yet (an app never saved): the whole app is saved, as its first save would
  async saveColours(doc) {
    const v = this.app.vault, m = v.getAbstractFileByPath(`${this.dir}/${DOC}`);
    if (!(m instanceof import_obsidian2.TFile)) return this.save(doc);
    this.ownUntil = Date.now() + 2e3;
    let meta = {};
    try {
      meta = JSON.parse(await v.read(m));
    } catch {
      meta = { id: doc.id, device: doc.device, order: doc.pages.map((p) => p.id) };
    }
    meta.colors = doc.colors;
    meta.themes = doc.themes;
    meta.theme = doc.theme;
    const text = JSON.stringify(meta, null, 2) + "\n";
    if (await v.read(m) !== text) await v.modify(m, text);
    this.ownUntil = Date.now() + 1500;
  }
  // "Built into code" switched: only that field in _doc.json (the rest as it is). Off: the copies waiting in _edited/ go
  // (to the trash): they are only a record of what to build. On: the record starts from the screens as they are now
  async setBuild(doc, on) {
    const v = this.app.vault, m = v.getAbstractFileByPath(`${this.dir}/${DOC}`);
    if (!(m instanceof import_obsidian2.TFile)) return this.save(doc);
    this.ownUntil = Date.now() + 2e3;
    let meta = {};
    try {
      meta = JSON.parse(await v.read(m));
    } catch {
      meta = { id: doc.id, device: doc.device, order: doc.pages.map((p) => p.id) };
    }
    if (on) meta.build = true;
    else delete meta.build;
    const text = JSON.stringify(meta, null, 2) + "\n";
    if (await v.read(m) !== text) await v.modify(m, text);
    await this.built([...this.edits.keys()]);
    this.ownUntil = Date.now() + 1500;
  }
  // when a copy was made: the agent's change (_before/) or your first edit since the last build (_edited/)
  since(path) {
    const f = this.app.vault.getAbstractFileByPath(path);
    return f instanceof import_obsidian2.TFile ? f.stat.ctime : 0;
  }
  async save(doc) {
    const v = this.app.vault;
    this.ownUntil = Date.now() + 2e3;
    if (!(v.getAbstractFileByPath(this.dir) instanceof import_obsidian2.TFolder)) await v.createFolder(this.dir);
    const ours = new Set(this.files.values()), target = /* @__PURE__ */ new Map(), taken = /* @__PURE__ */ new Set();
    for (const p of doc.pages) {
      const base = fileName(p.name);
      let path = (0, import_obsidian2.normalizePath)(`${this.dir}/${base}.json`), n = 2;
      while (taken.has(path) || v.getAbstractFileByPath(path) && !ours.has(path)) path = (0, import_obsidian2.normalizePath)(`${this.dir}/${base} ${n++}.json`);
      taken.add(path);
      target.set(p.id, path);
    }
    const was = /* @__PURE__ */ new Map();
    for (const [id, path] of this.files) {
      const f = v.getAbstractFileByPath(path);
      if (f instanceof import_obsidian2.TFile) was.set(id, await v.read(f));
    }
    const gone = (id) => this.edits.get(id) && this.built([id]), track = !!doc.build;
    for (const p of doc.pages) {
      const path = target.get(p.id), f = v.getAbstractFileByPath(path), text = pageText(p), old = was.get(p.id), e = this.edits.get(p.id);
      if (track && old !== text && (old === void 0 || tidy(old) !== text)) {
        if (!e) await this.editCopy(p.id, path, p.name, old ?? JSON.stringify({ id: p.id, name: p.name, new: true }) + "\n", old === void 0 ? "new" : "edited");
        else if (e.kind !== "new" && tidy(e.text) === text) await gone(p.id);
        else {
          e.name = p.name;
          if (e.kind === "removed") e.kind = "edited";
        }
      }
      if (f instanceof import_obsidian2.TFile) {
        if (await v.read(f) !== text) await v.modify(f, text);
      } else await v.create(path, text);
    }
    for (const path of ours) {
      if (taken.has(path)) continue;
      const f = v.getAbstractFileByPath(path);
      const id = [...this.files].find(([, q]) => q === path)?.[0];
      if (track && id && !doc.pages.some((p) => p.id === id)) {
        const e = this.edits.get(id), old = was.get(id);
        if (e?.kind === "new") await gone(id);
        else if (!e && old !== void 0) await this.editCopy(id, path, parseDoc(`{"pages": [${old}]}`).doc.pages[0]?.name ?? id, old, "removed");
        else if (e) e.kind = "removed";
      }
      if (f instanceof import_obsidian2.TFile) await this.app.fileManager.trashFile(f);
    }
    this.files = target;
    const meta = JSON.stringify({ id: doc.id, device: doc.device, safe: doc.safe, safeLand: doc.safeLand, radius: doc.radius, bar: doc.bar, colors: doc.colors, themes: doc.themes, theme: doc.theme, build: doc.build || void 0, order: doc.pages.map((p) => p.id) }, null, 2) + "\n";
    const m = v.getAbstractFileByPath(`${this.dir}/${DOC}`);
    if (m instanceof import_obsidian2.TFile) {
      if (await v.read(m) !== meta) await v.modify(m, meta);
    } else {
      await v.create(`${this.dir}/${DOC}`, meta);
      await storeHooks.newApp?.(this.dir).catch(() => {
      });
    }
    this.ownUntil = Date.now() + 1500;
  }
};

// src/diff.ts
var val = (v) => {
  const s = v === void 0 ? "none" : JSON.stringify(v);
  return s.length > 80 ? s.slice(0, 77) + "\u2026" : s;
};
var whole = (v) => {
  const s = JSON.stringify(v);
  return s.length > 600 ? s.slice(0, 597) + "\u2026 (the rest in the screen's file)" : s;
};
var itemName = (it) => `${it.type}${it.type === "text" ? ` "${(it.v ?? "").split("\n")[0].slice(0, 30)}"` : it.type === "icon" ? ` ${it.name ?? ""}` : ""} ${it.id ?? ""}`.trim();
var blockName = (b) => `block "${b.name}" (${b.id})`;
var keyOf = (x, i) => x.id ?? `#${i}`;
var fields = (a, b, skip) => [.../* @__PURE__ */ new Set([...Object.keys(a), ...Object.keys(b)])].filter((k) => !skip.includes(k) && JSON.stringify(a[k]) !== JSON.stringify(b[k])).map((k) => `${k}: ${val(a[k])} \u2192 ${val(b[k])}`);
function items(was = [], now = [], at, out) {
  const old = new Map(was.map((x, i) => [keyOf(x, i), x])), cur = new Map(now.map((x, i) => [keyOf(x, i), x]));
  for (const [k, it] of cur) {
    const o = old.get(k);
    if (!o) {
      out.push(`- ${at}: ${itemName(it)} added: ${whole(it)}`);
      continue;
    }
    const f = fields(o, it, ["items"]);
    if (f.length) out.push(`- ${at}, ${itemName(it)}: ${f.join(", ")}`);
    if (o.items || it.items) items(o.items, it.items, `${at}, in ${itemName(it)}`, out);
  }
  for (const [k, it] of old) if (!cur.has(k)) out.push(`- ${at}: ${itemName(it)} removed`);
  const ow = was.map((x, i) => keyOf(x, i)).filter((k) => cur.has(k)), nw = now.map((x, i) => keyOf(x, i)).filter((k) => old.has(k));
  if (ow.join() !== nw.join()) out.push(`- ${at}: items in a new order: ${nw.join(", ")}`);
}
function blocks(was = [], now = [], layout, out) {
  const old = new Map(was.map((b) => [b.id, b])), cur = new Map(now.map((b) => [b.id, b]));
  for (const b of now) {
    const o = old.get(b.id);
    if (!o) {
      out.push(`- ${layout}${blockName(b)} added: ${whole(b)}`);
      continue;
    }
    const f = fields(o, b, ["items"]);
    if (f.length) out.push(`- ${layout}${blockName(b)}: ${f.join(", ")}`);
    items(o.items, b.items, `${layout}${blockName(b)}`, out);
  }
  for (const b of was) if (!cur.has(b.id)) out.push(`- ${layout}${blockName(b)} removed`);
  const ow = was.map((b) => b.id).filter((k) => cur.has(k)), nw = now.map((b) => b.id).filter((k) => old.has(k));
  if (ow.join() !== nw.join()) out.push(`- ${layout}blocks in a new order (bottom to top): ${nw.join(", ")}`);
}
function marks(was = [], now = [], out) {
  const old = new Map(was.map((m) => [m.id, m])), cur = new Map(now.map((m) => [m.id, m]));
  const name = (m) => `${m.kind}${m.text ? ` "${m.text.split("\n")[0].slice(0, 60)}"` : ""} (${m.id})`;
  for (const m of now) {
    const o = old.get(m.id);
    if (!o) out.push(`- mark ${name(m)} added`);
    else if (JSON.stringify(o) !== JSON.stringify(m)) out.push(`- mark ${name(m)} changed`);
  }
  for (const m of was) if (!cur.has(m.id)) out.push(`- mark ${name(m)} removed`);
}
function describeEdit(was, now) {
  const out = [];
  const f = fields(was, now, ["blocks", "land", "marks"]);
  if (f.length) out.push(`- the screen: ${f.join(", ")}`);
  blocks(was.blocks, now.blocks, "", out);
  if (was.land || now.land) blocks(was.land, now.land, "landscape, ", out);
  marks(was.marks, now.marks, out);
  return out;
}
var KIND = { x: "moved", y: "moved", dx: "moved", dy: "moved", g: "moved", w: "resized", h: "resized", fill: "colour", stroke: "colour", color: "colour", bg: "colour", sw: "outline", r: "corners", sides: "outline", v: "text", size: "font", wt: "font", font: "font", ls: "font", lh: "font", upper: "font", name: "renamed", name2: "renamed", src: "picture", fit: "picture", pos: "picture", op: "opacity", lock: "locked", bleed: "bleed" };
var kinds = (a, b, skip, into) => {
  for (const k of /* @__PURE__ */ new Set([...Object.keys(a), ...Object.keys(b)])) if (!skip.includes(k) && JSON.stringify(a[k]) !== JSON.stringify(b[k])) into.add(KIND[k] ?? "settings");
};
function itemKinds(was = [], now = [], into) {
  const old = new Map(was.map((x, i) => [keyOf(x, i), x])), cur = new Map(now.map((x, i) => [keyOf(x, i), x]));
  let add = 0, rem = 0;
  for (const [k, it] of cur) {
    const o = old.get(k);
    if (!o) {
      add++;
      continue;
    }
    kinds(o, it, ["items", "id"], into);
    if (o.items || it.items) itemKinds(o.items, it.items, into);
  }
  for (const k of old.keys()) if (!cur.has(k)) rem++;
  if (add) into.add(add === 1 ? "an item added" : `${add} items added`);
  if (rem) into.add(rem === 1 ? "an item removed" : `${rem} items removed`);
}
function summarise(was, now) {
  const out = [], sc = /* @__PURE__ */ new Set();
  kinds(was, now, ["blocks", "land", "marks", "id"], sc);
  if (sc.size) out.push(`Screen: ${[...sc].join(", ")}`);
  for (const [layout, a, b] of [["", was.blocks, now.blocks], ["Landscape, ", was.land, now.land]]) {
    const old = new Map((a ?? []).map((x) => [x.id, x]));
    for (const bl of b ?? []) {
      const o = old.get(bl.id);
      if (!o) {
        out.push(`${layout}${bl.name}: added`);
        continue;
      }
      const s = /* @__PURE__ */ new Set();
      kinds(o, bl, ["items", "id"], s);
      itemKinds(o.items, bl.items, s);
      if (s.size) out.push(`${layout}${bl.name}: ${[...s].join(", ")}`);
    }
    for (const o of a ?? []) if (!(b ?? []).some((x) => x.id === o.id)) out.push(`${layout}${o.name}: removed`);
  }
  const mw = (was.marks ?? []).length, mn = (now.marks ?? []).length;
  if (mn > mw) out.push(mn - mw === 1 ? "A note added" : `${mn - mw} notes added`);
  else if (mn < mw) out.push(mw - mn === 1 ? "A note removed" : `${mw - mn} notes removed`);
  else if (JSON.stringify(was.marks ?? []) !== JSON.stringify(now.marks ?? [])) out.push("Notes changed");
  return out;
}

// src/flatten.ts
var isFlow = (it) => it.type === "row" || it.type === "col";
var r2 = (v) => Math.round(v * 100) / 100;
var off = (a, L, W, room) => r2(a < 0 ? L : a > 0 ? room - L - W : L + W / 2 - room / 2);
var canUngroup = (it, holder) => (isFlow(it) || it.type === "group") && (!holder || holder.type === "group");
var flowsIn = (items2) => items2.reduce((n, it) => n + (isFlow(it) ? 1 : it.type === "group" ? flowsIn(it.items ?? []) : 0), 0);
var drawOff = (t, doc, b) => {
  const host = doc.body.createDiv({ cls: "vl-measure" });
  const el = host.createDiv({ cls: "vl-block" });
  el.setCssStyles({ width: `${b.w}px`, height: `${b.h}px` });
  for (const it of b.items) drawItem(t, el, it);
  return { host, el };
};
var spread = (list, box, W, H, pick) => {
  let n = 0;
  const br = box.getBoundingClientRect();
  for (const c of [...list]) {
    const cEl = box.querySelector(`:scope > [data-id="${c.id}"]`);
    if (!cEl) continue;
    if (!pick(c)) {
      if (c.type === "group" && c.items) n += spread(c.items, cEl, cEl.offsetWidth, cEl.offsetHeight, pick);
      continue;
    }
    const at = (el) => {
      const r = el.getBoundingClientRect();
      return { L: r.left - br.left, T: r.top - br.top, W: r.width, H: r.height };
    };
    const out = [], flow2 = isFlow(c);
    if (flow2 && (c.fill && c.fill !== "none" || c.sw)) {
      const r = at(cEl), [ax, ay] = axes(c.g);
      const s = { id: c.id, type: "rect", g: gravityOf(c.w === "fill" ? -1 : ax, c.h === "fill" ? -1 : ay) };
      s.dx = c.w === "fill" ? c.dx ?? 0 : off(ax, r.L, r.W, W);
      s.dy = c.h === "fill" ? c.dy ?? 0 : off(ay, r.T, r.H, H);
      s.w = c.w === "fill" ? "fill" : r2(r.W);
      s.h = c.h === "fill" ? "fill" : r2(r.H);
      if (c.fill) s.fill = c.fill;
      if (c.sw) {
        s.sw = c.sw;
        if (c.stroke) s.stroke = c.stroke;
      }
      if (c.r) s.r = c.r;
      if (c.op !== void 0) s.op = c.op;
      if (c.note) s.note = c.note;
      out.push(s);
    }
    for (const k of c.items ?? []) {
      const kEl = cEl.querySelector(`:scope > [data-id="${k.id}"]`);
      if (!kEl) continue;
      const r = at(kEl);
      let [ax, ay] = c.type === "group" ? axes(k.g) : [-1, -1];
      if (k.type === "text" && c.type === "col") ax = c.cross === "center" ? 0 : c.cross === "end" ? 1 : -1;
      k.g = gravityOf(ax, ay);
      k.dx = off(ax, r.L, r.W, W);
      k.dy = off(ay, r.T, r.H, H);
      if (k.w === "fill") k.w = r2(r.W);
      if (k.h === "fill") k.h = r2(r.H);
      if (c.op !== void 0) k.op = Math.round((k.op ?? 100) * c.op / 100);
      out.push(k);
    }
    list.splice(list.indexOf(c), 1, ...out);
    n++;
  }
  return n;
};
var ungroupBlock = (t, doc, b, ids) => {
  let n = 0;
  for (let i = 0; i < 32; i++) {
    if (!ids && !flowsIn(b.items)) break;
    const { host, el } = drawOff(t, doc, b);
    let k = 0;
    try {
      k = spread(b.items, el, b.w, b.h, ids ? (it) => ids.has(it.id) : isFlow);
    } finally {
      host.remove();
    }
    n += k;
    if (ids || !k) break;
  }
  return n;
};

// src/snapgap.ts
var lo = (b, axis) => axis === "x" ? b.L : b.T;
var size = (b, axis) => axis === "x" ? b.W : b.H;
var order = (axis) => (a, b) => lo(a, axis) - lo(b, axis) || size(a, axis) - size(b, axis);
function rowOf(me, others, axis, edges) {
  const across = (b) => axis === "x" ? b.T < me.T + me.H && me.T < b.T + b.H : b.L < me.L + me.W && me.L < b.L + b.W;
  const hit = (a, b) => a.L < b.L + b.W && b.L < a.L + a.W && a.T < b.T + b.H && b.T < a.T + a.H;
  const inside = (b, a) => a !== b && a.L <= b.L && b.L + b.W <= a.L + a.W && a.T <= b.T && b.T + b.H <= a.T + a.H && (a.W > b.W || a.H > b.H);
  const free = others.filter((b) => !hit(b, me));
  const row = free.filter((b) => across(b) && !free.some((a) => inside(b, a)));
  if (edges) for (const e of edges) row.push(axis === "x" ? { L: e, T: me.T, W: 0, H: me.H } : { L: me.L, T: e, W: me.W, H: 0 });
  return row.sort(order(axis));
}
function gapStops(me, others, axis, edges) {
  const lo2 = (b) => axis === "x" ? b.L : b.T, size2 = (b) => axis === "x" ? b.W : b.H;
  const row = rowOf(me, others, axis, edges);
  if (!row.length) return [];
  const mid = lo2(me) + size2(me) / 2, S = size2(me);
  let before = null, after = null;
  for (const o of row) {
    if (lo2(o) + size2(o) <= mid && (!before || lo2(o) + size2(o) > lo2(before) + size2(before))) before = o;
    if (lo2(o) >= mid && (!after || lo2(o) < lo2(after))) after = o;
  }
  const out = [];
  const end = (b) => lo2(b) + size2(b);
  if (before && after) {
    const g = (lo2(after) - end(before) - S) / 2;
    if (g >= 0) {
      const at = end(before) + g;
      out.push({ at, gap: Math.round(g), spans: [[end(before), at], [at + S, lo2(after)]] });
    }
  }
  const gaps = [];
  for (let i = 0; i + 1 < row.length; i++) {
    const a = row[i], b = row[i + 1], g = lo2(b) - end(a);
    if (g > 0 && !(a === before && b === after)) gaps.push([end(a), lo2(b)]);
  }
  for (const [f, t] of gaps) {
    const g = t - f;
    if (before) out.push({ at: end(before) + g, gap: Math.round(g), spans: [[f, t], [end(before), end(before) + g]] });
    if (after) out.push({ at: lo2(after) - g - S, gap: Math.round(g), spans: [[f, t], [lo2(after) - g, lo2(after)]] });
  }
  return out;
}
function nearStop(stops, at, reach) {
  let best = null;
  for (const s of stops) if (Math.abs(s.at - at) <= reach && (!best || Math.abs(s.at - at) < Math.abs(best.at - at))) best = s;
  return best;
}
function sameSize(v, sizes, reach) {
  let best = null;
  for (const s of sizes) if (Math.abs(s - v) <= reach && (best === null || Math.abs(s - v) < Math.abs(best - v))) best = s;
  return best;
}
function sameGaps(me, others, axis, g, edges) {
  const row = rowOf(me, others, axis, edges).concat(me).sort(order(axis)), out = [];
  for (let i = 0; i + 1 < row.length; i++) {
    const f = lo(row[i], axis) + size(row[i], axis), t = lo(row[i + 1], axis);
    if (t - f > 0 && Math.round(t - f) === g) out.push([f, t]);
  }
  return out;
}

// src/overlay.ts
var OVL_DEFAULT = {
  show: true,
  notes: true,
  labels: true,
  area: null,
  snap: true,
  ratio: true,
  inShow: false,
  opacity: 0.8,
  grid: { on: false, size: 8, dots: false },
  cols: { on: false, count: 4, margin: 16, gutter: 16 },
  rows: { on: false, count: 6, margin: 16, gutter: 16 },
  thirds: { on: false },
  phi: { on: false },
  spiral: { on: false, flipX: false, flipY: false },
  diag: { on: false, style: "tri" },
  center: { on: false },
  persp: { on: false, two: false, x: 0.5, y: 0.4, x2: 1.4, rays: 24 }
};
var ovlOf = (raw) => {
  const o = raw && typeof raw === "object" ? raw : {}, out = JSON.parse(JSON.stringify(OVL_DEFAULT));
  for (const k of Object.keys(out)) {
    const v = o[k];
    if (v === void 0) continue;
    if (out[k] !== null && typeof out[k] === "object") Object.assign(out[k], v);
    else out[k] = v;
  }
  return out;
};
var compOn = (c) => c.thirds.on || c.phi.on || c.spiral.on || c.diag.on || c.center.on;
var anyOn = (c) => c.grid.on || c.cols.on || c.rows.on || c.thirds.on || c.phi.on || c.spiral.on || c.diag.on || c.center.on || c.persp.on;
var PHI = (1 + Math.sqrt(5)) / 2;
var OVL_COLORS = { grid: "#8a8f98", cols: "#ff4d6d", rows: "#ff4d6d", thirds: "#22b8cf", phi: "#f2a516", spiral: "#f2a516", diag: "#9b6dff", center: "#22b8cf", persp: "#2fbf71" };
var span = (a, b, n, margin, gutter) => {
  const x0 = a + margin, x1 = b - margin, n1 = Math.max(1, Math.round(n)), w = (x1 - x0 - gutter * (n1 - 1)) / n1;
  return w > 0 ? Array.from({ length: n1 }, (_, i) => [x0 + i * (w + gutter), w]) : [];
};
function overlayLines(c, W, H, room) {
  const x = [], y = [];
  if (!c.show || !c.snap) return { x, y };
  if (c.cols.on) for (const [a, w] of span(room.l, room.r, c.cols.count, c.cols.margin, c.cols.gutter)) x.push(a, a + w);
  if (c.rows.on) for (const [a, h] of span(room.t, room.b, c.rows.count, c.rows.margin, c.rows.gutter)) y.push(a, a + h);
  const A = c.area ?? { x: 0, y: 0, w: W, h: H }, ax = (f) => A.x + A.w * f, ay = (f) => A.y + A.h * f;
  if (c.thirds.on) {
    x.push(ax(1 / 3), ax(2 / 3));
    y.push(ay(1 / 3), ay(2 / 3));
  }
  if (c.phi.on) {
    x.push(ax(1 / PHI / PHI), ax(1 / PHI));
    y.push(ay(1 / PHI / PHI), ay(1 / PHI));
  }
  if (c.center.on) {
    x.push(ax(0.5));
    y.push(ay(0.5));
  }
  if (c.area && compOn(c)) {
    x.push(A.x, A.x + A.w);
    y.push(A.y, A.y + A.h);
  }
  return { x, y };
}
var NAMED = [[1, "1:1"], [5 / 4, "5:4"], [4 / 3, "4:3"], [3 / 2, "3:2"], [Math.SQRT2, "\u221A2"], [PHI, "\u03C6"], [16 / 10, "16:10"], [16 / 9, "16:9"], [2, "2:1"], [19.5 / 9, "19.5:9"], [21 / 9, "21:9"]];
function ratioText(w, h) {
  if (!(w > 0 && h > 0)) return "";
  const r = Math.max(w, h) / Math.min(w, h), wide = w >= h;
  const n = NAMED.find(([v]) => Math.abs(r - v) / v < 0.015);
  const turn = (s) => wide || s === "1:1" ? s : s.includes(":") ? s.split(":").reverse().join(":") : `1:${s}`;
  const num = wide ? `${r.toFixed(2)} : 1` : `1 : ${r.toFixed(2)}`;
  return `${Math.round(w)} \xD7 ${Math.round(h)} \xB7 ${num}` + (n ? ` \u2248 ${turn(n[1])}` : "");
}
var uidN = 0;
function drawOverlay(scr, c, W, H, room, z, o = {}) {
  const C = o.tint ? Object.fromEntries(Object.keys(OVL_COLORS).map((k) => [k, o.tint])) : OVL_COLORS;
  const iz = 1 / z, fs = 10 * iz, id = `vl-ovl-${++uidN}`;
  const svg = scr.createSvg("svg", { cls: "vl-ovl", attr: { width: W, height: H, viewBox: `0 0 ${W} ${H}` } });
  svg.style.opacity = String(c.opacity);
  const defs = svg.createSvg("defs");
  const clip = defs.createSvg("clipPath", { attr: { id: `${id}-clip` } });
  clip.createSvg("rect", { attr: { x: 0, y: 0, width: W, height: H } });
  const root = svg.createSvg("g", { attr: { "clip-path": `url(#${id}-clip)`, "stroke-width": iz, fill: "none" } });
  const labels = svg.createSvg("g", { cls: "vl-ovl-labels" });
  const g = (color) => root.createSvg("g", { attr: { stroke: color } });
  const ln = (p, x1, y1, x2, y2, dash = false) => p.createSvg("line", { attr: { x1, y1, x2, y2, ...dash ? { "stroke-dasharray": `${4 * iz} ${3 * iz}` } : {} } });
  const tx = (color, x, y, text, anchor = "start", base = "hanging") => {
    if (!c.labels) return;
    const pad = 3 * iz;
    x = Math.min(W - pad, Math.max(pad, x));
    y = Math.min(H - pad, Math.max(pad, y));
    const t = labels.createSvg("text", { attr: { x, y, "font-size": fs, "text-anchor": anchor, "dominant-baseline": base, "stroke-width": 3 * iz } });
    t.style.fill = color;
    t.textContent = text;
  };
  const fmt = (v) => (Math.round(v * 10) / 10).toString();
  if (c.grid.on && c.grid.size * z >= 4) {
    const s = c.grid.size, pat = defs.createSvg("pattern", { attr: { id: `${id}-grid`, width: s, height: s, patternUnits: "userSpaceOnUse" } });
    if (c.grid.dots) for (const [cx, cy] of [[0, 0], [s, 0], [0, s], [s, s]]) pat.createSvg("circle", { attr: { cx, cy, r: 1.2 * iz, fill: C.grid } });
    else pat.createSvg("path", { attr: { d: `M ${s} 0 L 0 0 0 ${s}`, fill: "none", stroke: C.grid, "stroke-width": iz, opacity: 0.55 } });
    root.createSvg("rect", { attr: { x: 0, y: 0, width: W, height: H, fill: `url(#${id}-grid)`, stroke: "none" } });
    tx(C.grid, room.l + 4 * iz, room.t + 4 * iz, `${s} pt ${c.grid.dots ? "dots" : "grid"}`);
  }
  if (c.cols.on) {
    const gc = g(C.cols), cols = span(room.l, room.r, c.cols.count, c.cols.margin, c.cols.gutter);
    cols.forEach(([a, w], i) => {
      gc.createSvg("rect", { attr: { x: a, y: 0, width: w, height: H, fill: C.cols, "fill-opacity": 0.1, stroke: "none" } });
      ln(gc, a, 0, a, H);
      ln(gc, a + w, 0, a + w, H);
      tx(C.cols, a + w / 2, room.t + 4 * iz, String(i + 1), "middle");
    });
    if (cols.length) tx(C.cols, cols[0][0] + 2 * iz, room.b - 4 * iz, `${cols.length} cols \xB7 ${fmt(cols[0][1])} pt \xB7 gutter ${c.cols.gutter} \xB7 margin ${c.cols.margin}`, "start", "auto");
  }
  if (c.rows.on) {
    const gr = g(C.rows), rows = span(room.t, room.b, c.rows.count, c.rows.margin, c.rows.gutter);
    rows.forEach(([a, h], i) => {
      gr.createSvg("rect", { attr: { x: 0, y: a, width: W, height: h, fill: C.rows, "fill-opacity": 0.07, stroke: "none" } });
      ln(gr, 0, a, W, a);
      ln(gr, 0, a + h, W, a + h);
      tx(C.rows, room.r - 4 * iz, a + h / 2, String(i + 1), "end", "middle");
    });
    if (rows.length) tx(C.rows, room.r - 4 * iz, rows[0][0] + 2 * iz, `${rows.length} rows \xB7 ${fmt(rows[0][1])} pt`, "end");
  }
  if (c.thirds.on) {
    const gt = g(C.thirds), col = C.thirds;
    for (const f of [1 / 3, 2 / 3]) {
      ln(gt, W * f, 0, W * f, H);
      ln(gt, 0, H * f, W, H * f);
    }
    for (const fx of [1 / 3, 2 / 3]) for (const fy of [1 / 3, 2 / 3]) gt.createSvg("circle", { attr: { cx: W * fx, cy: H * fy, r: 3 * iz, fill: col, stroke: "none" } });
    tx(col, W / 3 + 3 * iz, 4 * iz, "\u2153");
    tx(col, 2 * W / 3 + 3 * iz, 4 * iz, "\u2154");
    tx(col, 4 * iz, H / 3 + 3 * iz, "\u2153");
    tx(col, 4 * iz, 2 * H / 3 + 3 * iz, "\u2154");
  }
  if (c.phi.on) {
    const gp = g(C.phi), col = C.phi, a = 1 / PHI / PHI, b = 1 / PHI;
    for (const f of [a, b]) {
      ln(gp, W * f, 0, W * f, H);
      ln(gp, 0, H * f, W, H * f);
    }
    for (const fx of [a, b]) for (const fy of [a, b]) gp.createSvg("circle", { attr: { cx: W * fx, cy: H * fy, r: 3 * iz, fill: col, stroke: "none" } });
    tx(col, W * a + 3 * iz, H - 4 * iz, "0.382", "start", "auto");
    tx(col, W * b + 3 * iz, H - 4 * iz, "0.618 \xB7 \u03C6", "start", "auto");
    tx(col, W - 4 * iz, H * a + 3 * iz, "0.382", "end");
    tx(col, W - 4 * iz, H * b + 3 * iz, "0.618", "end");
  }
  if (c.spiral.on) {
    const gs = g(C.spiral), tall = H > W, { flipX, flipY } = c.spiral;
    const map = (X, Y) => {
      let u = X / PHI, v = Y;
      if (tall) [u, v] = [v, u];
      if (flipX) u = 1 - u;
      if (flipY) v = 1 - v;
      return [u * W, v * H];
    };
    const sweep = 1 ^ (tall ? 1 : 0) ^ (flipX ? 1 : 0) ^ (flipY ? 1 : 0);
    let x = 0, y = 0, w = PHI, h = 1, d = "";
    for (let i = 0; i < 10; i++) {
      const s = Math.min(w, h), side = i % 4;
      let sq, from, to;
      if (side === 0) {
        sq = [x, y];
        from = [x, y + s];
        to = [x + s, y];
        x += s;
        w -= s;
      } else if (side === 1) {
        sq = [x, y];
        from = [x, y];
        to = [x + s, y + s];
        y += s;
        h -= s;
      } else if (side === 2) {
        sq = [x + w - s, y];
        from = [x + w, y];
        to = [x + w - s, y + s];
        w -= s;
      } else {
        sq = [x, y + h - s];
        from = [x + s, y + h];
        to = [x, y + h - s];
        h -= s;
      }
      const [ax, ay] = map(sq[0], sq[1]), [bx, by] = map(sq[0] + s, sq[1] + s);
      gs.createSvg("rect", { attr: { x: Math.min(ax, bx), y: Math.min(ay, by), width: Math.abs(bx - ax), height: Math.abs(by - ay), opacity: 0.45 } });
      const [fx, fy] = map(...from), [tx2, ty2] = map(...to);
      const rx = (tall ? s : s / PHI) * W, ry = (tall ? s / PHI : s) * H;
      d += `${d ? "" : `M ${fx} ${fy} `}A ${rx} ${ry} 0 0 ${sweep} ${tx2} ${ty2} `;
    }
    gs.createSvg("path", { attr: { d, "stroke-width": 1.5 * iz } });
    tx(C.spiral, flipX ? 4 * iz : W - 4 * iz, flipY ? 4 * iz : H - 4 * iz, "golden spiral \xB7 1 : 1.618", flipX ? "start" : "end", flipY ? "hanging" : "auto");
  }
  if (c.diag.on) {
    const gd = g(C.diag), col = C.diag, L = 4 * Math.max(W, H);
    const foot = (px2, py, ax, ay, dx, dy) => {
      const t = ((px2 - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy);
      return [ax + dx * t, ay + dy * t];
    };
    const ray = (px2, py, dx, dy) => {
      const n = Math.hypot(dx, dy);
      ln(gd, px2, py, px2 + dx / n * L, py + dy / n * L);
    };
    if (c.diag.style === "tri") {
      ln(gd, 0, 0, W, H);
      const f1 = foot(W, 0, 0, 0, W, H), f2 = foot(0, H, 0, 0, W, H);
      ln(gd, W, 0, f1[0], f1[1]);
      ln(gd, 0, H, f2[0], f2[1]);
      for (const f of [f1, f2]) gd.createSvg("circle", { attr: { cx: f[0], cy: f[1], r: 3 * iz, fill: col, stroke: "none" } });
      tx(col, 4 * iz, 4 * iz, "golden triangles");
    } else {
      ln(gd, 0, 0, W, H);
      ln(gd, W, 0, 0, H);
      if (c.diag.style === "arm") {
        ray(W, 0, -H, W);
        ray(0, H, H, -W);
        ray(0, 0, H, W);
        ray(W, H, -H, -W);
        tx(col, 4 * iz, 4 * iz, "harmonic armature");
      }
    }
  }
  if (c.center.on) {
    const gc = g(C.center);
    ln(gc, W / 2, 0, W / 2, H, true);
    ln(gc, 0, H / 2, W, H / 2, true);
    tx(C.center, W / 2 + 3 * iz, H / 2 + 3 * iz, "\xBD");
  }
  if (c.persp.on) {
    const gq = g(C.persp), col = C.persp, L = 4 * Math.max(W, H), hy = c.persp.y * H;
    const pts = [[c.persp.x * W, hy], ...c.persp.two ? [[c.persp.x2 * W, hy]] : []];
    ln(gq, -L, hy, L, hy).setAttr("stroke-width", 1.5 * iz);
    const n = Math.max(4, Math.min(72, Math.round(c.persp.rays)));
    for (const [px2, py] of pts) for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2;
      ln(gq, px2, py, px2 + Math.cos(a) * L, py + Math.sin(a) * L).setAttr("opacity", "0.6");
    }
    tx(col, 4 * iz, hy - 3 * iz, "horizon", "start", "auto");
    pts.forEach(([px2, py], i) => {
      const h = svg.createSvg("circle", { cls: "vl-vp", attr: { cx: px2, cy: py, r: 6 * iz, fill: col, "stroke-width": 2 * iz, "data-vp": String(i + 1) } });
      h.createSvg("title").textContent = "Drag: the vanishing point (and the horizon)";
      tx(col, px2 + 9 * iz, py + 3 * iz, pts.length > 1 ? `VP${i + 1}` : "VP");
    });
  }
  if (c.labels && o.foot !== false) tx("var(--text-muted)", W - 4 * iz, room.b - 4 * iz - (c.cols.on ? 14 * iz : 0), ratioText(W, H), "end", "auto");
  return svg;
}

// src/editor.ts
var SNAP_DEFAULT = { on: true, dist: 6, grid: 4, margins: [16], frame: true, others: true, guides: true };
var snap = { ...SNAP_DEFAULT };
var keepSnap = () => {
};
var setSnap = (c, save) => {
  snap = c;
  keepSnap = save;
};
var STRIPES = { light: { hatch: 6, hatchW: 1.5, hatchS: 30 }, strong: { hatch: 4, hatchW: 2, hatchS: 50 } };
var MEASURE_DEFAULT = { content: "dim", weight: 1.5, stripes: "light", grid: true, far: "faint", dim: 40, frames: "dashed", strength: 100, ...STRIPES.light, step: 0, farAt: 25 };
var measureCfg = { ...MEASURE_DEFAULT };
var setMeasure = (c) => {
  measureCfg = c;
};
var ovlGrid = 0;
var grid = () => Math.max(1, ovlGrid || snap.grid || 1);
var ovls = /* @__PURE__ */ new Map();
var EDIT_DEFAULT = { arrow: 1, hold: true, markSize: 11, labelSize: 11, noteW: 0, noteStack: true, agentName: "", agentIcon: "bot", youIcon: "hammer" };
var editCfg = { ...EDIT_DEFAULT };
var setEdit = (c) => {
  editCfg = c;
};
var KEY_ACTIONS = [
  { id: "edit", name: "Edit", desc: "Frames and safe areas", icon: "pencil", key: "1" },
  { id: "show", name: "Show", desc: "The screen alone", icon: "play", key: "2" },
  { id: "map", name: "Map", desc: "Every screen as a tree", icon: "network", key: "3" },
  { id: "prev", name: "Previous screen", desc: "In Edit and Show, as the screens list goes", icon: "chevron-up", key: "T" },
  { id: "next", name: "Next screen", desc: "In Edit and Show, as the screens list goes", icon: "chevron-down", key: "G" },
  { id: "screens", name: "Screens list", desc: "Open or close the list on the left; [ too", icon: "sidebar-left", key: "Q" },
  { id: "panel", name: "Settings panel", desc: "Open or close the panel on the right, in Edit; ] too", icon: "sidebar-right", key: "E" },
  { id: "save", name: "Save", desc: "Write the screens to their files", icon: "save", key: "Mod+S" },
  { id: "undo", name: "Undo", desc: "", icon: "undo-2", key: "Mod+Z" },
  { id: "redo", name: "Redo", desc: "Mod+Y too", icon: "redo-2", key: "Mod+Shift+Z" },
  { id: "duplicate", name: "Duplicate", desc: "What is chosen", icon: "copy", key: "Mod+D" },
  { id: "reference", name: "Copy reference", desc: "A line that points at what is chosen", icon: "link", key: "Mod+Shift+C" },
  { id: "all", name: "Choose every block", desc: "On the screen", icon: "box-select", key: "Mod+A" },
  { id: "group", name: "Group", desc: "The chosen items, in one block", icon: "group", key: "Mod+G" },
  { id: "ungroup", name: "Ungroup", desc: "A group's items back in the block", icon: "ungroup", key: "Mod+Shift+G" },
  { id: "measure", name: "Measure", desc: "Hold and drag an area: sizes and gaps; press again to clear", icon: "ruler", key: "M" },
  { id: "history", name: "History", desc: "What the agent changed, and your edits not built yet", icon: "history", key: "Tab" },
  { id: "before", name: "Before the change", desc: "Hold: a screen the agent changed, as it was", icon: "history", key: "B" },
  { id: "fit", name: "Fit", desc: "Fit to the window; in the Map, Fit or Full", icon: "scan", key: "F" },
  { id: "note", name: "Note or area", desc: "Click: a note; drag: an area", icon: "message-square-plus", key: "N" },
  { id: "notes", name: "Show the notes", desc: "Or hide them", icon: "message-square", key: "Shift+N" },
  { id: "overlay", name: "Show the overlay", desc: "Or hide it", icon: "layout-grid", key: "Mod+'" },
  { id: "bars", name: "Hide the bars", desc: "Or show them; in full screen, leaves it", icon: "panel-top", key: "Mod+." }
];
var FIXED_KEYS = [
  ["Esc", "Let go, one level at a time; never closes the editor"],
  ["Delete", "Delete what is chosen"],
  ["Arrows", "Move what is chosen by 1; Shift: by the grid"],
  ["W A S D", "As the arrows, everywhere they work (unless one is set as a key above)"],
  ["Alt+drag", "Measure, as the Measure key; Alt during a drag: no snapping"],
  ["\u2190 \u2192", "In Show: the previous or next screen"],
  ["Arrows, Enter", "In the Map: the screen beside, above or below (its row, the one it opens from, the first it opens); Enter opens it"],
  ["Mod+Y", "Redo"]
];
var keyMap = {};
var setKeys = (m) => {
  keyMap = m;
};
var keyOf2 = (id) => keyMap[id] || KEY_ACTIONS.find((a) => a.id === id)?.key || "";
var comboOf = (e) => {
  if (["Control", "Shift", "Alt", "Meta"].includes(e.key)) return "";
  const k = e.key === " " ? "Space" : e.key.length === 1 ? e.key.toUpperCase() : e.key;
  return [e.ctrlKey || e.metaKey ? "Mod" : "", e.altKey ? "Alt" : "", e.shiftKey ? "Shift" : "", k].filter(Boolean).join("+");
};
var keyText = (k) => k.split("+").map((p) => p === "Mod" ? import_obsidian3.Platform.isMacOS ? "Cmd" : "Ctrl" : p).join("+");
var insideBox = (b, a) => a !== b && a.L <= b.L && b.L + b.W <= a.L + a.W && a.T <= b.T && b.T + b.H <= a.T + a.H && (a.W > b.W || a.H > b.H);
var COLOUR_KINDS = ["Text", "Blocks", "Shapes", "Lines", "Screens", "Notes"];
var BACK = "";
var colsOf = (d) => JSON.stringify({ colors: d.colors, themes: d.themes, theme: d.theme });
var putCols = (d, cols) => {
  const o = JSON.parse(cols);
  if (o.colors) d.colors = o.colors;
  else delete d.colors;
  if (o.themes) d.themes = o.themes;
  else delete d.themes;
  if (o.theme) d.theme = o.theme;
  else delete d.theme;
  return d;
};
var designOf = (s) => {
  const d = JSON.parse(s);
  delete d.colors;
  delete d.themes;
  delete d.theme;
  for (const p of d.pages) delete p.marks;
  return JSON.stringify(d);
};
var remoteOf = (w) => {
  try {
    return w.require?.("electron").remote ?? null;
  } catch {
    return null;
  }
};
var PLACE = "vellum:winAt";
var keepPlace = (pop) => {
  if (pop === window || import_obsidian3.Platform.isMobile) return;
  let own = null;
  try {
    own = remoteOf(pop)?.getCurrentWindow() ?? null;
  } catch {
  }
  if (!own) return;
  const w = own;
  let t = 0;
  const save = () => {
    window.clearTimeout(t);
    t = window.setTimeout(() => {
      try {
        if (!w.isDestroyed()) setLocal(PLACE, JSON.stringify({ ...w.getNormalBounds(), max: w.isMaximized() }));
      } catch {
      }
    }, 400);
  };
  for (const ev of ["resize", "move", "maximize", "unmaximize"]) try {
    w.on(ev, save);
  } catch {
  }
};
var placeOf = () => {
  let p = null;
  try {
    p = JSON.parse(getLocal(PLACE) ?? "null");
  } catch {
    return null;
  }
  if (!p || !(p.width > 200 && p.height > 150)) return null;
  return p;
};
var zoomOk;
var zoomWorks = (doc) => {
  if (zoomOk === void 0) {
    const o = doc.body.createDiv({ cls: "vl-zoomtest" });
    zoomOk = Math.round(o.getBoundingClientRect().width) === 200 && o.offsetWidth === 100;
    o.remove();
  }
  return zoomOk;
};
var scaleTo = (el, k) => {
  if (zoomWorks(el.doc)) el.setCssStyles({ zoom: String(k), transform: "" });
  else el.setCssStyles({ transform: `scale(${k})`, zoom: "" });
};
function ago(t) {
  const m = Math.round((Date.now() - t) / 6e4);
  if (m < 1) return "just now";
  if (m < 60) return `${m} min ago`;
  if (m < 24 * 60) return `${Math.round(m / 60)} h ago`;
  return new Date(t).toLocaleDateString(void 0, { month: "short", day: "numeric" });
}
var lineIcon = (l) => /colour/.test(l) ? "palette" : /moved/.test(l) ? "move" : /resized/.test(l) ? "scaling" : /text|font/.test(l) ? "type" : /added/.test(l) ? "plus" : /removed|Deleted/.test(l) ? "minus" : /note/i.test(l) ? "message-square" : /renamed/.test(l) ? "pencil" : /New screen/.test(l) ? "file-plus" : "pencil-line";
var colourUses = (d, name, to, at) => {
  let n = 0;
  const screens = /* @__PURE__ */ new Set(), kinds2 = {};
  const hit = (o, keys, page, el) => {
    const r = o;
    for (const [k, kind, def] of keys) {
      if ((r[k] ?? def) !== name) continue;
      n++;
      kinds2[kind] = (kinds2[kind] ?? 0) + 1;
      if (page) {
        screens.add(page);
        if (el) at?.(page, el, k === "fill" && kind !== "Lines");
      }
      if (to !== void 0 && r[k] === name) r[k] = to;
    }
  };
  const items2 = (its, page, block) => {
    for (const it of its) {
      const line = it.sw ? "line" : void 0, el = { block, item: it.id };
      if (it.type === "text" || it.type === "icon") hit(it, [["color", "Text", "text"]], page, el);
      else if (it.type === "line") hit(it, [["fill", "Lines", "line"]], page, el);
      else hit(it, [["fill", "Shapes"], ["stroke", "Lines", line]], page, el);
      if (it.items) items2(it.items, page, block);
    }
  };
  if (d.bar) hit(d.bar, [["fill", "Screens"], ["ink", "Screens"]]);
  for (const p of d.pages) {
    if ((bgOf(d.pages, p) ?? "paper") === name) {
      n++;
      kinds2.Screens = (kinds2.Screens ?? 0) + 1;
      screens.add(p.id);
      at?.(p.id, {}, true);
    }
    if (to !== void 0 && p.bg === name) p.bg = to;
    for (const b of [...p.blocks, ...p.land ?? []]) {
      hit(b, [["fill", "Blocks"], ["stroke", "Blocks", b.sw ? "line" : void 0]], p.id, { block: b.id });
      items2(b.items, p.id, b.id);
    }
    for (const m of p.marks ?? []) hit(m, [["color", "Notes"]], p.id);
  }
  return { n, screens: screens.size, kinds: COLOUR_KINDS.filter((k) => kinds2[k]).map((k) => `${k} ${kinds2[k]}`).join(" \xB7 ") };
};
var outerBoxes = (bs) => bs.filter((b) => !bs.some((a) => insideBox(b, a)));
var shiftMarks = (gm, ox, oy) => gm.map((g) => {
  const along = g.axis === "x" ? ox : oy, across = g.axis === "x" ? oy : ox;
  return { ...g, from: g.from + along, to: g.to + along, at: g.at + across, a: g.a === void 0 ? void 0 : g.a + across, b: g.b === void 0 ? void 0 : g.b + across };
});
var near = (pts, lines, reach) => {
  let best = null;
  for (const q of pts) for (const l of lines) {
    const d = l - q;
    if (Math.abs(d) <= reach && (!best || Math.abs(d) < Math.abs(best.d))) best = { d, at: l };
  }
  return best;
};
var toD = (a, L, W, bw) => Math.round(a < 0 ? L : a > 0 ? bw - L - W : L + W / 2 - bw / 2);
var view = /* @__PURE__ */ new Map();
var MARK_COLORS = { yellow: "#f5c84b", orange: "#ff8a3d", red: "#ff4d6d", green: "#2fbf71", blue: "#3d8bff", purple: "#9b6dff", gray: "#8a8f98" };
var MARK_MEANINGS = [["yellow", "Remark", "message-circle"], ["red", "Problem", "triangle-alert|alert-triangle"], ["orange", "Question", "circle-help|help-circle"], ["green", "Done", "circle-check|check-circle"], ["blue", "How it works", "info"], ["purple", "Idea", "lightbulb"], ["gray", "Aside", "circle-minus|minus-circle"]];
var NOTE_SIDES = { left: [-12, 0], right: [12, 0], above: [0, -14], below: [0, 14] };
var SIDE_KEY = { left: "l", right: "r", above: "t", below: "b" };
var sideOf = (m) => {
  if (m.side) return SIDE_KEY[m.side];
  const tx = m.tx ?? 0, ty = m.ty ?? 0;
  return Math.abs(tx) >= Math.abs(ty) ? tx >= 0 ? "r" : "l" : ty >= 0 ? "b" : "t";
};
var noteSide = (m) => {
  if (m.tx === void 0 && m.ty === void 0) return "right";
  const hit = Object.entries(NOTE_SIDES).find(([k, o]) => o[0] === m.tx && o[1] === m.ty && (m.side ?? k) === k);
  return hit ? hit[0] : "hand";
};
var markColor = (c) => MARK_COLORS[c ?? "yellow"] ?? c ?? MARK_COLORS.yellow;
var reopen = /* @__PURE__ */ new Map();
var VIEW = "vellum-editor";
var editors = /* @__PURE__ */ new Map();
var live = /* @__PURE__ */ new Set();
var windows = /* @__PURE__ */ new Map();
var VellumWindow = class extends import_obsidian3.ItemView {
  constructor() {
    super(...arguments);
    this.key = "";
    // its window keeps to the editor: a note or anything else opened there (a link, the quick switcher, a tab dragged in)
    // goes to Obsidian's main window, as it was (scrolled where it was), and shows there; an empty new tab just closes
    this.moving = false;
  }
  getViewType() {
    return VIEW;
  }
  getDisplayText() {
    return "Vellum" + (this.key ? " \xB7 " + (this.key.split(":")[1] ?? "").replace(/\.md$/, "") : "");
  }
  getIcon() {
    return "vellum";
  }
  getState() {
    return { key: this.key };
  }
  async setState(state, result) {
    const k = state?.key ?? "";
    if (k && k !== this.key) {
      this.key = k;
      windows.set(k, this);
      const dir = k.includes(".md:") ? "" : k.replace(/^vellum:/, "");
      const gone = !editors.has(k) && dir !== "" && !await folderThere(this.app, dir);
      const ed = gone ? void 0 : editors.get(k) ?? (dir ? await folderEditor(dir) : void 0);
      if (ed) {
        this.frame();
        ed.mount(this.contentEl);
        this.raiseAfterReload();
      } else {
        this.contentEl.empty();
        this.contentEl.createDiv({ cls: "vl-err", text: gone ? `The folder ${dir} is gone: it was moved or deleted. Close this window and open the app again.` : "Open the note with this Vellum block, then Open editor." });
      }
    }
    return super.setState(state, result);
  }
  async onClose() {
    if (windows.get(this.key) === this) windows.delete(this.key);
    editors.get(this.key)?.unmount();
  }
  async onOpen() {
    this.registerEvent(this.app.workspace.on("layout-change", () => {
      void this.alone();
      if (this.frame()) editors.get(this.key)?.drawBar();
    }));
  }
  async alone() {
    const w = this.containerEl.win, ws = this.app.workspace;
    if (w === window || import_obsidian3.Platform.isMobile || this.moving) return;
    const others = [];
    ws.iterateAllLeaves((l) => {
      if (l !== this.leaf && l.view.containerEl.win === w) others.push(l);
    });
    if (!others.length) return;
    this.moving = true;
    try {
      let last = null;
      for (const l of others) {
        const st = l.getViewState(), es = l.getEphemeralState();
        if (st.type === "empty") {
          l.detach();
          continue;
        }
        const into = ws.getMostRecentLeaf(ws.rootSplit);
        if (into) ws.setActiveLeaf(into, { focus: false });
        const nl = into ? ws.getLeaf("tab") : ws.createLeafInParent(ws.rootSplit, 0);
        if (nl.view.containerEl.win !== window) continue;
        await nl.setViewState({ ...st, active: true }, es);
        l.detach();
        last = nl;
      }
      if (last) await ws.revealLeaf(last);
    } finally {
      this.moving = false;
    }
  }
  // Vellum alone in its window: Obsidian's tab bar and the view's back / forward row are hidden and the editor's top bar
  // is the window's bar (it drags the window, with its own window buttons when Obsidian draws the frame). Another tab
  // put in the window brings them back. True when that changed
  frame() {
    const w = this.containerEl.win, body = w.document.body;
    if (w === window || import_obsidian3.Platform.isMobile) return false;
    const alone = w.document.querySelectorAll(".workspace-leaf").length === 1, was = body.hasClass("vl-own-window");
    body.toggleClass("vl-own-window", alone);
    return was !== alone;
  }
  // a reload (Ctrl+R) with the editor's window in front: Obsidian opens the main window on top of it again. As the main
  // window unloads (noteFocus) the editor's notes on the device that it had the focus; once Obsidian has put it back,
  // its window is raised (#98). Only when the main window really took the focus, and once: raising it on a timer (twice)
  // swapped the two windows back and forth, and they blinked
  raiseAfterReload() {
    this.app.workspace.onLayoutReady(() => {
      const w = this.containerEl.win;
      if (w === window) return;
      const r = (() => {
        try {
          return JSON.parse(getLocal(RAISE_KEY) ?? "null");
        } catch {
          return null;
        }
      })();
      if (!r || r.key !== this.key || Date.now() - (r.at ?? 0) > 6e4) return;
      setLocal(RAISE_KEY, null);
      const t0 = Date.now();
      const tick = () => {
        if (!this.containerEl.isConnected) return;
        if (window.document.hasFocus() && !w.document.hasFocus()) {
          const ew = w.electronWindow;
          try {
            ew?.moveTop?.();
            ew?.focus?.();
          } catch {
          }
          w.focus();
          return;
        }
        if (Date.now() - t0 < 3e3) window.setTimeout(tick, 100);
      };
      tick();
    });
  }
};
var RAISE_KEY = "vellum:raise-after-reload";
var noteFocus = () => {
  for (const [key, v] of windows) {
    const w = v.containerEl.win;
    if (w !== window && w.document.hasFocus()) {
      setLocal(RAISE_KEY, JSON.stringify({ key, at: Date.now() }));
      return;
    }
  }
};
var raise = (win) => {
  const ew = win.electronWindow;
  try {
    if (ew?.isMinimized?.()) ew.restore?.();
    ew?.show?.();
    ew?.moveTop?.();
    ew?.focus?.();
  } catch {
  }
  win.focus();
};
var toScreenOf = (win, on) => {
  const a = win.screen, b = on.screen;
  if (a.availLeft === b.availLeft && a.availTop === b.availTop) return;
  const ew = win.electronWindow;
  const sz = ew?.getBounds?.() ?? { width: win.outerWidth, height: win.outerHeight };
  const sl = b.availLeft ?? 0, st = b.availTop ?? 0;
  const x = Math.round(Math.min(Math.max(on.screenX + (on.outerWidth - sz.width) / 2, sl), sl + b.availWidth - sz.width));
  const y = Math.round(Math.min(Math.max(on.screenY + (on.outerHeight - sz.height) / 2, st), st + b.availHeight - sz.height));
  try {
    if (ew?.setPosition) ew.setPosition(x, y);
    else win.moveTo(x, y);
  } catch {
  }
};
var canon = (v) => v === void 0 ? "" : JSON.stringify(v, (_k, x) => x && typeof x === "object" && !Array.isArray(x) ? Object.fromEntries(Object.entries(x).sort(([a], [b]) => a.localeCompare(b))) : x);
var merge3 = (base, mine, theirs) => {
  const clash = [], clashKeys = [];
  const pick = (b, m, t, onClash) => {
    const cb = canon(b), cm = canon(m), ct = canon(t);
    if (cm === cb || cm === ct) return t;
    if (ct === cb) return m;
    onClash();
    return t;
  };
  const doc = { ...theirs };
  const B = base, M = mine, T = theirs;
  for (const k of /* @__PURE__ */ new Set([...Object.keys(B), ...Object.keys(M), ...Object.keys(T)])) {
    if (k === "pages") continue;
    const v = pick(B[k], M[k], T[k], () => clashKeys.push(k));
    if (v === void 0) delete doc[k];
    else doc[k] = v;
  }
  const by = (d) => new Map(d.pages.map((p) => [p.id, p]));
  const bp = by(base), mp = by(mine), tp = by(theirs);
  const ids = /* @__PURE__ */ new Set([...bp.keys(), ...mp.keys(), ...tp.keys()]), out = /* @__PURE__ */ new Map();
  for (const id of ids) {
    const v = pick(bp.get(id), mp.get(id), tp.get(id), () => clash.push(id));
    if (v) out.set(id, v);
  }
  const ord = (d) => d.pages.map((p) => p.id), bo = canon(ord(base)), mo = ord(mine);
  const list = (canon(mo) !== bo && canon(ord(theirs)) === bo ? mo : ord(theirs)).filter((id) => out.has(id));
  mo.forEach((id, i) => {
    if (out.has(id) && !list.includes(id)) {
      const prev = mo.slice(0, i).reverse().find((x) => list.includes(x));
      list.splice(prev ? list.indexOf(prev) + 1 : 0, 0, id);
    }
  });
  for (const id of out.keys()) if (!list.includes(id)) list.push(id);
  doc.pages = list.map((id) => out.get(id));
  return { doc, clash, clashKeys };
};
var Editor = class {
  // store: the folder the doc is kept in (src: in the block), with the doc as read; none = the JSON in the block itself
  // el / ctx: the ```vellum block it is drawn in; none = opened straight on a folder (the ribbon, a command)
  constructor(plugin, host, source, el, ctx, store, loaded2) {
    this.plugin = plugin;
    this.el = el;
    this.ctx = ctx;
    this.store = store;
    this.past = [];
    this.future = [];
    this.sel = null;
    this.pending = null;
    this.panel = null;
    this.tab = "style";
    this.root = null;
    // the theme's colours as --vl-* on an element (the card in the note, the workspace on the body)
    // the look from the host. The editor's own colours are set as Obsidian's variables on the editor, which the screens inside
    // it would inherit: a screen colour that names a changed variable reads a copy of Obsidian's value instead (--vlr--…)
    // The app's own colours (_doc.json: colors, then the theme on show) go over the settings' screen colours
    this.ui = {};
    this.host = {};
    this.lookKey = "";
    this.colSaved = "";
    // the app's colours and themes as in its _doc.json
    this.colRenames = [];
    this.stale = null;
    this.staleIds = null;
    this.staleKeys = [];
    this.holdBefore = false;
    // ---- marks: notes, areas and guide lines on a screen (in the note, for the people and the agent), in the layout on show
    this.measuring = false;
    // the Measure key is held: a drag measures its area
    // a measure shown (until a click or the Measure key again): its screen and area, kept across redraws (a zoom, Fit),
    // and its numbers, for Copy reference
    this.measured = null;
    this.marking = false;
    this.focusMark = false;
    // several blocks chosen at once (an area dragged out, Shift+click, Ctrl+A): kept for the page selection it was made
    // with, so any other choice lets it go by itself
    this.group = null;
    this.escOff = null;
    this.railTop = 0;
    this.mapLay = null;
    // lays the Map's drawn thumbnails out at another zoom
    // what is measured follows the zoom once the steps stop
    this.remeasureT = 0;
    this.appMenu = null;
    // "": the Obsidian colours
    // ---- the app's colours window (from the button in the top bar): its themes, which one it opens in, and each colour
    // name's value in the theme on show (or in the app's one palette). Edits are the doc's (undo, Save); choosing a theme
    // to look at is not. Esc, the ✕ or a click outside closes it
    // ---- History: one window for what waits on someone. From the agent: screens it changed (their copies in _before/),
    // each kept or undone by you. Not built yet (an app built into code only): screens you changed since the agent last
    // built the app (their copies in _edited/), copied for the agent, then marked built. Mocks: options to choose from.
    // Each says when, and what changed (as the agent reads it)
    // ---- History: what waits on someone, as rounds: the screens the agent changed at about the same time (yours to keep
    // or undo), and the screens you changed since the app was last built (an app built into code: the agent's to build).
    // Each round is one card: who, when, what changed in plain words (the same change on every screen said once), its
    // screens, and its buttons for all of them; One by one opens each screen in the stage, its changed blocks ringed.
    // A window of its own over the stage: dragged by its title bar, kept where it was put; Tab or Esc closes it
    this.histOpen = false;
    this.histWin = null;
    this.histOff = null;
    this.histStep = null;
    this.lookOpen = false;
    this.lookWin = null;
    this.lookOff = null;
    // the themes as chips (Obsidian: the colours of your Obsidian theme and Settings → Vellum, then each of the app's; ⋯ on
    // the one shown renames, copies or deletes it; + a new one of any name), the one the app opens in, then the colours
    // of the theme shown. The same parts as Settings → Screen colours with this app chosen
    this.themeChips = null;
    // a menu under its button, one at a time: the editor keeps its clicks to itself, so Obsidian's menu never hears a
    // press elsewhere; it closes on one here. A click on its button again closes it
    this.popped = null;
    // the screens rail: every page as a row, sub pages indented under the page they open from (with how you get there);
    // a tap opens it, + beside a row adds a page opened from it; the device for the whole note at the foot
    // a number in the rail's foot held or dragged: the rail is not drawn again until it is let go (drawn again, the box
    // would move and lose the pointer, leaving its bubble behind)
    this.devOpen = false;
    // the device's own window (from the button under the screens list): which device, what a custom size is, and the
    // frame every screen shares. The right panel stays the screen's; Esc, the ✕ or a screen or block chosen closes it
    this.devWin = null;
    this.devAt = null;
    // where its top bar dragged it (till the editor closes)
    this.devOff = null;
    // a screen as a small picture (the rail's rows): drawn again only when the screen changed
    this.thumbs = /* @__PURE__ */ new Map();
    // the stage's Map, kept while the screens' tree, the device, the orientation and the colours stay the same: built
    // ahead in Edit and Show, so pressing Map only shows it. A thumbnail whose screen changed is drawn again (fillMap)
    this.mapCache = null;
    this.mapRun = 0;
    this.mapAhead = 0;
    // the Map built again on next show; its drawn screens are kept for the new one (getMap)
    this.mapPrev = null;
    this.mapPick = (p) => {
      this.setView({ page: p.id });
      this.setMode("edit");
    };
    this.roomWas = null;
    this.roomShift = null;
    this.info = null;
    this.infoT = 0;
    this.ptr = null;
    // the pointer, last seen over the editor
    this.ptrDown = false;
    // the arrow keys: a run of moves is one undo step. A press joins the run when the same thing is chosen, the last press
    // was under a second ago and nothing else made a step since (a held key: one run). A run starts only from a press
    // that made a step, so nothing is left out of undo
    this.nudgeRun = null;
    this.keepTop = 0;
    // while dragging: only the numbers change (the panel stays as it is)
    this.liveText = /* @__PURE__ */ new Map();
    this.getters = /* @__PURE__ */ new Map();
    this.colorMode = getLocal("vellum:colorMode") || "hex";
    // the picker: a panel floating by its bar. The colour square (saturation across, brightness down), the hue and opacity
    // bars, then the exact value (hex or any CSS colour, or RGB / HSL numbers), then recent colours.
    // Each drag or typed change is one undo step; a tap anywhere else, or Esc, closes it
    this.picker = null;
    // "Opened from": the field shows where the screen sits; its list is the screens rail's tree, with a search. Screens that
    // can't be chosen (this one, those under it: a loop) stay in the list and say why
    this.parentClose = null;
    this.howKept = /* @__PURE__ */ new Map();
    this.kinds = host.kinds ?? BASE_KINDS;
    const { doc, error } = loaded2 ?? parseDoc(source);
    this.doc = doc;
    this.lookFrom(host);
    this.saved = serialiseDoc(doc);
    this.colSaved = colsOf(doc);
    this.card = el ? el.createDiv({ cls: "vl vl-card" }) : createDiv({ cls: "vl vl-card" });
    if (error && !store) {
      this.card.createDiv({ cls: "vl-err", text: error + " Fix it in the source view." });
      return;
    }
    if (error) new import_obsidian3.Notice(`Vellum (${store.dir}): ${error}`);
    const draft = this.draftGet();
    if (draft) {
      try {
        const d = JSON.parse(draft);
        if (d.doc && d.base === this.saved) this.doc = d.doc;
        else if (d.doc && d.base) this.takeOutside(parseDoc(d.base).doc, d.doc, this.doc);
        else if (d.doc) this.stale = d.doc;
        else if (d.pages) this.stale = d;
      } catch {
      }
    }
    this.lookFrom(host);
    this.paint(this.card);
    const onResize = () => {
      if (this.root?.isConnected && this.v.fit) this.drawPages();
    };
    window.addEventListener("resize", onResize);
    const key = this.draftKey();
    editors.set(key, this);
    live.add(this);
    if (!el || !ctx) {
      plugin.register(() => window.removeEventListener("resize", onResize));
      return;
    }
    const life = new import_obsidian3.MarkdownRenderChild(el);
    life.onunload = () => {
      window.removeEventListener("resize", onResize);
      if (editors.get(key) === this) editors.delete(key);
      live.delete(this);
      if (!this.root?.isConnected) return;
      reopen.set(key, { at: Date.now(), sel: this.sel, past: this.past, future: this.future });
      this.root.remove();
      this.root = null;
      if (!import_obsidian3.Platform.isMobile) window.setTimeout(() => {
        if (!editors.has(key)) windows.get(key)?.leaf.detach();
      }, 3e3);
    };
    ctx.addChild(life);
    this.drawCard();
    const back = reopen.get(key);
    if (back && Date.now() - back.at < 3e3) {
      reopen.delete(key);
      this.past = back.past;
      this.future = back.future;
      this.sel = back.sel;
      this.fixSel();
      const w = windows.get(key);
      if (w) this.mount(w.contentEl);
      else if (import_obsidian3.Platform.isMobile) this.openWs();
    }
  }
  lookFrom(host) {
    this.host = host;
    this.ui = { ...host.ui };
    const changed = new Set(UI_COLORS.filter((u) => this.ui[u.id]).flatMap((u) => u.vars));
    const own = docColours(this.doc, this.themeName());
    this.lookKey = JSON.stringify(own);
    const colors = { ...BASE_THEME.colors, ...host.theme?.colors, ...own };
    for (const k of Object.keys(colors)) colors[k] = colors[k].replace(/var\((--[\w-]+)/g, (m, v) => changed.has(v) ? `var(--vlr${v}` : m);
    this.theme = { colors, fonts: { ...BASE_THEME.fonts, ...host.theme?.fonts } };
  }
  paintLook(e) {
    for (const c of Object.keys(this.theme.colors)) e.style.setProperty(`--vl-${c}`, this.theme.colors[c]);
    const obsidian = getComputedStyle(e.doc.body), own = e === this.root;
    const at = own ? e.closest(".workspace-leaf-content") ?? e : null;
    if (own) e.toggleClass("is-light", (this.host.mode ?? (this.dark() ? "dark" : "light")) === "light");
    if (at) {
      at.toggleClass("theme-dark", this.host.mode === "dark");
      at.toggleClass("theme-light", this.host.mode === "light");
      for (const [name, v] of Object.entries(UI_DERIVED)) {
        if (this.host.mode) at.style.setProperty(name, v);
        else at.style.removeProperty(name);
      }
    }
    for (const u of UI_COLORS) for (const name of u.vars) {
      if (this.ui[u.id]) {
        e.style.setProperty(`--vlr${name}`, obsidian.getPropertyValue(name).trim());
        at?.style.setProperty(name, this.ui[u.id]);
      } else {
        e.style.removeProperty(`--vlr${name}`);
        at?.style.removeProperty(name);
      }
    }
  }
  // the app theme on show: the switch's, else the doc's ("auto": as Obsidian is light or dark)
  dark() {
    return (this.root?.doc ?? activeDocument).body.hasClass("theme-dark");
  }
  // (every window of Obsidian has the same)
  themeName() {
    return themeOn(this.doc, this.dark(), this.v.look);
  }
  // the app's colours changed (the switch, the file, an undo, Obsidian light / dark under "auto"): the look again
  lookCheck() {
    if (JSON.stringify(docColours(this.doc, this.themeName())) === this.lookKey) return false;
    this.lookFrom(this.host);
    this.paintLook(this.card);
    if (this.root) this.paintLook(this.root);
    this.thumbs.clear();
    return true;
  }
  // Obsidian's light or dark changed: only the editors whose app follows it draw again
  lookAgain() {
    if (this.lookCheck()) {
      if (this.root) this.draw();
      else this.drawCard();
    }
  }
  // the settings changed (or Obsidian's theme): the open editor takes them at once
  relook(host) {
    this.lookFrom(host);
    this.paintLook(this.card);
    if (!this.root) {
      this.drawCard();
      return;
    }
    this.paintLook(this.root);
    this.thumbs.clear();
    this.drawPanel();
    this.drawPages();
  }
  paint(e) {
    this.paintLook(e);
    for (const ev of ["pointerdown", "mousedown", "click", "touchstart", "dblclick"]) e.addEventListener(ev, (x) => x.stopPropagation());
  }
  // ---- state, undo, drafts, save
  // the editor opens in the Map (when there are screens); an app's folder remembers its last screen on the device, so
  // switching back (or reopening Obsidian) has it chosen
  get v() {
    const map = this.doc.pages.length > 0;
    return view.get(this.draftKey()) ?? { zoom: 0.75, fit: true, show: false, rail: false, railShow: map ? false : void 0, panel: import_obsidian3.Platform.isMobile ? void 0 : false, map, page: this.store ? getLocal(`vellum:page:${this.store.dir}`) ?? void 0 : void 0 };
  }
  setView(p) {
    view.set(this.draftKey(), { ...this.v, ...p });
    if (p.page && this.store) try {
      setLocal(`vellum:page:${this.store.dir}`, p.page);
    } catch {
    }
  }
  snap() {
    return JSON.stringify(this.doc);
  }
  // the screens unsaved (an app in a folder: its colours aside, they have their own Save in the Colours window)
  get dirty() {
    return serialiseDoc(this.store ? putCols({ ...this.doc }, this.colSaved) : this.doc) !== this.saved;
  }
  // colours renamed since then (their items too): Reset names them back
  get colDirty() {
    return !!this.store && colsOf(this.doc) !== this.colSaved;
  }
  // the Colours window's Save: only the colours and themes, into _doc.json; the screens' unsaved work stays unsaved
  async saveColours() {
    if (!this.store) return;
    await this.store.saveColours(this.doc);
    this.colSaved = colsOf(this.doc);
    this.colRenames = [];
    this.saved = serialiseDoc(putCols(JSON.parse(this.saved), this.colSaved));
    this.draftPut();
    this.drawBar();
    this.lookBar();
    this.drawCard();
    this.hint("Colours saved", this.lookWin?.querySelector(".vl-lookbar") ?? void 0);
  }
  // Reset: every colour and theme back as last saved; a rename since then put back on its items too
  resetColours() {
    for (const [from, to] of [...this.colRenames].reverse()) {
      colourUses(this.doc, to, from);
      const ren = (l) => l.map((x) => {
        const b = x.startsWith(BACK), o = JSON.parse(b ? x.slice(BACK.length) : x);
        colourUses(o, to, from);
        return (b ? BACK : "") + JSON.stringify(o);
      });
      this.past = ren(this.past);
      this.future = ren(this.future);
    }
    this.colRenames = [];
    putCols(this.doc, this.colSaved);
    if (this.v.look && !(this.v.look in (this.doc.themes ?? {}))) this.setView({ look: void 0 });
    this.draftPut();
    this.draw();
    if (this.lookOpen) this.drawLooks(true);
  }
  // the Colours window's bar: shown once a colour or theme differs from the saved file
  lookBar() {
    const b = this.lookWin?.querySelector(".vl-lookbar");
    if (!b) return;
    b.empty();
    b.toggleClass("is-on", this.colDirty);
    if (!this.colDirty) return;
    b.createSpan({ cls: "vl-lookbart", text: "Colours changed" });
    const rs = b.createEl("button", { cls: "vl-lookrs", attr: { "aria-label": "Every colour and theme back as last saved" } });
    (0, import_obsidian3.setIcon)(rs.createSpan(), "rotate-ccw");
    rs.appendText("Reset");
    rs.addEventListener("click", () => this.resetColours());
    const sv = b.createEl("button", { cls: "vl-looksv mod-cta", attr: { "aria-label": "Write the colours and themes to the app's _doc.json (the screens are saved apart)" } });
    (0, import_obsidian3.setIcon)(sv.createSpan(), "save");
    sv.appendText("Save colours");
    sv.addEventListener("click", () => {
      void this.saveColours().catch((e) => new import_obsidian3.Notice(`Vellum: colours not saved (${e.message})`));
    });
  }
  draftKey() {
    return this.store ? `vellum:${this.store.dir}` : `vellum:${this.ctx.sourcePath}:${this.doc.id}`;
  }
  draftGet() {
    try {
      return getLocal(this.draftKey());
    } catch {
      return null;
    }
  }
  draftPut() {
    try {
      if (this.dirty || this.colDirty) setLocal(this.draftKey(), JSON.stringify({ base: this.saved, doc: this.doc }));
      else if (!this.stale) setLocal(this.draftKey(), null);
    } catch {
    }
  }
  // the screens (and app settings) both sides changed; null: all of it
  // the files changed under unsaved edits: merged screen by screen; what both changed shows the files' version, and
  // your version of it waits in the banner
  takeOutside(base, mine, theirs) {
    const { doc, clash, clashKeys } = merge3(base, mine, theirs);
    this.doc = doc;
    if (clash.length || clashKeys.length) {
      this.stale = mine;
      this.staleIds = clash;
      this.staleKeys = clashKeys;
    } else {
      this.stale = null;
      this.staleIds = null;
      this.staleKeys = [];
    }
  }
  // a discrete change: one undo step. Undo steps through the design only: marks (notes for the people and the agent)
  // and the app's colours and themes are carried through undo as they are now, so a change to them alone is no step.
  // step "back": a delete of one of them (a mark, a colour, a theme) is a step, and its undo brings back only what was
  // deleted; "none": no step at all (a colour renamed: the steps kept are renamed with it)
  edit(fn, panel = true, step = "design") {
    const s = this.snap();
    fn();
    this.commit(s, panel, step);
  }
  // a continuous change (typing, dragging, scrubbing): begin once, apply many, end once
  begin() {
    if (this.pending === null) this.pending = this.snap();
  }
  end() {
    if (this.pending !== null) {
      const s = this.pending;
      this.pending = null;
      this.commit(s, false);
    }
  }
  commit(before, panel, step = "design") {
    const was = serialiseDoc(JSON.parse(before)) !== this.saved, now = this.snap();
    if (before !== now && step !== "none" && (step === "back" || designOf(before) !== designOf(now))) {
      this.past.push((step === "back" ? BACK : "") + before);
      this.future = [];
    }
    this.draftPut();
    this.drawPages();
    if (panel) this.drawPanel();
    else this.drawBar();
    this.lookBar();
    if (!was && this.dirty) this.hint("Unsaved: kept on this device until you save", void 0, false);
  }
  // a short note under the Save button for a few seconds (floats: nothing moves)
  // a short note by the button it is about (else under Save): a mark and a few words, gone after a moment
  hint(text, at, ok = true) {
    const R = this.root;
    if (!R?.isConnected) return;
    R.querySelector(".vl-hint")?.remove();
    const a = at?.isConnected ? at : this.bar?.querySelector(".is-savebtn");
    const h = R.createDiv({ cls: "vl-hint" + (ok ? " is-ok" : "") });
    (0, import_obsidian3.setIcon)(h.createSpan({ cls: "vl-hinti" }), ok ? "check" : "info");
    h.createSpan({ text });
    if (a) {
      const rr = R.getBoundingClientRect(), ar = a.getBoundingClientRect();
      h.style.top = `${ar.bottom - rr.top + 8}px`;
      const left = Math.min(rr.width - h.offsetWidth - 8, Math.max(8, ar.left - rr.left + ar.width / 2 - h.offsetWidth / 2));
      h.style.left = `${left}px`;
      h.style.setProperty("--arrow", `${ar.left - rr.left + ar.width / 2 - left}px`);
    }
    window.setTimeout(() => h.addClass("is-out"), 1800);
    window.setTimeout(() => h.remove(), 2200);
  }
  undo(n = 1) {
    for (let i = 0; i < n; i++) this.step(this.past, this.future, true, i === n - 1);
  }
  redo(n = 1) {
    for (let i = 0; i < n; i++) this.step(this.future, this.past, false, i === n - 1);
  }
  // Undo or Redo: a click takes one step; held (or a right-click), the list of its steps, newest first, each named for
  // what it changed: a pick goes back (or forward) to it
  histBtn(parent, redo) {
    const list = redo ? this.future : this.past, name = redo ? "Redo" : "Undo";
    let held = false, t = 0;
    const x = this.btn(parent, redo ? "redo-2" : "undo-2", `${name} (${keyText(keyOf2(redo ? "redo" : "undo"))}); hold for the list`, () => {
      if (held) held = false;
      else if (redo) this.redo();
      else this.undo();
    }, !list.length);
    const open = () => {
      window.clearTimeout(t);
      if (!list.length) return;
      held = true;
      const m = new import_obsidian3.Menu().setNoIcon(), MAX = 30;
      const at = (i) => i === list.length ? this.snap() : list[i];
      for (let k = 0; k < Math.min(MAX, list.length); k++) {
        const i = list.length - 1 - k, s = list[i], other = at(i + 1), [a, b] = redo ? [other, s] : [s, other];
        const label2 = stepName(parseSnap(a), parseSnap(b), s.startsWith(BACK), redo);
        m.addItem((it) => it.setTitle(label2).onClick(() => {
          if (redo) this.redo(k + 1);
          else this.undo(k + 1);
        }));
      }
      if (list.length > MAX) m.addItem((it) => it.setTitle(`${list.length - MAX} older`).setDisabled(true));
      const out = (ev) => {
        if (!ev.target?.closest(".menu")) m.hide();
      };
      x.doc.addEventListener("pointerdown", out, true);
      m.onHide(() => x.doc.removeEventListener("pointerdown", out, true));
      const r = x.getBoundingClientRect();
      m.showAtPosition({ x: r.left, y: r.bottom + 4 }, x.doc);
      const dom = m.dom;
      const unlit = () => dom?.querySelectorAll(".menu-item.selected").forEach((e) => e.removeClass("selected"));
      unlit();
      dom?.addEventListener("mouseleave", unlit);
    };
    x.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      held = false;
      window.clearTimeout(t);
      t = window.setTimeout(open, 450);
    });
    for (const ev of ["pointerup", "pointerleave", "pointercancel"]) x.addEventListener(ev, () => window.clearTimeout(t));
    x.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      if (!held) open();
    });
    return x;
  }
  // one step from `from` (pushed onto `to`): the design as it was; the marks and colours as they are now, except a
  // delete's step: undone, what it deleted comes back; redone, it is deleted again
  step(from, to, undo, show = true) {
    const s = from.pop();
    if (!s) return;
    const back = s.startsWith(BACK), d = JSON.parse(back ? s.slice(BACK.length) : s), cur = this.doc;
    to.push((back ? BACK : "") + this.snap());
    if (!back || undo) {
      for (const p of d.pages) {
        const c = cur.pages.find((q) => q.id === p.id);
        if (!c) continue;
        const was = back ? (p.marks ?? []).filter((m) => !(c.marks ?? []).some((n) => n.id === m.id)) : [];
        const ms = [...c.marks ?? [], ...was].map((m) => ({ ...m }));
        if (ms.length) p.marks = ms;
        else delete p.marks;
      }
      const merge = (now, then) => back ? { ...then, ...now } : now;
      const colors = merge(cur.colors, d.colors), themes = {};
      for (const n of /* @__PURE__ */ new Set([...Object.keys(cur.themes ?? {}), ...back ? Object.keys(d.themes ?? {}) : []])) themes[n] = { ...merge(cur.themes?.[n], d.themes?.[n]) };
      if (colors && Object.keys(colors).length) d.colors = { ...colors };
      else delete d.colors;
      if (Object.keys(themes).length) d.themes = themes;
      else delete d.themes;
      if (cur.build) d.build = true;
      else delete d.build;
      const theme = cur.theme ?? (back ? d.theme : void 0);
      if (theme) d.theme = theme;
      else delete d.theme;
    }
    this.doc = d;
    if (show) {
      this.fixSel();
      this.draftPut();
      this.draw();
    }
  }
  save() {
    if (this.store) {
      const out = putCols({ ...this.doc }, this.colSaved), text2 = serialiseDoc(out), st = this.store, ek = this.beforeKey();
      st.save(out).then(() => {
        this.saved = text2;
        if (this.beforeKey() !== ek) {
          this.dropMap();
          this.draw();
        }
        this.draftPut();
        this.drawBar();
        this.drawCard();
        this.hint(`Saved to ${st.dir}`);
      }, (e) => new import_obsidian3.Notice(`Vellum: not saved (${e.message}). Your work is kept.`));
      return;
    }
    if (!this.ctx || !this.el) return;
    const file = this.plugin.app.vault.getAbstractFileByPath(this.ctx.sourcePath);
    const info = this.ctx.getSectionInfo(this.el);
    if (!(file instanceof import_obsidian3.TFile) || !info) {
      new import_obsidian3.Notice("Vellum: could not find this block in the note");
      return;
    }
    const text = serialiseDoc(this.doc);
    void this.plugin.app.vault.process(file, (data) => {
      const lines = data.split("\n");
      if (lines[info.lineStart]?.trim() !== "```vellum" || !lines[info.lineEnd]?.trim().startsWith("```")) {
        new import_obsidian3.Notice("Vellum: the note changed, not saved. Your work is kept; reopen the note.");
        return data;
      }
      lines.splice(info.lineStart + 1, info.lineEnd - info.lineStart - 1, ...text.split("\n"));
      this.saved = text;
      try {
        setLocal(this.draftKey(), null);
      } catch {
      }
      window.setTimeout(() => {
        this.drawBar();
        this.drawCard();
        this.hint("Saved into the note");
      });
      return lines.join("\n");
    });
  }
  // the folder changed outside (the agent, a sync): taken as it is; unsaved work here is offered back, never lost
  async outside() {
    if (!this.store) return;
    const was = this.beforeKey(), { doc } = await this.store.load(), text = serialiseDoc(doc);
    if (text === this.saved) {
      if (this.beforeKey() !== was) {
        this.dropMap();
        this.drawCard();
        if (this.root?.isConnected) this.draw();
      }
      return;
    }
    const mine = this.dirty || this.colDirty ? this.doc : null, base = mine ? parseDoc(this.saved).doc : null;
    this.doc = doc;
    this.saved = text;
    this.colSaved = colsOf(doc);
    this.colRenames = [];
    if (mine && base) this.takeOutside(base, mine, doc);
    this.fixSel();
    this.draftPut();
    this.drawCard();
    if (this.root?.isConnected) this.draw();
  }
  // ---- changes waiting for review: a screen the agent changed has its copy in _before/ (the store reads them)
  beforeKey() {
    return [...this.store?.befores.keys() ?? []].sort().join(",") + "|" + [...this.store?.edits ?? []].map(([id, e]) => id + e.kind).sort().join(",");
  }
  changed(p) {
    return !!this.store?.befores.has(p.id);
  }
  changes() {
    return this.doc.pages.filter((p) => this.changed(p));
  }
  // ---- the user's edits waiting to be built: a screen edited since it was built has its copy in _edited/ (the store reads them)
  edited(p) {
    return !!this.doc.build && !!this.store?.edits.has(p.id);
  }
  edits() {
    return this.doc.build ? [...this.store?.edits.entries() ?? []].map(([id, e]) => ({ id, ...e })) : [];
  }
  // what changed: each screen edited since it was built (its copy against the screen now), facts only: what to do with
  // them is the user's to say, and the agent guide's
  copyEdits(at, only) {
    const st = this.store, l = this.edits().filter((e) => !only || only.includes(e.id));
    if (!st || !l.length) return;
    const file = (path) => path ?? "";
    const parts = l.map((e) => {
      const p = this.doc.pages.find((q) => q.id === e.id);
      if (e.kind === "removed") return `${e.name} (${e.path}): deleted`;
      if (!p) return "";
      if (e.kind === "new") return `${p.name} (${file(st.files.get(p.id))}): new`;
      const was = parseDoc(`{"pages": [${e.text}]}`).doc.pages[0];
      const lines = was ? describeEdit(was, p) : [];
      return `${p.name} (${file(st.files.get(p.id))}): edited
${lines.length ? lines.join("\n") : "- no change to the design"}`;
    }).filter(Boolean);
    const text = parts.join("\n\n") + "\n";
    (this.root?.win ?? window).navigator.clipboard.writeText(text).then(() => this.hint("Changes copied", at), () => this.writer("Copy the changes", text, () => {
    }));
  }
  async markBuilt(ids) {
    if (!this.store) return;
    await this.store.built(ids);
    this.dropMap();
    this.draw();
    this.hint(ids.length > 1 ? `${ids.length} screens marked as built` : "Marked as built");
  }
  // the Before key is held: the changed screen drawn as it was
  // the screen as drawn: its copy from before the change while the Before key is held (a copy: nothing edits it)
  shown(p) {
    const b = this.holdBefore ? this.store?.befores.get(p.id) : void 0;
    return b ? JSON.parse(JSON.stringify(b.page)) : p;
  }
  async keepChange(ids) {
    if (!this.store) return;
    for (const id of ids) await this.store.keep(id);
    this.dropMap();
    this.draw();
    this.hint(ids.length > 1 ? `Accepted ${ids.length} changes` : "Accepted");
  }
  // undone: the copy goes back as the screen's file and the folder is read again. Not over unsaved work here: that
  // would be offered back with the agent's version in it
  async undoChange(p) {
    if (!this.store) return;
    if (this.dirty) {
      this.hint("Save or undo your own edits first", void 0, false);
      return;
    }
    await this.store.restore(p.id);
    this.dropMap();
    await this.outside();
    this.draw();
    this.hint(`${p.name}: reverted`);
  }
  // the review button: the next changed screen after the one open, opened in Edit
  nextChange() {
    this.nextOf(this.changes());
  }
  // the next of these screens after the one open, opened in Edit with its panel
  nextOf(l) {
    if (!l.length) return;
    const at = l.findIndex((p) => p.id === this.current()?.id), to = l[(at + 1) % l.length];
    if (this.v.map || this.v.show) this.setMode("edit");
    if (!import_obsidian3.Platform.isMobile) this.setView({ panel: true });
    this.openPage(to);
  }
  // ---- what is chosen
  page(id = this.sel?.page) {
    return this.doc.pages.find((p) => p.id === id);
  }
  block() {
    const p = this.page();
    return p ? this.blocks(p).find((b) => b.id === this.sel?.block) : void 0;
  }
  // the layout on show: portrait, or landscape (a screen may have none yet: make = start an empty one)
  get land() {
    return !!this.v.land;
  }
  blocks(p, make = false) {
    if (!this.land) return p.blocks;
    if (!p.land && make) p.land = [];
    return p.land ?? [];
  }
  // landscape from portrait: full-width blocks stretch to the new width, the rest keep their place under the status bar;
  // each keeps its id (a block of a frame and its overrides are the same block in both layouts)
  makeLand(p) {
    this.edit(() => {
      const up = this.screen(p, false), sd = this.screen(p, true);
      const roomUp = up.W - up.safe.left - up.safe.right, roomSd = sd.W - sd.safe.left - sd.safe.right;
      p.land = p.blocks.map((b) => {
        const c = JSON.parse(JSON.stringify(b));
        const m = b.x - up.safe.left, wide = b.w >= roomUp - 2 * m - 4;
        c.x = sd.safe.left + m;
        c.w = wide ? Math.max(8, roomSd - 2 * m) : b.w;
        c.y = Math.max(sd.safe.top, b.y - up.safe.top);
        return c;
      });
    });
  }
  // a page's screen as drawn: the device's, with the safe areas set for this doc (upright / sideways)
  screen(p, land = this.land) {
    const sc = screenOf(deviceOf(p.device ?? this.doc.device), land), o = land ? this.doc.safeLand : this.doc.safe;
    return { ...sc, safe: { ...sc.safe, ...o } };
  }
  // the room a block keeps to: inside the safe areas, or the whole screen when it may go under the bars (bleed)
  room(p, b) {
    const { W, H, safe } = this.screen(p);
    return b?.bleed ? { l: 0, t: 0, r: W, b: H } : { l: safe.left, t: safe.top, r: W - safe.right, b: H - safe.bottom };
  }
  // the blocks drawn on a page (its frame's under its own) in the layout on show; layer(): the chosen one among them
  layers(p) {
    return layersOf(this.doc.pages, p, this.land);
  }
  layer() {
    const p = this.page();
    return p && this.sel?.block ? this.layers(p).find((l) => l.block.id === this.sel?.block) : void 0;
  }
  item() {
    const b = this.block();
    return b && this.sel?.item ? findItem(b.items, this.sel.item) : null;
  }
  choose(s) {
    this.sel = s;
    this.devOpen = false;
    this.drawPanel();
    this.drawPages();
  }
  // the overlays (grids, composition guides, perspective) of this note, kept on the device
  get ov() {
    let c = ovls.get(this.doc.id);
    if (!c) {
      let raw = null;
      try {
        raw = JSON.parse(getLocal(`vellum:ovl:${this.doc.id}`) ?? "null");
      } catch {
      }
      c = ovlOf(raw);
      ovls.set(this.doc.id, c);
    }
    return c;
  }
  keepOv() {
    try {
      setLocal(`vellum:ovl:${this.doc.id}`, JSON.stringify(this.ov));
    } catch {
    }
  }
  // the mark tool: a click leaves a note, a drag an area
  // the mark tool on or off; on, hidden marks show again (the new one would be invisible)
  markTool() {
    this.marking = !this.marking;
    if (this.marking && !this.ov.notes) {
      this.ov.notes = true;
      this.keepOv();
    }
    this.drawPages();
    this.drawZoom();
  }
  toggleMarks() {
    this.ov.notes = !this.ov.notes;
    if (!this.ov.notes) {
      this.marking = false;
      if (this.sel?.mark) this.sel = { page: this.sel.page };
    }
    this.keepOv();
    this.drawPages();
    this.drawPanel();
    this.drawZoom();
  }
  marksOf(p) {
    return (p.marks ?? []).filter((m) => !!m.land === this.land);
  }
  mark() {
    const p = this.page(), id = this.sel?.mark;
    return p && id ? (p.marks ?? []).find((m) => m.id === id) : void 0;
  }
  markLines(p) {
    const x = [], y = [];
    if (!this.ov.notes) return { x, y };
    for (const m of this.marksOf(p)) {
      if (m.kind === "line") (m.axis === "x" ? x : y).push(m.axis === "x" ? m.x : m.y);
      else if (m.kind === "area" && m.w && m.h) {
        x.push(m.x, m.x + m.w / 2, m.x + m.w);
        y.push(m.y, m.y + m.h / 2, m.y + m.h);
      }
    }
    return { x, y };
  }
  addMark(p, m) {
    const mk = { id: uid(), ...m, ...this.land ? { land: true } : {} };
    if (!this.ov.notes) {
      this.ov.notes = true;
      this.keepOv();
      this.drawZoom();
    }
    this.focusMark = true;
    this.edit(() => {
      (p.marks ?? (p.marks = [])).push(mk);
      this.sel = { page: p.id, mark: mk.id };
    });
    this.drawPages();
  }
  drawMarks(scr, p, z) {
    const phone = scr.parentElement;
    phone.querySelector(":scope > .vl-marks")?.remove();
    const layer = phone.createDiv({ cls: "vl-marks" });
    Object.assign(layer.style, { width: scr.style.width, height: scr.style.height, transform: scr.style.transform, zoom: scr.style.zoom });
    for (const m of this.marksOf(p)) {
      const on = this.sel?.mark === m.id;
      const el = layer.createDiv({ cls: `vl-mark is-${m.kind}` + (on ? " is-on" : ""), attr: { "data-mark": m.id } });
      el.style.setProperty("--mc", markColor(m.color));
      el.style.setProperty("--ms", String(m.size ?? editCfg.markSize));
      const mw = m.w ?? (editCfg.noteW || void 0);
      const by = m.by ? `${m.by}: ` : "";
      if (m.kind === "note") {
        Object.assign(el.style, { left: `${m.x}px`, top: `${m.y}px` });
        el.createDiv({ cls: "vl-mpin" });
        if (m.text || on) {
          const bub = el.createDiv({ cls: "vl-mbub" + (mw ? " is-wide" : ""), text: by + (m.text || "Write the note in the panel") });
          if (mw) bub.style.setProperty("--mw", String(mw));
          if (m.tx !== void 0 || m.ty !== void 0) {
            const tx = m.tx ?? 0, ty = m.ty ?? 0, sd = sideOf(m);
            bub.addClass("is-apart", `is-${sd}`);
            if (noteSide(m) === "hand") bub.addClass("is-hand");
            Object.assign(bub.style, { left: `${tx}px`, top: `${ty}px`, transform: { r: "translate(0, -50%)", l: "translate(-100%, -50%)", b: "translate(-50%, 0)", t: "translate(-50%, -100%)" }[sd] });
          }
          if (on) bub.createDiv({ cls: "vl-mbw", attr: { "data-mbw": "1", "aria-label": "Drag to make the note wider or narrower" } });
        }
      } else if (m.kind === "area") {
        const w = m.w ?? 100, h = m.h ?? 100;
        Object.assign(el.style, { left: `${m.x}px`, top: `${m.y}px`, width: `${w}px`, height: `${h}px` });
        if (m.guide) {
          const c = ovlOf({ labels: on, [m.guide]: { on: true, ...m.guide === "spiral" ? { flipY: (m.corner ?? "br")[0] === "t", flipX: (m.corner ?? "br")[1] === "l" } : {} } });
          drawOverlay(el, c, w, h, { l: 0, t: 0, r: w, b: h }, z, { tint: markColor(m.color), foot: false }).addClass("is-inmark");
        }
        for (const side of ["t", "r", "b", "l"]) el.createDiv({ cls: `vl-medge is-${side}` });
        el.createDiv({ cls: "vl-mtag", text: by + (m.text || "Area") + (on ? `  \xB7  ${ratioText(w, h)}` : "") });
        if (on) el.createDiv({ cls: "vl-mgrip", attr: { "data-mgrip": "1", "aria-label": "Resize (Shift: keep the shape)" } });
      } else {
        const across = m.axis !== "x";
        el.addClass(across ? "is-y" : "is-x");
        if (across) el.style.top = `${m.y}px`;
        else el.style.left = `${m.x}px`;
        el.createDiv({ cls: "vl-mtag", text: by + (m.text ? `${m.text} \xB7 ` : "") + `${across ? "y" : "x"} ${Math.round(across ? m.y : m.x)}` });
      }
      el.addEventListener("pointerdown", (e) => this.markDown(e, p, scr, m, z));
    }
    layer.setCssProps({ "--vl-iz": "1" });
    this.stackNotes(layer, z);
  }
  // notes whose bubbles would overlap: the lower one is pushed down until it clears the one above, with a thin line back
  // to its pin. On display only: the file keeps the x y that was written (an agent can't tell how tall a text wraps)
  stackNotes(layer, z) {
    const gap = 4, list = [];
    const placed = [], all = [];
    layer.querySelectorAll(":scope > .vl-mark.is-note").forEach((el) => {
      const bub = el.querySelector(":scope > .vl-mbub");
      if (!bub || !bub.offsetHeight) return;
      const px2 = parseFloat(el.style.left), py = parseFloat(el.style.top), er = el.getBoundingClientRect(), br = bub.getBoundingClientRect();
      const n = { bub, px: px2, py, x: px2 + (br.left - er.left) / z, y: py + (br.top - er.top) / z, w: br.width / z, h: br.height / z, c: el.style.getPropertyValue("--mc"), dy: 0 };
      all.push(n);
      if (bub.hasClass("is-hand") || !editCfg.noteStack) placed.push(n);
      else list.push(n);
    });
    list.sort((a, b) => a.y - b.y || a.x - b.x);
    for (const n of list) {
      const y0 = n.y;
      for (let moved = true; moved; ) {
        moved = false;
        for (const o of placed) if (n.x < o.x + o.w && o.x < n.x + n.w && n.y < o.y + o.h + gap && o.y < n.y + n.h) {
          n.y = o.y + o.h + gap;
          moved = true;
        }
      }
      placed.push(n);
      if (n.y !== y0) {
        n.dy = n.y - y0;
        n.bub.style.transform = `${n.bub.style.transform} translateY(${n.dy}px)`.trim();
      }
    }
    let svg = null;
    for (const n of all) {
      const qx = Math.max(n.x, Math.min(n.px, n.x + n.w)), qy = Math.max(n.y, Math.min(n.py, n.y + n.h));
      if (!n.dy && Math.hypot(qx - n.px, qy - n.py) <= 16) continue;
      if (!svg) {
        svg = layer.createSvg("svg", { cls: "vl-mleads" });
        layer.prepend(svg);
      }
      svg.createSvg("line", { attr: { x1: n.px, y1: n.py, x2: qx, y2: qy, stroke: n.c, "stroke-width": 1 } });
    }
  }
  // a mark: a press chooses it, a drag moves it (an area's corner resizes it); grid steps, Alt 1 px; lines and areas snap
  markDown(e, p, scr, m, z) {
    if (e.button !== 0) return;
    e.stopPropagation();
    e.preventDefault();
    const bw = e.target.closest("[data-mbw]");
    if (bw) {
      this.noteWidth(e, p, scr, m, z, bw.parentElement);
      return;
    }
    const bub = m.kind === "note" ? e.target.closest(".vl-mbub") : null;
    if (bub) {
      this.noteText(e, p, scr, m, z, bub);
      return;
    }
    const grip = !!e.target.closest("[data-mgrip]"), x0 = e.clientX, y0 = e.clientY, st = { ...m };
    const was = this.sel?.mark === m.id;
    if (!was) {
      this.sel = { page: p.id, mark: m.id };
      this.drawPanel();
      this.drawMarks(scr, p, z);
    }
    const others = (() => {
      const keep = this.marksOf(p).filter((o) => o !== m), sv = p.marks;
      p.marks = keep;
      const l = this.markLines(p);
      p.marks = sv;
      const b = this.layers(p).map((x) => x.block);
      return { x: [...l.x, ...b.flatMap((o) => [o.x, o.x + o.w / 2, o.x + o.w])], y: [...l.y, ...b.flatMap((o) => [o.y, o.y + o.h / 2, o.y + o.h])] };
    })();
    const { W, H } = this.screen(p);
    others.x.push(0, W / 2, W);
    others.y.push(0, H / 2, H);
    let moved = false;
    scr.setPointerCapture(e.pointerId);
    const move = (ev) => {
      const dx = (ev.clientX - x0) / z, dy = (ev.clientY - y0) / z;
      if (!moved && Math.abs(dx) + Math.abs(dy) < 3) return;
      if (!moved) {
        moved = true;
        this.begin();
      }
      const on = snap.on && !ev.altKey, reach = snap.dist / z, sn = (v) => ev.altKey ? Math.round(v) : Math.round(v / grid()) * grid();
      const fit = (v, pts, ls) => {
        const g = on ? near(pts.map((q) => q + v), ls, reach) : null;
        return g ? Math.round(v + g.d) : sn(v);
      };
      if (grip && m.kind === "area") {
        m.w = Math.max(8, fit(st.w + dx, [st.x], others.x));
        m.h = ev.shiftKey && st.w && st.h ? Math.max(8, Math.round(m.w * st.h / st.w)) : Math.max(8, fit(st.h + dy, [st.y], others.y));
      } else if (m.kind === "line") {
        if (m.axis === "x") m.x = fit(st.x + dx, [0], others.x);
        else m.y = fit(st.y + dy, [0], others.y);
      } else if (m.kind === "area") {
        m.x = fit(st.x + dx, [0, st.w / 2, st.w], others.x);
        m.y = fit(st.y + dy, [0, st.h / 2, st.h], others.y);
      } else {
        m.x = sn(st.x + dx);
        m.y = sn(st.y + dy);
      }
      this.drawMarks(scr, p, z);
      this.livePanel();
    };
    const up = () => {
      scr.removeEventListener("pointermove", move);
      scr.removeEventListener("pointerup", up);
      scr.removeEventListener("pointercancel", up);
      if (moved) this.end();
      else if (!was) this.drawPages();
    };
    scr.addEventListener("pointermove", move);
    scr.addEventListener("pointerup", up);
    scr.addEventListener("pointercancel", up);
  }
  // the mark tool on the screen: a click leaves a note there, a drag draws an area; then the tool is put away
  markDraw(e, p, scr) {
    const z = this.v.zoom, r = scr.getBoundingClientRect(), at = (x, y) => [Math.round((x - r.left) / z), Math.round((y - r.top) / z)];
    const [x0, y0] = at(e.clientX, e.clientY);
    let box = null, end = [x0, y0];
    scr.setPointerCapture(e.pointerId);
    const move = (m) => {
      end = at(m.clientX, m.clientY);
      if (!box && Math.abs(end[0] - x0) * z + Math.abs(end[1] - y0) * z < 6) return;
      box ?? (box = scr.createDiv({ cls: "vl-marq is-mark" }));
      Object.assign(box.style, { left: `${Math.min(x0, end[0])}px`, top: `${Math.min(y0, end[1])}px`, width: `${Math.abs(end[0] - x0)}px`, height: `${Math.abs(end[1] - y0)}px` });
    };
    const up = () => {
      scr.removeEventListener("pointermove", move);
      scr.removeEventListener("pointerup", up);
      scr.removeEventListener("pointercancel", up);
      box?.remove();
      this.marking = false;
      if (box) this.addMark(p, { kind: "area", x: Math.min(x0, end[0]), y: Math.min(y0, end[1]), w: Math.max(8, Math.abs(end[0] - x0)), h: Math.max(8, Math.abs(end[1] - y0)), text: "" });
      else this.addMark(p, { kind: "note", x: x0, y: y0, text: "" });
    };
    scr.addEventListener("pointermove", move);
    scr.addEventListener("pointerup", up);
    scr.addEventListener("pointercancel", up);
  }
  // a note's text box dragged apart from its pin (the pin stays on what the note is about): kept as tx ty from the pin,
  // to the box's left or right edge (top or bottom) by which side of the pin it is on; Alt: whole points, else the grid
  noteText(e, p, scr, m, z, bub) {
    const was = this.sel?.mark === m.id, x0 = e.clientX, y0 = e.clientY;
    const pin = bub.parentElement.getBoundingClientRect(), r = bub.getBoundingClientRect();
    const bx = (r.left - pin.left) / z, by = (r.top - pin.top) / z, bw = r.width / z, bh = r.height / z;
    let moved = false;
    scr.setPointerCapture(e.pointerId);
    const move = (ev) => {
      if (!moved && Math.abs(ev.clientX - x0) + Math.abs(ev.clientY - y0) < 3) return;
      if (!moved) {
        moved = true;
        this.begin();
        if (!was) this.sel = { page: p.id, mark: m.id };
      }
      const sn = (v) => ev.altKey ? Math.round(v) : Math.round(v / grid()) * grid();
      const nx = bx + (ev.clientX - x0) / z, ny = by + (ev.clientY - y0) / z;
      const cx = nx + bw / 2, cy = ny + bh / 2, near2 = 8 / z;
      if (Math.abs(cx) - bw / 2 >= Math.abs(cy) - bh / 2) {
        m.side = cx >= 0 ? "right" : "left";
        m.tx = sn(cx >= 0 ? nx : nx + bw);
        m.ty = Math.abs(cy) < near2 ? 0 : sn(cy);
      } else {
        m.side = cy >= 0 ? "below" : "above";
        m.ty = sn(cy >= 0 ? ny : ny + bh);
        m.tx = Math.abs(cx) < near2 ? 0 : sn(cx);
      }
      this.drawMarks(scr, p, z);
      this.livePanel();
    };
    const up = () => {
      scr.removeEventListener("pointermove", move);
      scr.removeEventListener("pointerup", up);
      scr.removeEventListener("pointercancel", up);
      if (moved) {
        this.end();
        this.drawPanel();
      } else if (!was) {
        this.sel = { page: p.id, mark: m.id };
        this.drawPanel();
        this.drawPages();
      }
    };
    scr.addEventListener("pointermove", move);
    scr.addEventListener("pointerup", up);
    scr.addEventListener("pointercancel", up);
  }
  // a note's bubble: its right edge drags it wider or narrower (in screen points, as the bubble zooms with the screen)
  noteWidth(e, p, scr, m, z, bub) {
    const x0 = e.clientX, w0 = m.w ?? Math.round(bub.getBoundingClientRect().width / z), sg = bub.hasClass("is-l") ? -1 : bub.hasClass("is-t") || bub.hasClass("is-b") ? 2 : 1;
    let moved = false;
    scr.setPointerCapture(e.pointerId);
    const move = (ev) => {
      if (!moved && Math.abs(ev.clientX - x0) < 3) return;
      if (!moved) {
        moved = true;
        this.begin();
      }
      m.w = Math.max(60, Math.min(600, Math.round(w0 + sg * (ev.clientX - x0) / z)));
      this.drawMarks(scr, p, z);
      this.livePanel();
    };
    const up = () => {
      scr.removeEventListener("pointermove", move);
      scr.removeEventListener("pointerup", up);
      scr.removeEventListener("pointercancel", up);
      if (moved) this.end();
    };
    scr.addEventListener("pointermove", move);
    scr.addEventListener("pointerup", up);
    scr.addEventListener("pointercancel", up);
  }
  markPanel(body, p, m) {
    const names = { note: "Note", area: "Area", line: "Guide line" };
    const s = this.section(body, names[m.kind]);
    if (m.by) {
      const w = s.createDiv({ cls: "vl-mby" });
      (0, import_obsidian3.setIcon)(w.createSpan(), m.by === "agent" ? "bot" : "user");
      w.createSpan({ text: `Written by ${m.by}` });
    }
    this.text(s, () => m.text ?? "", (v) => {
      if (v.trim()) m.text = v;
      else delete m.text;
    }, { area: true, placeholder: m.kind === "note" ? "What to look at, what to change\u2026" : m.kind === "area" ? "A name: thumb zone, hero, the eye goes here\u2026" : "A name: content edge, baseline\u2026", title: names[m.kind] });
    const ms = this.section(body, "Meaning");
    const mg = ms.createDiv({ cls: "vl-mmean" }), now = m.color ?? "yellow";
    for (const [c, word, icon] of MARK_MEANINGS) {
      const b = mg.createEl("button", { cls: "vl-mmeant" + (c === now ? " is-on" : ""), attr: { "aria-label": `${word} (${c})` } });
      b.style.setProperty("--mc", MARK_COLORS[c]);
      const ic = b.createSpan({ cls: "vl-mmeani" });
      for (const n of icon.split("|")) {
        (0, import_obsidian3.setIcon)(ic, n);
        if (ic.querySelector("svg")) break;
      }
      b.addEventListener("click", () => this.edit(() => {
        if (c === "yellow") delete m.color;
        else m.color = c;
      }));
    }
    if (m.kind === "note") {
      const t = this.section(body, "Text box"), side = noteSide(m);
      this.seg(t, [["left", "Left", "arrow-left"], ["right", "Right", "arrow-right"], ["above", "Above", "arrow-up"], ["below", "Below", "arrow-down"]], side, (v) => {
        [m.tx, m.ty] = NOTE_SIDES[v];
        m.side = v;
      }).addClass("is-stack");
      t.createDiv({ cls: "vl-frameinfo", text: side === "hand" ? "Placed by hand. Pick a side to put it back beside the pin." : "Or drag the text box anywhere: the pin stays on what the note is about." });
      const wr = this.frow(t, "Width");
      this.seg(wr, [["auto", editCfg.noteW ? "Default" : "Fit the text"], ["set", "Set"]], m.w ? "set" : "auto", (v) => {
        if (v === "auto") delete m.w;
        else m.w = m.w ?? (editCfg.noteW || 200);
      });
      if (m.w) this.num(t.createDiv({ cls: "vl-nums" }), "Width", () => m.w ?? 200, (v) => {
        m.w = v;
      }, { min: 60, max: 600, unit: "px" });
    }
    if (m.kind === "line") this.seg(this.section(body, "Direction"), [["y", "Across", "move-horizontal"], ["x", "Down", "move-vertical"]], m.axis === "x" ? "x" : "y", (v) => {
      m.axis = v;
    }).addClass("is-stack");
    if (m.kind === "area") {
      const g = this.section(body, "Guide in it");
      this.seg(g, [["none", "None", "square"], ["thirds", "Thirds", "grid-3x3"], ["phi", "Golden", "layout-grid"], ["spiral", "Spiral", "shell"], ["diag", "Triangles", "triangle"], ["center", "Centre", "crosshair"]], m.guide ?? "none", (v) => {
        if (v === "none") delete m.guide;
        else m.guide = v;
      }).addClass("is-stack", "is-grid3");
      if (m.guide === "spiral") this.seg(this.frow(g, "Turns into"), [["tl", "Top left", "arrow-up-left"], ["tr", "Top right", "arrow-up-right"], ["bl", "Bottom left", "arrow-down-left"], ["br", "Bottom right", "arrow-down-right"]], m.corner ?? "br", (v) => {
        if (v === "br") delete m.corner;
        else m.corner = v;
      }, true);
      const { W, H } = this.screen(p), PHI2 = (1 + Math.sqrt(5)) / 2;
      this.actions(g, [
        ["ratio", "Golden shape", () => this.edit(() => {
          const w = m.w ?? 100, h = m.h ?? 100;
          if (w >= h) m.h = Math.round(w / PHI2);
          else m.w = Math.round(h / PHI2);
        })],
        ["square", "Square", () => this.edit(() => {
          m.h = m.w ?? 100;
        })],
        ["maximize", "The whole screen", () => this.edit(() => {
          m.x = 0;
          m.y = 0;
          m.w = W;
          m.h = H;
        })]
      ]);
    }
    const pl = this.section(body, "Size and place", true, { shut: true, hint: m.kind === "line" ? `${m.axis === "x" ? "x" : "y"} ${Math.round(m.axis === "x" ? m.x : m.y)}` : `${Math.round(m.x)}, ${Math.round(m.y)}` });
    const r = pl.createDiv({ cls: "vl-nums" });
    if (m.kind === "line") {
      if (m.axis === "x") this.num(r, "X", () => m.x, (v) => {
        m.x = v;
      });
      else this.num(r, "Y", () => m.y, (v) => {
        m.y = v;
      });
    } else {
      this.num(r, "X", () => m.x, (v) => {
        m.x = v;
      });
      this.num(r, "Y", () => m.y, (v) => {
        m.y = v;
      });
    }
    if (m.kind === "area") {
      const r22 = pl.createDiv({ cls: "vl-nums" });
      this.num(r22, "W", () => m.w ?? 100, (v) => {
        m.w = v;
      }, { min: 8 });
      this.num(r22, "H", () => m.h ?? 100, (v) => {
        m.h = v;
      }, { min: 8 });
    }
    this.num(pl.createDiv({ cls: "vl-nums" }), "Text size", () => m.size ?? editCfg.markSize, (v) => {
      if (v === editCfg.markSize) delete m.size;
      else m.size = v;
    }, { min: 8, max: 40, unit: "px" });
    this.actions(body, [["trash-2", `Delete the ${names[m.kind].toLowerCase()}`, () => this.remove()]]);
    if (this.focusMark) {
      this.focusMark = false;
      window.setTimeout(() => body.querySelector("textarea.vl-text")?.focus());
    }
  }
  get many() {
    const g = this.group, p = this.page();
    if (!g || g.sel !== this.sel || !p || g.items) return [];
    const own = this.blocks(p);
    return g.ids.map((id) => own.find((b) => b.id === id)).filter((b) => !!b);
  }
  // several items (each placed in its block, not in a row), in one block or more
  get manyItems() {
    const g = this.group, p = this.page();
    if (!g?.items || g.sel !== this.sel || !p) return [];
    const own = this.blocks(p), out = [];
    for (const x of g.items) {
      const b = own.find((o) => o.id === x.block), it = b?.items.find((i) => i.id === x.item);
      if (b && it) out.push({ b, it });
    }
    return out;
  }
  chooseItems(p, list) {
    if (list.length === 1) {
      this.choose({ page: p.id, block: list[0].block, item: list[0].item });
      return;
    }
    const s = { page: p.id };
    this.group = list.length ? { sel: s, ids: [], items: list } : null;
    this.choose(s);
  }
  chooseMany(p, ids) {
    if (ids.length === 1) {
      this.choose({ page: p.id, block: ids[0] });
      return;
    }
    const s = { page: p.id };
    this.group = ids.length ? { sel: s, ids } : null;
    this.choose(s);
  }
  fixSel() {
    if (!this.page()) this.sel = null;
    else if (this.sel?.mark && !this.mark()) this.sel = { page: this.sel.page };
    else if (this.sel?.block && !this.layer()) this.sel = { page: this.sel.page };
    else if (this.sel?.item && !this.item()) this.sel = { page: this.sel.page, block: this.sel.block };
  }
  // ---- the card in the note: the screens as a small map, Open
  drawCard() {
    this.lookCheck();
    const c = this.card;
    c.empty();
    const head = c.createDiv({ cls: "vl-chead" });
    const t = head.createDiv({ cls: "vl-ctitle" });
    t.createSpan({ cls: "vl-cname", text: "Vellum" });
    t.createSpan({ cls: "vl-cinfo", text: `${this.doc.pages.length} screen${this.doc.pages.length === 1 ? "" : "s"} \xB7 ${deviceOf(this.doc.device).name}` + (this.store ? ` \xB7 ${this.store.dir}` : "") + (this.dirty ? " \xB7 unsaved edits on this device" : "") });
    const o = head.createEl("button", { cls: "vl-open mod-cta" });
    (0, import_obsidian3.setIcon)(o.createSpan(), "pencil-ruler");
    o.appendText("Open editor");
    o.addEventListener("click", () => this.openWs());
    const m = c.createDiv({ cls: "vl-map" });
    this.drawMap(m);
  }
  // ---- the workspace: over the whole window; top bar, screens rail, the stage with the phone in its middle, the panel
  // computer: its own window (a pop-out, focused if already open); phone: over the whole screen
  openWs(page) {
    if (page) this.setView({ page, fit: true, map: false });
    if (import_obsidian3.Platform.isMobile) {
      if (!this.root?.isConnected) this.mount(activeDocument.body);
      else this.draw();
      return;
    }
    const key = this.draftKey();
    const w = windows.get(key) ?? this.plugin.app.workspace.getLeavesOfType(VIEW).map((l) => l.view).find((v) => v instanceof VellumWindow && v.key === key);
    if (w) {
      if (page) this.draw();
      void this.plugin.app.workspace.revealLeaf(w.leaf);
      raise(w.contentEl.win);
      return;
    }
    const sc = window.screen, SW = sc.availWidth || 1280, SH = sc.availHeight || 880;
    const first = { x: Math.round((sc.availLeft ?? 0) + SW * 0.1), y: Math.round((sc.availTop ?? 0) + SH * 0.1), width: Math.round(SW * 0.8), height: Math.round(SH * 0.8), max: false };
    const kept = placeOf() ?? first, w0 = Math.min(kept.width, SW), h0 = Math.min(kept.height, SH);
    const at = { x: Math.round((sc.availLeft ?? 0) + (SW - w0) / 2), y: Math.round((sc.availTop ?? 0) + (SH - h0) / 2), width: w0, height: h0, max: kept.max }, max = at.max;
    const leaf = this.plugin.app.workspace.openPopoutLeaf({ size: max ? { width: SW, height: SH } : { width: at.width, height: at.height } });
    const win = leaf.getContainer().win;
    const ew = win !== window ? win.electronWindow : void 0;
    const op = (o) => {
      try {
        ew?.setOpacity?.(o);
      } catch {
      }
    };
    op(0);
    try {
      if (max) ew?.maximize?.();
      else ew?.setBounds?.({ x: at.x, y: at.y, width: at.width, height: at.height });
    } catch {
    }
    let shown = false;
    const show = () => {
      if (shown) return;
      shown = true;
      window.clearTimeout(late);
      let k = 0;
      const step = () => {
        k++;
        op(Math.min(1, k / 8));
        if (k < 8) window.setTimeout(step, 20);
      };
      step();
    };
    const late = window.setTimeout(show, 2e3);
    const settle = () => {
      let w02 = -1, h02 = -1, same = 0, n = 0;
      const tick = () => {
        if (shown) return;
        const ok = !max || !ew?.isMaximized || ew.isMaximized();
        if (ok && win.innerWidth === w02 && win.innerHeight === h02) same++;
        else same = 0;
        w02 = win.innerWidth;
        h02 = win.innerHeight;
        if (same >= 3 || ++n > 90) win.requestAnimationFrame(() => win.requestAnimationFrame(show));
        else win.requestAnimationFrame(tick);
      };
      win.requestAnimationFrame(tick);
    };
    void leaf.setViewState({ type: VIEW, active: true, state: { key } }).then(settle, show);
  }
  mount(container) {
    this.escOff?.();
    this.escOff = null;
    this.root?.remove();
    const pop = container !== container.doc.body;
    if (pop) container.empty();
    const R = this.root = container.createDiv({ cls: "vl vl-ws" + (import_obsidian3.Platform.isMobile ? " is-phone" : "") + (pop ? " is-pop" : ""), attr: { tabindex: "-1" } });
    this.paint(R);
    if (pop) keepPlace(R.win);
    let inside = true;
    const onDown = (e) => {
      if (!R.isConnected) return R.win.removeEventListener("pointerdown", onDown, true);
      inside = R.contains(e.target);
    };
    R.win.addEventListener("pointerdown", onDown, true);
    const seen = /* @__PURE__ */ new WeakSet();
    const run = (e) => {
      if (seen.has(e)) return;
      seen.add(e);
      const a = R.doc.activeElement, lost = !a || a === R.doc.body;
      if (lost && inside) R.focus({ preventScroll: true });
      if (this.full() || lost && inside || a && (R === a || R.contains(a))) this.key(e);
    };
    const onKey = (e) => {
      if (!R.isConnected) return R.win.removeEventListener("keydown", onKey, true);
      run(e);
    };
    R.win.addEventListener("keydown", onKey, true);
    if (R.win !== window && !import_obsidian3.Platform.isMobile) {
      const app2 = this.plugin.app, scope = new import_obsidian3.Scope(app2.scope);
      scope.register([], "Escape", (e) => {
        if (R.isConnected) run(e);
        return false;
      });
      let on = false;
      const push = () => {
        if (!on && R.isConnected) {
          app2.keymap.pushScope(scope);
          on = true;
        }
      };
      const pop2 = () => {
        if (on) {
          app2.keymap.popScope(scope);
          on = false;
        }
      };
      this.escOff = () => {
        pop2();
        R.win.removeEventListener("focus", push);
        R.win.removeEventListener("blur", pop2);
      };
      R.win.addEventListener("focus", push);
      R.win.addEventListener("blur", pop2);
      if (R.doc.hasFocus()) push();
    }
    const unhold = () => {
      if (!R.isConnected) {
        R.win.removeEventListener("keyup", unhold, true);
        R.win.removeEventListener("blur", unhold);
        return;
      }
      if (this.measuring) {
        this.measuring = false;
        R.removeClass("is-measuring");
        R.querySelectorAll(".vl-meas-hint").forEach((h) => h.remove());
      }
      if (this.holdBefore) {
        this.holdBefore = false;
        this.drawPages();
      }
    };
    R.win.addEventListener("keyup", unhold, true);
    R.win.addEventListener("blur", unhold);
    R.win.addEventListener("pointerdown", () => {
      this.ptrDown = true;
    }, true);
    R.win.addEventListener("pointerup", () => {
      this.ptrDown = false;
    }, true);
    R.addEventListener("pointermove", (e) => {
      this.ptr = { x: e.clientX, y: e.clientY };
      const h = R.querySelector(".vl-meas-hint");
      if (h) this.hintAt(h);
    });
    const back = (e) => {
      if (e.button !== 3) return;
      e.preventDefault();
      e.stopPropagation();
      if (e.type === "mouseup") this.up();
    };
    for (const t of ["mousedown", "mouseup", "auxclick"]) R.addEventListener(t, back, true);
    {
      let raf = 0;
      new R.win.ResizeObserver(() => {
        if (!R.isConnected) return;
        window.cancelAnimationFrame(raf);
        raf = window.requestAnimationFrame(() => {
          if ((this.v.fit || this.v.map && this.v.mapFit !== false) && this.pending === null) {
            this.drawPages();
            if (this.v.fit) this.centreSoon();
          }
        });
      }).observe(R);
    }
    this.draw();
    R.focus({ preventScroll: true });
  }
  unmount() {
    this.escOff?.();
    this.escOff = null;
    this.end();
    this.root?.remove();
    this.root = null;
    this.panel = null;
    this.drawCard();
  }
  // its own tab or window closes with it (an empty one would be left on a phone too); over the app, it only goes
  // its window: gone at once (see-through first, so it isn't seen emptying)
  closeWs() {
    const w = windows.get(this.draftKey());
    if (!w || !this.root || !w.contentEl.contains(this.root)) {
      this.unmount();
      return;
    }
    const win = w.contentEl.win;
    if (win !== window) try {
      win.electronWindow?.setOpacity?.(0);
    } catch {
    }
    w.leaf.detach();
  }
  draw() {
    const R = this.root;
    if (!R) return;
    const was = this.wall?.isConnected ? { key: this.camKey(), l: this.wall.scrollLeft, t: this.wall.scrollTop } : null;
    this.lookCheck();
    this.unInfo();
    R.empty();
    this.panel = null;
    this.bar = R.createDiv({ cls: "vl-top" });
    this.drawStale();
    const body = R.createDiv({ cls: "vl-body" });
    this.rail = body.createDiv({ cls: "vl-rail" });
    this.rail.addEventListener("click", (e) => {
      if (e.target === this.rail) {
        this.setView({ rail: false });
        this.draw();
      }
    });
    const mid = body.createDiv({ cls: "vl-mid" });
    this.wall = mid.createDiv({ cls: "vl-stage" });
    {
      let sraf = 0;
      this.wall.addEventListener("scroll", () => {
        if (!sraf) sraf = this.wall.win.requestAnimationFrame(() => {
          sraf = 0;
          const sc = this.wall.querySelector(".vl-page .vl-screen");
          if (sc && !this.v.map && !zoomWorks(sc.doc)) crisp(sc, this.v.zoom);
        });
      }, { passive: true });
    }
    let wf = 1, wat = { x: 0, y: 0 }, wraf = 0;
    this.wall.addEventListener("wheel", (e) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      wf *= e.deltaY < 0 ? 1.1 : 1 / 1.1;
      wat = { x: e.clientX, y: e.clientY };
      if (!wraf) wraf = this.wall.win.requestAnimationFrame(() => {
        wraf = 0;
        const f = wf;
        wf = 1;
        this.zoomBy(f, wat);
      });
    }, { passive: false });
    this.wall.addEventListener("pointerdown", (e) => {
      if (this.measured) {
        const x0 = e.clientX, y0 = e.clientY, w = this.wall;
        const up = (u) => {
          w.removeEventListener("pointerup", up, true);
          if (u.button === 0 && Math.abs(u.clientX - x0) + Math.abs(u.clientY - y0) < 4 && !this.measuring) this.unmeasure();
        };
        w.addEventListener("pointerup", up, true);
      }
      if (e.button !== 0 || this.marking) return;
      const t = e.target, on = t.closest(".vl-screen[data-page]") ?? t.closest(".vl-tphone")?.querySelector(":scope > .vl-screen[data-page]") ?? null;
      if (!(this.measuring || e.altKey && !t.closest("button"))) return;
      const scr = on ?? (this.v.map ? this.nearestThumb(e.clientX, e.clientY) : this.wall.querySelector(".vl-screen[data-page]")), p = scr && this.doc.pages.find((x) => x.id === scr.dataset.page);
      if (scr && p) this.measure(e, p, scr);
    }, true);
    this.wall.addEventListener("pointerdown", (e) => {
      if (e.button === 1) {
        e.preventDefault();
        e.stopPropagation();
        this.pan(e);
      }
    }, true);
    this.wall.addEventListener("mousedown", (e) => {
      if (e.button === 1) e.preventDefault();
    });
    this.wall.addEventListener("auxclick", (e) => {
      if (e.button === 1) e.preventDefault();
    });
    this.wall.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || this.v.show || this.v.map || this.marking || e.target.closest(".vl-screen, button, .vl-empty")) return;
      const p = this.current(), scr = this.wall.querySelector(".vl-screen");
      if (p && scr) this.marquee(e, p, scr, true);
    });
    this.wall.addEventListener("click", (e) => {
      if ((this.v.show || this.v.map) && e.target === this.wall && this.sel) this.choose(null);
    });
    this.zbar = mid.createDiv({ cls: "vl-zbar" });
    const bare = this.bare();
    R.toggleClass("is-bare", bare);
    if (this.full() && bare) this.btn(mid, "minimize", `Leave full screen (${keyText(keyOf2("bars"))} or Esc)`, () => {
      void R.doc.exitFullscreen();
    }).addClass("vl-unbare");
    else if (bare) this.btn(mid, "minimize-2", `Show the bars (${keyText(keyOf2("bars"))})`, () => this.setBars(true)).addClass("vl-unbare");
    if (bare && !import_obsidian3.Platform.isMobile) {
      this.btn(mid, this.v.rail ? "sidebar-left" : "vellum-side-left", `${this.v.rail ? "Collapse" : "Expand"} the screens (${keyText(keyOf2("screens"))})`, () => this.flipRail()).addClass("vl-bareside");
      this.panelBtn(mid).addClass("vl-bareside", "is-r");
    }
    this.side = import_obsidian3.Platform.isMobile ? R : body;
    this.drawPanel();
    this.drawPages();
    if (this.histOpen) this.drawHistory();
    if (was && was.key === this.camKey()) {
      this.wall.scrollLeft = was.l;
      this.wall.scrollTop = was.t;
    }
    const a = R.doc.activeElement;
    if (!a || a === R.doc.body) R.focus({ preventScroll: true });
  }
  // Edit, Show or Map. Show and Map fold the screens list away (a computer: Show is the screen alone, the Map is every
  // screen already); back in Edit it comes back as it was
  setMode(m) {
    const wasEdit = !this.v.show && !this.v.map;
    const was = this.v.map ? "map" : this.v.show ? "show" : "edit";
    if (m !== "edit" && wasEdit && !import_obsidian3.Platform.isMobile) this.setView({ railShow: this.v.rail, rail: false });
    if (m === "edit" && !wasEdit && this.v.railShow !== void 0) this.setView({ rail: this.v.railShow, railShow: void 0 });
    const toMap = m === "map" && !this.v.map;
    this.setView({ show: m === "show", map: m === "map" });
    if (m !== "edit") this.sel = null;
    if (toMap) this.setView({ mapFit: true });
    const fitted = m !== "map" && m !== was;
    if (fitted) this.setView({ fit: true });
    this.draw();
    if (fitted) this.centreSoon();
  }
  // Fit in the Map: the chosen screen's row as tall as the window allows, its
  // link above and its name under it, some room round it, then centred where the tree lets it (its edges stop the scroll)
  // the Fit button and its key: in the Map, the chosen screen's row (Fit) or its whole tree (Full), whichever the button
  // shows; in Edit and Show, the screen fitted to the window
  fitKey() {
    if (!this.v.map) {
      this.setView({ fit: true });
      this.drawPages();
      this.centrePhone();
      return;
    }
    if (this.v.mapFit !== false) {
      if (this.current()) this.mapToCurrent();
    } else {
      this.setView({ mapFit: true });
      this.drawPages();
    }
  }
  // Edit and Show: the stage scrolled so the screen is in its middle (as far as the stage's edges let it)
  centrePhone() {
    const w = this.wall, ph = w?.querySelector(".vl-phone");
    if (!w || !ph) return;
    const s = w.getBoundingClientRect(), r = ph.getBoundingClientRect();
    w.scrollLeft += r.left + r.width / 2 - (s.left + s.width / 2);
    w.scrollTop += r.top + r.height / 2 - (s.top + (s.height - 64) / 2);
  }
  // the Map's zoom counts from real size, as Edit and Show do: 100 % is the chosen screen (or the app's device) at one
  // pixel a point. Kept as a screen's width in px, so choosing a screen of another size doesn't resize the Map;
  // the pill shows what that width is for the chosen screen
  mapRef() {
    const p = this.current(), d = framed(deviceOf(p?.device ?? this.doc.device), this.doc.radius), sc = screenOf(d, this.land);
    return Math.max(sc.W, d.w);
  }
  mapW() {
    return this.v.mapTW ?? 110;
  }
  // up to 1600 % of the chosen screen; down to a 2 px screen, as small as Full needs for a big tree
  mapClamp(tw) {
    return Math.min(MAPMAX * this.mapRef(), Math.max(2, tw));
  }
  mapToCurrent() {
    const w = this.wall;
    if (!w || !this.mapSpan()) return;
    const PILL = 64, ROOM = 24, want = w.clientHeight - PILL - 2 * ROOM;
    this.setView({ mapFit: false });
    for (let i = 0; i < 3; i++) {
      const sp = this.mapSpan();
      if (!sp || sp.h <= 0 || want <= 40 || Math.abs(want - sp.h) <= 1) break;
      this.setView({ mapTW: this.mapClamp(Math.floor(this.mapW() * (want / sp.h) * 10) / 10) });
      if (this.mapLay) this.mapLay(this.mapW());
      else this.drawPages();
    }
    this.drawZoom();
    this.mapCentre();
  }
  // the chosen screen's row on the monitor: from its link label (the way to it, over it) to its name under it
  mapSpan() {
    const w = this.wall, t = w?.querySelector(".vl-thumb.is-on"), ph = t?.querySelector(".vl-tphone");
    if (!w || !t || !ph) return null;
    const r = ph.getBoundingClientRect(), nm = t.querySelector(".vl-tname")?.getBoundingClientRect();
    const id = this.current()?.id, lk = id ? w.querySelector(`.vl-maplink[data-page="${id}"]`)?.getBoundingClientRect() : void 0;
    const top = Math.min(r.top, lk && lk.height ? lk.top : r.top), bottom = Math.max(r.bottom, nm && nm.height ? nm.bottom : r.bottom);
    return { top, bottom, h: bottom - top };
  }
  // the chosen screen in the middle of the window, clear of the pill; the map gets half a window of room on every side,
  // so a screen in the top row or at an edge comes to the middle too (Full takes it away)
  mapCentre() {
    const w = this.wall, t = w?.querySelector(".vl-thumb.is-on .vl-tphone");
    if (!t) return;
    const m = w.querySelector(".vl-map");
    if (m) m.style.padding = `${Math.round(w.clientHeight / 2)}px ${Math.round(w.clientWidth / 2)}px`;
    const PILL = 64, r = t.getBoundingClientRect(), s = w.getBoundingClientRect(), sp = this.mapSpan() ?? { top: r.top, h: r.height };
    w.scrollLeft += r.left + r.width / 2 - (s.left + s.width / 2);
    w.scrollTop += sp.top + sp.h / 2 - (s.top + (s.height - PILL) / 2);
  }
  // full screen: the editor alone on the monitor; Esc (with nothing chosen) or the button leaves, and the sides come back
  // as they were
  full() {
    return !!this.root && this.root.doc.fullscreenElement === this.root;
  }
  fullOn() {
    const R = this.root;
    if (!R || this.full()) return;
    const { rail, panel } = this.v, d = R.doc;
    const off2 = () => {
      if (this.full()) return;
      d.removeEventListener("fullscreenchange", off2);
      this.setView({ rail, panel, ...this.v.map ? {} : { fit: true } });
      if (this.root === R) {
        this.draw();
        this.centreSoon();
      }
    };
    R.requestFullscreen().then(() => {
      d.addEventListener("fullscreenchange", off2);
      this.setView({ rail: false, panel: false, fit: true });
      this.draw();
      this.centreSoon();
    }, () => new import_obsidian3.Notice("Vellum: full screen is not available here"));
  }
  // the bars hidden: by the button, or in full screen in Show (the screen alone); Edit and Map keep their tools
  bare() {
    return this.v.bars === false || this.full() && this.v.show && !this.v.map;
  }
  // the bars (the top one and the pill) hidden: the stage takes their room; a small button in the corner brings them back
  // hiding them folds the sides too (a computer) and fits the screen to the room; showing them brings the sides and the
  // zoom back as they were
  setBars(on) {
    if (on === (this.v.bars !== false)) return;
    const { rail, panel, fit, zoom } = this.v;
    if (!on) this.setView({ bars: false, sides: { rail, panel, fit, zoom }, fit: true, ...import_obsidian3.Platform.isMobile ? {} : { rail: false, panel: false } });
    else {
      const sd = this.v.sides;
      this.setView({ bars: true, sides: void 0, ...sd ?? {}, fit: true });
    }
    this.draw();
    this.centreSoon();
  }
  camKey() {
    const v = this.v;
    return v.map ? "map" : `${this.current()?.id}|${v.land ? 1 : 0}|${v.show ? 1 : 0}`;
  }
  // unsaved work from before the note changed: offered back, never applied by itself
  // unsaved edits kept on this device that the files changed under (the agent, a sync): the files are shown and the
  // edits wait. The banner names the screens the edits touch and says what each choice does
  drawStale() {
    if (!this.stale || !this.root) return;
    const mine = this.stale, now = this.doc, text = (p) => p ? JSON.stringify(p) : "", part = this.staleIds;
    const ids = part ?? [...new Set([...mine.pages, ...now.pages].map((p) => p.id))].filter((id) => text(mine.pages.find((p) => p.id === id)) !== text(now.pages.find((p) => p.id === id)));
    const names = ids.map((id) => (mine.pages.find((p) => p.id === id) ?? now.pages.find((p) => p.id === id))?.name ?? id);
    if (part && this.staleKeys.length) names.push("the app's settings");
    const what = names.length ? names.length > 3 ? `${names.slice(0, 3).join(", ")} and ${names.length - 3} more` : names.join(", ") : "the app's settings";
    const s = this.root.createDiv({ cls: "vl-stale" });
    (0, import_obsidian3.setIcon)(s.createSpan({ cls: "vl-stalei" }), "alert-triangle");
    const t = s.createSpan({ cls: "vl-stalet" });
    if (part) {
      t.createEl("b", { text: `${what}: changed by you and in the files.` });
      t.appendText(this.dirty ? " The files' version is shown; your other edits are kept, unsaved." : " The files' version is shown.");
    } else {
      t.createEl("b", { text: "Your unsaved edits are set aside." });
      t.appendText(` The files changed since you made them (the agent, a sync), so the files are shown. Your edits touch: ${what}.`);
    }
    const done = () => {
      this.stale = null;
      this.staleIds = null;
      this.staleKeys = [];
    };
    const drop = s.createEl("button", { text: "Keep the files", attr: { "aria-label": part ? `Keep the files' version of ${what}; your edits to it are thrown away` : "Throw your unsaved edits away and keep the files as they are now" } });
    drop.addEventListener("click", () => {
      done();
      this.draftPut();
      this.draw();
    });
    const keep = s.createEl("button", { text: "Use my edits", attr: { "aria-label": `Put your version of ${what} back over the files' (Undo brings theirs back)` } });
    keep.addEventListener("click", () => {
      const keys = this.staleKeys;
      done();
      this.edit(() => {
        if (!part) {
          this.doc = mine;
          return;
        }
        const d = this.doc, m = mine;
        for (const k of keys) {
          if (m[k] === void 0) delete d[k];
          else d[k] = m[k];
        }
        for (const id of part) {
          const mp = mine.pages.find((p) => p.id === id), i = d.pages.findIndex((p) => p.id === id);
          if (mp && i >= 0) d.pages[i] = mp;
          else if (mp) d.pages.push(mp);
          else if (i >= 0) d.pages.splice(i, 1);
        }
      });
      this.draw();
    });
  }
  // the page in the editor: the one opened (or chosen), else the first
  current() {
    return this.doc.pages.find((p) => p.id === (this.v.page ?? this.sel?.page)) ?? this.doc.pages[0];
  }
  // another screen: drawn, then scrolled to the stage's middle (a new stage starts at its top left, past the room
  // round the screen)
  openPage(p) {
    this.setView({ page: p.id });
    this.sel = null;
    this.devOpen = false;
    if (import_obsidian3.Platform.isMobile) this.setView({ rail: false });
    this.draw();
    this.centreSoon();
  }
  centreSoon() {
    if (!this.v.map) (this.root?.win ?? window).requestAnimationFrame(() => this.centrePhone());
  }
  // the top bar: close and where you are on the left, undo / redo / save on the right; nothing else
  drawBar() {
    const b = this.bar;
    if (!b?.isConnected) return;
    b.empty();
    const l = b.createDiv({ cls: "vl-tl" });
    if (import_obsidian3.Platform.isMobile) this.btn(l, "x", "Close the editor", () => this.closeWs()).addClass("vl-x");
    const cur = this.current();
    if (import_obsidian3.Platform.isMobile) {
      const rt = l.createEl("button", { cls: "vl-railbtn" + (this.v.rail ? " is-on" : ""), attr: { "aria-label": "Screens" } });
      (0, import_obsidian3.setIcon)(rt.createSpan(), "layers");
      rt.createSpan({ cls: "vl-pg", text: cur?.name ?? "No screens" });
      (0, import_obsidian3.setIcon)(rt.createSpan({ cls: "vl-chev" }), "chevron-down");
      rt.addEventListener("click", () => this.flipRail());
    } else {
      if (this.store) this.drawAppBtn(l);
      if (!this.store || cur && !this.v.map) {
        if (this.store) l.createSpan({ cls: "vl-pgsep", text: "\xB7" });
        const nm = l.createSpan({ cls: "vl-pg vl-pgname", text: cur?.name ?? "No screens" });
        if (cur && this.v.show) this.infoOn(nm, cur);
      }
    }
    const r = b.createDiv({ cls: "vl-tr" });
    {
      const nch = this.changes().length, ned = this.edits().length;
      const hb = r.createEl("button", { cls: "vl-review vl-histbtn" + (nch ? "" : ned ? " is-edited" : " is-quiet") + (this.histOpen ? " is-on" : ""), attr: { "aria-label": `History: what the agent changed, and your edits not built yet (${keyText(keyOf2("history"))})` } });
      (0, import_obsidian3.setIcon)(hb.createSpan(), "history");
      if (nch || ned) hb.createSpan({ cls: "vl-rvt", text: nch ? `${nch} from the agent` : `${ned} not built` });
      hb.addEventListener("click", () => this.openHistory(!this.histOpen));
    }
    const mocks = this.doc.pages.filter((p) => p.mock);
    if (mocks.length) {
      const mb = r.createEl("button", { cls: "vl-review is-mock", attr: { "aria-label": "Mock screens: options to compare. Open the next one; tell the agent which to keep" } });
      (0, import_obsidian3.setIcon)(mb.createSpan(), "git-fork");
      mb.createSpan({ cls: "vl-rvt", text: `${mocks.length} ${mocks.length === 1 ? "mock" : "mocks"} to choose` });
      mb.addEventListener("click", () => this.nextOf(mocks));
    }
    this.btn(r, "settings", "Vellum settings (colours, fonts, snapping)", () => {
      const set = this.plugin.app.setting;
      if (!set) return;
      set.open();
      set.openTabById(this.plugin.manifest.id);
      const mine = r.win;
      const up = () => {
        if (set.win && set.win !== window && set.win !== mine) toScreenOf(set.win, mine);
        raise(set.win ?? window);
      };
      up();
      for (const ms of [120, 400]) window.setTimeout(up, ms);
    });
    const cb = this.btn(r, "palette", this.themeName() ? `This app's colours and themes (${this.pickedTheme() === "auto" ? "Auto \xB7 " : ""}${this.themeName()})` : "This app's colours and themes", () => this.openLooks(!this.lookOpen));
    cb.addClass("vl-themebtn");
    cb.toggleClass("is-on", this.lookOpen);
    this.histBtn(r, false);
    this.histBtn(r, true);
    const sv = r.createEl("button", { cls: "vl-save is-savebtn" + (this.dirty ? " is-dirty" : ""), attr: { "aria-label": `Save into the note (${keyText(keyOf2("save"))})` } });
    (0, import_obsidian3.setIcon)(sv.createSpan(), this.dirty ? "save" : "check");
    sv.appendText(this.dirty ? "Save" : "Saved");
    sv.addEventListener("click", () => {
      if (this.dirty) this.save();
    });
    if (!import_obsidian3.Platform.isMobile) {
      r.createSpan({ cls: "vl-zsep" });
      this.btn(r, this.v.rail ? "sidebar-left" : "vellum-side-left", `${this.v.rail ? "Collapse" : "Expand"} the screens (${keyText(keyOf2("screens"))})`, () => this.flipRail()).addClass("vl-side-toggle");
    }
    if (!import_obsidian3.Platform.isMobile) this.panelBtn(r).addClass("vl-side-toggle");
    this.winButtons(b, r);
    this.drawZoom();
  }
  // in Vellum's own window (Obsidian's bars hidden): the top bar drags the window (a double click maximises it, as any
  // title bar does) and, when Obsidian draws the window's frame, holds minimise, maximise and close. A Mac keeps its own
  // buttons at the left: room is left for them
  winButtons(b, r) {
    const body = b.doc.body, own = !import_obsidian3.Platform.isMobile && body.hasClass("vl-own-window"), framed2 = own && body.hasClass("is-frameless");
    b.toggleClass("is-titlebar", framed2);
    if (!framed2 || import_obsidian3.Platform.isMacOS) return;
    const ew = b.win.electronWindow;
    if (!ew) return;
    const g = r.createDiv({ cls: "vl-winbtns" }), max = !!ew.isMaximized?.();
    const wb = (icon, label2, act) => {
      const x = g.createEl("button", { cls: "vl-winbtn", attr: { "aria-label": label2 } });
      (0, import_obsidian3.setIcon)(x, icon);
      x.addEventListener("click", act);
      return x;
    };
    wb("minus", "Minimise", () => {
      try {
        ew.minimize?.();
      } catch {
      }
    });
    wb(max ? "copy" : "square", max ? "Restore" : "Maximise", () => {
      try {
        if (ew.isMaximized?.()) ew.unmaximize?.();
        else ew.maximize?.();
      } catch {
      }
      window.setTimeout(() => this.drawBar(), 250);
    });
    wb("x", "Close the editor", () => this.closeWs()).addClass("is-close");
  }
  // the pill at the foot of the stage: Edit / Show, zoom, fit
  drawZoom() {
    const z = this.zbar;
    if (!z?.isConnected) return;
    z.empty();
    if (!this.doc.pages.length) return;
    const pill = z.createDiv({ cls: "vl-zpill" });
    const seg = pill.createDiv({ cls: "vl-seg" });
    const mode = this.v.map ? "map" : this.v.show ? "show" : "edit";
    for (const [label2, m] of [["Edit", "edit"], ["Show", "show"], ["Map", "map"]]) {
      const x = seg.createEl("button", { text: label2, cls: mode === m ? "is-on" : "", attr: { "aria-label": `${m === "map" ? "Every screen as a tree" : m === "show" ? "The screen alone" : "Frames and safe areas"} (${keyText(keyOf2(m))})` } });
      x.addEventListener("click", () => {
        if (mode !== m) this.setMode(m);
      });
    }
    pill.createSpan({ cls: "vl-zsep" });
    const ori = pill.createDiv({ cls: "vl-seg is-ori" });
    for (const [land, icon, label2] of [[false, "rectangle-vertical", "Portrait"], [true, "rectangle-horizontal", "Landscape"]]) {
      const x = ori.createEl("button", { cls: this.land === land ? "is-on" : "", attr: { "aria-label": label2 } });
      (0, import_obsidian3.setIcon)(x, icon);
      if (!x.querySelector("svg")) x.setText(label2);
      x.addEventListener("click", () => {
        if (this.land === land) return;
        this.setView({ land, ...this.v.map ? {} : { fit: true } });
        this.sel = null;
        this.thumbs.clear();
        this.draw();
        this.centreSoon();
      });
    }
    const editing = !this.v.map && !this.v.show;
    this.tip(this.btn(pill, "magnet", "", () => {
      snap.on = !snap.on;
      keepSnap();
      this.drawZoom();
    }, !editing), !editing ? "Snapping\nin Edit" : snap.on ? "Snapping on\nAlt while dragging: off" : "Snapping off\nthe grid only").toggleClass("is-on", editing && snap.on);
    {
      const mt = this.btn(pill, this.ov.notes ? "message-square-plus" : "message-square-off", "", () => {
      }, !editing);
      mt.dataset.markbtn = "1";
      mt.addEventListener("click", () => {
        if (!editing) return;
        if (this.marking) {
          this.markTool();
          return;
        }
        const R = this.root, open = R.querySelector(".vl-markmenu");
        if (open) {
          open.remove();
          return;
        }
        const m = R.createDiv({ cls: "vl-menu vl-markmenu" });
        const rr = R.getBoundingClientRect(), br = mt.getBoundingClientRect();
        m.style.left = `${br.left - rr.left}px`;
        m.style.bottom = `${rr.bottom - br.top + 6}px`;
        const line = (icon, text, act) => {
          const b = m.createEl("button", { cls: "vl-menui" });
          (0, import_obsidian3.setIcon)(b.createSpan({ cls: "vl-menuic" }), icon);
          b.createSpan({ text });
          b.addEventListener("click", () => act(b));
        };
        const close = () => {
          m.remove();
          R.doc.removeEventListener("pointerdown", off2, true);
        };
        const off2 = (e) => {
          if (!m.isConnected) {
            close();
            return;
          }
          const t = e.target;
          if (!m.contains(t) && !t.closest?.("[data-markbtn]")) close();
        };
        window.setTimeout(() => R.doc.addEventListener("pointerdown", off2, true));
        line("plus", `Add a mark (${keyText(keyOf2("note"))})`, () => {
          close();
          this.markTool();
        });
        const vis = (b) => {
          b.empty();
          (0, import_obsidian3.setIcon)(b.createSpan({ cls: "vl-menuic" }), this.ov.notes ? "eye-off" : "eye");
          b.createSpan({ text: `${this.ov.notes ? "Hide" : "Show"} marks (${keyText(keyOf2("notes"))})` });
        };
        line("eye", "", (b) => {
          this.toggleMarks();
          vis(b);
        });
        vis(m.lastElementChild);
      });
      this.tip(mt, !editing ? "Mark\nin Edit" : this.marking ? "Mark: on\nclick: a note \xB7 drag: an area \xB7 press to stop" : `Mark
${this.ov.notes ? "marks shown" : "marks hidden"}`).toggleClass("is-on", this.marking);
    }
    {
      const ob = this.tip(this.btn(pill, "layout-grid", "", () => this.ovMenu(ob), !!this.v.map), this.v.map ? "Overlays\nin Edit and Show" : `Overlays
${keyText(keyOf2("overlay"))} shows / hides`);
      if (!ob.querySelector("svg")) ob.setText("#");
      ob.addClass("vl-ovbtn");
      ob.toggleClass("is-on", !this.v.map && this.ov.show && anyOn(this.ov));
    }
    pill.createSpan({ cls: "vl-zsep" });
    this.btn(pill, "minus", "Zoom out (Ctrl+wheel)", () => this.zoomBy(1 / 1.25));
    pill.createSpan({ cls: "vl-zoom", text: `${Math.round((this.v.map ? this.mapW() / this.mapRef() : this.v.zoom) * 100)}%` });
    this.btn(pill, "plus", "Zoom in (Ctrl+wheel)", () => this.zoomBy(1.25));
    if (this.v.map) {
      const full = this.v.mapFit !== false, none = full && !this.current();
      const fit = pill.createEl("button", { cls: "vl-zfit", text: full ? "Fit" : "Full", attr: { "aria-label": `${full ? "Fit the chosen screen" : "Show the chosen screen's whole tree"} (${keyText(keyOf2("fit"))})` } });
      fit.disabled = none;
      fit.addEventListener("click", () => this.fitKey());
    } else {
      const fit = pill.createEl("button", { cls: "vl-zfit" + (this.v.fit ? " is-on" : ""), text: "Fit", attr: { "aria-label": `Fit to the window (${keyText(keyOf2("fit"))})` } });
      fit.addEventListener("click", () => this.fitKey());
    }
    pill.createSpan({ cls: "vl-zsep" });
    this.btn(pill, "maximize-2", `Hide the bars (${keyText(keyOf2("bars"))})`, () => this.setBars(false));
    if (!import_obsidian3.Platform.isMobile && this.root?.requestFullscreen) {
      if (this.full()) this.btn(pill, "minimize", `Leave full screen (${keyText(keyOf2("bars"))} or Esc)`, () => {
        void this.root?.doc.exitFullscreen();
      }).addClass("is-on");
      else this.btn(pill, "maximize", `Full screen: the editor alone on the monitor (${keyText(keyOf2("full"))}; ${keyText(keyOf2("full"))} or ${keyText(keyOf2("bars"))} leaves)`, () => this.fullOn());
    }
    z.querySelectorAll("[aria-label]").forEach((e) => e.setAttr("data-tooltip-position", "top"));
  }
  // the overlays menu (over the pill): each guide on / off with its settings; kept on the device, drawn at once
  ovMenu(anchor) {
    const R = this.root, open = R.querySelector(".vl-menu.is-ovl");
    R.querySelectorAll(".vl-menu:not(.is-ovl)").forEach((x) => x.remove());
    if (open) {
      open.remove();
      return;
    }
    const m = R.createDiv({ cls: "vl-menu is-ovl" });
    const place2 = () => {
      const rr = R.getBoundingClientRect(), ar = anchor.getBoundingClientRect();
      m.style.left = `${Math.max(8, Math.min(rr.width - m.offsetWidth - 8, ar.left - rr.left - 140))}px`;
      m.style.bottom = `${rr.bottom - ar.top + 10}px`;
    };
    const ov = this.ov;
    const apply = () => {
      this.keepOv();
      this.drawPages();
    };
    const draw = () => {
      m.empty();
      const head = m.createDiv({ cls: "vl-ovhead" });
      head.createSpan({ cls: "vl-menuh", text: "Overlays" });
      const sh = head.createEl("button", { cls: "vl-ovtog" + (ov.show ? " is-on" : ""), text: ov.show ? "Shown" : "Hidden", attr: { "aria-label": `Show / hide them all (${keyText(keyOf2("overlay"))})` } });
      sh.addEventListener("click", () => {
        ov.show = !ov.show;
        apply();
        draw();
      });
      const num = (row, label2, get, set, o2 = {}) => {
        const w = row.createEl("label", { cls: "vl-ovnum" });
        w.createSpan({ text: label2 });
        const i = w.createEl("input", { attr: { type: "number", step: String(o2.step ?? 1), ...o2.min !== void 0 ? { min: o2.min } : {}, ...o2.max !== void 0 ? { max: o2.max } : {} } });
        i.value = String(get());
        i.addEventListener("input", () => {
          const v = Number(i.value);
          if (i.value !== "" && !Number.isNaN(v)) {
            set(Math.min(o2.max ?? Infinity, Math.max(o2.min ?? -Infinity, v)));
            apply();
          }
        });
        i.addEventListener("keydown", (k) => k.stopPropagation());
      };
      const pick = (row, opts, get, set) => {
        const g = row.createDiv({ cls: "vl-ovseg" });
        for (const [v, t] of opts) {
          const b = g.createEl("button", { text: t, cls: get() === v ? "is-on" : "" });
          b.addEventListener("click", () => {
            set(v);
            apply();
            draw();
          });
        }
      };
      const item = (k, name, hint, opts) => {
        const c = ov[k];
        const r = m.createDiv({ cls: "vl-ovrow" + (c.on ? " is-on" : "") });
        const b = r.createEl("button", { cls: "vl-ovname", attr: { "aria-label": hint } });
        b.createSpan({ cls: "vl-ovsw" }).style.background = OVL_COLORS[k];
        b.createSpan({ text: name });
        (0, import_obsidian3.setIcon)(b.createSpan({ cls: "vl-ovcheck" }), c.on ? "check" : "plus");
        b.addEventListener("click", () => {
          c.on = !c.on;
          if (c.on) ov.show = true;
          apply();
          draw();
        });
        if (c.on && opts) opts(r.createDiv({ cls: "vl-ovopts" }));
      };
      m.createDiv({ cls: "vl-menuh", text: "Layout" });
      item("grid", "Grid", "An even grid, as lines or dots", (r) => {
        num(r, "Size", () => ov.grid.size, (v) => {
          ov.grid.size = v;
        }, { min: 2, max: 200 });
        pick(r, [[false, "Lines"], [true, "Dots"]], () => ov.grid.dots, (v) => {
          ov.grid.dots = v;
        });
      });
      item("cols", "Columns", "Columns across the safe area: count, margin, gutter", (r) => {
        num(r, "Count", () => ov.cols.count, (v) => {
          ov.cols.count = v;
        }, { min: 1, max: 24 });
        num(r, "Margin", () => ov.cols.margin, (v) => {
          ov.cols.margin = v;
        }, { min: 0 });
        num(r, "Gutter", () => ov.cols.gutter, (v) => {
          ov.cols.gutter = v;
        }, { min: 0 });
      });
      item("rows", "Rows", "Rows down the safe area: count, margin, gutter", (r) => {
        num(r, "Count", () => ov.rows.count, (v) => {
          ov.rows.count = v;
        }, { min: 1, max: 48 });
        num(r, "Margin", () => ov.rows.margin, (v) => {
          ov.rows.margin = v;
        }, { min: 0 });
        num(r, "Gutter", () => ov.rows.gutter, (v) => {
          ov.rows.gutter = v;
        }, { min: 0 });
      });
      m.createDiv({ cls: "vl-menuh", text: "Composition" });
      item("thirds", "Rule of thirds", "Thirds across and down, and the four points where they cross");
      item("phi", "Golden ratio grid", "Lines at 0.382 and 0.618 (\u03C6)");
      item("spiral", "Golden spiral", "The golden rectangle cut into squares, a spiral through them", (r) => pick(r, [["tl", "\u2196"], ["tr", "\u2197"], ["bl", "\u2199"], ["br", "\u2198"]], () => `${ov.spiral.flipY ? "t" : "b"}${ov.spiral.flipX ? "l" : "r"}`, (v) => {
        ov.spiral.flipY = v[0] === "t";
        ov.spiral.flipX = v[1] === "l";
      }));
      item("diag", "Diagonals", "The X, golden triangles, or the harmonic armature (dynamic symmetry)", (r) => pick(r, [["x", "X"], ["tri", "Triangles"], ["arm", "Armature"]], () => ov.diag.style, (v) => {
        ov.diag.style = v;
      }));
      item("center", "Centre", "The middle across and down");
      if (compOn(ov)) {
        const r = m.createDiv({ cls: "vl-ovopts is-foot" });
        r.createSpan({ cls: "vl-ovhint", text: "Drag the Composition tag on the screen to move them, its corner to resize." });
        const p = this.current(), sc = p ? this.screen(p) : null, PHI2 = (1 + Math.sqrt(5)) / 2;
        const act = (label2, hint, fn) => {
          const b = r.createEl("button", { cls: "vl-ovflag", text: label2, attr: { "aria-label": hint } });
          b.addEventListener("click", () => {
            fn();
            apply();
            draw();
          });
        };
        act("Whole screen", "Back over the whole screen", () => {
          ov.area = null;
        });
        if (sc) act("Golden shape", "Its shape 1 : 1.618, as wide as now", () => {
          const a = ov.area ?? { x: 0, y: 0, w: sc.W, h: sc.H };
          ov.area = { ...a, h: Math.round(a.w >= a.h ? a.w / PHI2 : a.w * PHI2) };
        });
        if (sc) act("Square", "Its shape 1 : 1, as wide as now", () => {
          const a = ov.area ?? { x: 0, y: 0, w: sc.W, h: sc.H };
          ov.area = { ...a, h: a.w };
        });
      }
      m.createDiv({ cls: "vl-menuh", text: "Perspective" });
      item("persp", "Vanishing points", "Rays from one or two vanishing points on a horizon; drag a point on the screen", (r) => {
        pick(r, [[false, "1 point"], [true, "2 points"]], () => ov.persp.two, (v) => {
          ov.persp.two = v;
          if (v && ov.persp.x2 === ov.persp.x) ov.persp.x2 = ov.persp.x + 1;
        });
        num(r, "Rays", () => ov.persp.rays, (v) => {
          ov.persp.rays = v;
        }, { min: 4, max: 72 });
        num(r, "Horizon %", () => Math.round(ov.persp.y * 100), (v) => {
          ov.persp.y = v / 100;
        }, { min: 0, max: 100 });
      });
      m.createDiv({ cls: "vl-menuh", text: "Show" });
      const o = m.createDiv({ cls: "vl-ovopts is-foot" });
      const flag = (label2, hint, get, set) => {
        const b = o.createEl("button", { cls: "vl-ovflag" + (get() ? " is-on" : ""), text: label2, attr: { "aria-label": hint } });
        b.addEventListener("click", () => {
          set(!get());
          apply();
          draw();
        });
      };
      flag("Marks", "Notes, areas and guide lines on the screens (N: the mark tool)", () => ov.notes, (v) => {
        ov.notes = v;
      });
      flag("Labels", "Where each line falls, its ratio; the screen's size and ratio", () => ov.labels, (v) => {
        ov.labels = v;
      });
      flag("Snap", "Dragging snaps to the overlay lines (the grid's size takes the snap grid's place)", () => ov.snap, (v) => {
        ov.snap = v;
      });
      flag("Ratio", "The chosen block's or item's size and ratio under it", () => ov.ratio, (v) => {
        ov.ratio = v;
      });
      flag("In Show", "Also over the screen in Show", () => ov.inShow, (v) => {
        ov.inShow = v;
      });
      num(o, "Opacity %", () => Math.round(ov.opacity * 100), (v) => {
        ov.opacity = v / 100;
      }, { min: 10, max: 100, step: 5 });
    };
    draw();
    place2();
    for (const ev of ["pointerdown", "mousedown", "click", "wheel"]) m.addEventListener(ev, (x) => x.stopPropagation());
    const off2 = (e) => {
      if (!m.isConnected) return R.doc.removeEventListener("pointerdown", off2, true);
      if (!m.contains(e.target) && !e.target.closest?.(".vl-ovbtn")) {
        m.remove();
        R.doc.removeEventListener("pointerdown", off2, true);
      }
    };
    window.setTimeout(() => R.doc.addEventListener("pointerdown", off2, true));
  }
  // at: the pointer (Ctrl+wheel): the spot under it stays under it. Its place in the map or the phone, as a fraction,
  // before the zoom; after the redraw the stage scrolls that place back under the pointer (content that fits stays centred)
  zoomBy(f, at) {
    const sz = this.v.map && this.mapLay ? this.wall?.querySelector(".vl-mapsizer") : null;
    if (sz && this.mapLay) {
      const r02 = sz.getBoundingClientRect(), w = this.wall.getBoundingClientRect(), o = at ?? { x: w.left + w.width / 2, y: w.top + w.height / 2 };
      const u2 = (o.x - r02.left) / (r02.width || 1), v2 = (o.y - r02.top) / (r02.height || 1);
      this.setView({ mapFit: false, mapTW: this.mapClamp(this.mapW() * f) });
      this.mapLay(this.mapW());
      this.drawZoom();
      const r12 = sz.getBoundingClientRect();
      this.wall.scrollLeft += r12.left + u2 * r12.width - o.x;
      this.wall.scrollTop += r12.top + v2 * r12.height - o.y;
      this.remeasureSoon();
      return;
    }
    const r0 = at ? this.wall?.querySelector(".vl-phone")?.getBoundingClientRect() : void 0;
    this.setView({ fit: false, zoom: Math.min(ZOOMMAX, Math.max(0.1, Math.round(this.v.zoom * f * 100) / 100)) });
    this.drawPages();
    const r1 = r0 ? this.wall?.querySelector(".vl-phone")?.getBoundingClientRect() : void 0;
    if (!at || !r0 || !r1 || !r0.width || !r0.height) return;
    const u = (at.x - r0.left) / r0.width, v = (at.y - r0.top) / r0.height;
    this.wall.scrollLeft += r1.left + u * r1.width - at.x;
    this.wall.scrollTop += r1.top + v * r1.height - at.y;
  }
  remeasureSoon() {
    const win = this.wall.win;
    win.clearTimeout(this.remeasureT);
    this.remeasureT = win.setTimeout(() => this.remeasure(false), 150);
  }
  // the middle button held: the stage scrolls with the pointer
  pan(e) {
    const w = this.wall, x0 = e.clientX, y0 = e.clientY, l0 = w.scrollLeft, t0 = w.scrollTop;
    w.setPointerCapture(e.pointerId);
    w.addClass("is-panning");
    let raf = 0, mx = x0, my = y0;
    const move = (m) => {
      mx = m.clientX;
      my = m.clientY;
      if (!raf) raf = w.win.requestAnimationFrame(() => {
        raf = 0;
        w.scrollLeft = l0 - (mx - x0);
        w.scrollTop = t0 - (my - y0);
      });
    };
    const up = () => {
      w.removeEventListener("pointermove", move);
      w.removeEventListener("pointerup", up);
      w.removeEventListener("pointercancel", up);
      w.removeClass("is-panning");
    };
    w.addEventListener("pointermove", move);
    w.addEventListener("pointerup", up);
    w.addEventListener("pointercancel", up);
  }
  // a new main page, or one opened from a page
  addPage(parent) {
    this.edit(() => {
      const n = { id: uid(), name: "New page", blocks: [{ id: uid(), name: "Title", kind: "nav", x: 16, y: 64, w: 370, h: 48, items: [{ id: uid(), type: "text", v: "Title", size: 30, wt: 800, font: "display", g: "l", dx: 0 }] }] };
      const pages = this.doc.pages;
      if (parent) {
        n.parent = parent.id;
        pages.splice(pages.indexOf(parent) + 1, 0, n);
      } else pages.push(n);
      this.sel = { page: n.id };
      this.setView({ page: n.id });
    });
    this.draw();
    this.centreSoon();
  }
  // a short tooltip, a line or two, centred; over the pill it opens above
  tip(el, text) {
    (0, import_obsidian3.setTooltip)(el, text, { placement: "top", classes: ["vl-tip"] });
    return el;
  }
  // a side opened again comes back at its default width (a width dragged by hand lasts until the side is folded)
  // a side folded or opened: Edit and Show fit the screen to the room it leaves
  flipRail() {
    const open = !this.v.rail;
    if (open) {
      try {
        setLocal("vellum:railW", null);
      } catch {
      }
    }
    this.setView({ rail: open });
    this.refitSides();
  }
  flipPanel() {
    const open = this.v.panel === false;
    if (open) {
      try {
        setLocal("vellum:panelW", null);
      } catch {
      }
    }
    this.setView({ panel: open });
    this.refitSides();
  }
  refitSides() {
    const fitted = !this.v.map;
    if (fitted) this.setView({ fit: true });
    this.draw();
    if (fitted) this.centreSoon();
  }
  // the settings panel's toggle: dimmed and not clickable in Show and the Map, which have no settings panel
  panelBtn(parent) {
    const none = this.v.show || this.v.map, shut = none || this.v.panel === false;
    return this.btn(parent, shut ? "vellum-side-right" : "sidebar-right", none ? "The settings: in Edit only" : `${this.v.panel === false ? "Expand" : "Collapse"} the settings (${keyText(keyOf2("panel"))})`, () => this.flipPanel(), none);
  }
  btn(parent, icon, label2, act, off2 = false) {
    const x = parent.createEl("button", { cls: "vl-btn" + (off2 ? " is-off" : ""), attr: { "aria-label": label2 } });
    (0, import_obsidian3.setIcon)(x, icon);
    x.addEventListener("click", () => {
      if (!off2) act();
    });
    return x;
  }
  drawPages() {
    if (!this.wall?.isConnected) return;
    this.lookCheck();
    const sx = this.wall.scrollLeft, sy = this.wall.scrollTop, keep = () => {
      this.wall.scrollLeft = sx;
      this.wall.scrollTop = sy;
    };
    this.wall.empty();
    this.mapLay = null;
    if (this.measured) this.wall.win.requestAnimationFrame(() => this.remeasure());
    this.wall.toggleClass("is-show", !!this.v.show && !this.v.map);
    if (!this.doc.pages.length) {
      const e = this.wall.createDiv({ cls: "vl-empty" });
      e.createSpan({ text: "No screens yet." });
      e.createEl("button", { cls: "vl-act", text: "+ Add a screen" }).addEventListener("click", () => this.addPage());
    }
    this.drawRail();
    if (this.v.map && this.doc.pages.length) {
      const c = this.getMap(), cur2 = this.current();
      this.wall.append(c.el);
      for (const th of c.thumbs) th.t.toggleClass("is-on", th.id === cur2?.id);
      const now = c.thumbs.find((th) => th.id === cur2?.id);
      if (now) this.fillThumb(now);
      const { lay, size: size2 } = c;
      const full = this.v.mapFit !== false;
      if (full) c.el.setCssStyles({ padding: "" });
      if (full) {
        const rw = this.wall.clientWidth - 66, rh = this.wall.clientHeight - 130, fits = (t) => {
          const z = size2(t, cur2?.id);
          return z.w <= rw && z.h <= rh;
        };
        if (rw > 40 && rh > 40) {
          let lo2 = 2, hi = 200;
          if (fits(hi)) lo2 = hi;
          else for (let i = 0; i < 24; i++) {
            const mid = (lo2 + hi) / 2;
            if (fits(mid)) lo2 = mid;
            else hi = mid;
          }
          this.setView({ mapTW: this.mapClamp(Math.floor(lo2 * 10) / 10) });
        }
      }
      lay(this.mapW());
      this.mapLay = lay;
      this.drawZoom();
      keep();
      if (full && cur2) {
        const b = c.el.querySelector(".vl-mapbox")?.getBoundingClientRect(), s = this.wall.getBoundingClientRect(), z = size2(this.mapW(), cur2.id);
        if (b) {
          this.wall.scrollLeft += b.left + z.x + z.w / 2 - (s.left + s.width / 2);
          this.wall.scrollTop += b.top + z.h / 2 - (s.top + (s.height - 64) / 2);
        }
      }
      this.fillMap(c, false);
      return;
    }
    if (this.doc.pages.length) this.mapLater();
    const cur = this.current();
    if (cur) {
      if (this.v.fit) {
        const dev = deviceOf(cur.device ?? this.doc.device), { W, H } = screenOf(dev, this.land);
        const ph = import_obsidian3.Platform.isMobile, bare = this.bare();
        const sw = this.wall.clientWidth - (ph ? 44 : 64) - (ph ? 72 : 112), sh = this.wall.clientHeight - (bare ? 48 : ph ? 100 : 120);
        if (sw > 0 && sh > 0) view.set(this.draftKey(), { ...this.v, zoom: Math.max(0.2, Math.min(2, Math.floor(Math.min(sw / W, sh / H) * 100) / 100)) });
      }
      this.drawPage(this.shown(cur));
    }
    this.drawZoom();
    keep();
    if (this.roomShift) {
      this.wall.scrollLeft += this.roomShift.x;
      this.wall.scrollTop += this.roomShift.y;
      this.roomShift = null;
    }
    this.ringChanged();
  }
  // the app switcher at the top of the screens list: every folder in the vault with a _doc.json (one folder per app),
  // shown when there are two or more. Each keeps its own device, last screen and unsaved edits
  apps() {
    const dir = this.store?.dir;
    if (dir === void 0) return [];
    const apps = this.plugin.app.vault.getFiles().filter((f) => f.name === "_doc.json" && f.parent && f.parent.path !== "/").map((f) => f.parent.path);
    if (!apps.includes(dir)) apps.push(dir);
    return apps.sort((a, b) => a.localeCompare(b));
  }
  // the app list, while open
  // the top bar (computer): the app's name, which opens the list of the others
  drawAppBtn(l) {
    const dir = this.store.dir, apps = this.apps(), many = apps.length > 1;
    const b = l.createEl("button", { cls: "vl-appbtn" + (many ? "" : " is-one") });
    b.createSpan({ cls: "vl-pg", text: dir.split("/").pop() || dir });
    if (!many) {
      b.disabled = true;
      (0, import_obsidian3.setTooltip)(b, dir);
      return;
    }
    (0, import_obsidian3.setIcon)(b.createSpan({ cls: "vl-chev" }), "chevron-down");
    (0, import_obsidian3.setTooltip)(b, `${dir}: switch to another app (Ctrl+click one: in a new window)`, { placement: "bottom" });
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      if (this.appMenu) {
        this.appMenu.hide();
        return;
      }
      const m = this.appMenu = new import_obsidian3.Menu(), doc = b.doc;
      const name = (a) => a.split("/").pop() || a, open = (a) => windows.has(`vellum:${a}`);
      for (const a of apps) m.addItem((i) => {
        i.setTitle(name(a)).setChecked(a === dir).onClick((ev) => {
          if (a !== dir && (ev.ctrlKey || ev.metaKey)) void this.appWindow(a);
          else void this.switchApp(a);
        });
        if (a !== dir && open(a)) i.setIcon("app-window");
      });
      const others = apps.filter((a) => a !== dir && !open(a));
      if (!import_obsidian3.Platform.isMobile && others.length) {
        m.addSeparator();
        for (const a of others) m.addItem((i) => i.setTitle(`Open ${name(a)} in a new window`).setIcon("external-link").onClick(() => {
          void this.appWindow(a);
        }));
      }
      const out = (ev) => {
        const t = ev.target;
        if (!t?.closest(".menu, .vl-appbtn")) m.hide();
      };
      doc.addEventListener("pointerdown", out, true);
      m.onHide(() => {
        doc.removeEventListener("pointerdown", out, true);
        if (this.appMenu === m) this.appMenu = null;
        b.removeClass("is-on");
      });
      b.addClass("is-on");
      const r = b.getBoundingClientRect();
      m.showAtPosition({ x: r.left, y: r.bottom + 4 }, doc);
    });
  }
  // the theme asked for: the switch's, else the file's, else the first ("auto" as it is)
  pickedTheme() {
    return this.v.look ?? this.doc.theme ?? "";
  }
  // One by one: the round's screens, the one open
  openHistory(on) {
    this.histOpen = on;
    if (!on) this.histStep = null;
    if (on) {
      this.openDevice(false);
      if (this.lookOpen) this.openLooks(false);
    }
    this.drawHistory(on);
    this.drawBar();
    this.ringChanged();
  }
  // the rounds: changes made within 10 minutes of each other, newest first
  histRounds() {
    const st = this.store;
    if (!st) return [];
    const group = (who, l) => {
      const out = [];
      for (const x of l.sort((a, b) => a.at - b.at)) {
        const last = out[out.length - 1];
        if (last && x.at - last.at < 10 * 6e4) {
          last.ids.push(x.id);
          last.at = x.at;
        } else out.push({ who, at: x.at, ids: [x.id] });
      }
      return out;
    };
    const ag = group("agent", this.changes().map((p) => ({ id: p.id, at: st.since(st.befores.get(p.id).path) })));
    const yo = group("you", this.edits().map((e) => ({ id: e.id, at: st.since(e.path) })));
    return [...ag, ...yo].sort((a, b) => b.at - a.at);
  }
  // a screen's change in plain words: the agent's against its copy from before, yours against its copy from the last build
  histLines(who, id) {
    const st = this.store, p = this.doc.pages.find((q) => q.id === id);
    if (!st) return [];
    if (who === "agent") {
      const b = st.befores.get(id);
      return b && p ? summarise(b.page, p) : [];
    }
    const e = st.edits.get(id);
    if (!e) return [];
    if (e.kind === "new") return ["New screen"];
    if (e.kind === "removed") return ["Deleted"];
    const was = parseDoc(`{"pages": [${e.text}]}`).doc.pages[0];
    return was && p ? summarise(was, p) : [];
  }
  histName(id) {
    return this.doc.pages.find((q) => q.id === id)?.name ?? this.store?.edits.get(id)?.name ?? id;
  }
  // the blocks a screen's change touched, ringed in the stage while One by one shows it
  ringChanged() {
    this.wall?.querySelectorAll(".vl-block.is-chg").forEach((e) => e.removeClass("is-chg", "is-you"));
    const h = this.histStep, st = this.store;
    if (!h || !st || !this.histOpen) return;
    const id = h.ids[h.i], p = this.doc.pages.find((q) => q.id === id);
    if (!p || this.current()?.id !== id) return;
    const was = h.who === "agent" ? st.befores.get(id)?.page : (() => {
      const e = st.edits.get(id);
      return e?.kind === "edited" ? parseDoc(`{"pages": [${e.text}]}`).doc.pages[0] : void 0;
    })();
    if (!was) return;
    const old = new Map([...was.blocks, ...was.land ?? []].map((b) => [b.id, JSON.stringify(b)]));
    for (const b of [...p.blocks, ...p.land ?? []]) if (old.get(b.id) !== JSON.stringify(b)) this.wall?.querySelectorAll(`.vl-screen .vl-block[data-block="${b.id}"]`).forEach((e) => e.addClass("is-chg", ...h.who === "you" ? ["is-you"] : []));
  }
  // who: the agent's icon, or Not built's; a Lucide name or a picture in the vault (never an address on the web: Vellum makes no requests)
  whoIcon(el, k) {
    const v = (k === "agent" ? editCfg.agentIcon : editCfg.youIcon).trim(), def = k === "agent" ? "bot" : "hammer";
    if (/\.(svg|png|jpe?g|webp|gif)$/i.test(v) && !/^[a-z]+:/i.test(v)) {
      el.addClass("is-pic");
      el.createEl("img", { attr: { src: pictureUrl(v), alt: "" } });
      return;
    }
    (0, import_obsidian3.setIcon)(el, v || def);
    if (!el.querySelector("svg")) (0, import_obsidian3.setIcon)(el, def);
  }
  whoName() {
    return editCfg.agentName.trim() || "The agent";
  }
  drawHistory(focus = false) {
    const R = this.root, keep = this.histWin?.querySelector(".vl-devwinb")?.scrollTop ?? 0;
    this.histWin?.remove();
    this.histWin = null;
    this.histOff?.();
    this.histOff = null;
    if (!R?.isConnected || !this.histOpen || !this.store) return;
    const st = this.store, rounds = this.histRounds();
    if (this.histStep && !this.histStep.ids.some((id) => this.histStep.who === "agent" ? st.befores.has(id) : st.edits.has(id))) this.histStep = null;
    const w = this.histWin = R.createDiv({ cls: "vl-devwin vl-histwin" + (import_obsidian3.Platform.isMobile ? " is-sheet" : ""), attr: { tabindex: "-1", role: "dialog", "aria-label": "History" } });
    const head = w.createDiv({ cls: "vl-histh" });
    head.createSpan({ text: "History" });
    this.btn(head, "x", `Close (${keyText(keyOf2("history"))} or Esc)`, () => this.openHistory(false)).addClass("vl-close");
    const body = w.createDiv({ cls: "vl-devwinb vl-histb" });
    const go = (id) => {
      const p = this.page(id);
      if (!p) return;
      if (this.v.map || this.v.show) this.setMode("edit");
      this.openPage(p);
    };
    const change = (el, line, k, where = "") => {
      const r = el.createDiv({ cls: "vl-hch is-" + k });
      (0, import_obsidian3.setIcon)(r.createSpan({ cls: "vl-hci" }), lineIcon(line));
      const i = line.lastIndexOf(": "), t = r.createSpan({ cls: "vl-hct" });
      const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
      if (i > 0) {
        t.appendText(cap(line.slice(0, i)) + " ");
        t.createSpan({ cls: "vl-hck", text: line.slice(i + 2) });
      } else t.appendText(cap(line));
      if (where) r.createSpan({ cls: "vl-hcw", text: where });
    };
    const step = this.histStep;
    if (step) {
      const id = step.ids[step.i], k = step.who, p = this.page(id);
      const top = body.createDiv({ cls: "vl-hstep" });
      this.btn(top, "chevron-up", keyOf2("prev") ? `Previous (${keyText(keyOf2("prev"))})` : "Previous", () => {
        step.i = (step.i - 1 + step.ids.length) % step.ids.length;
        go(step.ids[step.i]);
        this.drawHistory();
      }, step.ids.length < 2);
      top.createSpan({ cls: "vl-hbig", text: this.histName(id) });
      top.createSpan({ cls: "vl-hcount", text: `${step.i + 1} of ${step.ids.length}` });
      this.btn(top, "chevron-down", keyOf2("next") ? `Next (${keyText(keyOf2("next"))})` : "Next", () => {
        step.i = (step.i + 1) % step.ids.length;
        go(step.ids[step.i]);
        this.drawHistory();
      }, step.ids.length < 2);
      const lines = this.histLines(k, id);
      for (const l of lines.length ? lines : ["No change to the design"]) change(body, l, k);
      const done = () => {
        step.ids.splice(step.i, 1);
        if (!step.ids.length) this.histStep = null;
        else {
          step.i %= step.ids.length;
          go(step.ids[step.i]);
        }
        this.drawHistory();
      };
      const acts = body.createDiv({ cls: "vl-histacts" });
      const a1 = acts.createEl("button", { cls: "mod-cta" });
      (0, import_obsidian3.setIcon)(a1.createSpan(), k === "agent" ? "check" : "clipboard-copy");
      a1.appendText(k === "agent" ? "Accept" : "Copy for the agent");
      const a2 = acts.createEl("button");
      (0, import_obsidian3.setIcon)(a2.createSpan(), k === "agent" ? "undo-2" : "check");
      a2.appendText(k === "agent" ? "Revert" : "Built");
      if (k === "agent") {
        a1.addEventListener("click", () => {
          void this.keepChange([id]).then(done);
        });
        a2.addEventListener("click", () => {
          if (p) void this.undoChange(p).then(() => {
            if (!this.store?.befores.has(id)) done();
          });
        });
      } else {
        a1.addEventListener("click", () => this.copyEdits(a1, [id]));
        a2.addEventListener("click", () => {
          void this.markBuilt([id]).then(done);
        });
      }
      const tip = body.createDiv({ cls: "vl-htip" });
      tip.appendText("Changed blocks are outlined.");
      if (k === "agent") {
        tip.appendText(" Hold ");
        tip.createEl("kbd", { text: keyText(keyOf2("before")) });
        tip.appendText(" to see the old version.");
      }
      body.createDiv({ cls: "vl-hprog" }).createDiv().setCssStyles({ width: `${Math.round((step.i + 1) / step.ids.length * 100)}%` });
      const back = body.createEl("button", { cls: "vl-hlink", text: "\u2039 Back to all" });
      back.addEventListener("click", () => {
        this.histStep = null;
        this.drawHistory();
        this.ringChanged();
      });
    } else {
      for (const rd of rounds) {
        const k = rd.who, n = rd.ids.length, sec = body.createDiv({ cls: "vl-hround" });
        const lead = sec.createDiv({ cls: "vl-hlead" });
        this.whoIcon(lead.createSpan({ cls: "vl-hav is-" + k }), k);
        const lt = lead.createDiv();
        lt.createDiv({ cls: "vl-hlt", text: k === "agent" ? `${this.whoName()} changed ${n === 1 ? this.histName(rd.ids[0]) : `${n} screens`}` : `${n === 1 ? this.histName(rd.ids[0]) : `${n} screens`} not built yet` });
        lt.createDiv({ cls: "vl-hls", text: k === "agent" ? `${ago(rd.at)} \xB7 waiting for you` : `changed since the last build \xB7 ${ago(rd.at)}` });
        const per = new Map(rd.ids.map((id) => [id, this.histLines(k, id)]));
        const by = /* @__PURE__ */ new Map();
        for (const [id, ls] of per) for (const l of ls) by.set(l, [...by.get(l) ?? [], id]);
        sec.createDiv({ cls: "vl-hcap", text: "What changed" });
        const rows = [...by].sort((a, b) => b[1].length - a[1].length);
        const MAX = 6;
        for (const [l, ids2] of rows.slice(0, MAX)) {
          const where = n === 1 ? "" : ids2.length === n ? `all ${n} screens` : ids2.length <= 2 ? ids2.map((x) => this.histName(x)).join(", ") : `${ids2.length} screens`;
          change(sec, l, k, where);
        }
        if (rows.length > MAX) sec.createDiv({ cls: "vl-hmore", text: `and ${rows.length - MAX} more changes` });
        if (!rows.length) change(sec, "No change to the design", k);
        const acts = sec.createDiv({ cls: "vl-histacts" });
        const a1 = acts.createEl("button", { cls: "mod-cta" });
        (0, import_obsidian3.setIcon)(a1.createSpan(), k === "agent" ? "check" : "clipboard-copy");
        a1.appendText(k === "agent" ? n > 1 ? `Accept all ${n}` : "Accept" : "Copy for the agent");
        const a2 = acts.createEl("button", { cls: "vl-hquiet" });
        (0, import_obsidian3.setIcon)(a2.createSpan(), k === "agent" ? "undo-2" : "check");
        a2.appendText(k === "agent" ? n > 1 ? "Revert all" : "Revert" : n > 1 ? "All built" : "Built");
        if (k === "agent") {
          (0, import_obsidian3.setTooltip)(a1, "Keep the agent's version of these screens", { placement: "top" });
          (0, import_obsidian3.setTooltip)(a2, "Put these screens back as they were before the agent changed them", { placement: "top" });
          a1.addEventListener("click", () => {
            void this.keepChange(rd.ids);
          });
          a2.addEventListener("click", () => {
            void this.undoChanges(rd.ids);
          });
        } else {
          (0, import_obsidian3.setTooltip)(a1, 'Copy what changed, to paste to the agent with "build it"', { placement: "top" });
          (0, import_obsidian3.setTooltip)(a2, "The agent has built them: stop tracking these edits", { placement: "top" });
          a1.addEventListener("click", () => this.copyEdits(a1, rd.ids));
          a2.addEventListener("click", () => {
            void this.markBuilt(rd.ids);
          });
        }
        const ids = rd.ids.filter((id) => this.page(id));
        if (ids.length) {
          const one = sec.createEl("button", { cls: "vl-hlink" });
          (0, import_obsidian3.setIcon)(one.createSpan(), "list-checks");
          one.appendText(ids.length > 1 ? "Review screen by screen" : "Open it");
          one.addEventListener("click", () => {
            this.histStep = { who: k, ids, i: 0 };
            go(ids[0]);
            this.drawHistory();
          });
        }
      }
      const mk = this.doc.pages.filter((p) => p.mock);
      if (mk.length) {
        const sec = body.createDiv({ cls: "vl-hround" });
        const lead = sec.createDiv({ cls: "vl-hlead" });
        (0, import_obsidian3.setIcon)(lead.createSpan({ cls: "vl-hav is-mock" }), "git-fork");
        const lt = lead.createDiv();
        lt.createDiv({ cls: "vl-hlt", text: `${mk.length} ${mk.length === 1 ? "mock" : "mocks"} to choose from` });
        lt.createDiv({ cls: "vl-hls", text: "Tell the agent which to keep" });
        for (const p of mk) {
          const b = sec.createEl("button", { cls: "vl-hlink is-screen", text: p.name });
          b.addEventListener("click", () => go(p.id));
        }
      }
      if (!rounds.length && !mk.length) {
        const none = body.createDiv({ cls: "vl-histnone" });
        (0, import_obsidian3.setIcon)(none.createSpan(), "circle-check");
        none.createDiv({ text: "Nothing waiting. When the agent changes screens, they show here to accept or revert." });
      }
    }
    const ft = w.createDiv({ cls: "vl-hfoot" });
    const lb = ft.createSpan({ text: "Track my edits for the agent to build" });
    (0, import_obsidian3.setTooltip)(lb, "On once the agent builds the app from these screens: from then on, every screen that changes waits here until the agent builds it. Switching it on or off starts the record again.", { placement: "top" });
    new import_obsidian3.ToggleComponent(ft).setValue(!!this.doc.build).onChange((on) => {
      void this.setBuild(on);
    });
    const old = st.edits.size;
    if (!this.doc.build && old) {
      const o = w.createDiv({ cls: "vl-hold", text: `${old} earlier ${old === 1 ? "edit is" : "edits are"} no longer tracked.` });
      o.createEl("button", { cls: "vl-hlink is-inline", text: "Clear" }).addEventListener("click", () => {
        void st.built([...st.edits.keys()]).then(() => {
          this.drawHistory();
          this.hint("Cleared");
        });
      });
    }
    body.scrollTop = keep;
    const rr = R.getBoundingClientRect();
    if (!import_obsidian3.Platform.isMobile) {
      let at = null;
      try {
        at = JSON.parse(getLocal("vellum:histAt") ?? "null");
      } catch {
      }
      const W = 340, top = (this.bar?.getBoundingClientRect().bottom ?? rr.top + 48) - rr.top + 8;
      const place2 = (x, y) => {
        const ww = w.offsetWidth || W, cx = Math.max(8, Math.min(rr.width - ww - 8, x)), cy = Math.max(8, Math.min(rr.height - 120, y));
        w.setCssStyles({ left: `${cx}px`, top: `${cy}px`, maxHeight: `${Math.max(200, rr.height - cy - 8)}px`, maxWidth: `${rr.width - cx - 8}px` });
        return { x: cx, y: cy };
      };
      let size2 = null;
      try {
        size2 = JSON.parse(getLocal("vellum:histSize") ?? "null");
      } catch {
      }
      if (size2) w.setCssStyles({ width: `${Math.min(size2.w, rr.width - 16)}px`, height: `${size2.h}px` });
      place2(at?.x ?? rr.width - (size2?.w ?? W) - 16, at?.y ?? top);
      let t = 0;
      const ro = new w.win.ResizeObserver(() => {
        window.clearTimeout(t);
        t = window.setTimeout(() => {
          if (!w.isConnected || !w.style.height && !w.style.width) return;
          try {
            setLocal("vellum:histSize", JSON.stringify({ w: w.offsetWidth, h: w.offsetHeight }));
          } catch {
          }
        }, 300);
      });
      ro.observe(w);
      this.histOff = () => ro.disconnect();
      head.addEventListener("pointerdown", (e) => {
        if (e.button !== 0 || e.target.closest("button")) return;
        e.preventDefault();
        const x0 = e.clientX, y0 = e.clientY, l0 = parseFloat(w.style.left), t0 = parseFloat(w.style.top);
        head.setPointerCapture(e.pointerId);
        w.addClass("is-moving");
        let last = { x: l0, y: t0 };
        const mv = (m) => {
          last = place2(l0 + m.clientX - x0, t0 + m.clientY - y0);
        };
        const up = () => {
          head.removeEventListener("pointermove", mv);
          head.removeEventListener("pointerup", up);
          head.removeEventListener("pointercancel", up);
          w.removeClass("is-moving");
          try {
            setLocal("vellum:histAt", JSON.stringify(last));
          } catch {
          }
        };
        head.addEventListener("pointermove", mv);
        head.addEventListener("pointerup", up);
        head.addEventListener("pointercancel", up);
      });
      head.addEventListener("dblclick", (e) => {
        if (e.target.closest("button")) return;
        try {
          setLocal("vellum:histAt", null);
          setLocal("vellum:histSize", null);
        } catch {
        }
        this.drawHistory();
      });
    }
    w.addEventListener("keydown", (e) => {
      if (e.key === "Escape" || e.key === "Tab" && keyOf2("history") === "Tab") {
        e.preventDefault();
        e.stopPropagation();
        this.openHistory(false);
      }
    });
    if (focus) w.focus({ preventScroll: true });
  }
  // Undo all: each screen back as it was, then the folder read once. Not over unsaved work (as one Undo)
  async undoChanges(ids) {
    if (!this.store) return;
    if (this.dirty) {
      this.hint("Save or undo your own edits first", void 0, false);
      return;
    }
    for (const id of ids) await this.store.restore(id);
    this.dropMap();
    await this.outside();
    this.draw();
    this.hint(ids.length > 1 ? `${ids.length} screens reverted` : "Reverted");
  }
  // the switch in History: written to _doc.json at once (no Save), as the Colours window's Save does
  async setBuild(on) {
    if (!this.store) return;
    await this.store.setBuild(this.doc, on);
    const sv = JSON.parse(this.saved);
    for (const d of [this.doc, sv]) {
      if (on) d.build = true;
      else delete d.build;
    }
    this.saved = serialiseDoc(sv);
    this.draftPut();
    this.dropMap();
    this.draw();
    this.drawHistory();
    this.hint(on ? "Built into code: your edits are tracked from now" : "Not built into code: edits are no longer tracked");
  }
  openLooks(on) {
    if (!on) this.colourSpot(null);
    this.lookOpen = on;
    if (on) this.openDevice(false);
    this.drawLooks(on);
    this.drawBar();
  }
  drawLooks(focus = false) {
    const R = this.root, keep = this.lookWin?.querySelector(".vl-devwinb")?.scrollTop ?? 0;
    const had = !!this.lookWin && this.lookWin.contains(R?.doc.activeElement ?? null);
    this.lookWin?.remove();
    this.lookWin = null;
    this.lookOff?.();
    this.lookOff = null;
    if (!R?.isConnected || !this.lookOpen) return;
    const w = this.lookWin = R.createDiv({ cls: "vl-devwin vl-lookwin" + (import_obsidian3.Platform.isMobile ? " is-sheet" : ""), attr: { tabindex: "-1", role: "dialog", "aria-label": "Colours" } });
    const head = w.createDiv({ cls: "vl-devwinh" });
    head.createSpan({ text: "Colours" });
    head.createSpan({ cls: "vl-devwinsub" });
    this.btn(head, "x", "Close (Esc)", () => this.openLooks(false)).addClass("vl-close");
    w.createDiv({ cls: "vl-lookbar" });
    const body = w.createDiv({ cls: "vl-devwinb" });
    this.looksPanel(body);
    this.lookBar();
    body.scrollTop = keep;
    const btn = this.bar?.querySelector(".vl-themebtn");
    if (!import_obsidian3.Platform.isMobile && btn) {
      const rr = R.getBoundingClientRect(), br = btn.getBoundingClientRect();
      w.style.left = `${Math.max(8, Math.min(br.left - rr.left, rr.width - 330))}px`;
      w.style.top = `${br.bottom - rr.top + 6}px`;
      w.style.maxHeight = `${Math.max(240, rr.bottom - br.bottom - 20)}px`;
    }
    const doc = R.doc;
    const outside = (e) => {
      const t = e.target;
      if (!t || w.contains(t) || t.closest(".vl-themebtn, .vl-menu, .menu") || this.picker?.el.contains(t)) return;
      this.lookOpen = false;
      this.drawLooks();
      this.bar?.querySelector(".vl-themebtn")?.removeClass("is-on");
    };
    doc.addEventListener("pointerdown", outside, true);
    this.lookOff = () => doc.removeEventListener("pointerdown", outside, true);
    w.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !this.picker) {
        e.preventDefault();
        e.stopPropagation();
        this.openLooks(false);
      }
    });
    if (focus || had) w.focus({ preventScroll: true });
  }
  // the items, blocks and screens using a colour name, outlined on every screen in the stage (null: none). Read from
  // the file (not the drawn colours): a name, not whatever else happens to look the same
  colourSpot(name) {
    const w = this.wall;
    if (!w) return;
    w.querySelectorAll(".is-cuse, .is-cfill, .is-cin").forEach((el) => el.removeClass("is-cuse", "is-cfill", "is-cin"));
    w.querySelectorAll(".vl-cfocus").forEach((el) => el.removeClass("vl-cfocus"));
    if (!name) return;
    const shown = /* @__PURE__ */ new Map();
    w.querySelectorAll(".vl-screen[data-page]").forEach((scr) => shown.set(scr.dataset.page ?? "", scr));
    colourUses(this.doc, name, void 0, (page, el, fill) => {
      const scr = shown.get(page);
      if (!scr) return;
      const bEl = el.block ? scr.querySelector(`[data-block="${el.block}"]`) : null;
      const t = el.item ? bEl?.querySelector(`[data-id="${el.item}"]`) : el.block ? bEl : scr;
      if (!t) return;
      t.addClass(fill ? "is-cfill" : "is-cuse");
      scr.addClass("vl-cfocus");
      for (let a = t.parentElement?.closest("[data-id]"); a && scr.contains(a); a = a.parentElement?.closest("[data-id]")) a.addClass("is-cin");
    });
  }
  // a colour's value as a hex, as it is drawn now (a theme name, var(--…) or any CSS colour)
  hexNow(v) {
    return hexOf(this.rgbaOf(v));
  }
  popMenu(at, build) {
    at.addEventListener("click", (e) => {
      e.stopPropagation();
      const was = this.popped;
      if (was) {
        was.m.hide();
        if (was.at === at) return;
      }
      const m = new import_obsidian3.Menu(), doc = at.doc;
      build(m);
      const out = (ev) => {
        const t = ev.target;
        if (!t?.closest(".menu") && !at.contains(t)) m.hide();
      };
      doc.addEventListener("pointerdown", out, true);
      m.onHide(() => {
        doc.removeEventListener("pointerdown", out, true);
        at.removeClass("is-open");
        if (this.popped?.m === m) this.popped = null;
      });
      this.popped = { m, at };
      at.addClass("is-open");
      const r = at.getBoundingClientRect();
      m.showAtPosition({ x: r.left, y: r.bottom + 4 }, doc);
    });
  }
  looksPanel(body) {
    const d = this.doc, themes = d.themes ?? {}, names = Object.keys(themes);
    const part = this.themeName() ?? "";
    const base = ["paper", "text", "dim", "line", "tile", "loud", "accent"];
    const seed = () => {
      const o = {};
      for (const n of base) o[n] = this.hexNow(n);
      return o;
    };
    const show = (n) => {
      this.setView({ look: n === (d.theme ?? "") ? void 0 : n });
      this.draw();
    };
    const taken = (n) => !n || n in themes || n === "auto" || n === "Obsidian";
    const ts = this.section(body, "Theme");
    const chips = ts.createDiv({ cls: "vl-chips" });
    const field = (at, value, done) => {
      const i = createEl("input", { cls: "vl-chipin", attr: { type: "text", spellcheck: "false", placeholder: "Theme name" } });
      i.value = value;
      at.replaceWith(i);
      i.focus();
      i.select();
      let over = false;
      const end = (keep) => {
        if (over) return;
        over = true;
        const v = i.value.trim();
        if (!keep || !v || v === value) {
          this.drawLooks(true);
          return;
        }
        if (taken(v)) {
          this.hint(`${v} is taken`, i, false);
          this.drawLooks(true);
          return;
        }
        done(v);
      };
      i.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          end(true);
        }
        if (e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          end(false);
        }
      });
      i.addEventListener("blur", () => end(true));
    };
    const chip = (label2, key) => {
      const b = chips.createEl("button", { cls: "vl-chip" + (part === key ? " is-on" : ""), text: label2 });
      if (key === "") (0, import_obsidian3.setTooltip)(b, LOOK_WORDS.obsidian);
      b.addEventListener("click", () => {
        if (part !== key) show(key);
      });
      return b;
    };
    chip("Obsidian", "");
    for (const n of names) {
      const b = chip(n, n);
      if (part !== n) continue;
      const chev = b.createSpan({ cls: "vl-chipx" });
      (0, import_obsidian3.setIcon)(chev, "chevron-down");
      b.setAttr("aria-label", `${n}: rename, copy or delete`);
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        if (this.themeChips) {
          this.themeChips.hide();
          return;
        }
        const m = this.themeChips = new import_obsidian3.Menu(), doc = b.doc;
        (0, import_obsidian3.setIcon)(chev, "chevron-up");
        b.addClass("is-open");
        m.addItem((i) => i.setTitle("Rename").setIcon("pencil").onClick(() => field(b, n, (to) => {
          this.edit(() => {
            d.themes = Object.fromEntries(Object.entries(themes).map(([k, v]) => [k === n ? to : k, v]));
            if (d.theme === n) d.theme = to;
          });
          if (this.v.look === n) this.setView({ look: to });
          this.draw();
        })));
        m.addItem((i) => i.setTitle("Copy").setIcon("copy").onClick(() => {
          let c = `${n} copy`, k = 2;
          while (c in themes) c = `${n} copy ${k++}`;
          this.edit(() => {
            d.themes = { ...themes, [c]: { ...themes[n] } };
          });
          show(c);
        }));
        m.addItem((i) => i.setTitle("Delete").setIcon("trash-2").onClick(() => {
          this.edit(() => {
            const rest = { ...themes };
            delete rest[n];
            if (Object.keys(rest).length) d.themes = rest;
            else delete d.themes;
            if (d.theme === n || d.theme === "auto" && !hasAuto(d) || !d.themes) delete d.theme;
          }, true, this.store ? "none" : "back");
          this.setView({ look: void 0 });
          this.draw();
        }));
        const out = (ev) => {
          const t = ev.target;
          if (!t?.closest(".menu") && !b.contains(t)) m.hide();
        };
        doc.addEventListener("pointerdown", out, true);
        m.onHide(() => {
          doc.removeEventListener("pointerdown", out, true);
          if (this.themeChips === m) this.themeChips = null;
          if (chev.isConnected) {
            (0, import_obsidian3.setIcon)(chev, "chevron-down");
            b.removeClass("is-open");
          }
        });
        const r = b.getBoundingClientRect();
        m.showAtPosition({ x: r.left, y: r.bottom + 4 }, doc);
      });
    }
    const plus = chips.createEl("button", { cls: "vl-chip is-add", attr: { "aria-label": LOOK_WORDS.fresh } });
    (0, import_obsidian3.setIcon)(plus, "plus");
    plus.addEventListener("click", () => field(plus, "", (n) => {
      this.edit(() => {
        d.themes = { ...themes, [n]: part ? { ...docColours(d, part) } : seed() };
      });
      show(n);
    }));
    if (names.length) {
      const opts = [["", "Obsidian"], ...hasAuto(d) ? [["auto", "Auto (light / dark)"]] : [], ...names.map((n) => [n, n])];
      this.menu(this.frow(ts, "Default"), opts, d.theme && (d.theme === "auto" ? hasAuto(d) : d.theme in themes) ? d.theme : "", (v) => {
        if (v) d.theme = v;
        else delete d.theme;
      }, "Default theme: the one the app opens in (its theme in _doc.json)");
    }
    const cs = this.section(body, "Colours");
    const setNames = Object.keys({ ...BASE_THEME.colors, ...this.host.theme?.colors });
    const all = [.../* @__PURE__ */ new Set([...setNames, ...Object.keys(d.colors ?? {}), ...names.flatMap((n) => Object.keys(themes[n]))])];
    const list = cs.createDiv({ cls: "vl-looklist" + (part ? "" : " is-fixed") });
    for (const n of all) {
      const own = part ? themes[part]?.[n] : void 0, row = list.createDiv({ cls: "vl-lookrow" });
      const b = row.createEl("button", { cls: "vl-lookc", attr: { "aria-label": part ? `${n}: open the picker` : n } });
      const sw = b.createSpan({ cls: "vl-cbar-sw" });
      sw.style.setProperty("--c", colorOf(this.theme, n));
      const nm = b.createSpan({ cls: "vl-lookn" });
      nm.createSpan({ text: n });
      const use = colourUses(this.doc, n).kinds;
      if (use) nm.createSpan({ cls: "vl-lookuse", text: use });
      row.addEventListener("pointerenter", () => this.colourSpot(n));
      row.addEventListener("pointerleave", () => this.colourSpot(null));
      const shared = d.colors?.[n], missing = !!part && !own && !shared;
      const val2 = b.createSpan({ cls: "vl-lookv" + (own ? "" : missing ? " is-missing" : " is-faint"), text: own ?? (!part ? "" : shared ? `${shared} \xB7 every theme` : "not set") });
      if (!part) {
        b.disabled = true;
        continue;
      }
      const put = (v) => {
        var _a;
        const c = v in this.theme.colors ? this.hexNow(v) : v;
        ((_a = d.themes)[part] ?? (_a[part] = {}))[n] = c;
      };
      b.addEventListener("click", () => {
        if (this.picker?.anchor === b) {
          this.closePicker();
          return;
        }
        this.openPicker(b, colorOf(this.theme, n), put, (v) => {
          if (!v) return;
          sw.style.setProperty("--c", v in this.theme.colors ? colorOf(this.theme, v) : v);
          val2.setText(v);
          val2.removeClass("is-faint");
        }, false);
      });
      if (setNames.includes(n)) continue;
      const more = this.btn(row, "more-horizontal", `${n}: rename or delete`, () => {
      });
      more.addClass("vl-lookx");
      this.popMenu(more, (m) => {
        const used = colourUses(d, n);
        m.addItem((i) => i.setTitle("Rename").setIcon("pencil").onClick(() => {
          const nm2 = b.querySelector(".vl-lookn");
          if (!nm2) return;
          const inp = createEl("input", { cls: "vl-lookname", attr: { type: "text", spellcheck: "false", placeholder: "Colour name" } });
          inp.value = n;
          nm2.replaceWith(inp);
          inp.focus();
          inp.select();
          let over = false;
          const end = (keep) => {
            if (over) return;
            over = true;
            const to = inp.value.trim();
            if (!keep || !to || to === n) {
              this.drawLooks(true);
              return;
            }
            if (to in this.theme.colors || all.includes(to) || to === "none") {
              this.hint(`${to} is a colour already`, inp, false);
              this.drawLooks(true);
              return;
            }
            this.edit(() => {
              const re = (o) => {
                if (o && n in o) {
                  o[to] = o[n];
                  delete o[n];
                }
              };
              for (const t of names) re(themes[t]);
              re(d.colors);
              colourUses(d, n, to);
            }, true, "none");
            const ren = (l) => l.map((x) => {
              const b2 = x.startsWith(BACK), o = JSON.parse(b2 ? x.slice(BACK.length) : x);
              colourUses(o, n, to);
              return (b2 ? BACK : "") + JSON.stringify(o);
            });
            this.past = ren(this.past);
            this.future = ren(this.future);
            this.colRenames.push([n, to]);
            this.hint(used.n ? `Renamed on ${used.n} ${used.n === 1 ? "item" : "items"}, ${used.screens} ${used.screens === 1 ? "screen" : "screens"}` : `Renamed to ${to}`);
          };
          inp.addEventListener("click", (e) => e.stopPropagation());
          inp.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              end(true);
            }
            if (e.key === "Escape") {
              e.preventDefault();
              e.stopPropagation();
              end(false);
            }
          });
          inp.addEventListener("blur", () => end(true));
        }));
        m.addItem((i) => i.setTitle(used.n ? `Delete (used by ${used.n} on ${used.screens} ${used.screens === 1 ? "screen" : "screens"})` : "Delete").setIcon("trash-2").onClick(() => {
          this.edit(() => {
            for (const t of names) delete themes[t][n];
            if (d.colors) {
              delete d.colors[n];
              if (!Object.keys(d.colors).length) delete d.colors;
            }
          }, true, this.store ? "none" : "back");
          if (used.n) this.hint(`${n} deleted: ${used.n} ${used.n === 1 ? "item uses" : "items use"} it still (${this.store ? "Reset" : "Ctrl+Z"} brings it back)`);
        }));
      });
    }
    if (!part) {
      cs.createDiv({ cls: "vl-lookhint is-under", text: "Set in Settings \u2192 Vellum \u2192 Screen colours. Add a theme (+) for colours of this app's own." });
      return;
    }
    const add = cs.createDiv({ cls: "vl-lookadd" });
    const ai = add.createEl("input", { cls: "vl-lookname", attr: { type: "text", spellcheck: "false", placeholder: "A new colour name" } });
    const ab = add.createEl("button", { text: "Add colour" });
    const doAdd = () => {
      const n = ai.value.trim();
      if (!n || n in this.theme.colors) {
        ai.focus();
        if (n) this.hint(`${n} is a colour already`, ai, false);
        return;
      }
      this.edit(() => {
        for (const t of names) themes[t][n] = "#888888";
      });
    };
    ab.addEventListener("click", doAdd);
    ai.addEventListener("keydown", (e) => {
      if (e.key === "Enter") doAdd();
    });
  }
  drawApps(box) {
    const dir = this.store?.dir, apps = this.apps();
    if (dir === void 0 || apps.length < 2) return;
    const r = box.createDiv({ cls: "vl-apps" });
    r.createSpan({ cls: "vl-sech", text: "App" });
    const m = r.createEl("select", { cls: "dropdown vl-menu2", attr: { "aria-label": "Switch to another app's screens" } });
    for (const a of apps) m.createEl("option", { value: a, text: a.split("/").pop() || a, attr: { title: a } });
    m.value = dir;
    m.addEventListener("change", () => {
      void this.switchApp(m.value);
    });
  }
  // another app in its own window (a computer), beside this one; already open: its window is raised
  async appWindow(dir) {
    if (import_obsidian3.Platform.isMobile) {
      await this.switchApp(dir);
      return;
    }
    ref?.host().onFolder?.(dir);
    (await folderEditor(dir))?.openWs();
  }
  // the editor in this window (or over the phone's screen) moves to another app's folder; this one keeps its state in
  // memory (and its unsaved edits on the device) for when it comes back. Already open in another window: that one is raised
  async switchApp(dir) {
    if (!this.store || dir === this.store.dir) return;
    ref?.host().onFolder?.(dir);
    const to = await folderEditor(dir);
    if (!to) return;
    const key = this.draftKey(), w = windows.get(key), nk = to.draftKey();
    if (import_obsidian3.Platform.isMobile || !w || !this.root || !w.contentEl.contains(this.root) || windows.has(nk)) {
      if (import_obsidian3.Platform.isMobile) this.unmount();
      to.openWs();
      return;
    }
    windows.delete(key);
    this.end();
    this.root.remove();
    this.root = null;
    this.panel = null;
    this.drawCard();
    await w.leaf.setViewState({ type: VIEW, active: true, state: { key: nk } });
  }
  // the device's own window is open (over the stage, beside its button)
  drawRail() {
    const r = this.rail;
    if (!r?.isConnected) return;
    this.unpeek();
    r.empty();
    r.toggleClass("is-on", this.v.rail);
    if (!this.v.rail) return;
    if (!import_obsidian3.Platform.isMobile) {
      r.style.width = `${Number(getLocal("vellum:railW")) || 248}px`;
      const g = r.createDiv({ cls: "vl-rgrip" });
      g.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        g.setPointerCapture(e.pointerId);
        g.addClass("is-on");
        const x0 = e.clientX, w0 = r.offsetWidth;
        const tw0 = this.picW(w0);
        const mv = (m) => {
          const w = Math.min(560, Math.max(180, w0 + m.clientX - x0));
          r.style.width = `${w}px`;
          r.style.setProperty("--vl-pz", String(this.picW(w) / tw0));
        };
        const up = () => {
          g.removeEventListener("pointermove", mv);
          g.removeEventListener("pointerup", up);
          g.removeClass("is-on");
          try {
            setLocal("vellum:railW", String(r.offsetWidth));
          } catch {
          }
          r.style.removeProperty("--vl-pz");
          this.drawPages();
        };
        g.addEventListener("pointermove", mv);
        g.addEventListener("pointerup", up);
      });
    }
    const box = r.createDiv({ cls: "vl-railbox" });
    box.addEventListener("scroll", () => {
      this.railTop = box.scrollTop;
      this.unpeek();
    }, { passive: true });
    box.addEventListener("mouseleave", () => this.unpeek());
    const pics = getLocal("vellum:pics") === "1";
    if (import_obsidian3.Platform.isMobile) this.drawApps(box);
    const hd = box.createDiv({ cls: "vl-railhead" });
    hd.createDiv({ cls: "vl-sech", text: `Screens \xB7 ${this.doc.pages.length}` });
    const peeks = getLocal("vellum:peek") !== "0";
    const hb = this.btn(hd, peeks ? "monitor" : "monitor-off", peeks ? "Preview on hover: on (turn off)" : "Preview on hover: off (turn on)", () => {
      try {
        setLocal("vellum:peek", peeks ? "0" : "1");
      } catch {
      }
      this.unpeek();
      this.drawRail();
    });
    hb.toggleClass("is-on", peeks);
    hb.setAttr("data-tooltip-position", "bottom");
    const pb = this.btn(hd, "image", pics ? "Hide the pictures" : "Show a picture of each screen", () => {
      try {
        setLocal("vellum:pics", pics ? "0" : "1");
      } catch {
      }
      this.drawRail();
    });
    pb.toggleClass("is-on", pics);
    pb.setAttr("data-tooltip-position", "bottom");
    const list = box.createDiv({ cls: "vl-plist" });
    const pages = this.doc.pages, cur = this.current(), seen = /* @__PURE__ */ new Set(), fold = this.folds();
    const row = (p, depth) => {
      if (seen.has(p.id)) return;
      seen.add(p.id);
      const kids = childrenOf(pages, p.id).filter((c) => !seen.has(c.id));
      if (p.link && depth) {
        const ed = list.createDiv({ cls: "vl-pedge" });
        const gi = ed.createDiv({ cls: "vl-pind" });
        for (let i = 0; i < depth; i++) gi.createSpan({ cls: "vl-pguide" });
        (0, import_obsidian3.setIcon)(ed.createSpan({ cls: "vl-pedgei" }), "corner-down-right");
        ed.createSpan({ cls: "vl-pedget", text: p.link });
      }
      const w = list.createDiv({ cls: "vl-prow" + (p.id === cur?.id ? " is-on" : "") + (p.mock ? " is-mock" : "") + (this.changed(p) ? " is-changed" : "") });
      const ind = w.createDiv({ cls: "vl-pind" });
      for (let i = 0; i < depth; i++) ind.createSpan({ cls: "vl-pguide" });
      if (kids.length) {
        const ch = w.createEl("button", { cls: "vl-pchev", attr: { "aria-label": fold.has(p.id) ? "Unfold" : "Fold" } });
        (0, import_obsidian3.setIcon)(ch, fold.has(p.id) ? "chevron-right" : "chevron-down");
        ch.addEventListener("click", (e) => {
          e.stopPropagation();
          if (fold.has(p.id)) fold.delete(p.id);
          else fold.add(p.id);
          this.keepFolds(fold);
          this.drawRail();
        });
      } else w.createSpan({ cls: "vl-pchev is-leaf" });
      if (pics) w.appendChild(this.thumb(p));
      if (peeks) this.peekOn(w, p);
      const t = w.createDiv({ cls: "vl-ptext" });
      const pn = t.createDiv({ cls: "vl-pn", text: p.name + (p.mock ? " \xB7 mock" : "") });
      if (this.changed(p)) pn.createSpan({ cls: "vl-chtag", text: "changed" });
      if (this.edited(p)) pn.createSpan({ cls: "vl-chtag is-edited", text: "not built" });
      if (p.link && !depth) t.createDiv({ cls: "vl-pl", text: p.link });
      w.addEventListener("click", () => this.openPage(p));
      const add = this.btn(w, "plus", `Add a screen opened from ${p.name}`, () => this.addPage(p));
      add.addClass("vl-padd");
      add.addEventListener("click", (e) => e.stopPropagation());
      if (!fold.has(p.id)) for (const c of kids) row(c, depth + 1);
      else for (const c of subtreeOf(pages, p.id)) if (c !== p.id) seen.add(c);
    };
    for (const p of childrenOf(pages)) row(p, 0);
    for (const p of pages) row(p, 0);
    const na = box.createEl("button", { cls: "vl-act vl-newp" });
    (0, import_obsidian3.setIcon)(na.createSpan(), "plus");
    na.appendText("New Screen");
    na.addEventListener("click", () => this.addPage());
    if (this.v.map || this.v.show) {
      box.scrollTop = this.railTop;
      return;
    }
    const devc = deviceOf(this.doc.device);
    const foot = (import_obsidian3.Platform.isMobile ? box : r).createDiv({ cls: "vl-rfoot" });
    foot.createDiv({ cls: "vl-sech", text: "Device" });
    const db = foot.createEl("button", { cls: "vl-devbtn" + (this.devOpen ? " is-on" : ""), attr: { "aria-label": this.devOpen ? "Close the device (Esc)" : "Device: its size, corner, safe areas and status bar" } });
    (0, import_obsidian3.setIcon)(db.createSpan({ cls: "vl-devi" }), devc.kind === "window" || devc.kind === "web" ? "monitor" : devc.kind === "tablet" ? "tablet" : "smartphone");
    const dt = db.createSpan({ cls: "vl-devt" });
    dt.createSpan({ cls: "vl-devn", text: devc.name });
    dt.createSpan({ cls: "vl-devk", text: KINDS.find((x) => x[0] === devc.kind)?.[1] ?? "" });
    (0, import_obsidian3.setIcon)(db.createSpan({ cls: "vl-chev" }), "chevron-right");
    db.addEventListener("click", () => this.openDevice(!this.devOpen));
    box.scrollTop = this.railTop;
  }
  openDevice(on) {
    this.devOpen = on;
    if (on && this.lookOpen) {
      this.lookOpen = false;
      this.drawLooks();
    }
    this.drawDevice(on);
    this.drawRail();
  }
  drawDevice(focus = false) {
    const R = this.root, keep = this.devWin?.querySelector(".vl-devwinb")?.scrollTop ?? 0;
    const had = !!this.devWin && this.devWin.contains(R?.doc.activeElement ?? null);
    this.devWin?.remove();
    this.devWin = null;
    this.devOff?.();
    this.devOff = null;
    const p = this.current();
    if (this.v.map || this.v.show) this.devOpen = false;
    if (!R?.isConnected || !this.devOpen || !p) return;
    const w = this.devWin = R.createDiv({ cls: "vl-devwin" + (import_obsidian3.Platform.isMobile ? " is-sheet" : ""), attr: { tabindex: "-1", role: "dialog", "aria-label": "Device" } });
    const head = w.createDiv({ cls: "vl-devwinh" });
    head.createSpan({ text: "Device" });
    head.createSpan({ cls: "vl-devwinsub", text: "every screen of this app" });
    this.btn(head, "x", "Close (Esc)", () => this.openDevice(false)).addClass("vl-close");
    const body = w.createDiv({ cls: "vl-devwinb" });
    this.devicePanel(body, p);
    body.scrollTop = keep;
    const btn = this.rail?.querySelector(".vl-devbtn");
    if (!import_obsidian3.Platform.isMobile && btn) {
      const rr = R.getBoundingClientRect(), br = btn.getBoundingClientRect(), rl = this.rail.getBoundingClientRect();
      w.style.left = `${rl.right - rr.left + 8}px`;
      w.style.bottom = `${Math.max(8, rr.bottom - br.bottom)}px`;
      w.style.maxHeight = `${Math.max(240, br.bottom - rr.top - 56)}px`;
      const at = this.devAt;
      if (at) {
        Object.assign(w.style, { left: `${at.x}px`, top: `${at.y}px`, bottom: "auto", maxHeight: `${Math.max(240, rr.height - at.y - 8)}px` });
      }
      head.addClass("is-grab");
      head.addEventListener("pointerdown", (e) => {
        if (e.button !== 0 || e.target.closest("button")) return;
        e.preventDefault();
        head.setPointerCapture(e.pointerId);
        const r0 = w.getBoundingClientRect(), x0 = e.clientX - r0.left, y0 = e.clientY - r0.top;
        const mv = (m) => {
          const x = Math.min(rr.width - 60, Math.max(-r0.width + 60, m.clientX - rr.left - x0)), y = Math.min(rr.height - 40, Math.max(0, m.clientY - rr.top - y0));
          this.devAt = { x, y };
          Object.assign(w.style, { left: `${x}px`, top: `${y}px`, bottom: "auto", maxHeight: `${Math.max(240, rr.height - y - 8)}px` });
        };
        const up = () => {
          head.removeEventListener("pointermove", mv);
          head.removeEventListener("pointerup", up);
          head.removeEventListener("pointercancel", up);
        };
        head.addEventListener("pointermove", mv);
        head.addEventListener("pointerup", up);
        head.addEventListener("pointercancel", up);
      });
    }
    const doc = R.doc;
    const outside = (e) => {
      const t = e.target;
      if (!t || w.contains(t) || t.closest(".vl-devbtn, .vl-menu") || this.picker?.el.contains(t)) return;
      this.devOpen = false;
      this.drawDevice();
      this.rail?.querySelector(".vl-devbtn")?.removeClass("is-on");
    };
    doc.addEventListener("pointerdown", outside, true);
    this.devOff = () => doc.removeEventListener("pointerdown", outside, true);
    w.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !R.querySelector(".vl-menu")) {
        e.preventDefault();
        e.stopPropagation();
        this.openDevice(false);
      }
    });
    if (focus || had || !R.contains(R.doc.activeElement) || R.doc.activeElement === R.doc.body) w.focus({ preventScroll: true });
  }
  devicePanel(body, p) {
    const devc = deviceOf(this.doc.device);
    const sec = this.section(body, "Size");
    const dev = sec.createEl("button", { cls: "vl-dev" });
    dev.createSpan({ text: devc.name });
    (0, import_obsidian3.setIcon)(dev.createSpan({ cls: "vl-chev" }), "chevron-down");
    dev.addEventListener("click", () => {
      const R = this.root;
      const open = R.querySelector(".vl-menu");
      if (open) {
        open.remove();
        return;
      }
      const m = R.createDiv({ cls: "vl-menu vl-devmenu" });
      const rr = R.getBoundingClientRect(), dr = dev.getBoundingClientRect();
      m.style.left = `${Math.max(8, Math.min(dr.left, rr.right - 280) - rr.left)}px`;
      m.style.top = `${dr.bottom - rr.top + 4}px`;
      m.style.maxHeight = `${Math.max(200, rr.bottom - dr.bottom - 16)}px`;
      let brand = "";
      for (const d of DEVICES) {
        if (d.brand !== brand) {
          brand = d.brand;
          m.createDiv({ cls: "vl-menuh", text: brand });
        }
        const it = m.createEl("button", { cls: "vl-menui" + (d.id === devc.id ? " is-on" : "") });
        it.createSpan({ text: d.name });
        it.createSpan({ cls: "vl-devsz", text: `${d.w}\xD7${d.h} \xB7 ${d.cut === "none" ? "home button" : d.cut}` });
        it.addEventListener("click", () => {
          m.remove();
          if (d.id !== this.doc.device) this.edit(() => {
            this.doc.device = d.id;
          });
        });
      }
      m.createDiv({ cls: "vl-menuh", text: "Custom" });
      const cu = m.createDiv({ cls: "vl-custom" });
      const wi = cu.createEl("input", { attr: { type: "number", min: "240", max: "2560", placeholder: "W", value: devc.brand === "Custom" ? String(devc.w) : "" } });
      cu.createSpan({ text: "\xD7" });
      const hi = cu.createEl("input", { attr: { type: "number", min: "240", max: "2560", placeholder: "H", value: devc.brand === "Custom" ? String(devc.h) : "" } });
      const ki = cu.createEl("select", { cls: "dropdown vl-kindsel", attr: { "aria-label": "What it is" } });
      for (const [v, name] of KINDS) ki.createEl("option", { value: v, text: name });
      ki.value = devc.brand === "Custom" ? devc.kind : "phone";
      const ok = cu.createEl("button", { cls: "vl-act", text: "Use" });
      ok.addEventListener("click", () => {
        const w = Math.round(Number(wi.value)), h = Math.round(Number(hi.value));
        if (!(w >= 240 && w <= 2560 && h >= 240 && h <= 2560)) {
          new import_obsidian3.Notice("Vellum: a width and a height of 240\u20132560 points");
          return;
        }
        m.remove();
        this.edit(() => {
          this.toDevice(customDevice(w, h, ki.value));
        });
      });
      const off2 = (e) => {
        if (!m.isConnected) return R.doc.removeEventListener("pointerdown", off2, true);
        if (!m.contains(e.target) && !dev.contains(e.target)) {
          m.remove();
          R.doc.removeEventListener("pointerdown", off2, true);
        }
      };
      window.setTimeout(() => R.doc.addEventListener("pointerdown", off2, true));
    });
    if (devc.brand === "Custom") {
      sec.createDiv({ cls: "vl-frameinfo", text: "What it is" });
      const ic = { phone: "smartphone", tablet: "tablet", window: "app-window", web: "globe" };
      this.seg(sec, KINDS.map(([v, n]) => [v, n, ic[v]]), devc.kind, (v) => this.toDevice(customDevice(devc.w, devc.h, v))).addClass("is-stack");
    }
    this.deviceFrame(body, p);
  }
  // the doc on another device: a corner, safe areas or a bar set to what the new device has anyway are let go
  toDevice(d) {
    this.doc.device = d.id;
    if (this.doc.radius === d.radius) delete this.doc.radius;
    for (const [key, side] of [["safe", false], ["safeLand", true]]) {
      const o = this.doc[key];
      if (!o) continue;
      const own = screenOf(d, side).safe;
      for (const k of ["top", "bottom", "left", "right"]) if (o[k] === own[k]) delete o[k];
      if (!Object.keys(o).length) delete this.doc[key];
    }
    if (this.doc.bar?.style === barOf(d) || this.doc.bar?.style && d.kind !== "phone" && d.kind !== "tablet") {
      const b = { ...this.doc.bar };
      delete b.style;
      if (Object.keys(b).length) this.doc.bar = b;
      else delete this.doc.bar;
    }
  }
  // the device's frame for every screen, in the device's panel: the corner and the safe areas on one small outline of the
  // screen (a number on each side, one at the corner), and the status bar for a phone or a tablet. A value set away from
  // the device's own turns accent with a ↺ beside it; the ↺ keeps its room, so nothing moves when a value changes
  deviceFrame(foot, p) {
    const dv = deviceOf(p.device ?? this.doc.device), ownR = dv.radius, bar = this.doc.bar ?? {}, defBar = barOf(dv), bs = bar.style ?? defBar;
    const phoneish = dv.kind === "phone" || dv.kind === "tablet";
    const own = screenOf(dv, this.land).safe, key = this.land ? "safeLand" : "safe";
    const fb = this.section(foot, "Corner, bar, safe areas");
    fb.createDiv({ cls: "vl-frameinfo", text: this.land ? "Landscape" : "Portrait" });
    const { W, H } = screenOf(dv, this.land), k = Math.min(200 / W, 96 / H);
    const pic = fb.createDiv({ cls: "vl-fopic" });
    const scr = pic.createDiv({ cls: "vl-fos" });
    Object.assign(scr.style, { width: `${Math.round(W * k)}px`, height: `${Math.round(H * k)}px` });
    const shade = {};
    for (const s of ["top", "bottom", "left", "right"]) shade[s] = scr.createDiv({ cls: `vl-fosafe is-${s}` });
    const paint = () => {
      const c = this.screen(p).safe;
      scr.style.borderRadius = `${Math.round((this.doc.radius ?? ownR) * k)}px`;
      for (const s of ["top", "bottom"]) shade[s].style.height = `${Math.round(c[s] * k)}px`;
      for (const s of ["left", "right"]) shade[s].style.width = `${Math.round(c[s] * k)}px`;
    };
    paint();
    const lit = (side) => {
      for (const [s, el] of Object.entries(shade)) el.toggleClass("is-lit", side === "all" || side === s);
      scr.toggleClass("is-lit", side === "corner");
      const w = this.wall;
      if (!w || side === "corner") return;
      if (side === void 0) delete w.dataset.safe;
      else w.dataset.safe = side;
    };
    scr.addEventListener("mouseenter", () => lit("all"));
    scr.addEventListener("mouseleave", () => lit());
    const nums = fb.createDiv({ cls: "vl-nums vl-fonums" });
    const tile = (name, get, set, ownV, max, side) => {
      let n = null;
      const mark = () => n?.toggleClass("is-changed", get() !== ownV);
      n = this.num(nums, name, get, (v) => {
        set(v);
        mark();
        paint();
      }, { min: 0, max });
      const back = n.createEl("button", { cls: "vl-foback", attr: { "aria-label": `Back to the device's own: ${ownV} pt` } });
      (0, import_obsidian3.setIcon)(back, "rotate-ccw");
      back.addEventListener("pointerdown", (e) => e.stopPropagation());
      back.addEventListener("click", (e) => {
        e.stopPropagation();
        this.edit(() => set(ownV));
      });
      mark();
      n.addEventListener("mouseenter", () => lit(side));
      n.addEventListener("mouseleave", () => lit());
    };
    tile("Corner", () => this.doc.radius ?? ownR, (v) => {
      if (v === ownR) delete this.doc.radius;
      else this.doc.radius = v;
    }, ownR, 200, "corner");
    for (const [s, name] of [["top", "Top"], ["bottom", "Bottom"], ["left", "Left"], ["right", "Right"]]) {
      tile(name, () => this.screen(p).safe[s], (v) => {
        const o = { ...this.doc[key] };
        if (v === own[s]) delete o[s];
        else o[s] = v;
        if (Object.keys(o).length) this.doc[key] = o;
        else delete this.doc[key];
      }, own[s], 400, s);
    }
    if (!phoneish) return;
    const setBar = (k2, v) => {
      const o = { ...this.doc.bar };
      if (v && v !== "none") o[k2] = v;
      else delete o[k2];
      if (Object.keys(o).length) this.doc.bar = o;
      else delete this.doc.bar;
    };
    fb.createDiv({ cls: "vl-frameinfo", text: "Status bar" });
    this.seg(fb, [["ios", "iOS", "apple"], ["android", "Android", "bot"], ["none", "None", "ban"]], bs, (v) => {
      const o = { ...this.doc.bar };
      if (v === defBar) delete o.style;
      else o.style = v;
      if (Object.keys(o).length) this.doc.bar = o;
      else delete this.doc.bar;
    }).addClass("is-stack");
    if (bs === "android") {
      this.text(this.frow(fb, "Clock"), () => bar.time ?? "12:00", (v) => setBar("time", v.trim() && v.trim() !== "12:00" ? v.trim() : void 0), { title: "The time on the bar" });
      fb.createDiv({ cls: "vl-frameinfo", text: "Bar colour" });
      this.colors(fb, bar.fill, (v) => setBar("fill", v), true);
      fb.createDiv({ cls: "vl-frameinfo", text: "Clock and icons" });
      this.colors(fb, bar.ink, (v) => setBar("ink", v), true);
    }
  }
  // a large look at a screen without opening it: the pointer resting on its row (computer), a long press (phone)
  peekOn(row, p) {
    let t = 0;
    if (!import_obsidian3.Platform.isMobile) {
      row.addEventListener("mouseenter", () => this.peek(p, row));
      row.addEventListener("mouseleave", () => this.unpeek());
      row.addEventListener("pointerdown", () => this.unpeek());
      return;
    }
    let shown = false;
    row.addEventListener("pointerdown", () => {
      shown = false;
      t = window.setTimeout(() => {
        shown = true;
        this.peek(p, row);
      }, 450);
    });
    const off2 = () => {
      window.clearTimeout(t);
      if (shown) window.setTimeout(() => this.unpeek(), 0);
    };
    row.addEventListener("pointerup", off2);
    row.addEventListener("pointercancel", off2);
    row.addEventListener("pointerleave", off2);
    row.addEventListener("click", (e) => {
      if (shown) {
        e.stopImmediatePropagation();
        e.preventDefault();
        shown = false;
      }
    }, true);
    row.addEventListener("contextmenu", (e) => e.preventDefault());
  }
  peek(p, row, beside) {
    const R = this.root;
    if (!R?.isConnected) return;
    this.unpeek();
    const W = import_obsidian3.Platform.isMobile ? Math.min(300, R.clientWidth * 0.72) : 240;
    const box = R.createDiv({ cls: "vl-peek" });
    box.createDiv({ cls: "vl-peekname", text: p.name });
    box.appendChild(this.pic(p, W));
    const rr = R.getBoundingClientRect(), wr = row.getBoundingClientRect(), br = this.rail.getBoundingClientRect();
    if (import_obsidian3.Platform.isMobile) {
      box.style.left = `${(rr.width - W) / 2 - 8}px`;
      box.style.top = `${Math.max(56, (rr.height - box.offsetHeight) / 2)}px`;
    } else {
      box.style.left = `${beside ? Math.max(8, beside.getBoundingClientRect().left - rr.left - box.offsetWidth - 10) : br.right - rr.left + 10}px`;
      box.style.top = `${Math.max(8, Math.min(rr.height - box.offsetHeight - 8, wr.top - rr.top - 40))}px`;
    }
  }
  unpeek() {
    this.root?.querySelectorAll(".vl-peek").forEach((e) => e.remove());
  }
  // a screen drawn small, as it looks (no frames)
  pic(p, TW) {
    const d = framed(deviceOf(p.device ?? this.doc.device), this.doc.radius), sc = screenOf(d, this.land), k = TW / sc.W;
    const el = createDiv({ cls: "vl-pthumb" });
    el.style.width = `${TW}px`;
    el.style.height = `${Math.round(sc.H * k)}px`;
    el.style.borderRadius = `${Math.max(3, d.radius * k)}px`;
    const scr = el.createDiv({ cls: "vl-screen is-show" });
    Object.assign(scr.style, { width: `${sc.W}px`, height: `${sc.H}px`, transform: `scale(${k})` });
    const bg = bgOf(this.doc.pages, p);
    if (bg) scr.style.background = colorOf(this.theme, bg);
    const keep = this.sel;
    this.sel = null;
    for (const b of this.onScreen(p, drawnBlocks(this.doc.pages, p, this.land))) this.drawBlock(scr, p, b, true);
    this.sel = keep;
    return el;
  }
  // the tree's pictures are as big as its width allows: 22 px at the narrowest, up to 180 px
  picW(railW) {
    return Math.round(Math.min(180, Math.max(22, (railW - 190) * 0.9)));
  }
  // folded branches of the tree, kept on the device per doc
  folds() {
    try {
      return new Set(JSON.parse(getLocal(`vellum:fold:${this.draftKey()}`) ?? "[]"));
    } catch {
      return /* @__PURE__ */ new Set();
    }
  }
  keepFolds(f) {
    try {
      setLocal(`vellum:fold:${this.draftKey()}`, JSON.stringify([...f]));
    } catch {
    }
  }
  thumb(p) {
    const tw = this.picW(this.rail?.offsetWidth || Number(getLocal("vellum:railW")) || 248);
    const sig = JSON.stringify(p) + JSON.stringify(drawnBlocks(this.doc.pages, p, this.land)) + bgOf(this.doc.pages, p) + this.doc.device + tw + this.land, hit = this.thumbs.get(p.id);
    if (hit && hit.sig === sig) return hit.el;
    const el = this.pic(p, tw);
    this.thumbs.set(p.id, { sig, el });
    return el;
  }
  // the map in the note's card: every page as a small screen; main pages along the top, each page's sub pages under it,
  // joined by lines (with how you get there); a click opens the editor on that page
  // TW: a screen's width in the map; pick: what a click does (the card: open the editor there); returns the slots across
  // the tree is built once; lay(TW) sizes and places it for a thumbnail width (the wheel zoom calls it again)
  // lazy: the thumbnails are left empty, for fillMap to draw a few at a time (the stage's Map); otherwise all at once
  drawMap(m, TW = 76, pick = (p) => this.openWs(p.id), lazy = false) {
    m.empty();
    if (!this.doc.pages.length) {
      m.createDiv({ cls: "vl-empty", text: "No screens yet: open the editor to add one." });
      return { slots: 0, rows: 0, lay: () => {
      }, size: () => ({ x: 0, w: 0, h: 0 }), thumbs: [] };
    }
    const pages = this.doc.pages, cur = this.root?.isConnected ? this.current() : void 0;
    const GAP = 80, LABEL = 46;
    const devs = new Map(pages.map((p) => {
      const d = framed(deviceOf(p.device ?? this.doc.device), this.doc.radius);
      return [p.id, { d, sc: screenOf(d, this.land) }];
    }));
    const dims = (p, TW2) => {
      const { d, sc } = devs.get(p.id), k = TW2 / Math.max(sc.W, d.w);
      return { k, w: sc.W * k, h: sc.H * k, d, sc };
    };
    const pos = /* @__PURE__ */ new Map();
    let depthMax = 0;
    const place2 = (p, depth, x0, seen2) => {
      if (seen2.has(p.id)) return 0;
      seen2.add(p.id);
      depthMax = Math.max(depthMax, depth);
      const kids = childrenOf(pages, p.id);
      let x2 = x0;
      for (const c of kids) x2 += place2(c, depth + 1, x2, seen2);
      const w = Math.max(1, x2 - x0);
      pos.set(p.id, { x: x0 + (w - 1) / 2, y: depth });
      return w;
    };
    const trees = [];
    let x = 0;
    const seen = /* @__PURE__ */ new Set();
    const tree = (r) => {
      const before = new Set(seen), d0 = depthMax;
      depthMax = 0;
      const n = place2(r, 0, x, seen);
      if (n) trees.push({ x0: x, n, rows: depthMax + 1, ids: new Set([...seen].filter((id) => !before.has(id))) });
      depthMax = Math.max(d0, depthMax);
      x += n;
    };
    for (const r of childrenOf(pages)) tree(r);
    for (const p of pages) if (!pos.has(p.id)) tree(p);
    const sizer = m.createDiv({ cls: "vl-mapsizer" }), box = sizer.createDiv({ cls: "vl-mapbox" });
    const NS = "http://www.w3.org/2000/svg";
    const svg = m.doc.createElementNS(NS, "svg");
    svg.setAttribute("class", "vl-maplines");
    box.appendChild(svg);
    const links = [];
    for (const p of pages) {
      const par = pages.find((q) => q.id === p.parent);
      if (!par || !pos.has(par.id)) continue;
      const path = m.doc.createElementNS(NS, "path");
      svg.appendChild(path);
      links.push({ par, p, path, label: p.link ? box.createDiv({ cls: "vl-maplink" + (this.changed(p) || this.edited(p) || p.mock ? " is-tagged" : ""), text: p.link, attr: { "data-page": p.id } }) : void 0 });
    }
    const thumbs = [];
    for (const p of pages) {
      const { sc } = devs.get(p.id);
      const t = box.createDiv({ cls: "vl-thumb" + (p.mock ? " is-mock" : "") + (this.changed(p) ? " is-changed" : "") + (this.edited(p) ? " is-edited" : "") + (p.parent ? "" : " is-main") });
      const ph = t.createDiv({ cls: "vl-tphone" });
      const scr = ph.createDiv({ cls: "vl-screen is-show", attr: { "data-page": p.id } });
      Object.assign(scr.style, { width: `${sc.W}px`, height: `${sc.H}px` });
      t.createDiv({ cls: "vl-tname", text: p.name });
      if (this.changed(p) || this.edited(p) || p.mock) {
        const tg = t.createDiv({ cls: "vl-ttags" });
        if (this.changed(p)) tg.createDiv({ cls: "vl-ttag is-changed", text: "From the agent" });
        if (this.edited(p)) tg.createDiv({ cls: "vl-ttag is-edited", text: "Not built" });
        if (p.mock) tg.createDiv({ cls: "vl-ttag", text: "Mock" });
      }
      t.addEventListener("click", () => pick(p));
      if (p.id === cur?.id) t.addClass("is-on");
      const th = { id: p.id, t, ph, scr };
      if (!lazy) this.fillThumb(th);
      thumbs.push(th);
    }
    const REF = 144, TINY = 6.5, NAMEMAX = 1.6;
    const natural = (TW2) => {
      const slotW2 = TW2 + GAP, rowH2 = Math.max(...pages.map((p) => dims(p, TW2).h)) + LABEL + GAP;
      return { slotW: slotW2, rowH: rowH2, W: x * slotW2, H: (depthMax + 1) * rowH2 - GAP + 4 };
    };
    const size2 = (TW0, id) => {
      const k = TW0 / REF, n = natural(REF), t = id ? trees.find((r) => r.ids.has(id)) : void 0;
      if (!t) return { x: 0, w: n.W * k, h: n.H * k };
      return { x: t.x0 * n.slotW * k, w: t.n * n.slotW * k, h: (t.rows * n.rowH - GAP + 4) * k };
    };
    const { slotW, rowH, W, H } = natural(REF);
    box.style.width = `${W}px`;
    box.style.height = `${H}px`;
    svg.setAttribute("width", String(W));
    svg.setAttribute("height", String(H));
    const at = (p) => {
      const q = pos.get(p.id);
      return { cx: q.x * slotW + slotW / 2, top: q.y * rowH, h: dims(p, REF).h };
    };
    for (const { p, label: label2 } of links) {
      const b = at(p);
      if (label2) {
        label2.style.left = `${b.cx}px`;
        label2.style.maxWidth = `${slotW}px`;
        label2.style.top = `${b.top}px`;
      }
    }
    thumbs.forEach(({ t, ph, scr }, i) => {
      const p = pages[i], q = pos.get(p.id), d = dims(p, REF);
      t.style.left = `${q.x * slotW + (slotW - d.w) / 2}px`;
      t.style.top = `${q.y * rowH}px`;
      t.style.width = `${d.w}px`;
      ph.style.height = `${d.h}px`;
      ph.style.borderRadius = `${d.d.radius * d.k}px`;
      const rc = `${d.d.radius * d.k}px`;
      for (const g of Array.from(t.children)) if (g.hasClass("vl-ttags")) g.style.right = rc;
      scr.style.transform = `scale(${d.k})`;
      scr.style.setProperty("--vl-iz", String(1 / d.k));
    });
    box.style.setProperty("--vl-ls", String(editCfg.labelSize));
    let zoomT = 0;
    const names = new Map(thumbs.map((th) => [th.id, th.t.querySelector(".vl-tname")]));
    const lay = (TW0) => {
      const k = TW0 / REF;
      box.addClass("is-zooming");
      box.win.clearTimeout(zoomT);
      zoomT = box.win.setTimeout(() => box.removeClass("is-zooming"), 200);
      box.style.transform = `scale(${k})`;
      box.style.setProperty("--vl-mk", String(1 / Math.max(1, k)));
      box.style.setProperty("--vl-nk", String(Math.min(1, NAMEMAX / k)));
      sizer.style.width = `${W * k}px`;
      sizer.style.height = `${H * k}px`;
      sizer.style.marginTop = `${Math.max(0, editCfg.labelSize * 1.5 + 4 * Math.min(k, NAMEMAX) + 6 - 32)}px`;
      box.toggleClass("is-tiny", 11 * k < TINY);
      const nk = Math.min(1, NAMEMAX / k);
      for (const { par, p, path } of links) {
        const a = at(par), b = at(p), nm = names.get(par.id);
        const y0 = a.top + a.h + (9 + (nm?.offsetHeight || 30) + 6) * nk, midY = y0 + 8 * nk;
        path.setAttribute("d", `M${a.cx} ${y0} V${midY} H${b.cx} V${b.top - 2}`);
      }
    };
    lay(TW);
    return { slots: x, rows: depthMax + 1, lay, size: size2, thumbs };
  }
  // a thumbnail drawn as its screen is now (no frames, no choice); skipped when it already shows that. True if drawn
  fillThumb(th) {
    const pages = this.doc.pages, p = pages.find((q) => q.id === th.id);
    if (!p) return false;
    const bg = bgOf(pages, p), list = this.onScreen(p, drawnBlocks(pages, p, this.land)), key = JSON.stringify([bg, list]);
    if (th.key === key) return false;
    th.scr.empty();
    th.key = key;
    th.scr.style.background = bg ? colorOf(this.theme, bg) : "";
    th.ph.style.background = th.scr.style.background;
    const keep = this.sel;
    this.sel = null;
    for (const b of list) this.drawBlock(th.scr, p, b, true);
    this.sel = keep;
    return true;
  }
  dropMap() {
    if (this.mapCache) this.mapPrev = this.mapCache;
    this.mapCache = null;
  }
  // an arrow in the Map: ← / → the screen beside it in its row (across branches), ↑ the one it opens from, ↓ the first
  // it opens. Chosen, not opened; the view follows it: in the middle, as the Fit button puts it (Full: fitted to its
  // tree first)
  mapStep(cur, key) {
    const pages = this.doc.pages, depth = /* @__PURE__ */ new Map(), order2 = [];
    const walk = (p, d) => {
      if (depth.has(p.id)) return;
      depth.set(p.id, d);
      order2.push(p);
      for (const c of childrenOf(pages, p.id)) walk(c, d + 1);
    };
    for (const r of childrenOf(pages)) walk(r, 0);
    for (const p of pages) walk(p, 0);
    let to;
    if (key === "ArrowUp") to = pages.find((q) => q.id === cur.parent);
    else if (key === "ArrowDown") to = childrenOf(pages, cur.id)[0];
    else if (key === "ArrowLeft" || key === "ArrowRight") {
      const row = order2.filter((q) => depth.get(q.id) === depth.get(cur.id)), i = row.indexOf(cur);
      to = row[i + (key === "ArrowLeft" ? -1 : 1)];
    }
    if (!to) return;
    this.setView({ page: to.id });
    this.draw();
    this.mapCentre();
  }
  getMap() {
    const skey = JSON.stringify([this.land, this.doc.device ?? "", this.doc.radius ?? "", this.doc.pages.map((p) => [p.id, p.parent ?? "", p.name, p.link ?? "", !!p.mock, p.device ?? "", this.changed(p), this.edited(p)])]);
    const c = this.mapCache;
    if (c && c.skey === skey && c.theme === this.theme) return c;
    const el = this.wall.createDiv({ cls: "vl-stagemap" });
    el.detach();
    const made = { el, skey, theme: this.theme, ...this.drawMap(el, this.mapW(), this.mapPick, true) };
    const prev = c ?? this.mapPrev;
    this.mapPrev = null;
    if (prev && prev.theme === this.theme) {
      const old = new Map(prev.thumbs.map((th) => [th.id, th]));
      for (const th of made.thumbs) {
        const o = old.get(th.id);
        if (!o?.key) continue;
        th.scr.append(...Array.from(o.scr.childNodes));
        th.key = o.key;
        th.scr.style.background = o.scr.style.background;
        th.ph.style.background = o.ph.style.background;
      }
    }
    return this.mapCache = made;
  }
  // brings the Map's thumbnails up to date, nearest to the current screen first: on show, ~8 ms a frame; ahead (idle),
  // only while the editor has nothing else to do. A newer call, or a new Map, stops it
  fillMap(c, idle) {
    const run = ++this.mapRun, win = this.wall.win, cur = this.current();
    const at = (th) => ({ x: parseFloat(th.t.style.left) || 0, y: parseFloat(th.t.style.top) || 0 });
    const o = c.thumbs.find((th) => th.id === cur?.id), p0 = o ? at(o) : { x: 0, y: 0 };
    const list = [...c.thumbs].sort((a, b) => {
      const pa = at(a), pb = at(b);
      return Math.hypot(pa.x - p0.x, pa.y - p0.y) - Math.hypot(pb.x - p0.x, pb.y - p0.y);
    });
    let i = 0;
    const step = (dl, ms = 8) => {
      if (run !== this.mapRun || this.mapCache !== c || !this.wall?.isConnected) return;
      const t0 = win.performance.now();
      while (i < list.length && (dl ? dl.timeRemaining() > 2 : win.performance.now() - t0 < ms)) this.fillThumb(list[i++]);
      if (i < list.length) next();
    };
    const next = () => {
      if (idle) win.requestIdleCallback(step, { timeout: 3e3 });
      else win.requestAnimationFrame(() => step());
    };
    if (idle) next();
    else step(void 0, 60);
  }
  // after a redraw in Edit or Show, once things are quiet: the Map built (or brought up to date) out of sight
  mapLater() {
    window.clearTimeout(this.mapAhead);
    this.mapAhead = window.setTimeout(() => {
      if (this.wall?.isConnected && !this.v.map && this.doc.pages.length) this.fillMap(this.getMap(), true);
    }, 600);
  }
  drawPage(p) {
    const dev = framed(deviceOf(p.device ?? this.doc.device), this.doc.radius), { W, H, safe } = this.screen(p), z = this.v.zoom, show = this.v.show;
    const fig = this.wall.createDiv({ cls: "vl-page" + (p.mock ? " is-mock" : "") + (this.sel?.page === p.id ? " is-sel" : "") });
    fig.createDiv({ cls: "vl-pname", text: p.name + (p.mock ? "  \xB7 mock" : "") + (this.holdBefore && this.store?.befores.has(p.id) ? "  \xB7 before the change" : this.changed(p) ? "  \xB7 from the agent" : "") + (this.edited(p) ? "  \xB7 not built" : "") });
    if (this.changed(p)) fig.addClass("is-changed");
    if (this.edited(p)) fig.addClass("is-edited");
    if (this.holdBefore && this.store?.befores.has(p.id)) fig.addClass("is-before");
    if (show) fig.addClass("is-showing");
    const row = show ? fig.createDiv({ cls: "vl-showrow" }) : fig;
    const phone = row.createDiv({ cls: "vl-phone" });
    if (show) this.showAround(row, phone, p);
    phone.style.width = `${W * z}px`;
    phone.style.height = `${H * z}px`;
    phone.style.borderRadius = `${dev.radius * z}px`;
    const scr = phone.createDiv({ cls: "vl-screen" + (show ? " is-show" : ""), attr: { "data-page": p.id } });
    const bg = bgOf(this.doc.pages, p);
    if (bg) {
      scr.style.background = colorOf(this.theme, bg);
      phone.style.background = scr.style.background;
    }
    Object.assign(scr.style, { width: `${W}px`, height: `${H}px`, borderRadius: `${dev.radius}px` });
    scaleTo(scr, z);
    scr.style.setProperty("--vl-iz", String(1 / z));
    scr.style.setProperty("--vl-ls", String(editCfg.labelSize));
    {
      const dpr = phone.win.devicePixelRatio || 1, dp = (v) => `${Math.max(1, Math.round(v * dpr)) / dpr}px`;
      phone.setCssProps({ "--vl-z": String(z), "--vl-f1": dp(1), "--vl-f2": dp(2), "--vl-fdp": dp(4), "--vl-fdl": dp(7) });
    }
    scr.win.requestAnimationFrame(() => crisp(scr, z, !zoomWorks(scr.doc)));
    const bar = this.doc.bar ?? {}, style = bar.style ?? barOf(dev), barH = this.doc.safe?.top ?? dev.top;
    if (!this.land && style === "android" && barH) {
      const sb = scr.createDiv({ cls: "vl-status is-android" });
      sb.style.height = `${barH}px`;
      if (bar.fill) sb.style.background = colorOf(this.theme, bar.fill);
      if (bar.ink) sb.style.color = colorOf(this.theme, bar.ink);
      sb.createSpan({ cls: "vl-atime", text: bar.time ?? "12:00" });
      const r = sb.createDiv({ cls: "vl-aicons" });
      r.createSvg("svg", { attr: { viewBox: "0 0 12 12", width: 12, height: 12 } }).createSvg("path", { attr: { d: "M12 0v12H0z" } });
      const batt = r.createSvg("svg", { attr: { viewBox: "0 0 8 13", width: 8, height: 13 } });
      batt.createSvg("rect", { attr: { x: 2.5, y: 0, width: 3, height: 1.5 } });
      batt.createSvg("rect", { attr: { x: 0, y: 1.5, width: 8, height: 11.5, rx: 1 } });
    } else if (!this.land && style === "ios" && barH) {
      const sb = scr.createDiv({ cls: "vl-status" });
      sb.style.height = `${barH}px`;
      const cutW = dev.cut === "island" ? 125 : dev.cut === "notch" ? 209 : 0;
      sb.style.setProperty("--ear", `${(W - cutW) / 2}px`);
      sb.createDiv({ cls: "vl-ear" }).createSpan({ cls: "vl-time", text: "9:41" });
      const r = sb.createDiv({ cls: "vl-ear" });
      const bars = r.createSvg("svg", { cls: "vl-bars", attr: { viewBox: "0 0 18 12", width: 18, height: 12 } });
      for (const [x, y, h] of [[0, 7.5, 4.5], [5, 5, 7], [10, 2.5, 9.5], [15, 0, 12]]) bars.createSvg("rect", { attr: { x, y, width: 3, height: h, rx: 1 } });
      r.createSpan({ cls: "vl-net", text: "5G" });
      const batt = r.createSvg("svg", { cls: "vl-batt", attr: { viewBox: "0 0 28 13", width: 28, height: 13 } });
      batt.createSvg("rect", { attr: { x: 0.5, y: 0.5, width: 24, height: 12, rx: 3.8, fill: "none", stroke: "currentColor", opacity: 0.4 } });
      batt.createSvg("rect", { attr: { x: 2, y: 2, width: 16, height: 9, rx: 2.4 } });
      batt.createSvg("path", { attr: { d: "M26 4.5v4a2.2 2.2 0 0 0 0-4z", opacity: 0.45 } });
    }
    if (dev.cut !== "none") scr.createDiv({ cls: `vl-cut is-${dev.cut}` + (this.land ? " is-side" : "") });
    if (safe.bottom) scr.createDiv({ cls: "vl-home" });
    if (!show) {
      for (const [k, v] of Object.entries(safe)) if (v) {
        const s = scr.createDiv({ cls: `vl-safe is-${k}` });
        s.style[k === "top" || k === "bottom" ? "height" : "width"] = `${v}px`;
      }
    }
    const layers = this.layers(p);
    const ov = this.ov, ovOn = ov.show && anyOn(ov) && (!show || ov.inShow);
    ovlGrid = ovOn && ov.snap && ov.grid.on ? ov.grid.size : 0;
    for (const l of layers) if (!show || !isDraft(l.block, W, H)) this.drawBlock(scr, p, l.block, show, show ? void 0 : l);
    if (ovOn) this.drawOv(scr, p, z);
    if (!show) this.spill(scr, p);
    if (!show && this.ov.notes) this.drawMarks(scr, p, z);
    if (!show) this.roomAround(fig, phone);
    scr.toggleClass("is-marking", this.marking && !show);
    if (this.land && !p.land && !layers.length) {
      const mk = scr.createDiv({ cls: "vl-mkland" });
      mk.createDiv({ text: "No landscape layout yet" });
      const go = mk.createEl("button", { cls: "mod-cta", text: "Make landscape from portrait" });
      go.addEventListener("click", (e) => {
        e.stopPropagation();
        this.makeLand(p);
      });
      go.addEventListener("pointerdown", (e) => e.stopPropagation());
      return;
    }
    if (!show) scr.addEventListener("pointerdown", (e) => this.down(e, p, scr));
    if (!show) scr.addEventListener("dblclick", (e) => this.typeInPlace(e, p));
  }
  // Edit: the stage scrolls as far as what sits past the screen (notes, areas, drafts, items out of their block): the
  // page's padding grows by as much, the same on both sides, so the screen stays in the middle of what scrolls
  roomAround(fig, phone) {
    const pr = phone.getBoundingClientRect();
    let x = 0, y = 0;
    phone.querySelectorAll(":scope > .vl-marks > .vl-mark > *, :scope > .vl-marks > .vl-mark.is-area, :scope > .vl-spill > .vl-block, :scope > .vl-spill > .vl-block > .vl-it[data-top]").forEach((el) => {
      const q = el.getBoundingClientRect();
      if (!q.width && !q.height) return;
      x = Math.max(x, pr.left - q.left, q.right - pr.right);
      y = Math.max(y, pr.top - q.top, q.bottom - pr.bottom);
    });
    const base = parseFloat(getComputedStyle(fig).paddingLeft) || 24, baseTop = parseFloat(getComputedStyle(fig).paddingTop) || 24;
    const px2 = x || y ? Math.max(24, Math.ceil(x) + 24) : base, pt = x || y ? Math.max(24, Math.ceil(y) + 24) : baseTop;
    if (x || y) {
      const py = Math.ceil(y) + 24;
      fig.style.padding = `${pt}px ${px2}px ${Math.max(80, py)}px`;
    }
    const key = this.camKey(), was = this.roomWas;
    this.roomShift = was && was.key === key ? { x: px2 - was.x, y: pt - was.y } : null;
    this.roomWas = { key, x: px2, y: pt };
  }
  // the overlays over the screen; the vanishing points drag (the horizon goes with them)
  drawOv(scr, p, z) {
    scr.querySelectorAll(":scope > .vl-ovl, :scope > .vl-ovframe").forEach((e) => e.remove());
    const { W, H } = this.screen(p), ov = this.ov, off2 = (x) => ({ ...x, on: false });
    const svg = drawOverlay(scr, { ...ov, thirds: off2(ov.thirds), phi: off2(ov.phi), spiral: off2(ov.spiral), diag: off2(ov.diag), center: off2(ov.center) }, W, H, this.room(p), z);
    if (compOn(ov)) {
      const A = ov.area ?? { x: 0, y: 0, w: W, h: H };
      const f = scr.createDiv({ cls: "vl-ovframe vl-mark is-area" + (ov.area ? " is-moved" : "") });
      Object.assign(f.style, { left: `${A.x}px`, top: `${A.y}px`, width: `${A.w}px`, height: `${A.h}px` });
      f.style.setProperty("--mc", OVL_COLORS.phi);
      drawOverlay(f, { ...ov, grid: off2(ov.grid), cols: off2(ov.cols), rows: off2(ov.rows), persp: off2(ov.persp) }, A.w, A.h, { l: 0, t: 0, r: A.w, b: A.h }, z, { foot: false }).addClass("is-inmark");
      for (const side of ["t", "r", "b", "l"]) f.createDiv({ cls: `vl-medge is-${side}` });
      f.createDiv({ cls: "vl-mtag", text: `Composition  \xB7  ${ratioText(A.w, A.h)}`, attr: { "aria-label": "Drag: move the composition guides; the corner: resize (Shift: keep the shape). Double-click: the whole screen again", "data-tooltip-position": "top" } });
      f.createDiv({ cls: "vl-mgrip", attr: { "data-ovgrip": "1" } });
      f.addEventListener("pointerdown", (e) => this.ovFrameDown(e, p, scr, z, A));
      f.addEventListener("dblclick", (e) => {
        e.stopPropagation();
        ov.area = null;
        this.keepOv();
        this.drawPages();
      });
    }
    svg.querySelectorAll(".vl-vp").forEach((h) => h.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      e.stopPropagation();
      e.preventDefault();
      const r = scr.getBoundingClientRect(), two = h.dataset.vp === "2";
      scr.setPointerCapture(e.pointerId);
      const mv = (m) => {
        const fx = Math.round((m.clientX - r.left) / z / W * 1e3) / 1e3, fy = Math.round((m.clientY - r.top) / z / H * 1e3) / 1e3;
        if (two) ov.persp.x2 = fx;
        else ov.persp.x = fx;
        ov.persp.y = Math.min(1, Math.max(0, fy));
        this.drawOv(scr, p, z);
      };
      const up = () => {
        scr.removeEventListener("pointermove", mv);
        scr.removeEventListener("pointerup", up);
        scr.removeEventListener("pointercancel", up);
        this.keepOv();
        this.drawPages();
      };
      scr.addEventListener("pointermove", mv);
      scr.addEventListener("pointerup", up);
      scr.addEventListener("pointercancel", up);
    }));
  }
  // the composition frame: its tag or edge moves it, its corner resizes it; snaps to the screen's edges and middle,
  // the blocks and the grid; kept on the device with the other overlay settings
  ovFrameDown(e, p, scr, z, A) {
    if (e.button !== 0 || e.detail > 1) return;
    e.stopPropagation();
    e.preventDefault();
    const grip = !!e.target.closest("[data-ovgrip]"), x0 = e.clientX, y0 = e.clientY, st = { ...A }, ov = this.ov;
    const { W, H } = this.screen(p), bl = this.layers(p).map((l) => l.block);
    const lx = [0, W / 2, W, ...bl.flatMap((o) => [o.x, o.x + o.w / 2, o.x + o.w])], ly = [0, H / 2, H, ...bl.flatMap((o) => [o.y, o.y + o.h / 2, o.y + o.h])];
    let moved = false;
    scr.setPointerCapture(e.pointerId);
    const mv = (m) => {
      const dx = (m.clientX - x0) / z, dy = (m.clientY - y0) / z;
      if (!moved && Math.abs(dx) + Math.abs(dy) < 3) return;
      moved = true;
      const on = snap.on && !m.altKey, reach = snap.dist / z, sn = (v) => m.altKey ? Math.round(v) : Math.round(v / grid()) * grid();
      const fit = (v, pts, ls) => {
        const g = on ? near(pts.map((q) => q + v), ls, reach) : null;
        return g ? Math.round(v + g.d) : sn(v);
      };
      const a = { ...st };
      if (grip) {
        a.w = Math.max(16, fit(st.w + dx, [st.x], lx));
        a.h = m.shiftKey ? Math.max(16, Math.round(a.w * st.h / st.w)) : Math.max(16, fit(st.h + dy, [st.y], ly));
      } else {
        a.x = fit(st.x + dx, [0, st.w / 2, st.w], lx);
        a.y = fit(st.y + dy, [0, st.h / 2, st.h], ly);
      }
      ov.area = a;
      this.drawOv(scr, p, z);
    };
    const up = () => {
      scr.removeEventListener("pointermove", mv);
      scr.removeEventListener("pointerup", up);
      scr.removeEventListener("pointercancel", up);
      if (moved) {
        this.keepOv();
        this.drawPages();
      }
    };
    scr.addEventListener("pointermove", mv);
    scr.addEventListener("pointerup", up);
    scr.addEventListener("pointercancel", up);
  }
  // the screens in the rail's order (each main screen, then the screens opened from it)
  order() {
    const out = [], seen = /* @__PURE__ */ new Set(), pages = this.doc.pages;
    const walk = (p) => {
      if (seen.has(p.id)) return;
      seen.add(p.id);
      out.push(p);
      for (const c of childrenOf(pages, p.id)) walk(c);
    };
    for (const p of childrenOf(pages)) walk(p);
    for (const p of pages) walk(p);
    return out;
  }
  showGo(step) {
    const o = this.order(), i = o.findIndex((x) => x.id === this.current()?.id), n = o[i + step];
    if (n) {
      this.setView({ fit: true });
      this.openPage(n);
    }
  }
  // fitted: screens can differ in size
  // the screen's name, the way to it, its note and the screens it opens: in a card under the screen's name in the top bar
  showInfo(box, p) {
    const o = this.order(), i = o.findIndex((x) => x.id === p.id);
    const par = p.parent ? this.page(p.parent) : void 0;
    const c = box.createDiv({ cls: "vl-showfrom" });
    if (par) {
      const back = c.createEl("button", { cls: "vl-showlink", attr: { "aria-label": `Back to ${par.name}` } });
      (0, import_obsidian3.setIcon)(back.createSpan(), "corner-left-up");
      back.appendText(par.name);
      back.addEventListener("click", () => {
        this.unInfo();
        this.openPage(par);
      });
      if (p.link) c.createSpan({ cls: "vl-showhow", text: p.link });
    }
    if (p.mock) c.createSpan({ cls: "vl-mocktag", text: "mock" });
    c.createSpan({ cls: "vl-showcount", text: `${i + 1} / ${o.length}` });
    if (p.note) box.createDiv({ cls: "vl-shownote", text: p.note });
    const kids = childrenOf(this.doc.pages, p.id);
    if (kids.length) {
      const g = box.createDiv({ cls: "vl-showkids" });
      g.createSpan({ cls: "vl-showlabel", text: "Opens" });
      for (const k of kids) {
        const c2 = g.createEl("button", { cls: "vl-showkid" });
        c2.createSpan({ cls: "vl-showkn", text: k.name });
        if (k.link) c2.createSpan({ cls: "vl-showhow", text: k.link });
        (0, import_obsidian3.setIcon)(c2.createSpan({ cls: "vl-showki" }), "arrow-right");
        c2.addEventListener("click", () => {
          this.unInfo();
          this.openPage(k);
        });
      }
    }
  }
  unInfo() {
    window.clearTimeout(this.infoT);
    this.info?.remove();
    this.info = null;
  }
  // Show: the pointer resting on the screen's name opens its card (a tap, on a phone); it stays while the pointer is on
  // either, so its buttons can be pressed
  infoOn(name, p) {
    name.addClass("has-info");
    const open = () => {
      window.clearTimeout(this.infoT);
      if (this.info?.isConnected) return;
      const R = this.root;
      if (!R) return;
      const card = this.info = R.createDiv({ cls: "vl-showinfo" });
      this.showInfo(card, p);
      const r = name.getBoundingClientRect(), rr = R.getBoundingClientRect();
      card.style.left = `${Math.max(8, Math.min(r.left - rr.left, rr.width - card.offsetWidth - 8))}px`;
      card.style.top = `${r.bottom - rr.top + 6}px`;
      card.addEventListener("mouseenter", () => window.clearTimeout(this.infoT));
      card.addEventListener("mouseleave", later);
    };
    const later = () => {
      window.clearTimeout(this.infoT);
      this.infoT = window.setTimeout(() => this.unInfo(), 220);
    };
    name.addEventListener("mouseenter", () => {
      window.clearTimeout(this.infoT);
      this.infoT = window.setTimeout(open, 120);
    });
    name.addEventListener("mouseleave", later);
    name.addEventListener("click", () => {
      if (this.info?.isConnected) this.unInfo();
      else open();
    });
  }
  showAround(row, phone, p) {
    const o = this.order(), i = o.findIndex((x) => x.id === p.id);
    const arrow = (step, icon) => {
      const n = o[i + step], b = createEl("button", { cls: "vl-shownav" + (n ? "" : " is-off"), attr: { "aria-label": n ? `${step < 0 ? "Previous" : "Next"}: ${n.name} (${step < 0 ? "\u2190" : "\u2192"})` : "" } });
      (0, import_obsidian3.setIcon)(b, icon);
      if (n) b.addEventListener("click", () => this.openPage(n));
      else b.disabled = true;
      return b;
    };
    row.insertBefore(arrow(-1, "chevron-left"), phone);
    row.appendChild(arrow(1, "chevron-right"));
  }
  // one block again, in its place (a drag keeps its screen element, which holds the pointer)
  redrawBlock(scr, p, b) {
    const old = scr.querySelector(`[data-block="${b.id}"]`);
    const el = this.drawBlock(scr, p, b, false, this.layers(p).find((l) => l.block === b));
    if (old) old.replaceWith(el);
    this.spill(scr, p);
  }
  // the blocks drawn as the screen is: drafts (wholly outside it) only beside it in the editor
  onScreen(p, list) {
    const { W, H } = this.screen(p);
    return list.filter((b) => !isDraft(b, W, H));
  }
  // while editing, the parts of blocks past the screen's edge, faded: a copy behind the screen, which stays clipped
  // with its round corners, so only what is outside it shows. The copy takes the pointer as the block would (choose,
  // drag back in); a block wholly outside is a draft
  spill(scr, p) {
    const phone = scr.parentElement;
    if (!phone?.hasClass("vl-phone")) return;
    phone.querySelector(":scope > .vl-spill")?.remove();
    const W = parseFloat(scr.style.width), H = parseFloat(scr.style.height), px2 = (el, k) => parseFloat(el.style[k]) || 0;
    scr.querySelectorAll(":scope > .vl-past").forEach((e) => e.remove());
    const outOf = (r, q) => q.width > 0 && (q.left < r.left - 0.5 || q.top < r.top - 0.5 || q.right > r.right + 0.5 || q.bottom > r.bottom + 0.5);
    const blocks2 = Array.from(scr.querySelectorAll(":scope > .vl-block"));
    for (const el of blocks2) {
      if (el.hasClass("is-inh") || getComputedStyle(el).overflow !== "hidden") continue;
      const br = el.getBoundingClientRect();
      if (!Array.from(el.querySelectorAll(".vl-it[data-top]")).some((i) => outOf(br, i.getBoundingClientRect()))) continue;
      const c = scr.appendChild(el.cloneNode(true));
      c.removeClasses(["is-sel", "is-many", "is-hit", "is-hl"]);
      c.addClass("vl-past");
    }
    const sr = scr.getBoundingClientRect();
    const itemsOut = (el) => !el.hasClass("is-inh") && Array.from(el.querySelectorAll(".vl-it[data-top]")).some((i) => outOf(sr, i.getBoundingClientRect()));
    const out = blocks2.filter((el) => px2(el, "left") < 0 || px2(el, "top") < 0 || px2(el, "left") + px2(el, "width") > W || px2(el, "top") + px2(el, "height") > H || itemsOut(el));
    if (!out.length) return;
    const g = createDiv({ cls: "vl-spill" });
    Object.assign(g.style, { width: scr.style.width, height: scr.style.height, transform: scr.style.transform, zoom: scr.style.zoom });
    g.style.setProperty("--vl-iz", scr.style.getPropertyValue("--vl-iz"));
    for (const el of out) {
      const c = g.appendChild(el.cloneNode(true)), L = px2(el, "left"), T = px2(el, "top");
      if (L >= W || T >= H || L + px2(el, "width") <= 0 || T + px2(el, "height") <= 0) c.addClass("is-draft");
    }
    g.addEventListener("pointerdown", (e) => this.down(e, p, scr));
    phone.prepend(g);
  }
  // l (editing): where the block comes from: a frame's (inherited: faded, locked) or an override of one (a small mark)
  drawBlock(scr, p, b, show, l) {
    const kind = this.kinds.find((k) => k.id === b.kind) ?? this.kinds[0];
    const sel = this.sel?.page === p.id && this.sel.block === b.id;
    const inh = !!l?.from && !l.over;
    const inGroup = !show && this.sel?.page === p.id && this.many.includes(b);
    const holds = !show && this.sel?.page === p.id && this.manyItems.some((x) => x.b === b);
    const el = scr.createDiv({ cls: "vl-block" + (sel || inGroup ? " is-sel" : "") + (sel && this.sel?.item ? " is-host" : "") + (inGroup ? " is-many" : "") + (holds ? " is-holds" : "") + (inh ? " is-inh" : "") + (l?.over ? " is-over" : "") + (b.lock ? " is-lock" : ""), attr: { "data-block": b.id } });
    Object.assign(el.style, { left: `${b.x}px`, top: `${b.y}px`, width: `${b.w}px`, height: `${b.h}px` });
    applyLook(this.theme, el.style, b);
    if (!show) {
      const rtl = Array.isArray(b.r) ? Number(b.r[0]) || 0 : b.r ?? 0;
      if (rtl > 0) el.style.setProperty("--vl-rtl", `${Math.min(rtl, b.w / 2, b.h / 2)}px`);
      const tag = el.createDiv({ cls: "vl-tag" });
      (0, import_obsidian3.setIcon)(tag.createSpan({ cls: "vl-tagi" }), inh ? "lock" : kind.icon ?? "square");
      tag.createSpan({ cls: "vl-tagt", text: b.name + (inh ? ` \xB7 ${this.page(l.from)?.name ?? "frame"}` : "") });
    }
    for (const it of b.items) drawItem(this.theme, el, it);
    if (!show && this.sel?.page === p.id) {
      for (const x of this.manyItems) if (x.b === b) el.querySelector(`[data-id="${x.it.id}"]`)?.addClass("is-sel");
    }
    if (l?.over && !show) (0, import_obsidian3.setIcon)(el.createDiv({ cls: "vl-overmark", attr: { "aria-label": `Overrides ${this.page(l.over)?.name ?? "the frame"}'s ${b.name}` } }), "layers-2");
    if (sel && inh) {
    } else if (sel) {
      const id = this.sel?.item;
      if (id) {
        const selEl = el.querySelector(`[data-id="${id}"]`);
        selEl?.addClass("is-sel");
        const it = findItem(b.items, id)?.item;
        if (it && b.items.includes(it)) {
          const [ax, ay] = axes(it.g);
          const d = el.createDiv({ cls: "vl-anchor" });
          d.style.left = `${(ax + 1) * 50}%`;
          d.style.top = `${(ay + 1) * 50}%`;
        }
        if (it && b.items.includes(it) && RESIZE.includes(it.type)) this.itemGrips(el, b, it);
        if (it && this.ov.ratio && this.ov.show) {
          const bx = this.itemBox(el, b, it);
          if (bx) {
            const r = el.createDiv({ cls: "vl-ratio is-item", text: ratioText(bx.W, bx.H) });
            r.setCssStyles({ left: `${bx.L + bx.W / 2}px`, top: `${bx.T + bx.H}px` });
          }
        }
      } else {
        el.createDiv({ cls: "vl-grip", attr: { "data-grip": "1" } });
        if (this.ov.ratio && this.ov.show) {
          const r = el.createDiv({ cls: "vl-ratio", text: ratioText(b.w, b.h) });
          r.addClass("is-under");
        }
      }
    }
    return el;
  }
  // a chosen picture / shape (placed in its block, not in a row): a handle at both bottom corners to resize it
  itemGrips(bEl, b, it) {
    const box = this.itemBox(bEl, b, it);
    if (!box) return;
    for (const c of ["bl", "br"]) {
      const g = bEl.createDiv({ cls: `vl-igrip is-${c}`, attr: { "data-igrip": c, "aria-label": "Resize (Shift: keep the shape, Alt: 1 px)" } });
      g.style.left = `${c === "bl" ? box.L : box.L + box.W}px`;
      g.style.top = `${box.T + box.H}px`;
    }
  }
  // an item's box in its block's points, as drawn (hug and fill too)
  itemBox(bEl, b, it) {
    const iEl = bEl.querySelector(`[data-id="${it.id}"]`), br = bEl.getBoundingClientRect();
    if (!iEl || !br.width) return null;
    const ir = iEl.getBoundingClientRect(), k = br.width / b.w;
    return { L: (ir.left - br.left) / k, T: (ir.top - br.top) / k, W: ir.width / k, H: ir.height / k };
  }
  // the lines a box snaps to: an item's in its block (block points), a block's on the screen
  itemLines(bEl, b, it, skip) {
    const x = [], y = [], p = this.page();
    if (p) {
      const { W, H } = this.screen(p), o = overlayLines(this.ov, W, H, this.room(p)), ml = this.markLines(p);
      x.push(...[...o.x, ...ml.x].map((v) => v - b.x));
      y.push(...[...o.y, ...ml.y].map((v) => v - b.y));
    }
    if (snap.frame) {
      x.push(0, b.w / 2, b.w);
      y.push(0, b.h / 2, b.h);
      for (const m of snap.margins) {
        x.push(m, b.w - m);
        y.push(m, b.h - m);
      }
    }
    if (snap.others) for (const o of b.items) {
      if (o === it || skip?.has(o.id)) continue;
      const r = this.itemBox(bEl, b, o);
      if (!r) continue;
      x.push(r.L, r.L + r.W / 2, r.L + r.W);
      y.push(r.T, r.T + r.H / 2, r.T + r.H);
    }
    return { x, y };
  }
  blockLines(p, b, skip) {
    const { W, H, safe } = this.screen(p), o = overlayLines(this.ov, W, H, this.room(p)), ml = this.markLines(p), x = [...o.x, ...ml.x], y = [...o.y, ...ml.y];
    if (snap.frame) {
      const l = safe.left, r = W - safe.right, t = safe.top, bo = H - safe.bottom;
      x.push(0, W / 2, W, l, r);
      y.push(0, H / 2, H, t, bo);
      for (const m of snap.margins) {
        x.push(l + m, r - m);
        y.push(t + m, bo - m);
      }
    }
    if (snap.others) for (const { block: o2 } of this.layers(p)) {
      if (o2.id === b.id || skip?.has(o2.id)) continue;
      x.push(o2.x, o2.x + o2.w / 2, o2.x + o2.w);
      y.push(o2.y, o2.y + o2.h / 2, o2.y + o2.h);
    }
    return { x, y };
  }
  // the lines a drag snapped to, across the screen (screen points); none = cleared
  // the boxes of a block's top-level items (skip: those moving), in the block's points
  itemBoxes(bEl, b, skip) {
    const out = [];
    for (const o of b.items) {
      if (skip.has(o.id)) continue;
      const r = this.itemBox(bEl, b, o);
      if (r) out.push(r);
    }
    return out;
  }
  // the other blocks drawn on a screen, in screen points
  blockBoxes(p, b, skip) {
    return this.layers(p).map((l) => l.block).filter((o) => o !== b && !skip?.has(o.id)).map((o) => ({ L: o.x, T: o.y, W: o.w, H: o.h }));
  }
  // equal sizes: a bar along the box being resized and along each neighbour of that size, with the size
  sizeMarks(gm, others, me, axis) {
    const k = 6 / this.v.zoom, S = axis === "x" ? me.W : me.H, t = String(Math.round(S));
    const bar = (o) => gm.push(axis === "x" ? { axis, from: o.L, to: o.L + o.W, at: o.T + o.H + k, text: t } : { axis, from: o.T, to: o.T + o.H, at: o.L + o.W + k, text: t });
    bar(me);
    for (const o of others) if (Math.round(axis === "x" ? o.W : o.H) === Math.round(S)) bar(o);
  }
  // marks: equal gaps or sizes, each a short bar with its number; axis x: from..to across, at its height (screen points)
  // while a drag runs (xs given) every item's frame shows, the edges there are to snap to; guides(scr) alone ends it
  guides(scr, xs, ys = [], marks2 = []) {
    scr.querySelectorAll(".vl-guide, .vl-gapm").forEach((g) => g.remove());
    scr.toggleClass("has-gapm", !!snap.guides && !!xs && marks2.length > 0);
    scr.toggleClass("is-dragging", xs !== void 0);
    if (!snap.guides || !xs) return;
    for (const v of xs) {
      const g = scr.createDiv({ cls: "vl-guide is-v" });
      g.style.left = `${v}px`;
    }
    for (const v of ys) {
      const g = scr.createDiv({ cls: "vl-guide is-h" });
      g.style.top = `${v}px`;
    }
    for (const m of marks2) {
      const band = m.a !== void 0 && m.b !== void 0;
      const g = scr.createDiv({ cls: `vl-gapm is-${m.axis}${band ? " is-band" : ""}` });
      const len = `${Math.max(0, m.to - m.from)}px`, w = band ? `${Math.max(0, m.b - m.a)}px` : "";
      if (m.axis === "x") g.setCssStyles({ left: `${m.from}px`, width: len, top: `${band ? m.a : m.at}px`, ...band ? { height: w } : {} });
      else g.setCssStyles({ top: `${m.from}px`, height: len, left: `${band ? m.a : m.at}px`, ...band ? { width: w } : {} });
      g.createSpan({ text: m.text });
    }
  }
  // drag a corner: w / h change live (snapped like blocks, Alt 1 px, Shift keeps the shape); the opposite edge stays put,
  // whatever the item's gravity (its offset follows); a "fill" size becomes a number
  resizeItem(e, p, b, scr, corner) {
    const it = this.item()?.item, bEl = scr.querySelector(`[data-block="${b.id}"]`);
    const box0 = it && bEl ? this.itemBox(bEl, b, it) : null;
    if (!it || !box0) return;
    const L0 = Math.round(box0.L), T0 = Math.round(box0.T), W0 = Math.round(box0.W), H0 = Math.round(box0.H);
    const [ax, ay] = axes(it.g), x0 = e.clientX, y0 = e.clientY, z = this.v.zoom;
    let moved = false;
    const lines = this.itemLines(bEl, b, it), near0 = this.itemBoxes(bEl, b, /* @__PURE__ */ new Set([it.id]));
    scr.setPointerCapture(e.pointerId);
    const move = (m) => {
      const dx = (m.clientX - x0) / z, dy = (m.clientY - y0) / z;
      if (!moved && Math.abs(dx) + Math.abs(dy) < 2) return;
      if (!moved) {
        moved = true;
        this.begin();
      }
      const sn = (v) => Math.max(4, m.altKey ? Math.round(v) : Math.round(v / grid()) * grid());
      const on = snap.on && !m.altKey, reach = snap.dist / z, gx = [], gy = [];
      const gX = on ? near([corner === "br" ? L0 + W0 + dx : L0 + dx], lines.x, reach) : null;
      if (gX) gx.push(gX.at);
      const sw = on && !gX && snap.others ? sameSize(corner === "br" ? W0 + dx : W0 - dx, near0.map((o) => o.W), reach) : null;
      const W = gX ? Math.max(4, Math.round(corner === "br" ? gX.at - L0 : L0 + W0 - gX.at)) : sw !== null ? Math.round(sw) : sn(corner === "br" ? W0 + dx : W0 - dx);
      const gY = on && !m.shiftKey ? near([T0 + H0 + dy], lines.y, reach) : null;
      if (gY) gy.push(gY.at);
      const sh = on && !gY && !m.shiftKey && snap.others ? sameSize(H0 + dy, near0.map((o) => o.H), reach) : null;
      const H = m.shiftKey && W0 && H0 ? Math.max(4, Math.round(W * H0 / W0)) : gY ? Math.max(4, Math.round(gY.at - T0)) : sh !== null ? Math.round(sh) : sn(H0 + dy);
      const gm = [], me = { L: corner === "br" ? L0 : L0 + W0 - W, T: T0, W, H };
      if (sw !== null) this.sizeMarks(gm, near0, me, "x");
      if (sh !== null) this.sizeMarks(gm, near0, me, "y");
      const L = corner === "br" ? L0 : L0 + W0 - W;
      it.w = W;
      it.h = H;
      it.dx = ax < 0 ? L : ax > 0 ? b.w - L - W : Math.round(L + W / 2 - b.w / 2);
      it.dy = ay < 0 ? T0 : ay > 0 ? b.h - T0 - H : Math.round(T0 + H / 2 - b.h / 2);
      this.redrawBlock(scr, p, b);
      this.guides(scr, gx.map((v) => v + b.x), gy.map((v) => v + b.y), shiftMarks(gm, b.x, b.y));
      this.livePanel();
    };
    const up = () => {
      scr.removeEventListener("pointermove", move);
      scr.removeEventListener("pointerup", up);
      scr.removeEventListener("pointercancel", up);
      this.guides(scr);
      if (moved) {
        this.end();
        this.drawPanel();
      }
    };
    scr.addEventListener("pointermove", move);
    scr.addEventListener("pointerup", up);
    scr.addEventListener("pointercancel", up);
  }
  // ---- pointer: a tap chooses, a drag moves (snaps to 4 px, Alt for 1 px)
  down(e, p, scr) {
    if (e.button !== 0) return;
    if (this.marking) {
      this.markDraw(e, p, scr);
      return;
    }
    const t = e.target;
    const bEl = t.closest("[data-block]"), b = bEl ? this.blocks(p).find((x) => x.id === bEl.dataset.block) : void 0;
    const grip = !!t.closest("[data-grip]");
    const itEl = t.closest(".vl-it");
    const topEl = t.closest("[data-top]");
    let pickId = itEl?.dataset.id, dragId = topEl?.dataset.id;
    if (b && itEl) {
      const r = this.pickLevel(b, itEl);
      pickId = r.pick;
      dragId = r.drag ?? dragId;
    }
    const before = this.sel;
    const wholeBlock = !!b && (e.ctrlKey || e.metaKey) && e.shiftKey || !!t.closest(".vl-tag");
    if (!bEl || (e.ctrlKey || e.metaKey) && !wholeBlock && !t.closest("[data-grip], [data-igrip]")) {
      this.marquee(e, p, scr, false);
      return;
    }
    const mi = this.manyItems;
    if (b && dragId && mi.some((x) => x.it.id === dragId) && !e.shiftKey && !wholeBlock) {
      this.dragItems(e, p, scr, b, dragId);
      return;
    }
    if (b && dragId && e.shiftKey && !wholeBlock && !b.lock && b.items.some((i) => i.id === dragId)) {
      const list = mi.map((x) => ({ block: x.b.id, item: x.it.id }));
      if (!list.length && this.sel?.item) {
        const cb = this.block(), top = cb?.items.find((i2) => i2.id === this.sel.item || !!findItem([i2], this.sel.item));
        if (cb && top) list.push({ block: cb.id, item: top.id });
      }
      const i = list.findIndex((x) => x.item === dragId);
      if (i >= 0) list.splice(i, 1);
      else list.push({ block: b.id, item: dragId });
      this.chooseItems(p, list);
      this.holdWatch(e, p, b, true);
      return;
    }
    if (!b) {
      const l = this.layers(p).find((x) => x.block.id === bEl.dataset.block);
      this.choose(l ? { page: p.id, block: l.block.id } : { page: p.id });
      return;
    }
    if (e.shiftKey && !wholeBlock && !this.sel?.item) {
      const ids = this.many.map((x) => x.id);
      if (!ids.length && this.sel?.page === p.id && this.sel.block && this.sel.block !== b.id && this.blocks(p).some((x) => x.id === this.sel.block)) ids.push(this.sel.block);
      const i = ids.indexOf(b.id);
      if (i >= 0) ids.splice(i, 1);
      else ids.push(b.id);
      this.chooseMany(p, ids);
      return;
    }
    if (this.many.includes(b)) {
      this.dragMany(e, p, scr, b);
      return;
    }
    const ig = t.closest("[data-igrip]");
    if (ig && this.sel?.item && this.sel.block === b.id) {
      this.resizeItem(e, p, b, scr, ig.dataset.igrip);
      return;
    }
    const blockChosen = before?.page === p.id && before.block === b.id;
    const target = pickId && !wholeBlock ? { page: p.id, block: b.id, item: pickId } : { page: p.id, block: b.id };
    const dragItem = target?.item ? findItem(b.items, dragId)?.item : void 0;
    const holder = dragItem ? parentOf(b.items, dragItem.id) : null, inGroup = holder?.type === "group";
    const x0 = e.clientX, y0 = e.clientY, z = this.v.zoom, start = { ...b }, istart = dragItem ? { dx: dragItem.dx ?? 0, dy: dragItem.dy ?? 0 } : null;
    let moved = false;
    let ib = null, lines = { x: [], y: [] };
    let near0 = [];
    let ex, ey;
    const R = this.room(p, b), keep = !b.bleed && inRoom(b, R);
    scr.setPointerCapture(e.pointerId);
    const hold = grip || wholeBlock || t.closest("[data-igrip]") ? 0 : window.setTimeout(() => {
      if (moved) return;
      scr.removeEventListener("pointermove", move);
      scr.removeEventListener("pointerup", up);
      scr.removeEventListener("pointercancel", up);
      this.areaIn(e, p, b, e.shiftKey, () => {
        this.choose(target);
      });
    }, HOLD);
    const move = (m) => {
      const dx = (m.clientX - x0) / z, dy = (m.clientY - y0) / z;
      if (!moved && Math.abs(dx) + Math.abs(dy) < 3) return;
      if (!moved) {
        moved = true;
        this.begin();
        window.clearTimeout(hold);
        const be = scr.querySelector(`[data-block="${b.id}"]`);
        if (dragItem && be && !inGroup) {
          ib = this.itemBox(be, b, dragItem);
          lines = this.itemLines(be, b, dragItem);
          near0 = this.itemBoxes(be, b, /* @__PURE__ */ new Set([dragItem.id]));
          ex = [0, b.w];
          ey = [0, b.h];
        } else if (!dragItem) {
          lines = this.blockLines(p, b);
          near0 = this.blockBoxes(p, b);
          ex = [R.l, R.r];
          ey = [R.t, R.b];
        }
        if (!blockChosen || target?.item !== this.sel?.item) {
          this.sel = target;
          this.drawPanel();
        }
      }
      const sn = (v) => m.altKey ? Math.round(v) : Math.round(v / grid()) * grid();
      const on = snap.on && !m.altKey, reach = snap.dist / z, gx = [], gy = [];
      const pick = (pts, ls, out) => {
        const g = on ? near(pts, ls, reach) : null;
        if (g) out.push(g.at);
        return g;
      };
      const gm = [];
      const gap = (me, axis, lineD) => {
        if (!on || !snap.others) return null;
        const edges = axis === "x" ? ex : ey, at = axis === "x" ? me.L : me.T, stops = gapStops(me, near0, axis, edges);
        const s = lineD !== null ? stops.find((o) => Math.abs(o.at - (at + lineD)) < 0.5) ?? null : nearStop(stops, at, reach);
        if (!s) return null;
        const a = axis === "x" ? me.T : me.L, z2 = axis === "x" ? me.T + me.H : me.L + me.W;
        const placed = axis === "x" ? { ...me, L: s.at } : { ...me, T: s.at };
        for (const [f, t2] of sameGaps(placed, near0, axis, s.gap, edges)) gm.push({ axis, from: f, to: t2, at: z2, a, b: z2, text: String(s.gap) });
        return lineD !== null ? null : s;
      };
      let ox = 0, oy = 0;
      if (dragItem && istart) {
        const [ax, ay] = axes(dragItem.g);
        ox = b.x;
        oy = b.y;
        const me = ib ? { L: ib.L + dx, T: ib.T + dy, W: ib.W, H: ib.H } : null;
        if (dragItem.w !== "fill") {
          const L = (ib?.L ?? 0) + dx, W = ib?.W ?? 0, g = ib ? pick([L, L + W / 2, L + W], lines.x, gx) : null;
          const s = me ? gap(me, "x", g ? g.d : null) : null;
          dragItem.dx = s ? toD(ax, s.at, W, b.w) : g ? toD(ax, L + g.d, W, b.w) : sn(istart.dx + (ax > 0 ? -dx : dx));
        }
        if (dragItem.h !== "fill") {
          const T = (ib?.T ?? 0) + dy, H = ib?.H ?? 0, g = ib ? pick([T, T + H / 2, T + H], lines.y, gy) : null;
          const s = me ? gap(me, "y", g ? g.d : null) : null;
          dragItem.dy = s ? toD(ay, s.at, H, b.h) : g ? toD(ay, T + g.d, H, b.h) : sn(istart.dy + (ay > 0 ? -dy : dy));
        }
      } else if (grip) {
        const gR = pick([start.x + start.w + dx], lines.x, gx), gB = pick([start.y + start.h + dy], lines.y, gy);
        b.w = Math.max(8, gR ? Math.round(gR.at - start.x) : sn(start.w + dx));
        b.h = Math.max(8, gB ? Math.round(gB.at - start.y) : sn(start.h + dy));
        if (on && snap.others) {
          const sw = gR ? null : sameSize(start.w + dx, near0.map((o) => o.W), reach), sh = gB ? null : sameSize(start.h + dy, near0.map((o) => o.H), reach);
          if (sw !== null) b.w = Math.round(sw);
          if (sh !== null) b.h = Math.round(sh);
          const me = { L: b.x, T: b.y, W: b.w, H: b.h };
          if (sw !== null) this.sizeMarks(gm, near0, me, "x");
          if (sh !== null) this.sizeMarks(gm, near0, me, "y");
        }
      } else {
        const L = start.x + dx, T = start.y + dy, me = { L, T, W: b.w, H: b.h };
        const g1 = pick([L, L + b.w / 2, L + b.w], lines.x, gx), g2 = pick([T, T + b.h / 2, T + b.h], lines.y, gy);
        const s1 = gap(me, "x", g1 ? g1.d : null), s2 = gap(me, "y", g2 ? g2.d : null);
        b.x = s1 ? Math.round(s1.at) : g1 ? Math.round(L + g1.d) : sn(L);
        b.y = s2 ? Math.round(s2.at) : g2 ? Math.round(T + g2.d) : sn(T);
      }
      if (!dragItem && keep && (grip || !isDraft(b, this.screen(p).W, this.screen(p).H))) clampTo(b, R, grip);
      this.redrawBlock(scr, p, b);
      this.guides(scr, gx.map((v) => v + ox), gy.map((v) => v + oy), shiftMarks(gm, ox, oy));
      this.livePanel();
    };
    const up = () => {
      scr.removeEventListener("pointermove", move);
      scr.removeEventListener("pointerup", up);
      scr.removeEventListener("pointercancel", up);
      window.clearTimeout(hold);
      this.guides(scr);
      if (moved) {
        if (inGroup && holder && b.items.includes(holder)) this.refit(scr, b, holder);
        this.end();
        return;
      }
      const again = target?.item && before?.item === target.item;
      this.choose(target);
      if (again && import_obsidian3.Platform.isMobile) this.writeItem(b, target.item);
    };
    scr.addEventListener("pointermove", move);
    scr.addEventListener("pointerup", up);
    scr.addEventListener("pointercancel", up);
  }
  // after a Shift+click on an item: held still a moment, a drag then adds the items of an area in that block
  holdWatch(e, p, b, add) {
    const d = this.root?.doc;
    if (!d) return;
    const x0 = e.clientX, y0 = e.clientY;
    const stop = () => {
      window.clearTimeout(tm);
      d.removeEventListener("pointermove", mv, true);
      d.removeEventListener("pointerup", stop, true);
      d.removeEventListener("pointercancel", stop, true);
    };
    const mv = (m) => {
      if (Math.abs(m.clientX - x0) + Math.abs(m.clientY - y0) >= 3) stop();
    };
    const tm = window.setTimeout(() => {
      stop();
      this.areaIn(e, p, b, add);
    }, HOLD);
    d.addEventListener("pointermove", mv, true);
    d.addEventListener("pointerup", stop, true);
    d.addEventListener("pointercancel", stop, true);
  }
  // an area inside one block (held, then dragged): it stays in the block and picks the items it touches, as Ctrl + drag
  // does. add: to the items already chosen. tap: let go without dragging
  areaIn(e, p, b, add, tap) {
    const d = this.root?.doc, R0 = this.root;
    if (!d || !R0) return;
    const x0 = e.clientX, y0 = e.clientY, z = this.v.zoom, keep = add ? this.manyItems.map((x) => ({ block: x.b.id, item: x.it.id })) : [];
    if (add && !keep.length && this.sel?.item && this.sel.block === b.id) {
      const top = b.items.find((i) => i.id === this.sel.item || !!findItem([i], this.sel.item));
      if (top) keep.push({ block: b.id, item: top.id });
    }
    R0.addClass("is-holding");
    let box = null, hits = [];
    const move = (m) => {
      if (!box && Math.abs(m.clientX - x0) + Math.abs(m.clientY - y0) < 4) return;
      const bEl = this.wall.querySelector(`.vl-screen [data-block="${b.id}"]`), scr = bEl?.closest(".vl-screen");
      if (!bEl || !scr) return;
      if (box?.parentElement !== scr) {
        box?.remove();
        box = scr.createDiv({ cls: "vl-marq is-deep" });
      }
      const r = scr.getBoundingClientRect(), br = bEl.getBoundingClientRect();
      const cl = (v, a, c) => Math.max(a, Math.min(c, v));
      const L = cl(Math.min(x0, m.clientX), br.left, br.right), T = cl(Math.min(y0, m.clientY), br.top, br.bottom), Rr = cl(Math.max(x0, m.clientX), br.left, br.right), B = cl(Math.max(y0, m.clientY), br.top, br.bottom);
      Object.assign(box.style, { left: `${(L - r.left) / z}px`, top: `${(T - r.top) / z}px`, width: `${(Rr - L) / z}px`, height: `${(B - T) / z}px` });
      hits = [];
      bEl.querySelectorAll(".vl-it[data-top]:not(.is-lock)").forEach((iEl) => {
        const q = iEl.getBoundingClientRect(), hit = q.left < Rr && q.right > L && q.top < B && q.bottom > T;
        iEl.toggleClass("is-hit", hit);
        if (hit) hits.push({ block: b.id, item: iEl.dataset.id });
      });
    };
    const up = () => {
      d.removeEventListener("pointermove", move, true);
      d.removeEventListener("pointerup", up, true);
      d.removeEventListener("pointercancel", up, true);
      R0.removeClass("is-holding");
      if (!box) {
        tap?.();
        return;
      }
      box.remove();
      const all = [...keep];
      for (const h of hits) if (!all.some((x) => x.item === h.item)) all.push(h);
      this.chooseItems(p, all);
    };
    d.addEventListener("pointermove", move, true);
    d.addEventListener("pointerup", up, true);
    d.addEventListener("pointercancel", up, true);
  }
  // a drag over empty space draws an area, as in Figma / Sketch: the blocks wholly inside it are chosen together; when
  // none is, the items it touches in the blocks it crosses (a block it touches with no item under the area: the block).
  // Shift: added to what is chosen. A tap: the page (on the screen) or nothing (beside it)
  marquee(e, p, scr, outside) {
    const z = this.v.zoom, r = scr.getBoundingClientRect();
    const at = (x, y) => [(x - r.left) / z, (y - r.top) / z];
    const deep = e.ctrlKey || e.metaKey;
    if (deep) {
      this.marqueeItems(e, p, scr, outside);
      return;
    }
    const [x0, y0] = at(e.clientX, e.clientY), add = e.shiftKey ? this.many.map((b) => b.id) : [];
    if (add.length === 0 && e.shiftKey && this.sel?.page === p.id && this.sel.block && !this.sel.item) add.push(this.sel.block);
    const addItems = e.shiftKey ? this.manyItems.map((x) => ({ block: x.b.id, item: x.it.id })) : [];
    let box = null, hits = [], itemHits = [];
    scr.setPointerCapture(e.pointerId);
    const move = (m) => {
      const [x1, y1] = at(m.clientX, m.clientY);
      if (!box && Math.abs(x1 - x0) * z + Math.abs(y1 - y0) * z < 4) return;
      box ?? (box = scr.createDiv({ cls: "vl-marq" }));
      const L = Math.min(x0, x1), T = Math.min(y0, y1), W = Math.abs(x1 - x0), H = Math.abs(y1 - y0);
      Object.assign(box.style, { left: `${L}px`, top: `${T}px`, width: `${W}px`, height: `${H}px` });
      const own = this.blocks(p).filter((b) => !b.lock);
      const whole2 = own.filter((b) => b.x >= L && b.x + b.w <= L + W && b.y >= T && b.y + b.h <= T + H);
      const touched = own.filter((b) => b.x < L + W && b.x + b.w > L && b.y < T + H && b.y + b.h > T);
      hits = [];
      itemHits = [];
      scr.querySelectorAll(".vl-it.is-hit").forEach((el) => el.removeClass("is-hit"));
      if (whole2.length) hits = whole2.map((b) => b.id);
      else {
        const cL = r.left + L * z, cT = r.top + T * z, cR = cL + W * z, cB = cT + H * z;
        for (const b of touched) {
          const bEl = scr.querySelector(`[data-block="${b.id}"]`);
          if (!bEl) continue;
          let any = false;
          bEl.querySelectorAll(".vl-it[data-top]:not(.is-lock)").forEach((iEl) => {
            const q = iEl.getBoundingClientRect();
            if (q.left < cR && q.right > cL && q.top < cB && q.bottom > cT) {
              iEl.addClass("is-hit");
              itemHits.push({ block: b.id, item: iEl.dataset.id });
              any = true;
            }
          });
          if (!any) hits.push(b.id);
        }
        if (itemHits.length) hits = [];
      }
      scr.querySelectorAll("[data-block]").forEach((el) => el.toggleClass("is-hit", hits.includes(el.dataset.block)));
    };
    const up = () => {
      scr.removeEventListener("pointermove", move);
      scr.removeEventListener("pointerup", up);
      scr.removeEventListener("pointercancel", up);
      if (!box) {
        if (!outside) this.choose({ page: p.id });
        else if (this.sel) this.choose(null);
        return;
      }
      box.remove();
      if (itemHits.length) {
        const all = [...addItems];
        for (const h of itemHits) if (!all.some((x) => x.item === h.item)) all.push(h);
        this.chooseItems(p, all);
      } else this.chooseMany(p, [.../* @__PURE__ */ new Set([...add, ...hits])]);
    };
    scr.addEventListener("pointermove", move);
    scr.addEventListener("pointerup", up);
    scr.addEventListener("pointercancel", up);
  }
  // Ctrl (Cmd) + drag: the area chooses the items it touches (each placed in its block; a row is one item), in the
  // page's own blocks (not a frame's). Shift: added to the items chosen. A tap: as a plain tap
  marqueeItems(e, p, scr, outside) {
    const x0 = e.clientX, y0 = e.clientY, z = this.v.zoom, r = scr.getBoundingClientRect();
    const add = e.shiftKey ? this.manyItems.map((x) => ({ block: x.b.id, item: x.it.id })) : [];
    const own = new Set(this.blocks(p).map((b) => b.id));
    let box = null, hits = [];
    scr.setPointerCapture(e.pointerId);
    const move = (m) => {
      if (!box && Math.abs(m.clientX - x0) + Math.abs(m.clientY - y0) < 4) return;
      box ?? (box = scr.createDiv({ cls: "vl-marq is-deep" }));
      const L = Math.min(x0, m.clientX), T = Math.min(y0, m.clientY), R = Math.max(x0, m.clientX), B = Math.max(y0, m.clientY);
      Object.assign(box.style, { left: `${(L - r.left) / z}px`, top: `${(T - r.top) / z}px`, width: `${(R - L) / z}px`, height: `${(B - T) / z}px` });
      hits = [];
      scr.querySelectorAll("[data-block]").forEach((bEl) => {
        if (!own.has(bEl.dataset.block) || bEl.hasClass("is-lock")) return;
        bEl.querySelectorAll(".vl-it[data-top]:not(.is-lock)").forEach((iEl) => {
          const q = iEl.getBoundingClientRect(), hit = q.left < R && q.right > L && q.top < B && q.bottom > T;
          iEl.toggleClass("is-hit", hit);
          if (hit) hits.push({ block: bEl.dataset.block, item: iEl.dataset.id });
        });
      });
    };
    const up = () => {
      scr.removeEventListener("pointermove", move);
      scr.removeEventListener("pointerup", up);
      scr.removeEventListener("pointercancel", up);
      if (!box) {
        const t = e.target, bEl = t.closest("[data-block]"), id = t.closest(".vl-it")?.dataset.id;
        if (bEl && id && own.has(bEl.dataset.block)) this.choose({ page: p.id, block: bEl.dataset.block, item: id });
        else if (!outside) this.choose({ page: p.id });
        else if (this.sel) this.choose(null);
        return;
      }
      box.remove();
      const all = [...add];
      for (const h of hits) if (!all.some((x) => x.item === h.item)) all.push(h);
      this.chooseItems(p, all);
    };
    scr.addEventListener("pointermove", move);
    scr.addEventListener("pointerup", up);
    scr.addEventListener("pointercancel", up);
  }
  // ---- measure (#75): the Measure key held (or Alt: beside the blocks in Edit, anywhere in Show and the Map) and a drag
  // over an area frames every block and item it touches with its size, and shows the gaps between neighbours and each
  // item's padding to its block's edges, in screen points. Nothing is chosen or moved; it stays until a click or the
  // Measure key again (not Esc: it doesn't reach a pop-out window), and Copy reference copies its numbers meanwhile
  measure(e, p, scr) {
    e.preventDefault();
    e.stopPropagation();
    this.unmeasure();
    const r = scr.getBoundingClientRect(), k = r.width / (scr.offsetWidth || 1);
    const at = (x, y) => [(x - r.left) / k, (y - r.top) / k];
    const [x0, y0] = at(e.clientX, e.clientY);
    const model = this.measureModel(p, scr);
    let area = null, raf = 0;
    const cap = scr.closest(".vl-tphone") ?? scr, win = scr.win;
    try {
      cap.setPointerCapture(e.pointerId);
    } catch {
    }
    const move = (m) => {
      const [x1, y1] = at(m.clientX, m.clientY);
      if (!area && (Math.abs(x1 - x0) + Math.abs(y1 - y0)) * k < 4) return;
      area = { L: Math.min(x0, x1), T: Math.min(y0, y1), W: Math.abs(x1 - x0), H: Math.abs(y1 - y0) };
      if (!raf) raf = scr.win.requestAnimationFrame(() => {
        raf = 0;
        if (area) this.drawMeasure(p, scr, area, k, model);
      });
    };
    const up = () => {
      win.removeEventListener("pointermove", move, true);
      win.removeEventListener("pointerup", up, true);
      win.removeEventListener("pointercancel", up, true);
      if (raf) {
        scr.win.cancelAnimationFrame(raf);
        raf = 0;
      }
      if (!area) {
        this.unmeasure();
        return;
      }
      this.drawMeasure(p, scr, area, k, model);
      const eat = (c) => {
        c.stopPropagation();
        c.preventDefault();
      };
      scr.win.addEventListener("click", eat, true);
      scr.win.setTimeout(() => scr.win.removeEventListener("click", eat, true), 0);
    };
    win.addEventListener("pointermove", move, true);
    win.addEventListener("pointerup", up, true);
    win.addEventListener("pointercancel", up, true);
  }
  // the Map: the screen of the thumbnail nearest a point (a measure begun in the space between them)
  nearestThumb(x, y) {
    let best = null, bd = Infinity;
    this.wall?.querySelectorAll(".vl-tphone").forEach((ph) => {
      const r = ph.getBoundingClientRect(), d = Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom));
      if (d < bd) {
        bd = d;
        best = ph;
      }
    });
    return best?.querySelector(":scope > .vl-screen[data-page]") ?? null;
  }
  hintAt(h) {
    const r = this.root?.getBoundingClientRect();
    if (!r || !this.ptr) {
      h.addClass("is-hidden");
      return;
    }
    h.removeClass("is-hidden");
    h.setCssStyles({ left: `${this.ptr.x - r.left + 14}px`, top: `${this.ptr.y - r.top + 16}px` });
  }
  // the measure shown, drawn again for the screen as it is now: another zoom (its boxes kept: they are in screen
  // points), or a redraw (read again: the screen may have changed)
  remeasure(fresh = true) {
    const m = this.measured, scr = m && this.wall?.querySelector(`.vl-screen[data-page="${m.page}"]`), p = m && this.doc.pages.find((x) => x.id === m.page);
    if (!m || !scr || !p) return;
    this.drawMeasure(p, scr, m.area, scr.getBoundingClientRect().width / (scr.offsetWidth || 1), fresh ? void 0 : m.model);
  }
  unmeasure() {
    this.measured = null;
    this.wall?.querySelectorAll(".vl-meas").forEach((el) => el.remove());
    this.wall?.querySelectorAll(".has-meas").forEach((el) => el.removeClass("has-meas"));
  }
  // the screen's blocks and their items as boxes in screen points (items read as drawn), with names for the copied text
  measureModel(p, scr) {
    const name = /* @__PURE__ */ new Map(), groups = [];
    for (const { block: b } of this.layers(p)) {
      const box = { L: b.x, T: b.y, W: b.w, H: b.h };
      name.set(box, `block "${b.name}" (${b.id})`);
      const bEl = scr.querySelector(`[data-block="${b.id}"]`), kids = /* @__PURE__ */ new Map();
      const add = (it) => {
        const q = bEl && this.itemBox(bEl, b, it);
        if (!q || q.W <= 0 || q.H <= 0) return null;
        const ib = { L: q.L + b.x, T: q.T + b.y, W: q.W, H: q.H };
        name.set(ib, `${this.itemRef(it, 30)} in "${b.name}"`);
        if (it.items?.length) kids.set(ib, { boxes: it.items.map(add).filter((x) => !!x) });
        return ib;
      };
      const every = b.items.map(add).filter((x) => !!x);
      groups.push({ box, every, all: outerBoxes(every), kids });
    }
    const clear = (c) => !c || c === "transparent" || /rgba\([^)]*,\s*0\)$/.test(c);
    let bg = scr.win.getComputedStyle(scr).backgroundColor;
    if (clear(bg) && scr.parentElement) bg = scr.win.getComputedStyle(scr.parentElement).backgroundColor;
    if (clear(bg)) bg = "var(--background-primary)";
    return { groups, name, W: scr.offsetWidth, H: scr.offsetHeight, bg };
  }
  drawMeasure(p, scr, A, k, model = this.measureModel(p, scr)) {
    scr.querySelectorAll(".vl-meas").forEach((el) => el.remove());
    scr.removeClass("has-meas");
    const hit = (a, b) => a.L < b.L + b.W && b.L < a.L + a.W && a.T < b.T + b.H && b.T < a.T + a.H;
    const n = (v) => Math.round(v), name = model.name;
    const groups = model.groups.filter((g) => hit(g.box, A)).map((g) => {
      const both = (x) => Math.max(0, Math.min(x.L + x.W, A.L + A.W) - Math.max(x.L, A.L)) * Math.max(0, Math.min(x.T + x.H, A.T + A.H) - Math.max(x.T, A.T));
      const cover = (x) => both(x) / (x.W * x.H || 1), on = (x) => both(x) / (A.W * A.H || 1);
      const parts = (x, l) => g.kids.get(x)?.boxes ?? l.filter((b) => insideBox(b, x));
      const nodes = [], upOf = /* @__PURE__ */ new Map();
      const walk = (l, up, depth) => {
        for (const x of outerBoxes(l)) {
          const kids = parts(x, l);
          nodes.push({ b: x, up, depth, kids });
          upOf.set(x, up);
          if (kids.length) walk(kids, x, depth + 1);
        }
      };
      walk(g.every, null, 0);
      const under = (x, c) => {
        for (let u = upOf.get(x) ?? null; u; u = upOf.get(u) ?? null) if (u === c) return true;
        return false;
      };
      const fits = nodes.filter((nd) => nd.kids.length > 0 && (on(nd.b) >= 0.75 || cover(nd.b) >= 0.9) && nodes.every((m) => m === nd || under(m.b, nd.b) || under(nd.b, m.b) || cover(m.b) < 0.5));
      const pick = fits.sort((a, b) => b.depth - a.depth)[0], C = pick?.b ?? null, list = pick ? pick.kids : g.every;
      const all = outerBoxes(list);
      return { box: g.box, top: g.all, inner: C, edge: C ?? g.box, all, items: all.filter((x) => hit(x, A)) };
    });
    const ms = [];
    const across = (a, b) => Math.min(a.T + a.H, b.T + b.H) - Math.max(a.T, b.T);
    const down = (a, b) => Math.min(a.L + a.W, b.L + b.W) - Math.max(a.L, b.L);
    const E = 1, row = (a, b) => across(a, b) > E, col = (a, b) => down(a, b) > E;
    const far = (v, B, axis) => !!B && v > Math.max(48, (axis === "x" ? B.W : B.H) * (measureCfg.farAt || 25) / 100);
    const gaps = (bs, B) => {
      const seen = /* @__PURE__ */ new Set(), ix = new Map(bs.map((b, i) => [b, i]));
      const x = (a, R) => {
        const key = `x${ix.get(a)}:${ix.get(R)}`;
        if (seen.has(key) || !(hit(a, A) || hit(R, A))) return;
        seen.add(key);
        const v = n(R.L - a.L - a.W);
        if (v > 0) ms.push({ axis: "x", from: a.L + a.W, to: R.L, at: Math.max(a.T, R.T) + across(a, R) / 2, v, far: far(v, B, "x"), what: `gap across ${name.get(a)} \u2192 ${name.get(R)}` });
      };
      const y = (a, D) => {
        const key = `y${ix.get(a)}:${ix.get(D)}`;
        if (seen.has(key) || !(hit(a, A) || hit(D, A))) return;
        seen.add(key);
        const v = n(D.T - a.T - a.H);
        if (v > 0) ms.push({ axis: "y", from: a.T + a.H, to: D.T, at: Math.max(a.L, D.L) + down(a, D) / 2, v, far: far(v, B, "y"), what: `gap down ${name.get(a)} \u2192 ${name.get(D)}` });
      };
      for (const a of bs) {
        let R = null, D = null, Lt = null, U = null;
        for (const b of bs) {
          if (b === a) continue;
          if (row(a, b) && b.L >= a.L + a.W - E && (!R || b.L < R.L)) R = b;
          if (row(a, b) && b.L + b.W <= a.L + E && (!Lt || b.L + b.W > Lt.L + Lt.W)) Lt = b;
          if (col(a, b) && b.T >= a.T + a.H - E && (!D || b.T < D.T)) D = b;
          if (col(a, b) && b.T + b.H <= a.T + E && (!U || b.T + b.H > U.T + U.H)) U = b;
        }
        if (R) x(a, R);
        if (Lt) x(Lt, a);
        if (D) y(a, D);
        if (U) y(U, a);
      }
    };
    gaps(outerBoxes(groups.map((g) => g.box)), null);
    for (const g of groups) {
      gaps(g.all, g.inner ?? g.box);
      const B = g.edge;
      for (const x of g.items) {
        const others = g.all.filter((o) => o !== x), mid = (a, l) => a + l / 2;
        const pad = (axis, from, to, side, clear) => {
          const v = n(to - from);
          if (clear && v > 0) ms.push({ axis, from, to, at: axis === "x" ? mid(x.T, x.H) : mid(x.L, x.W), v, far: far(v, B, axis), what: `padding ${side} ${name.get(x)}` });
        };
        pad("x", B.L, x.L, "left", !others.some((o) => row(o, x) && o.L + o.W <= x.L + E));
        pad("x", x.L + x.W, B.L + B.W, "right", !others.some((o) => row(o, x) && o.L >= x.L + x.W - E));
        pad("y", B.T, x.T, "top", !others.some((o) => col(o, x) && o.T + o.H <= x.T + E));
        pad("y", x.T + x.H, B.T + B.H, "bottom", !others.some((o) => col(o, x) && o.T >= x.T + x.H - E));
      }
    }
    const cfg = measureCfg, lay = createDiv({ cls: "vl-meas" + (cfg.frames === "solid" ? " is-solid" : "") });
    const dpr = scr.win.devicePixelRatio || 1, dev = (v) => Math.round(v * dpr) / dpr, line = (v) => Math.max(1, Math.round(v * dpr)) / dpr;
    const st = cfg.stripes !== "off", px2 = (v) => `${dev(v * k)}px`;
    const lw = line(cfg.weight || 1.5);
    const sr = scr.getBoundingClientRect(), frac = (v) => (v * dpr - Math.round(v * dpr)) / dpr;
    lay.setCssProps({ "--mx": `${-frac(sr.left) / k}px`, "--my": `${-frac(sr.top) / k}px`, "--mW": px2(model.W), "--mH": px2(model.H), "--mk": String(1 / k), "--mu": "1", "--mw": String(lw), "--mta": `${line(lw + 1)}px`, "--mdl": `${line(9)}px`, "--mdp": `${line(6)}px`, "--ms": `${Math.max(20, Math.min(100, cfg.strength || 100))}%`, "--hs": String(cfg.hatch), "--hw": String(cfg.hatchW), "--ha": `${Math.max(5, Math.min(100, cfg.hatchS))}%` });
    const place2 = (el, b) => el.setCssStyles({ left: px2(b.L), top: px2(b.T), width: px2(b.W), height: px2(b.H) });
    if (cfg.content !== "show") {
      const cover = lay.createDiv({ cls: "vl-meas-cover" });
      place2(cover, A);
      cover.setCssStyles({ background: model.bg, opacity: String(cfg.content === "hide" ? 1 : 1 - Math.max(0, Math.min(100, cfg.dim)) / 100) });
    }
    const areaEl = lay.createDiv({ cls: "vl-meas-area" });
    place2(areaEl, A);
    const step = cfg.step > 0 ? cfg.step : snap.grid;
    if (cfg.grid && step * k >= 6) {
      areaEl.addClass("has-grid");
      areaEl.setCssProps({ "--gs": px2(step) });
      areaEl.setCssStyles({ backgroundPosition: `${px2(-A.L)} ${px2(-A.T)}` });
    }
    const clip = lay.createDiv({ cls: "vl-meas-clip" });
    place2(clip, A);
    const inner = clip.createDiv({ cls: "vl-meas-in" });
    inner.setCssStyles({ left: px2(-A.L), top: px2(-A.T), width: px2(model.W), height: px2(model.H) });
    for (const g of groups) {
      if (st) {
        const B = g.box, h = inner.createDiv({ cls: "vl-meas-hatch" });
        place2(h, B);
        const holes = g.top.map((x) => `M${(x.L - B.L) * k} ${(x.T - B.T) * k}h${x.W * k}v${x.H * k}h${-x.W * k}Z`).join("");
        h.setCssStyles({ clipPath: `path(evenodd, "M0 0H${B.W * k}V${B.H * k}H0Z${holes}")` });
      }
      place2(inner.createDiv({ cls: "vl-meas-frame is-block" }), g.box);
      if (g.inner) place2(inner.createDiv({ cls: "vl-meas-frame is-group" }), g.inner);
      for (const x of g.items) place2(inner.createDiv({ cls: "vl-meas-frame" }), x);
    }
    const LW = 6, LH = 15, g1 = 2 / k, taken = [];
    const dims = (t) => ({ w: (t.length * LW + 8) / k, h: LH / k });
    const clamp = (x, y, w, h) => ({ L: Math.max(g1, Math.min(model.W - w - g1, x)), T: Math.max(g1, Math.min(model.H - h - g1, y)), W: w, H: h });
    const free = (q) => !taken.some((t) => q.L < t.L + t.W + g1 && t.L < q.L + q.W + g1 && q.T < t.T + t.H + g1 / 2 && t.T < q.T + q.H + g1 / 2);
    const draw = (t, q, cls) => {
      const s = lay.createSpan({ cls: `vl-meas-tag ${cls}`, text: t });
      s.setCssStyles({ left: px2(q.L), top: px2(q.T), width: px2(q.W) });
      taken.push(q);
      return s;
    };
    const spot = (b, s, w, h) => {
      const cx = b.L + b.W / 2 - w / 2, cy = b.T + b.H / 2 - h / 2;
      const [x, y] = s === "below" ? [cx, b.T + b.H + g1] : s === "above" ? [cx, b.T - g1 - h] : s === "in" ? [cx, cy] : s === "right" ? [b.L + b.W + g1, cy] : s === "left" ? [b.L - g1 - w, cy] : [b.L + g1, b.T + g1];
      return clamp(x, y, w, h);
    };
    const size2 = (b, spots, cls) => {
      const t = `${n(b.W)} \xD7 ${n(b.H)}`, { w, h } = dims(t);
      draw(t, spots.map((s) => spot(b, s, w, h)).find(free) ?? spot(b, spots[0], w, h), `is-size ${cls}`);
    };
    const sz = (b) => `${n(b.W)} \xD7 ${n(b.H)}`;
    size2(A, ["below", "above"], "is-area");
    const shown = ms.filter((m) => {
      const c = (m.from + m.to) / 2, [x, y] = m.axis === "x" ? [c, m.at] : [m.at, c];
      return x >= A.L && x <= A.L + A.W && y >= A.T && y <= A.T + A.H;
    });
    for (const m of [...shown.filter((x) => !x.far), ...shown.filter((x) => x.far && cfg.far !== "hide")]) {
      const t = String(m.v), { w, h } = dims(t), c = (m.from + m.to) / 2;
      const q = m.axis === "x" ? clamp(c - w / 2, m.at - h / 2, w, h) : clamp(m.at - w / 2, c - h / 2, w, h);
      if (!free(q)) continue;
      const bar = inner.createDiv({ cls: `vl-meas-bar is-${m.axis}${m.far ? " is-far" : ""}` }), len = px2(Math.max(0, m.to - m.from));
      if (m.axis === "x") bar.setCssStyles({ left: px2(m.from), width: len, top: px2(m.at) });
      else bar.setCssStyles({ top: px2(m.from), height: len, left: px2(m.at) });
      draw(t, q, `is-gap${m.far ? " is-far" : ""}`);
    }
    for (const g of groups) for (const x of g.items) size2(x, ["below", "above", "in", "right", "left"], "");
    for (const g of groups) size2(g.box, ["corner"], "is-block");
    for (const g of groups) if (g.inner) size2(g.inner, ["above", "below", "left", "right"], "is-block");
    scr.appendChild(lay);
    scr.addClass("has-meas");
    const lines = [`Measured on screen "${p.name}" (${p.id}): area x ${n(A.L)} y ${n(A.T)}, ${sz(A)}`];
    for (const g of groups) {
      lines.push(`- ${name.get(g.box)}: ${sz(g.box)}`);
      if (g.inner) lines.push(`  - inside ${name.get(g.inner)}: ${sz(g.inner)}`);
      for (const x of g.items) lines.push(`  - ${name.get(x)}: ${sz(x)}`);
    }
    for (const m of shown) lines.push(`- ${m.what}: ${m.v}`);
    this.measured = { page: p.id, area: A, model, text: lines.join("\n") };
  }
  copyMeasure() {
    const t = this.measured?.text;
    if (!t) return;
    (this.root?.win ?? window).navigator.clipboard.writeText(t).then(() => this.hint("Measures copied"), () => this.writer("Copy the measures", t, () => {
    }));
  }
  // the chosen items move together, each from its own gravity point (snapped to the grid; Alt 1 px); a tap chooses
  // the one under the pointer alone
  dragItems(e, p, scr, hitB, hitId) {
    const list = this.manyItems, z = this.v.zoom, x0 = e.clientX, y0 = e.clientY;
    const start = list.map((x) => ({ ...x, dx: x.it.dx ?? 0, dy: x.it.dy ?? 0 }));
    const one = list.every((x) => x.b === hitB) ? hitB : null, bEl = one ? scr.querySelector(`[data-block="${one.id}"]`) : null;
    const ids = new Set(list.map((x) => x.it.id)), boxes = one && bEl ? list.map((x) => this.itemBox(bEl, one, x.it)).filter((r) => !!r) : [];
    const U = boxes.length ? (() => {
      const L = Math.min(...boxes.map((r) => r.L)), T = Math.min(...boxes.map((r) => r.T));
      return { L, T, W: Math.max(...boxes.map((r) => r.L + r.W)) - L, H: Math.max(...boxes.map((r) => r.T + r.H)) - T };
    })() : null;
    const lines = one && bEl && U ? this.itemLines(bEl, one, list[0].it, ids) : { x: [], y: [] };
    let moved = false;
    scr.setPointerCapture(e.pointerId);
    const move = (m) => {
      const dx = (m.clientX - x0) / z, dy = (m.clientY - y0) / z;
      if (!moved && Math.abs(dx) + Math.abs(dy) < 3) return;
      if (!moved) {
        moved = true;
        this.begin();
      }
      const sn = (v) => m.altKey ? Math.round(v) : Math.round(v / grid()) * grid();
      const on = snap.on && !m.altKey && !!U, reach = snap.dist / z;
      const g1 = on && U ? near([U.L + dx, U.L + U.W / 2 + dx, U.L + U.W + dx], lines.x, reach) : null, g2 = on && U ? near([U.T + dy, U.T + U.H / 2 + dy, U.T + U.H + dy], lines.y, reach) : null;
      const mx = g1 ? Math.round(dx + g1.d) : sn(dx), my = g2 ? Math.round(dy + g2.d) : sn(dy), blocks2 = /* @__PURE__ */ new Set();
      for (const s of start) {
        const [ax, ay] = axes(s.it.g);
        if (s.it.w !== "fill") s.it.dx = s.dx + (ax > 0 ? -mx : mx);
        if (s.it.h !== "fill") s.it.dy = s.dy + (ay > 0 ? -my : my);
        blocks2.add(s.b);
      }
      for (const b of blocks2) this.redrawBlock(scr, p, b);
      this.guides(scr, g1 && one ? [g1.at + one.x] : [], g2 && one ? [g2.at + one.y] : []);
    };
    const up = () => {
      scr.removeEventListener("pointermove", move);
      scr.removeEventListener("pointerup", up);
      scr.removeEventListener("pointercancel", up);
      this.guides(scr);
      if (moved) this.end();
      else this.choose({ page: p.id, block: hitB.id, item: hitId });
    };
    scr.addEventListener("pointermove", move);
    scr.addEventListener("pointerup", up);
    scr.addEventListener("pointercancel", up);
  }
  // the chosen blocks move together: their outline snaps (to the frame and the blocks not moving), those inside their
  // room stay in it; a tap (no drag) chooses the one under the pointer alone
  dragMany(e, p, scr, hit) {
    const group = this.many, z = this.v.zoom, x0 = e.clientX, y0 = e.clientY;
    const start = group.map((b) => ({ b, x: b.x, y: b.y, R: this.room(p, b), keep: !b.bleed && inRoom(b, this.room(p, b)) }));
    const L0 = Math.min(...group.map((b) => b.x)), T0 = Math.min(...group.map((b) => b.y));
    const W = Math.max(...group.map((b) => b.x + b.w)) - L0, H = Math.max(...group.map((b) => b.y + b.h)) - T0;
    let minX = -Infinity, maxX = Infinity, minY = -Infinity, maxY = Infinity;
    for (const s of start) if (s.keep) {
      minX = Math.max(minX, s.R.l - s.x);
      maxX = Math.min(maxX, s.R.r - s.x - s.b.w);
      minY = Math.max(minY, s.R.t - s.y);
      maxY = Math.min(maxY, s.R.b - s.y - s.b.h);
    }
    const lines = this.blockLines(p, hit, new Set(group.map((b) => b.id)));
    let moved = false;
    scr.setPointerCapture(e.pointerId);
    const move = (m) => {
      const dx = (m.clientX - x0) / z, dy = (m.clientY - y0) / z;
      if (!moved && Math.abs(dx) + Math.abs(dy) < 3) return;
      if (!moved) {
        moved = true;
        this.begin();
      }
      const sn = (v) => m.altKey ? Math.round(v) : Math.round(v / grid()) * grid();
      const on = snap.on && !m.altKey, reach = snap.dist / z, gx = [], gy = [];
      const L = L0 + dx, T = T0 + dy;
      const g1 = on ? near([L, L + W / 2, L + W], lines.x, reach) : null, g2 = on ? near([T, T + H / 2, T + H], lines.y, reach) : null;
      if (g1) gx.push(g1.at);
      if (g2) gy.push(g2.at);
      const mx = Math.min(maxX, Math.max(minX, (g1 ? Math.round(L + g1.d) : sn(L)) - L0));
      const my = Math.min(maxY, Math.max(minY, (g2 ? Math.round(T + g2.d) : sn(T)) - T0));
      for (const s of start) {
        s.b.x = s.x + mx;
        s.b.y = s.y + my;
        this.redrawBlock(scr, p, s.b);
      }
      this.guides(scr, gx, gy);
    };
    const up = () => {
      scr.removeEventListener("pointermove", move);
      scr.removeEventListener("pointerup", up);
      scr.removeEventListener("pointercancel", up);
      this.guides(scr);
      if (moved) this.end();
      else this.choose({ page: p.id, block: hit.id });
    };
    scr.addEventListener("pointermove", move);
    scr.addEventListener("pointerup", up);
    scr.addEventListener("pointercancel", up);
  }
  // what a tap picks and a drag takes, in the chain of items under the pointer (top first): a group not open stops it
  // (open: it, or something in it, is chosen); a drag takes the item right inside the deepest open group, else the top one
  pickLevel(b, itEl) {
    const chain = [];
    for (let e = itEl; e && !e.dataset.block; e = e.parentElement) if (e.hasClass("vl-it")) chain.unshift(e);
    const selId = this.sel?.block === b.id ? this.sel.item : void 0;
    let pick = chain[chain.length - 1], drag, open = -1;
    for (let i = 0; i < chain.length; i++) {
      const it = findItem(b.items, chain[i].dataset.id)?.item;
      if (it?.type !== "group") continue;
      if (selId && (selId === it.id || findItem(it.items ?? [], selId))) {
        open = i;
        continue;
      }
      pick = chain[i];
      break;
    }
    if (open >= 0 && chain[open + 1]) drag = chain[open + 1];
    return { pick: pick?.dataset.id, drag: drag?.dataset.id };
  }
  // a group's box fitted to its items again (after one moved in it): the items keep their place on the screen, each
  // placed from the group's top left; the group keeps its gravity
  refit(scr, b, g) {
    const bEl = scr.querySelector(`[data-block="${b.id}"]`), gEl = bEl?.querySelector(`.vl-it[data-id="${g.id}"]`);
    const box = bEl ? this.itemBox(bEl, b, g) : null;
    if (!bEl || !gEl || !box || !g.items?.length) return;
    const k = bEl.getBoundingClientRect().width / b.w, gr = gEl.getBoundingClientRect();
    const kids = g.items.map((c) => {
      const q = gEl.querySelector(`:scope > [data-id="${c.id}"]`)?.getBoundingClientRect();
      return q ? { c, L: (q.left - gr.left) / k, T: (q.top - gr.top) / k, W: q.width / k, H: q.height / k } : null;
    }).filter((x) => !!x);
    if (!kids.length) return;
    const L = Math.min(...kids.map((x) => x.L)), T = Math.min(...kids.map((x) => x.T));
    const W = Math.max(...kids.map((x) => x.L + x.W)) - L, H = Math.max(...kids.map((x) => x.T + x.H)) - T;
    for (const x of kids) {
      x.c.g = "tl";
      x.c.dx = Math.round(x.L - L);
      x.c.dy = Math.round(x.T - T);
      if (x.c.w === "fill") x.c.w = Math.round(x.W);
      if (x.c.h === "fill") x.c.h = Math.round(x.H);
    }
    const [ax, ay] = axes(g.g), nW = Math.max(1, Math.round(W)), nH = Math.max(1, Math.round(H));
    g.w = nW;
    g.h = nH;
    g.dx = toD(ax, box.L + L, nW, b.w);
    g.dy = toD(ay, box.T + T, nH, b.h);
  }
  // Ctrl+G: the chosen items (of one block) become one group, where they are; Ctrl+Shift+G: a group's items back in the block
  groupSel() {
    const p = this.page();
    if (!p) return;
    let list = this.manyItems;
    if (!list.length) {
      const f = this.item(), b2 = this.block();
      if (f && b2 && b2.items.includes(f.item)) list = [{ b: b2, it: f.item }];
    }
    if (!list.length) return;
    const b = list[0].b;
    if (list.some((x) => x.b !== b)) {
      new import_obsidian3.Notice("Vellum: a group holds items of one block; choose items in one block");
      return;
    }
    const bEl = this.wall.querySelector(`.vl-screen [data-block="${b.id}"]`);
    if (!bEl) return;
    const boxes = list.map((x) => ({ it: x.it, r: this.itemBox(bEl, b, x.it) })).filter((x) => !!x.r).sort((a, c) => b.items.indexOf(a.it) - b.items.indexOf(c.it));
    if (!boxes.length) return;
    const L = Math.min(...boxes.map((x) => x.r.L)), T = Math.min(...boxes.map((x) => x.r.T));
    const W = Math.max(...boxes.map((x) => x.r.L + x.r.W)) - L, H = Math.max(...boxes.map((x) => x.r.T + x.r.H)) - T;
    const g = { id: uid(), type: "group", g: "tl", dx: Math.round(L), dy: Math.round(T), w: Math.max(1, Math.round(W)), h: Math.max(1, Math.round(H)), items: [] };
    this.edit(() => {
      b.items.splice(b.items.indexOf(boxes[boxes.length - 1].it) + 1, 0, g);
      for (const x of boxes) {
        const c = x.it;
        c.g = "tl";
        c.dx = Math.round(x.r.L - L);
        c.dy = Math.round(x.r.T - T);
        if (c.w === "fill") c.w = Math.round(x.r.W);
        if (c.h === "fill") c.h = Math.round(x.r.H);
        b.items.splice(b.items.indexOf(c), 1);
        g.items.push(c);
      }
      this.sel = { page: p.id, block: b.id, item: g.id };
    });
  }
  // Ctrl+Shift+G: a group's, a row's or a column's items become items of what holds it, where they are drawn (a row's
  // look stays behind them as a shape); they are chosen
  ungroup() {
    const f = this.item(), b = this.block(), p = this.page(), g = f?.item;
    if (!g || !b || !p || !canUngroup(g, parentOf(b.items, g.id))) return;
    const kids = (g.items ?? []).map((c) => ({ block: b.id, item: c.id }));
    this.edit(() => {
      ungroupBlock(this.theme, this.root?.doc ?? activeDocument, b, /* @__PURE__ */ new Set([g.id]));
    }, false);
    this.chooseItems(p, kids);
  }
  // every row and column in these blocks taken apart, rows in rows too (groups stay)
  ungroupAll(p, blocks2) {
    let n = 0;
    this.edit(() => {
      for (const b of blocks2) n += ungroupBlock(this.theme, this.root?.doc ?? activeDocument, b);
    });
    new import_obsidian3.Notice(n ? `Vellum: ${n} rows and columns taken apart` : "Vellum: no rows or columns to take apart");
  }
  typeInPlace(e, p) {
    const at = (this.root?.doc ?? activeDocument).elementFromPoint(e.clientX, e.clientY);
    const itEl = at?.closest(".vl-it"), bEl = at?.closest("[data-block]");
    const b = bEl ? this.blocks(p).find((x) => x.id === bEl.dataset.block) : void 0;
    const f = b && itEl?.dataset.id ? findItem(b.items, itEl.dataset.id) : null;
    if (!b || !f) return;
    this.choose({ page: p.id, block: b.id, item: f.item.id });
    if (f.item.type !== "text") return;
    if (import_obsidian3.Platform.isMobile) {
      this.writeItem(b, f.item.id);
      return;
    }
    const el = (this.wall ?? activeDocument).querySelector(`.vl-it[data-id="${f.item.id}"]`);
    if (!el) return;
    el.contentEditable = "true";
    el.addClass("is-typing");
    el.focus({ preventScroll: true });
    el.doc.getSelection()?.selectAllChildren(el);
    el.addEventListener("keydown", (k) => {
      if (k.key === "Escape" || k.key === "Enter" && !k.shiftKey) {
        k.preventDefault();
        el.blur();
      }
    });
    el.addEventListener("blur", () => this.edit(() => {
      f.item.v = el.innerText.replace(/\n$/, "");
    }), { once: true });
  }
  writeItem(b, id) {
    const it = findItem(b.items, id)?.item;
    if (it?.type === "text") this.writer("Text", it.v ?? "", (v) => this.edit(() => {
      it.v = v;
    }));
  }
  // one level up (Esc, the mouse's back button): several chosen or a mark → the page; an item in a group → the group;
  // any other item, or a block → the page; the page → nothing
  up() {
    const s = this.sel;
    if (!s) return;
    if (s.mark || this.many.length || this.manyItems.length) {
      this.choose({ page: s.page });
      return;
    }
    const b = this.block(), par = s.item && b ? parentOf(b.items, s.item) : null;
    this.choose(par?.type === "group" ? { page: s.page, block: s.block, item: par.id } : s.block ? { page: s.page } : null);
  }
  // ---- keys (only when not typing in a field)
  key(e) {
    if (this.handle(e)) {
      e.preventDefault();
      if (e.key === "Escape") e.stopImmediatePropagation();
      else e.stopPropagation();
    }
  }
  handle(e) {
    const typing = e.target.closest("input, textarea, select, [contenteditable]");
    const mod = e.ctrlKey || e.metaKey, k = e.key.toLowerCase(), c = comboOf(e), is = (id) => c !== "" && c === keyOf2(id);
    const editing = !this.v.show && !this.v.map;
    const wasd = { w: "ArrowUp", a: "ArrowLeft", s: "ArrowDown", d: "ArrowRight" }[k];
    const key = wasd && !mod && !e.altKey && !KEY_ACTIONS.some((a) => keyOf2(a.id) === c) ? wasd : e.key;
    if (is("save")) {
      this.save();
      return true;
    }
    if (is("reference") && !typing && this.measured) {
      this.copyMeasure();
      return true;
    }
    if (is("reference") && !typing) {
      this.copyReference();
      return true;
    }
    if (typing) return false;
    if (is("undo")) {
      this.undo();
      return true;
    }
    if (is("redo") || mod && !e.shiftKey && !e.altKey && k === "y") {
      this.redo();
      return true;
    }
    if (is("duplicate")) {
      this.duplicate();
      return true;
    }
    for (const m of ["edit", "show", "map"]) if (is(m)) {
      if (m === "map" !== !!this.v.map || m === "show" !== (!!this.v.show && !this.v.map)) this.setMode(m);
      return true;
    }
    if ((is("prev") || is("next")) && !this.v.map) {
      this.showGo(is("prev") ? -1 : 1);
      return true;
    }
    const free = (k2) => c === k2 && !KEY_ACTIONS.some((a) => keyOf2(a.id) === c);
    if (is("screens") || free("[")) {
      this.flipRail();
      return true;
    }
    if ((is("panel") || free("]")) && editing && !import_obsidian3.Platform.isMobile) {
      this.flipPanel();
      return true;
    }
    if (is("notes") && editing) {
      this.toggleMarks();
      return true;
    }
    if (is("note") && editing) {
      this.markTool();
      return true;
    }
    const alt = e.key === "Alt" && !mod && !e.shiftKey;
    if (is("measure") || alt && !this.ptrDown) {
      if (!alt && !e.repeat && this.measured) this.unmeasure();
      if (!this.measuring && this.root) {
        this.measuring = true;
        this.root.addClass("is-measuring");
        const h = this.root.createDiv({ cls: "vl-meas-hint" });
        h.createEl("kbd", { text: alt ? "Alt" : keyText(keyOf2("measure")) });
        h.createSpan({ text: "+ drag to measure" });
        this.hintAt(h);
      }
      return true;
    }
    if (e.key === "Escape" && this.measured) {
      this.unmeasure();
      return true;
    }
    if (is("before") && !this.v.map) {
      const cur = this.current();
      if (!this.holdBefore && cur && this.changed(cur)) {
        this.holdBefore = true;
        this.drawPages();
      }
      return true;
    }
    if (is("fit")) {
      this.fitKey();
      return true;
    }
    if (is("history") && this.store) {
      this.openHistory(!this.histOpen);
      return true;
    }
    if (e.key === "Escape" && this.marking) {
      this.marking = false;
      this.drawPages();
      return true;
    }
    if (e.key === "Escape" && this.sel?.mark) {
      this.choose({ page: this.sel.page });
      return true;
    }
    if (e.key === "Escape" && this.devOpen) {
      this.openDevice(false);
      return true;
    }
    if (e.key === "Escape" && this.lookOpen) {
      this.openLooks(false);
      return true;
    }
    if (e.key === "Escape" && this.histOpen) {
      this.openHistory(false);
      return true;
    }
    if (is("ungroup") && editing) {
      this.ungroup();
      return true;
    }
    if (is("group") && editing) {
      this.groupSel();
      return true;
    }
    if (this.v.map && !mod && (key.startsWith("Arrow") || key === "Enter")) {
      const cur = this.current();
      if (key === "Enter") {
        if (cur) this.mapPick(cur);
      } else if (!e.shiftKey && cur) this.mapStep(cur, key);
      return true;
    }
    if (this.v.show && !this.v.map && !mod && (key === "ArrowLeft" || key === "ArrowRight" || key === "PageUp" || key === "PageDown")) {
      this.showGo(key === "ArrowLeft" || key === "PageUp" ? -1 : 1);
      return true;
    }
    if (is("full") || import_obsidian3.Platform.isMacOS && e.ctrlKey && e.metaKey && !e.altKey && !e.shiftKey && k === "f") {
      if (this.full()) void this.root?.doc.exitFullscreen();
      else this.fullOn();
      return true;
    }
    const bars = is("bars") || c === "Mod+." && !KEY_ACTIONS.some((a) => keyOf2(a.id) === c);
    if (bars && this.full()) {
      void this.root?.doc.exitFullscreen();
      return true;
    }
    if (bars) {
      this.setBars(this.v.bars === false);
      return true;
    }
    if (e.key === "Escape" && !this.sel && this.full()) {
      void this.root?.doc.exitFullscreen();
      return true;
    }
    if (e.key === "Escape" && !this.sel && this.v.bars === false) {
      this.setBars(true);
      return true;
    }
    if (is("overlay")) {
      this.ov.show = !this.ov.show;
      this.keepOv();
      this.drawPages();
      return true;
    }
    if (is("all") && editing) {
      const p = this.current();
      if (p) this.chooseMany(p, this.blocks(p).filter((b) => !b.lock).map((b) => b.id));
      return true;
    }
    if (e.key === "Escape" && !this.sel) return true;
    if (e.key === "Escape" && (this.many.length || this.manyItems.length)) {
      this.choose({ page: this.sel.page });
      return true;
    }
    if (e.key === "Escape") {
      this.up();
      return true;
    }
    if (e.key === "Delete" || e.key === "Backspace") {
      this.remove();
      return true;
    }
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[key];
    if (d && this.mark()) {
      const m = this.mark(), st = e.shiftKey ? grid() : 1;
      this.edit(() => {
        m.x += d[0] * st;
        m.y += d[1] * st;
      }, false);
      return true;
    }
    if (d && (this.many.length || this.manyItems.length)) {
      this.nudge(d[0] * (e.shiftKey ? grid() : 1), d[1] * (e.shiftKey ? grid() : 1));
      return true;
    }
    if (d && this.sel?.block) {
      this.nudge(d[0] * (e.shiftKey ? grid() : 1), d[1] * (e.shiftKey ? grid() : 1));
      return true;
    }
    return false;
  }
  nudge(dx, dy) {
    const f = this.item(), b = this.block(), many = this.many, mi = this.manyItems;
    const key = JSON.stringify([this.sel, many.map((g) => g.id), mi.map((x) => x.it.id)]), now = Date.now(), run = this.nudgeRun;
    const join = !!run && run.key === key && now - run.at < 1e3 && this.past.length === run.past;
    const step = join ? "none" : "design", before = this.past.length;
    const after = () => {
      this.nudgeRun = join && run ? { ...run, at: now } : this.past.length > before ? { key, at: now, past: this.past.length } : null;
    };
    if (mi.length) {
      this.edit(() => {
        for (const { it } of mi) {
          const [ax, ay] = axes(it.g);
          if (it.w !== "fill") it.dx = (it.dx ?? 0) + (ax > 0 ? -dx : dx);
          if (it.h !== "fill") it.dy = (it.dy ?? 0) + (ay > 0 ? -dy : dy);
        }
      }, false, step);
      after();
      return;
    }
    if (many.length) {
      const p = this.page();
      this.edit(() => {
        for (const g of many) {
          const R = this.room(p, g), keep = !g.bleed && inRoom(g, R);
          g.x += dx;
          g.y += dy;
          if (keep) clampTo(g, R, false);
        }
      }, false, step);
      after();
      return;
    }
    this.edit(() => {
      if (f) {
        const [ax, ay] = axes(f.item.g);
        if (f.item.w !== "fill") f.item.dx = (f.item.dx ?? 0) + (ax > 0 ? -dx : dx);
        if (f.item.h !== "fill") f.item.dy = (f.item.dy ?? 0) + (ay > 0 ? -dy : dy);
      } else if (b) {
        const p = this.page(), R = this.room(p, b), keep = !b.bleed && inRoom(b, R);
        b.x += dx;
        b.y += dy;
        if (keep) clampTo(b, R, false);
      }
    }, true, step);
    after();
  }
  duplicate() {
    const f = this.item(), b = this.block(), p = this.page(), many = this.many, mi = this.manyItems, mk = this.mark();
    if (mk && p) {
      const c = { ...JSON.parse(JSON.stringify(mk)), id: uid(), x: mk.x + 16, y: mk.y + 16 };
      delete c.by;
      this.edit(() => {
        p.marks.push(c);
        this.sel = { page: p.id, mark: c.id };
      });
      return;
    }
    if (mi.length && p) {
      const out = [];
      this.edit(() => {
        for (const { b: ib, it } of mi) {
          const c = cloneItem(it);
          ib.items.splice(ib.items.indexOf(it) + 1, 0, c);
          out.push({ block: ib.id, item: c.id });
        }
      }, false);
      this.chooseItems(p, out);
      return;
    }
    if (many.length && p) {
      const down = Math.max(...many.map((g) => g.y + g.h)) - Math.min(...many.map((g) => g.y)) + 8, ids = [];
      this.edit(() => {
        for (const g of many) {
          const c = { ...JSON.parse(JSON.stringify(g)), id: uid(), y: g.y + down };
          c.items = g.items.map(cloneItem);
          this.blocks(p).push(c);
          ids.push(c.id);
        }
      }, false);
      this.chooseMany(p, ids);
      return;
    }
    if (this.sel?.block && !b) return;
    if (f) this.edit(() => {
      const c = cloneItem(f.item);
      f.list.splice(f.list.indexOf(f.item) + 1, 0, c);
      this.sel = { ...this.sel, item: c.id };
    });
    else if (b && p) this.edit(() => {
      const c = { ...JSON.parse(JSON.stringify(b)), id: uid(), y: b.y + b.h + 8 };
      c.items = b.items.map(cloneItem);
      this.blocks(p).push(c);
      this.sel = { page: p.id, block: c.id };
    });
    else if (p) this.edit(() => {
      const c = { ...JSON.parse(JSON.stringify(p)), id: uid(), name: p.name + " copy" };
      this.doc.pages.splice(this.doc.pages.indexOf(p) + 1, 0, c);
      this.sel = { page: c.id };
    });
  }
  remove() {
    const f = this.item(), b = this.block(), p = this.page(), many = this.many, mi = this.manyItems, mk = this.mark();
    if (mk && p) {
      this.edit(() => {
        p.marks = p.marks.filter((m) => m !== mk);
        if (!p.marks.length) delete p.marks;
        this.sel = { page: p.id };
      }, true, "back");
      return;
    }
    if (mi.length && p) {
      this.edit(() => {
        for (const { b: ib, it } of mi) ib.items.splice(ib.items.indexOf(it), 1);
        this.sel = { page: p.id };
      });
      return;
    }
    if (many.length && p) {
      this.edit(() => {
        const l = this.blocks(p);
        for (const g of many) l.splice(l.indexOf(g), 1);
        this.sel = { page: p.id };
      });
      return;
    }
    if (f) this.edit(() => {
      f.list.splice(f.list.indexOf(f.item), 1);
      this.sel = { page: p.id, block: b.id };
    });
    else if (b && p) this.edit(() => {
      const l = this.blocks(p);
      l.splice(l.indexOf(b), 1);
      this.sel = { page: p.id };
    });
  }
  // ---- the panel: only what is chosen, as controls
  drawPanel() {
    this.closePicker();
    this.parentClose?.();
    this.keepTop = this.panel?.querySelector(".vl-pbody")?.scrollTop ?? 0;
    this.panel?.remove();
    this.panel = null;
    this.getters.clear();
    this.drawBar();
    this.panelBody();
    this.drawDevice();
    this.drawLooks();
    if (import_obsidian3.Platform.isMobile && this.v.fit && this.pending === null) this.drawPages();
  }
  panelBody() {
    if (!this.side?.isConnected || this.v.show || !this.sel && import_obsidian3.Platform.isMobile || !import_obsidian3.Platform.isMobile && this.v.panel === false || this.v.map) return;
    const p = this.page() ?? this.current();
    if (!p) return;
    const P = this.panel = this.side.createDiv({ cls: "vl-panel" + (import_obsidian3.Platform.isMobile ? " is-sheet" : "") });
    if (!import_obsidian3.Platform.isMobile) {
      const pw = Number(getLocal("vellum:panelW")) || 300;
      P.style.width = `${pw}px`;
      const g = P.createDiv({ cls: "vl-pgrip" });
      g.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        g.setPointerCapture(e.pointerId);
        g.addClass("is-on");
        const x0 = e.clientX, w0 = P.offsetWidth;
        const mv = (m) => {
          P.style.width = `${Math.min(600, Math.max(240, w0 - (m.clientX - x0)))}px`;
        };
        const up = () => {
          g.removeEventListener("pointermove", mv);
          g.removeEventListener("pointerup", up);
          g.removeClass("is-on");
          try {
            setLocal("vellum:panelW", String(P.offsetWidth));
          } catch {
          }
          if (this.v.fit) this.drawPages();
        };
        g.addEventListener("pointermove", mv);
        g.addEventListener("pointerup", up);
      });
    }
    const b = this.block(), f = this.item(), inh = !b ? this.layer() : void 0;
    const head = P.createDiv({ cls: "vl-crumb" });
    const crumb = (text, s, on) => {
      const c = head.createEl("button", { text, cls: on ? "is-on" : "" });
      c.addEventListener("click", () => this.choose(s));
    };
    const many = this.many, mi = this.manyItems;
    crumb(p.name, { page: p.id }, !b && !many.length && !mi.length && !this.sel?.mark);
    if (many.length) {
      head.createSpan({ text: "\u203A" });
      crumb(`${many.length} blocks`, this.sel, true);
    }
    if (mi.length) {
      head.createSpan({ text: "\u203A" });
      crumb(`${mi.length} items`, this.sel, true);
    }
    const mk0 = this.mark();
    if (mk0) {
      head.createSpan({ text: "\u203A" });
      crumb(mk0.text?.split("\n")[0].slice(0, 20) || { note: "Note", area: "Area", line: "Guide line" }[mk0.kind], this.sel, true);
    }
    if (b) {
      head.createSpan({ text: "\u203A" });
      crumb(b.name, { page: p.id, block: b.id }, !f);
    } else if (inh) {
      head.createSpan({ text: "\u203A" });
      crumb(inh.block.name, { page: p.id, block: inh.block.id }, true);
    }
    if (f) {
      head.createSpan({ text: "\u203A" });
      crumb(label(f.item), this.sel, true);
    }
    const acts = head.createDiv({ cls: "vl-hacts" });
    const refB = this.btn(acts, "link", `Copy reference: one line that points at it, or at everything chosen (${keyText(keyOf2("reference"))})`, () => this.copyReference(refB));
    const agB = this.btn(acts, "clipboard-copy", "Copy for the agent: the reference, its JSON now, and a line for what to change", () => this.copyForAgent(agB));
    const one = !many.length && !mi.length && !this.sel?.mark ? f?.item ?? b : void 0;
    if (one) {
      const x = one;
      this.btn(acts, x.lock ? "lock" : "lock-open", x.lock ? "Locked: a click on the screen goes through it. Click to unlock" : "Lock it: a click on the screen goes through it", () => this.edit(() => {
        if (x.lock) delete x.lock;
        else x.lock = true;
      })).toggleClass("is-on", !!x.lock);
    }
    if (f || b || many.length || mi.length || this.sel?.mark) {
      this.btn(acts, "copy", `Duplicate (${keyText(keyOf2("duplicate"))})`, () => this.duplicate());
      this.btn(acts, "trash-2", "Delete (Delete)", () => this.remove());
    } else if (!inh) {
      this.btn(acts, "copy", "Duplicate the screen", () => this.duplicate());
      this.btn(acts, "trash-2", "Delete the screen", () => this.edit(() => {
        this.doc.pages.splice(this.doc.pages.indexOf(p), 1);
        this.sel = null;
      }));
    }
    if (this.sel) this.btn(acts, "x", "Let go (Esc)", () => this.choose(null)).addClass("vl-close");
    const body = P.createDiv({ cls: "vl-pbody" });
    const mk = this.mark();
    if (mk) this.markPanel(body, p, mk);
    else if (many.length) this.groupPanel(body, many);
    else if (mi.length) this.itemsPanel(body, mi);
    else if (f && b) this.itemPanel(body, b, f.item, b.items.includes(f.item));
    else if (b) this.blockPanel(body, p, b);
    else if (inh) this.framePanel(body, p, inh);
    else this.pagePanel(body, p);
    body.scrollTop = this.keepTop;
    this.keepTop = 0;
  }
  // what is chosen, written for a coding agent: where it lives (the folder, the file, the screen, the block, the item),
  // what it is now (its JSON), and a line for what to change. Pasted to the agent, no need to describe which thing it is
  // one line per block: the file, the block, the item (ids to search for); several chosen give several lines
  // (several blocks: one line naming them all; items from several blocks: one line per block)
  references() {
    const p = this.page() ?? this.current();
    if (!p) return [];
    const file = (this.store ? this.store.files.get(p.id) ?? `${this.store.dir}/${p.name}.json` : `${this.ctx?.sourcePath ?? "the note"} \u203A ${p.name}`) + (this.land ? " (landscape)" : "");
    const many = this.many, mi = this.manyItems;
    if (many.length) return [`${file} \u203A ${many.map((b2) => `${b2.name} (${b2.id})`).join(", ")}`];
    if (mi.length) {
      const by = /* @__PURE__ */ new Map();
      for (const x of mi) {
        const l = by.get(x.b);
        if (l) l.push(x.it);
        else by.set(x.b, [x.it]);
      }
      return [...by].map(([b2, its]) => `${file} \u203A ${b2.name} (${b2.id}) \u203A ${its.map((it) => this.itemRef(it, 30)).join(", ")}`);
    }
    const b = this.block() ?? this.layer()?.block, f = this.item();
    const parts = [file];
    if (b) parts.push(`${b.name} (${b.id})`);
    if (f) parts.push(this.itemRef(f.item, 30));
    return [parts.join(" \u203A ")];
  }
  // an item in a reference: its type, its words or icon, its id
  itemRef(it, n) {
    return `${it.type}${it.type === "text" ? ` "${(it.v ?? "").split("\n")[0].slice(0, n)}"` : it.type === "icon" ? ` ${it.name ?? ""}` : ""} ${it.id}`;
  }
  copyReference(at) {
    const r = this.references();
    if (!r.length) return;
    const t = r.map((x) => `[${x}]`).join("\n");
    (this.root?.win ?? window).navigator.clipboard.writeText(t).then(() => this.hint(r.length > 1 || this.many.length || this.manyItems.length ? "References copied" : "Reference copied", at), () => this.writer("Copy this reference", t, () => {
    }));
  }
  copyForAgent(at) {
    const p = this.page() ?? this.current();
    if (!p) return;
    const b = this.block() ?? this.layer()?.block, f = this.item(), many = this.many, mi = this.manyItems;
    const file = this.store ? `${this.store.files.get(p.id) ?? `${this.store.dir}/${p.name}.json`}` : `${this.ctx?.sourcePath ?? "the note"} (a vellum block)`;
    const where = [`Vellum screen "${p.name}" (id ${p.id}) in ${file}`];
    if (this.land) where.push("its landscape layout (land)");
    const blockAt = (x) => `block "${x.name}" (id ${x.id}, kind ${x.kind}, x ${x.x} y ${x.y} w ${x.w} h ${x.h})`;
    let now;
    if (many.length) {
      where.push(`${many.length} blocks:
${many.map((x) => `- ${blockAt(x)}`).join("\n")}`);
      now = many;
    } else if (mi.length) {
      where.push(`${mi.length} items:
${mi.map((x) => `- ${this.itemRef(x.it, 40)} in block "${x.b.name}" (${x.b.id})`).join("\n")}`);
      now = mi.map((x) => x.it);
    } else {
      if (b) where.push(blockAt(b));
      if (f) where.push(`item ${this.itemRef(f.item, 40).replace(/ (\S+)$/, " (id $1)")}`);
      now = f ? f.item : b ?? { id: p.id, name: p.name, parent: p.parent, link: p.link, bg: p.bg, blocks: this.blocks(p).map((x) => `${x.name} (${x.id})`) };
    }
    const text = `${where.join(" \xB7 ")}

Now:
${JSON.stringify(now, null, 1)}

What I want changed:
`;
    const done = () => this.hint("Copied for the agent", at);
    const nav = (this.root?.win ?? window).navigator;
    nav.clipboard.writeText(text).then(done, () => this.writer("Copy this for the agent", text, () => {
    }));
  }
  // numbers shown as text (the gaps) kept live while dragging too
  livePanel() {
    for (const [el, g] of this.liveText) if (el.isConnected) el.setText(g());
    else this.liveText.delete(el);
    this.panel?.querySelectorAll("input[data-live]").forEach((i) => {
      const g = this.getters.get(i);
      if (g && i.doc.activeElement !== i) i.value = String(g());
    });
  }
  // controls
  // a section: its title and its body; fold: a click on the title folds it (kept on the device, by title)
  // a section: its title and its body. fold: a click on the title folds it (kept on the device, by title); shut: it
  // starts folded; hint: a summary in the title, shown while it is folded (what is in it)
  section(parent, title, fold = false, o = {}) {
    const sc = parent.createDiv({ cls: "vl-sec" }), h = sc.createDiv({ cls: "vl-sech" });
    h.createSpan({ text: title });
    if (o.hint) h.createSpan({ cls: "vl-sechint", text: o.hint });
    const body = sc.createDiv({ cls: "vl-secb" });
    if (!fold) return body;
    const KEY = "vellum:secstate";
    let st = {};
    try {
      st = JSON.parse(getLocal(KEY) ?? "{}");
    } catch {
    }
    if (!(title in st)) {
      try {
        if (JSON.parse(getLocal("vellum:secfold") ?? "[]").includes(title)) st[title] = true;
      } catch {
      }
    }
    h.addClass("is-fold");
    (0, import_obsidian3.setIcon)(h.createSpan({ cls: "vl-secchev" }), "chevron-down");
    sc.toggleClass("is-folded", st[title] ?? !!o.shut);
    h.addEventListener("click", () => {
      const now = !sc.hasClass("is-folded");
      sc.toggleClass("is-folded", now);
      st[title] = now;
      setLocal(KEY, JSON.stringify(st));
    });
    return body;
  }
  // a choice as a segmented control: words (an icon too, or an icon alone with its words in the tooltip)
  seg(parent, opts, on, pick, iconsOnly = false) {
    const g = parent.createDiv({ cls: "vl-seg2" + (iconsOnly ? " is-icons" : "") });
    for (const [v, text, icon] of opts) {
      const c = g.createEl("button", { cls: v === on ? "is-on" : "", attr: { "aria-label": text } });
      if (icon) (0, import_obsidian3.setIcon)(c.createSpan({ cls: "vl-seg2i" }), icon);
      if (!iconsOnly) c.createSpan({ text });
      c.addEventListener("click", () => this.edit(() => pick(v)));
    }
    return g;
  }
  // a row: its label at the left, the control at the right
  frow(parent, label2) {
    const r = parent.createDiv({ cls: "vl-frow" });
    r.createSpan({ cls: "vl-frowl", text: label2 });
    return r.createDiv({ cls: "vl-frowc" });
  }
  // a menu of choices (Obsidian's own dropdown)
  menu(parent, opts, on, pick, label2 = "") {
    const m = parent.createEl("select", { cls: "dropdown vl-menu2", attr: { "aria-label": label2 } });
    for (const [v, t] of opts) m.createEl("option", { value: v, text: t });
    m.value = on;
    m.addEventListener("change", () => this.edit(() => pick(m.value)));
    return m;
  }
  // a number: type it, or drag its label sideways to scrub; live while it changes, one undo step for the whole change
  // a number box, as ZeLedger's amount tiles: the value is text. Hold the box (a mouse or a finger), then drag up or down
  // to change it, a bubble showing the value; a quick click or tap turns it into a field to type in (Enter keeps it, Esc
  // puts it back); with the box focused, ↑ ↓ step and Enter types
  num(parent, name, get, set, o = {}) {
    const w = parent.createDiv({ cls: "vl-num", attr: { tabindex: "0", role: "spinbutton", "aria-label": name } });
    w.createSpan({ cls: "vl-numl", text: name });
    const vr = w.createDiv({ cls: "vl-numv" });
    const vt = vr.createSpan({ cls: "vl-numt" });
    if (o.unit) vr.createSpan({ cls: "vl-numu", text: o.unit });
    const st = o.step ?? 1, fmt = (v) => String(+v.toFixed(4));
    const clamp = (v) => Math.min(o.max ?? Infinity, Math.max(o.min ?? -Infinity, v));
    const show = () => {
      vt.setText(fmt(get()));
      w.setAttr("aria-valuenow", String(get()));
    };
    show();
    this.liveText.set(vt, () => fmt(get()));
    const apply = (v) => {
      set(+clamp(Math.round(v / st) * st).toFixed(6));
      this.draftPut();
      this.drawPages();
      this.drawBar();
      show();
      this.livePanel();
    };
    const type = () => {
      if (w.querySelector("input")) return;
      const i = createEl("input", { cls: "vl-numin", attr: { type: "text", inputmode: "decimal", "aria-label": name } });
      i.value = fmt(get());
      vt.replaceWith(i);
      w.addClass("is-typing");
      const v0 = get();
      this.begin();
      i.focus();
      i.select();
      let done = false;
      const fin = (keep) => {
        if (done) return;
        done = true;
        if (!keep) apply(v0);
        i.replaceWith(vt);
        w.removeClass("is-typing");
        show();
        this.end();
        this.liveText.set(vt, () => fmt(get()));
      };
      i.addEventListener("input", () => {
        const n = Number(i.value.replace(",", "."));
        if (i.value.trim() !== "" && !Number.isNaN(n)) apply(n);
      });
      i.addEventListener("keydown", (k) => {
        k.stopPropagation();
        if (k.key === "Enter") {
          k.preventDefault();
          fin(true);
          w.focus();
        }
        if (k.key === "Escape") {
          k.preventDefault();
          fin(false);
          w.focus();
        }
      });
      i.addEventListener("blur", () => fin(true));
    };
    w.addEventListener("click", (e) => {
      if (!e.target.closest(".vl-arrows")) type();
    });
    w.addEventListener("keydown", (k) => {
      if (k.target !== w) return;
      if (k.key === "Enter") {
        k.preventDefault();
        type();
      } else if (k.key === "ArrowUp" || k.key === "ArrowDown") {
        k.preventDefault();
        k.stopPropagation();
        this.begin();
        apply(get() + (k.key === "ArrowUp" ? 1 : -1) * st * editCfg.arrow * (k.shiftKey ? 10 : 1));
        this.end();
      }
    });
    this.numberExtras(w, null, name, get, set, { ...o, refresh: show, anyPointer: true, arrows: false });
    return w;
  }
  // a number box's extras: ▲▼ arrows (a press moves one arrow step, Shift ten of them, holding repeats) and hold-and-drag:
  // hold the box still, then drag up or down; a bubble shows the value and the change; letting go keeps it, a cancel
  // puts it back. host: the box; arrows: where the arrows go (false: none); set is live (one undo step per change)
  numberExtras(host, input, label2, get, set, o = {}) {
    const st = o.step ?? 1, clamp = (v) => Math.min(o.max ?? Infinity, Math.max(o.min ?? -Infinity, v));
    const put = (v) => {
      set(+clamp(Math.round(v / st) * st).toFixed(6));
      if (input) input.value = String(get());
      o.refresh?.();
      this.draftPut();
      this.drawPages();
      this.drawBar();
      this.livePanel();
    };
    if (o.arrows !== false) {
      const box = (o.arrows ?? host).createDiv({ cls: "vl-arrows" });
      for (const [dir, icon, name] of [[1, "chevron-up", "More"], [-1, "chevron-down", "Less"]]) {
        const b = box.createEl("button", { cls: "vl-arrow", attr: { "aria-label": `${name} (Shift: \xD710)`, tabindex: "-1" } });
        (0, import_obsidian3.setIcon)(b, icon);
        let wait = 0, rep = 0;
        const stop = () => {
          window.clearTimeout(wait);
          window.clearInterval(rep);
          wait = rep = 0;
          this.end();
        };
        b.addEventListener("pointerdown", (e) => {
          e.preventDefault();
          e.stopPropagation();
          this.begin();
          const once = () => put(get() + dir * st * editCfg.arrow * (e.shiftKey ? 10 : 1));
          once();
          wait = window.setTimeout(() => {
            rep = window.setInterval(once, 70);
          }, 380);
          try {
            b.setPointerCapture(e.pointerId);
          } catch {
          }
        });
        b.addEventListener("pointerup", stop);
        b.addEventListener("pointercancel", stop);
        b.addEventListener("click", (e) => e.preventDefault());
      }
    }
    let timer = 0, active = false, x0 = 0, y0 = 0, v0 = 0, id = -1, bub = null, both = false, fine = 1;
    const notches = (dy) => {
      const u = Math.abs(dy) / 9;
      return Math.sign(dy) * Math.floor(u < 10 ? u : 10 + Math.pow(u - 10, 1.35));
    };
    const fmt = (v) => String(+v.toFixed(4));
    let preview = 0;
    const light = (v) => {
      const n = +clamp(Math.round(v / st) * st).toFixed(6);
      if (n === get()) return false;
      set(n);
      if (input) input.value = String(n);
      o.refresh?.();
      if (!preview) preview = window.setTimeout(() => {
        preview = 0;
        this.drawPages();
      }, 90);
      return true;
    };
    const paint = (tick = false) => {
      if (!bub) return;
      const v = get(), d = +(v - v0).toFixed(4), ve = bub.querySelector(".vl-bubble-v");
      ve?.setText(fmt(v));
      if (tick && ve) {
        ve.removeClass("is-tick");
        void ve.offsetWidth;
        ve.addClass("is-tick");
      }
      bub.querySelector(".vl-bubble-d")?.setText(d ? `${d > 0 ? "+" : "\u2212"}${fmt(Math.abs(d))}` : "\u2195");
      bub.toggleClass("is-up", d > 0);
      bub.toggleClass("is-down", d < 0);
    };
    host.addEventListener("touchmove", (e) => {
      if (active) e.preventDefault();
    }, { passive: false });
    host.addEventListener("contextmenu", (e) => {
      if (active || timer) e.preventDefault();
    });
    const start = () => {
      timer = 0;
      active = true;
      input?.blur();
      v0 = get();
      this.begin();
      try {
        host.setPointerCapture(id);
      } catch {
      }
      host.addClass("is-scrub");
      const R = this.root;
      if (!R) return;
      bub = R.createDiv({ cls: "vl-bubble" });
      bub.createDiv({ cls: "vl-bubble-k", text: label2 });
      bub.createDiv({ cls: "vl-bubble-v" });
      bub.createDiv({ cls: "vl-bubble-d" });
      const rr = R.getBoundingClientRect(), hr = host.getBoundingClientRect();
      bub.style.left = `${Math.min(rr.width - 80, Math.max(80, hr.left - rr.left + hr.width / 2))}px`;
      bub.style.top = `${Math.max(96, hr.top - rr.top - 10)}px`;
      paint();
    };
    if (o.handle) {
      const hd = o.handle;
      hd.addClass("vl-drag");
      hd.addEventListener("pointerdown", (e) => {
        if (e.button !== 0 || active) return;
        e.preventDefault();
        e.stopPropagation();
        x0 = e.clientX;
        y0 = e.clientY;
        id = e.pointerId;
        both = true;
        try {
          hd.setPointerCapture(id);
        } catch {
        }
        start();
      });
      hd.addEventListener("pointermove", (e) => {
        if (e.pointerId === id && active) move(e);
      });
      hd.addEventListener("pointerup", (e) => {
        if (e.pointerId === id) finish(true);
      });
      hd.addEventListener("pointercancel", (e) => {
        if (e.pointerId === id) finish(false);
      });
    }
    host.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || active || !editCfg.hold || e.pointerType === "mouse" && !o.anyPointer || e.target.closest(".vl-arrows, .vl-drag, input")) return;
      x0 = e.clientX;
      y0 = e.clientY;
      id = e.pointerId;
      both = false;
      window.clearTimeout(timer);
      timer = window.setTimeout(start, 280);
    });
    const move = (e) => {
      e.preventDefault();
      fine = e.shiftKey ? 10 : 1;
      const d = (both ? y0 - e.clientY + (e.clientX - x0) : y0 - e.clientY) / (e.altKey ? 4 : 1);
      if (light(v0 + notches(d) * st * editCfg.arrow * fine)) {
        paint(true);
        if (e.pointerType !== "mouse") try {
          navigator.vibrate?.(8);
        } catch {
        }
      }
    };
    host.addEventListener("pointermove", (e) => {
      if (e.pointerId !== id || both) return;
      if (!active) {
        if (timer && Math.hypot(e.clientX - x0, e.clientY - y0) > 8) {
          window.clearTimeout(timer);
          timer = 0;
        }
        return;
      }
      move(e);
    });
    const finish = (keep) => {
      window.clearTimeout(timer);
      timer = 0;
      if (!active) return;
      active = false;
      host.removeClass("is-scrub");
      bub?.remove();
      bub = null;
      window.clearTimeout(preview);
      preview = 0;
      put(keep ? get() : v0);
      this.end();
      const eat = (c) => {
        c.preventDefault();
        c.stopPropagation();
      };
      host.addEventListener("click", eat, { capture: true, once: true });
      window.setTimeout(() => host.removeEventListener("click", eat, { capture: true }), 400);
    };
    host.addEventListener("pointerup", (e) => {
      if (e.pointerId === id && !both) finish(true);
    });
    host.addEventListener("pointercancel", (e) => {
      if (e.pointerId === id && !both) finish(false);
    });
  }
  // a choice of words or swatches: a tap is the answer
  // a choice: words, an icon (its words in the tooltip: [value, words, icon]), or a colour swatch alone (bare)
  chips(parent, opts, on, pick, swatch, bare = false) {
    const g = parent.createDiv({ cls: "vl-chips" + (opts.some((o) => o[2]) ? " is-icons" : "") + (bare ? " is-swatches" : "") });
    for (const [v, text, icon] of opts) {
      const c = g.createEl("button", { cls: "vl-chip" + (v === on ? " is-on" : "") + (icon ? " is-icon" : "") + (bare ? " is-swatch" : ""), attr: { "aria-label": text } });
      if (swatch) {
        const s = c.createSpan({ cls: "vl-sw" });
        s.style.background = swatch(v);
      }
      if (icon) {
        (0, import_obsidian3.setIcon)(c, icon);
        if (!c.querySelector("svg")) {
          c.setText(text);
          c.removeClass("is-icon");
        }
      } else if (!bare) c.appendText(text);
      c.addEventListener("click", () => this.edit(() => pick(v)));
    }
    return g;
  }
  text(parent, get, set, o = {}) {
    if (import_obsidian3.Platform.isMobile) {
      const t = parent.createDiv({ cls: "vl-text vl-tap" + (get() ? "" : " is-empty"), text: get() || o.placeholder || "" });
      t.addEventListener("click", () => this.writer(o.title ?? o.placeholder ?? "Text", get(), (v) => this.edit(() => set(v)), !!o.area));
      return t;
    }
    const i = o.area ? parent.createEl("textarea", { cls: "vl-text", attr: { rows: "2", placeholder: o.placeholder ?? "" } }) : parent.createEl("input", { cls: "vl-text", attr: { type: "text", placeholder: o.placeholder ?? "" } });
    i.value = get();
    i.addEventListener("focus", () => this.begin());
    i.addEventListener("input", () => {
      set(i.value);
      this.draftPut();
      this.drawPages();
      this.drawBar();
    });
    i.addEventListener("blur", () => this.end());
    return i;
  }
  // the writing window: centred in the part of the screen the keyboard leaves (visualViewport), Cancel / Done
  writer(title, value, done, multi = true) {
    activeDocument.querySelector(".vl-writer")?.remove();
    const dim = activeDocument.body.createDiv({ cls: "vl-writer" });
    const w = dim.createDiv({ cls: "vl-wbox" });
    const head = w.createDiv({ cls: "vl-whead" });
    const cancel = head.createEl("button", { text: "Cancel" });
    head.createSpan({ text: title });
    const ok = head.createEl("button", { text: "Done", cls: "mod-cta" });
    const box = w.createEl("textarea", { attr: { rows: multi ? "4" : "1", spellcheck: "false" } });
    box.value = value;
    const vv = window.visualViewport;
    const place2 = () => {
      const top = vv ? vv.offsetTop + vv.height / 2 : window.innerHeight / 2;
      w.style.top = `${top}px`;
    };
    place2();
    vv?.addEventListener("resize", place2);
    vv?.addEventListener("scroll", place2);
    const close = () => {
      vv?.removeEventListener("resize", place2);
      vv?.removeEventListener("scroll", place2);
      dim.remove();
    };
    for (const ev of ["pointerdown", "mousedown", "click", "touchstart"]) dim.addEventListener(ev, (e) => e.stopPropagation());
    dim.addEventListener("click", (e) => {
      if (e.target === dim) close();
    });
    cancel.addEventListener("click", close);
    ok.addEventListener("click", () => {
      const v = multi ? box.value : box.value.replace(/\n/g, " ");
      close();
      if (v !== value) done(v);
    });
    box.addEventListener("keydown", (k) => {
      if (k.key === "Enter" && (!multi || k.metaKey || k.ctrlKey)) {
        k.preventDefault();
        ok.click();
      }
      if (k.key === "Escape") close();
    });
    box.focus();
    box.setSelectionRange(box.value.length, box.value.length);
  }
  // a colour: a bar showing it (its swatch, its name or value; a tap opens the picker) and a palette row under it (the
  // theme's colours, then the recent ones): one tap picks
  colors(parent, on, pick, none = false, bar1 = false) {
    const names = Object.keys(this.theme.colors);
    const bar = parent.createEl("button", { cls: "vl-cbar", attr: { "aria-label": "Colour: open the picker" } });
    const sw = bar.createSpan({ cls: "vl-cbar-sw" }), tx = bar.createSpan({ cls: "vl-cbar-tx" });
    (0, import_obsidian3.setIcon)(bar.createSpan({ cls: "vl-cbar-ch" }), "chevron-down");
    const tiles = [];
    const show = (v) => {
      const empty = !v || v === "none";
      tiles.forEach((x) => x.toggleClass("is-on", x.getAttr("data-v") === (empty ? "none" : v)));
      sw.style.setProperty("--c", empty ? "transparent" : colorOf(this.theme, v));
      sw.toggleClass("is-none", empty);
      tx.setText(empty ? "None" : v);
      tx.toggleClass("is-name", !empty && names.includes(v));
    };
    show(on);
    bar.addEventListener("click", () => {
      if (this.picker?.anchor === bar) this.closePicker();
      else this.openPicker(bar, on, pick, show, none);
    });
    if (bar1) return;
    const opts = [...none ? ["none"] : [], ...names];
    const g = parent.createDiv({ cls: "vl-tiles2" });
    const cur = on ?? (none ? "none" : void 0);
    for (const v of opts) {
      const t = g.createEl("button", { cls: "vl-ctile" + (v === cur ? " is-on" : ""), attr: { "aria-label": v === "none" ? "No colour" : `${v}: ${this.theme.colors[v]}`, "data-v": v } });
      tiles.push(t);
      const sw2 = t.createSpan({ cls: "vl-ctsw" + (v === "none" ? " is-none" : "") });
      if (v !== "none") sw2.style.background = colorOf(this.theme, v);
      t.createSpan({ cls: "vl-ctn", text: v });
      t.addEventListener("click", () => this.edit(() => pick(v)));
    }
    const recent = this.recentColors().filter((c) => !names.includes(c)).slice(0, 4);
    if (recent.length) {
      parent.createDiv({ cls: "vl-recentl", text: "Recent" });
      const rr = parent.createDiv({ cls: "vl-tiles2 is-recent" });
      for (const c of recent) {
        const t = rr.createEl("button", { cls: "vl-ctile" + (c === on ? " is-on" : ""), attr: { "aria-label": c, "data-v": c } });
        tiles.push(t);
        t.createSpan({ cls: "vl-ctsw is-check" }).style.setProperty("--c", c);
        t.createSpan({ cls: "vl-ctn is-hex", text: /^#[0-9a-f]{6,8}$/i.test(c) ? c.slice(1).toUpperCase() : c });
        t.addEventListener("click", () => {
          this.edit(() => pick(c));
          this.keepColor(c);
        });
      }
    }
  }
  // recent custom colours, newest first (kept on the device for this vault)
  recentColors() {
    try {
      return JSON.parse(getLocal("vellum:recentColors") ?? "[]");
    } catch {
      return [];
    }
  }
  keepColor(c) {
    if (!c || c === "none" || c in this.theme.colors) return;
    setLocal("vellum:recentColors", JSON.stringify([c, ...this.recentColors().filter((x) => x !== c)].slice(0, 8)));
  }
  closePicker() {
    const p = this.picker;
    if (!p) return;
    this.picker = null;
    p.off();
    p.el.remove();
  }
  openPicker(anchor, on, pick, show, none) {
    this.closePicker();
    const R = this.root;
    if (!R) return;
    const c = this.rgbaOf(on), hsv = rgbToHsv(c.r, c.g, c.b);
    const el = R.createDiv({ cls: "vl-cpop" });
    const sq = el.createDiv({ cls: "vl-csq" }), sqk = sq.createDiv({ cls: "vl-cknob" });
    const hue = el.createDiv({ cls: "vl-cstrip is-hue" }), huek = hue.createDiv({ cls: "vl-cknob" });
    const al = el.createDiv({ cls: "vl-cstrip is-alpha" }), alk = al.createDiv({ cls: "vl-cknob" });
    const vals = el.createDiv({ cls: "vl-cvals" });
    const fields2 = vals.createDiv({ cls: "vl-cfields" });
    const modes = el.createDiv({ cls: "vl-cmodes" });
    const foot = el.createDiv({ cls: "vl-cfoot" });
    const paint = () => {
      const hueC = `hsl(${hsv.h}, 100%, 50%)`, solid2 = `rgb(${c.r}, ${c.g}, ${c.b})`;
      sq.style.setProperty("--hue", hueC);
      sqk.style.left = `${hsv.s}%`;
      sqk.style.top = `${100 - hsv.v}%`;
      sqk.style.setProperty("--c", solid2);
      huek.style.left = `${hsv.h / 360 * 100}%`;
      huek.style.setProperty("--c", hueC);
      al.style.setProperty("--c", solid2);
      alk.style.left = `${c.a * 100}%`;
      alk.style.setProperty("--c", hexOf(c));
      for (const f of refresh) f();
    };
    const refresh = [];
    const set = () => {
      const h = hexOf(c);
      pick(h);
      show(h);
      this.draftPut();
      this.drawPages();
      this.drawBar();
      paint();
    };
    const fromHsv = () => {
      const r = hsvToRgb(hsv.h, hsv.s, hsv.v);
      c.r = r.r;
      c.g = r.g;
      c.b = r.b;
    };
    const drag = (area, at) => {
      area.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        this.begin();
        area.setPointerCapture(e.pointerId);
        const go = (m) => {
          const r = area.getBoundingClientRect();
          at(Math.min(1, Math.max(0, (m.clientX - r.left) / r.width)), Math.min(1, Math.max(0, (m.clientY - r.top) / r.height)));
          set();
        };
        go(e);
        const up = () => {
          area.removeEventListener("pointermove", go);
          area.removeEventListener("pointerup", up);
          area.removeEventListener("pointercancel", up);
          this.end();
          this.keepColor(hexOf(c));
        };
        area.addEventListener("pointermove", go);
        area.addEventListener("pointerup", up);
        area.addEventListener("pointercancel", up);
      });
    };
    drag(sq, (x, y) => {
      hsv.s = Math.round(x * 100);
      hsv.v = Math.round((1 - y) * 100);
      fromHsv();
    });
    drag(hue, (x) => {
      hsv.h = Math.round(x * 360);
      fromHsv();
    });
    drag(al, (x) => {
      c.a = Math.round(x * 100) / 100;
    });
    const drawFields = () => {
      fields2.empty();
      refresh.length = 0;
      if (this.colorMode === "hex") {
        const t = fields2.createEl("input", { cls: "vl-chex", attr: { type: "text", spellcheck: "false", "aria-label": "Hex or any CSS colour" } });
        t.value = on && !(on in this.theme.colors) && on !== "none" && !/^#/.test(on) ? on : hexOf(c);
        refresh.push(() => {
          if (t.ownerDocument.activeElement !== t) t.value = hexOf(c);
        });
        t.addEventListener("keydown", (k) => {
          if (k.key === "Enter") t.blur();
        });
        t.addEventListener("change", () => {
          const v = t.value.trim();
          if (!v) return;
          if (!CSS.supports("color", v)) {
            t.addClass("is-bad");
            return;
          }
          t.removeClass("is-bad");
          Object.assign(c, this.rgbaOf(v));
          Object.assign(hsv, rgbToHsv(c.r, c.g, c.b));
          this.begin();
          pick(v);
          show(v);
          this.draftPut();
          this.drawPages();
          this.end();
          this.keepColor(v);
          paint();
          t.value = v;
        });
        return;
      }
      const box = (name, max, get, put) => {
        const w = fields2.createDiv({ cls: "vl-num vl-cnum" });
        w.createSpan({ cls: "vl-numl", text: name });
        const i = w.createEl("input", { attr: { type: "number", min: "0", max: String(max), step: "1", "aria-label": name } });
        const val2 = (v) => {
          put(Math.min(max, Math.max(0, Math.round(v))));
          set();
        };
        i.addEventListener("focus", () => this.begin());
        i.addEventListener("input", () => {
          if (i.value !== "" && !Number.isNaN(Number(i.value))) val2(Number(i.value));
        });
        i.addEventListener("blur", () => {
          this.end();
          this.keepColor(hexOf(c));
        });
        i.addEventListener("keydown", (k) => {
          if (k.key === "Enter") i.blur();
        });
        this.numberExtras(w, i, name, get, val2, { min: 0, max, arrows: false, handle: w.querySelector(".vl-numl") ?? void 0 });
        refresh.push(() => {
          if (i.ownerDocument.activeElement !== i) i.value = String(Math.round(get()));
        });
      };
      if (this.colorMode === "rgb") {
        box("Red", 255, () => c.r, (v) => {
          c.r = v;
          Object.assign(hsv, rgbToHsv(c.r, c.g, c.b));
        });
        box("Green", 255, () => c.g, (v) => {
          c.g = v;
          Object.assign(hsv, rgbToHsv(c.r, c.g, c.b));
        });
        box("Blue", 255, () => c.b, (v) => {
          c.b = v;
          Object.assign(hsv, rgbToHsv(c.r, c.g, c.b));
        });
      } else {
        const hl = () => rgbToHsl(c.r, c.g, c.b);
        const fromHsl = (h, s, l) => {
          Object.assign(c, hslToRgb(h, s, l));
          Object.assign(hsv, rgbToHsv(c.r, c.g, c.b));
          hsv.h = h;
        };
        box("Hue", 360, () => hsv.h, (v) => {
          const x = hl();
          fromHsl(v, x.s, x.l);
        });
        box("Sat", 100, () => hl().s, (v) => {
          fromHsl(hsv.h, v, hl().l);
        });
        box("Light", 100, () => hl().l, (v) => {
          fromHsl(hsv.h, hl().s, v);
        });
      }
      box("Opacity", 100, () => Math.round(c.a * 100), (v) => {
        c.a = v / 100;
      });
    };
    for (const [m, label2] of [["hex", "HEX"], ["rgb", "RGB"], ["hsl", "HSL"]]) {
      const b = modes.createEl("button", { cls: "vl-cmode" + (this.colorMode === m ? " is-on" : ""), text: label2 });
      b.addEventListener("click", () => {
        this.colorMode = m;
        setLocal("vellum:colorMode", m);
        modes.querySelectorAll(".vl-cmode").forEach((x) => x.toggleClass("is-on", x === b));
        drawFields();
        paint();
      });
    }
    drawFields();
    const names2 = Object.keys(this.theme.colors), tl = el.createDiv({ cls: "vl-tiles2 is-pop" });
    el.insertBefore(tl, foot);
    for (const v of names2) {
      const t = tl.createEl("button", { cls: "vl-ctile" + (v === on ? " is-on" : ""), attr: { "aria-label": v } });
      t.createSpan({ cls: "vl-ctsw" }).style.background = colorOf(this.theme, v);
      t.createSpan({ cls: "vl-ctn", text: v });
      t.addEventListener("click", () => {
        this.edit(() => pick(v));
        this.closePicker();
      });
    }
    const recent = this.recentColors();
    if (none) {
      const n = foot.createEl("button", { cls: "vl-cdot is-none", attr: { "aria-label": "None" } });
      n.addEventListener("click", () => {
        this.edit(() => pick("none"));
        this.closePicker();
      });
    }
    for (const h of recent) {
      const d = foot.createEl("button", { cls: "vl-cdot", attr: { "aria-label": h } });
      d.style.setProperty("--c", h);
      d.addEventListener("click", () => {
        Object.assign(c, this.rgbaOf(h));
        Object.assign(hsv, rgbToHsv(c.r, c.g, c.b));
        this.begin();
        set();
        this.end();
        this.keepColor(h);
      });
    }
    if (!recent.length && !none) foot.remove();
    paint();
    const rr = R.getBoundingClientRect(), ar = anchor.getBoundingClientRect(), pw = el.offsetWidth, ph = el.offsetHeight;
    el.style.left = `${Math.max(8, Math.min(rr.width - pw - 8, ar.left - rr.left))}px`;
    el.style.top = `${ar.bottom - rr.top + 6 + ph > rr.height - 8 ? Math.max(8, ar.top - rr.top - 6 - ph) : ar.bottom - rr.top + 6}px`;
    const doc = R.doc;
    const outside = (e) => {
      const t = e.target;
      if (!el.contains(t) && !anchor.contains(t)) this.closePicker();
    };
    const esc = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        e.preventDefault();
        this.closePicker();
      }
    };
    window.setTimeout(() => doc.addEventListener("pointerdown", outside, true));
    doc.addEventListener("keydown", esc, true);
    this.picker = { el, anchor, off: () => {
      doc.removeEventListener("pointerdown", outside, true);
      doc.removeEventListener("keydown", esc, true);
    } };
  }
  // any colour (a theme name, CSS) as red, green, blue (0–255) and opacity (0–1), as the browser draws it
  rgbaOf(v) {
    const host = this.panel ?? this.root ?? activeDocument.body, el = host.createDiv();
    el.style.color = !v || v === "none" ? "rgb(128, 128, 128)" : colorOf(this.theme, v);
    const m = (getComputedStyle(el).color.match(/[\d.]+/g) ?? []).map(Number);
    el.remove();
    return { r: m[0] ?? 128, g: m[1] ?? 128, b: m[2] ?? 128, a: m.length > 3 ? m[3] : 1 };
  }
  actions(parent, list) {
    const g = parent.createDiv({ cls: "vl-acts" });
    for (const [icon, text, act] of list) {
      const x = g.createEl("button", { cls: "vl-act" });
      (0, import_obsidian3.setIcon)(x.createSpan(), icon);
      x.appendText(text);
      x.addEventListener("click", act);
    }
  }
  // a main screen has no How: the text comes back if it gets a parent again (this session, not saved)
  chainOf(id) {
    const out = [], seen = /* @__PURE__ */ new Set();
    for (let c = this.doc.pages.find((q) => q.id === id); c && !seen.has(c.id); c = this.doc.pages.find((q) => q.id === c?.parent)) {
      seen.add(c.id);
      out.unshift(c);
    }
    return out;
  }
  parentField(parent, p) {
    const chain = this.chainOf(p.parent), names = chain.map((c) => c.name);
    const f = parent.createEl("button", { cls: "vl-ppf", attr: { "aria-haspopup": "listbox", "aria-expanded": "false", "aria-label": `Opened from: ${names.join(" \u203A ") || "Main screen"}` } });
    f.createSpan({ cls: "vl-ppft", text: names.length ? (names.length > 2 ? "\u2026 \u203A " : "") + names.slice(-2).join(" \u203A ") : "Main screen" });
    (0, import_obsidian3.setIcon)(f.createSpan({ cls: "vl-chev" }), "chevron-down");
    f.addEventListener("click", () => {
      if (this.parentClose) this.parentClose();
      else this.parentOpen(f, p);
    });
  }
  parentPick(p, v) {
    let reset = false;
    this.edit(() => {
      if (v) {
        const kept = !p.parent ? this.howKept.get(p.id) : void 0;
        if (kept && !p.link) p.link = kept;
        this.howKept.delete(p.id);
        if (p.inherit) {
          delete p.inherit;
          reset = true;
        }
        p.parent = v;
      } else {
        if (p.link) this.howKept.set(p.id, p.link);
        delete p.parent;
        delete p.link;
        delete p.inherit;
      }
    });
    const f = this.panel?.querySelector(".vl-ppf");
    f?.focus();
    if (reset) this.hint("Layout set back to Its own", f ?? void 0, false);
  }
  parentOpen(field, p) {
    const R = this.root;
    if (!R?.isConnected) return;
    const pages = this.doc.pages, under = subtreeOf(pages, p.id), now = this.chainOf(p.parent).pop()?.id ?? "";
    const tree = [], seen = /* @__PURE__ */ new Set();
    const walk = (q, depth) => {
      if (seen.has(q.id)) return;
      seen.add(q.id);
      tree.push({ q, depth });
      for (const c of childrenOf(pages, q.id)) walk(c, depth + 1);
    };
    for (const q of childrenOf(pages)) walk(q, 0);
    for (const q of pages) walk(q, 0);
    const pop = R.createDiv({ cls: "vl-pp" + (import_obsidian3.Platform.isMobile ? " is-phone" : "") });
    const find = pop.createDiv({ cls: "vl-ppfind" });
    (0, import_obsidian3.setIcon)(find.createSpan({ cls: "vl-ppfi" }), "search");
    const input = find.createEl("input", { attr: { type: "text", placeholder: "Find a screen", "aria-label": "Find a screen", autocomplete: "off", spellcheck: "false" } });
    const opts = pop.createDiv({ attr: { role: "listbox", "aria-label": "Opened from" } });
    const top = opts.createDiv(), sep = opts.createDiv({ cls: "vl-ppsep" }), list = opts.createDiv({ cls: "vl-pplist" });
    const rr = R.getBoundingClientRect(), fr = field.getBoundingClientRect(), W = Math.min(290, rr.width - 16);
    pop.style.width = `${W}px`;
    pop.style.left = `${Math.max(8, Math.min(rr.width - W - 8, fr.right - rr.left - W))}px`;
    const below = rr.bottom - fr.bottom - 12, above = fr.top - rr.top - 12, down = below >= 300 || below >= above;
    if (down) pop.style.top = `${fr.bottom - rr.top + 4}px`;
    else pop.style.bottom = `${rr.bottom - fr.top + 4}px`;
    list.style.maxHeight = `${Math.max(120, Math.min(340, (down ? below : above) - 90))}px`;
    let live2 = [], at = -1, shown;
    const look = (q, el) => {
      if (import_obsidian3.Platform.isMobile || q === shown) return;
      shown = q;
      if (q) this.peek(q, el, pop);
      else this.unpeek();
    };
    const unlook = () => {
      shown = void 0;
      this.unpeek();
    };
    const show = (i, scroll, peek) => {
      live2[at]?.el.removeClass("is-active");
      at = i;
      const o = live2[i];
      if (!o) return;
      o.el.addClass("is-active");
      if (scroll && list.contains(o.el)) {
        const y = o.el.offsetTop, h = o.el.offsetHeight;
        if (y < list.scrollTop || y + h > list.scrollTop + list.clientHeight) list.scrollTop = y - (list.clientHeight - h) / 2;
      }
      if (peek) look(o.page, o.el);
    };
    const addRow = (to, id, name, o = {}) => {
      const el = to.createDiv({ cls: "vl-ppr" + (id === now ? " is-on" : "") + (o.page?.mock ? " is-mock" : "") + (o.why ? " is-off" : ""), attr: { role: "option", "aria-selected": String(id === now) } });
      if (o.why) el.setAttr("aria-disabled", "true");
      if (o.depth) {
        const ind = el.createDiv({ cls: "vl-pind" });
        for (let i = 0; i < o.depth; i++) ind.createSpan({ cls: "vl-pguide" });
      }
      const n = el.createSpan({ cls: "vl-ppn" }), m = o.text ? name.toLowerCase().indexOf(o.text) : -1;
      if (m >= 0) {
        n.appendText(name.slice(0, m));
        n.createSpan({ cls: "vl-ppm", text: name.slice(m, m + o.text.length) });
        n.appendText(name.slice(m + o.text.length));
      } else n.setText(name);
      if (o.page?.mock) n.appendText(" \xB7 mock");
      if (o.text && m < 0) el.addClass("is-ctx");
      if (o.why) el.createSpan({ cls: "vl-pptag", text: o.why });
      else if (id === now) (0, import_obsidian3.setIcon)(el.createSpan({ cls: "vl-ppc" }), "check");
      const opt = { id, el, page: o.page };
      if (!o.why) {
        live2.push(opt);
        el.addEventListener("click", () => {
          close();
          if (id !== now) this.parentPick(p, id);
          else field.focus();
        });
      }
      if (o.page && import_obsidian3.Platform.isMobile) this.peekOn(el, o.page);
      if (!import_obsidian3.Platform.isMobile) el.addEventListener("mousemove", () => {
        const i = live2.indexOf(opt);
        if (i >= 0 && i !== at) show(i, false, false);
        look(o.page, el);
      });
    };
    const fill = () => {
      const text = input.value.trim().toLowerCase();
      top.empty();
      list.empty();
      live2 = [];
      at = -1;
      unlook();
      sep.toggle(!text);
      if (!text) addRow(top, "", "Main screen");
      const keep = /* @__PURE__ */ new Set();
      if (text) {
        for (const { q } of tree) if (q.name.toLowerCase().includes(text)) for (const c of this.chainOf(q.id)) keep.add(c.id);
      }
      for (const { q, depth } of tree) {
        if (text && !keep.has(q.id)) continue;
        addRow(list, q.id, q.name, { depth, page: q, text, why: q.id === p.id ? "this screen" : under.has(q.id) ? "under this screen" : "" });
      }
      if (text && !keep.size) list.createDiv({ cls: "vl-ppnone", text: `No screen has "${input.value.trim()}" in its name` });
      show(text ? Math.max(0, live2.findIndex((o) => o.page?.name.toLowerCase().includes(text))) : live2.findIndex((o) => o.id === now), true, false);
    };
    input.addEventListener("input", fill);
    input.addEventListener("keydown", (k) => {
      if (k.isComposing) return;
      k.stopPropagation();
      if (k.key === "ArrowDown" || k.key === "ArrowUp") {
        k.preventDefault();
        if (live2.length) show((at + (k.key === "ArrowDown" ? 1 : -1) + live2.length) % live2.length, true, true);
      } else if (k.key === "Enter") {
        k.preventDefault();
        live2[at]?.el.click();
      } else if (k.key === "Escape") {
        k.preventDefault();
        close();
        field.focus();
      }
    });
    pop.addEventListener("mouseleave", unlook);
    const scroller = field.closest(".vl-pbody"), off2 = (e) => {
      if (!pop.isConnected) close();
      else if (!pop.contains(e.target) && !field.contains(e.target)) close();
    };
    const close = () => {
      if (this.parentClose === close) this.parentClose = null;
      pop.remove();
      this.unpeek();
      field.setAttr("aria-expanded", "false");
      R.doc.removeEventListener("pointerdown", off2, true);
      R.win.removeEventListener("resize", close);
      scroller?.removeEventListener("scroll", close);
    };
    this.parentClose = close;
    field.setAttr("aria-expanded", "true");
    R.doc.addEventListener("pointerdown", off2, true);
    R.win.addEventListener("resize", close);
    scroller?.addEventListener("scroll", close, { passive: true });
    fill();
    if (!import_obsidian3.Platform.isMobile) input.focus();
  }
  // the screen (nothing chosen): what it is (name, real or mock, its note), where it opens from, its colour, then its
  // blocks (the main part, with the way to add one); its marks fold at the foot
  pagePanel(body, p) {
    if (this.changed(p)) {
      const c = this.section(body, "From the agent");
      c.createDiv({ cls: "vl-frameinfo", text: `The agent changed this screen: accept the change or revert it. Hold ${keyText(keyOf2("before"))} to see the old version.` });
      const n = this.changes().length;
      this.actions(c, [
        ["check", "Accept", () => {
          void this.keepChange([p.id]);
        }],
        ["undo-2", "Revert", () => {
          void this.undoChange(p);
        }],
        ...n > 1 ? [["check-check", `Accept all ${n}`, () => {
          void this.keepChange(this.changes().map((q) => q.id));
        }]] : []
      ]);
    }
    if (p.mock) {
      const par2 = p.parent ? this.doc.pages.find((q) => q.id === p.parent) : void 0;
      const n = this.doc.pages.filter((q) => q.mock && q.parent === p.parent).length;
      const c = this.section(body, "Mock");
      c.createDiv({ cls: "vl-frameinfo", text: `${n > 1 ? `One of ${n} options` : "An option"}${par2 ? ` for ${par2.name}` : ""}. Tell the agent which one to keep: it becomes the real screen, the others go.` });
    }
    if (this.edited(p)) {
      const c = this.section(body, "Not built yet");
      const k = this.store?.edits.get(p.id)?.kind;
      c.createDiv({ cls: "vl-frameinfo", text: k === "new" ? "New since the app was last built. Copy the changes for the agent; once it is built, mark it built." : "You changed it since the app was last built. Copy the changes for the agent; once it is built, mark it built." });
      const n = this.edits().length;
      const cp = [];
      this.actions(c, [
        ["clipboard-copy", n > 1 ? `Copy the changes (${n} screens)` : "Copy the changes", () => this.copyEdits(cp[0])],
        ["check", "Mark as built", () => {
          void this.markBuilt([p.id]);
        }],
        ...n > 1 ? [["check-check", `Mark all ${n} as built`, () => {
          void this.markBuilt(this.edits().map((e) => e.id));
        }]] : []
      ]);
      const b0 = c.querySelector("button");
      if (b0) cp.push(b0);
    }
    const s = this.section(body, "Screen");
    const nr = s.createDiv({ cls: "vl-namerow" });
    this.text(nr, () => p.name, (v) => {
      p.name = v;
    }, { title: "Screen name" });
    this.seg(nr, [["real", "Real"], ["mock", "Mock"]], p.mock ? "mock" : "real", (v) => {
      if (v === "mock") p.mock = true;
      else delete p.mock;
    });
    this.text(s, () => p.note ?? "", (v) => {
      if (v.trim()) p.note = v;
      else delete p.note;
    }, { area: true, placeholder: "What this screen is for (for you and the agent)" });
    this.parentField(this.frow(s, "From"), p);
    if (p.parent) this.text(this.frow(s, "How"), () => p.link ?? "", (v) => {
      if (v.trim()) p.link = v;
      else delete p.link;
    }, { placeholder: "tap a row, + button\u2026", title: "How you get there" });
    const par = p.parent ? this.page(p.parent) : void 0;
    if (par) this.seg(this.frow(s, "Layout"), [["own", "Its own"], ["frame", `On ${par.name}'s frame`]], p.inherit ? "frame" : "own", (v) => {
      if (v === "frame") p.inherit = true;
      else delete p.inherit;
    });
    const fr = frameOf(this.doc.pages, p), was = fr && bgOf(this.doc.pages, fr) || "paper";
    this.colors(this.section(body, "Background", true, { shut: true, hint: p.bg ?? was }), p.bg ?? was, (v) => {
      if (v === was) delete p.bg;
      else p.bg = v;
    });
    this.blockList(body, p);
    const list = this.marksOf(p), ms = this.section(body, "Marks", true, { shut: true, hint: list.length ? String(list.length) : "none" });
    for (const m of list) {
      const row = ms.createEl("button", { cls: "vl-markrow" });
      row.createSpan({ cls: "vl-ovsw" }).style.background = markColor(m.color);
      row.createSpan({ text: (m.by ? `${m.by}: ` : "") + (m.text?.split("\n")[0] || { note: "Note", area: "Area", line: "Guide line" }[m.kind]) });
      row.addEventListener("click", () => this.choose({ page: p.id, mark: m.id }));
    }
    const { W, H } = this.screen(p);
    this.actions(ms, [
      ["message-square-plus", "Note", () => this.addMark(p, { kind: "note", x: Math.round(W / 2), y: Math.round(H / 3), text: "" })],
      ["square-dashed", "Area", () => this.addMark(p, { kind: "area", x: Math.round(W / 4), y: Math.round(H / 4), w: Math.round(W / 2), h: Math.round(W / 2), text: "" })],
      ["move-horizontal", "Line across", () => this.addMark(p, { kind: "line", axis: "y", x: 0, y: Math.round(H / 2), text: "" })],
      ["move-vertical", "Line down", () => this.addMark(p, { kind: "line", axis: "x", x: Math.round(W / 2), y: 0, text: "" })]
    ]);
  }
  // a new block of a kind, under the lowest one on the screen
  addBlock(p, k) {
    this.edit(() => {
      const { W, safe } = this.screen(p);
      const low = this.onScreen(p, drawnBlocks(this.doc.pages, p, this.land)).reduce((m, x) => Math.max(m, x.y + x.h), safe.top);
      const nb = { id: uid(), name: k.name.split(" / ")[0], kind: k.id, x: 16 + safe.left, y: low + 8, w: W - 32 - safe.left - safe.right, h: 80, items: [] };
      this.blocks(p, true).push(nb);
      this.sel = { page: p.id, block: nb.id };
    });
  }
  blockPanel(body, p, b) {
    this.titleHead(body, b.name, (v) => {
      b.name = v;
    }, (h) => {
      const kind = this.kinds.find((k) => k.id === b.kind) ?? this.kinds[0];
      const c = h.createEl("button", { cls: "vl-kchip", attr: { "aria-label": "Kind: what this part of the screen is" } });
      const ki = c.createSpan({ cls: "vl-kindi" });
      ki.style.setProperty("--k", kind.color);
      (0, import_obsidian3.setIcon)(ki, kind.icon ?? "square");
      c.createSpan({ text: kind.name });
      this.popMenu(c, (m) => {
        for (const k of this.kinds) m.addItem((mi) => mi.setTitle(k.name).setIcon(k.icon ?? "square").setChecked(k.id === b.kind).onClick(() => this.edit(() => {
          b.kind = k.id;
        })));
      });
    });
    const l = this.layers(p).find((x) => x.block === b);
    if (l?.over) {
      const o = this.section(body, "Override");
      o.createDiv({ cls: "vl-frameinfo", text: `Takes the place of ${this.page(l.over)?.name ?? "the frame"}'s ${b.name} on this screen.` });
      this.actions(o, [["undo-2", "Back to the frame", () => this.edit(() => {
        const own = this.blocks(p);
        own.splice(own.indexOf(b), 1);
        this.sel = { page: p.id, block: b.id };
      })]]);
    }
    const pl = this.section(body, "Place");
    this.placeTool(pl, p, b);
    this.seg(this.frow(pl, "Bars"), [["in", "Inside the safe area"], ["bleed", "Under them"]], b.bleed ? "bleed" : "in", (v) => {
      if (v === "bleed") b.bleed = true;
      else {
        delete b.bleed;
        const R = this.room(p, b);
        if (!inRoom(b, R)) clampTo(b, R, false);
      }
    });
    const it = this.section(body, "Items", true, { hint: String(b.items.length) });
    this.itemList(it, b, b.items);
    this.addButtons(it, b, b.items, ["text", "rect", "img", "icon", "line", "row", "col", "ellipse"]);
    if (b.items.some((x) => x.type === "row" || x.type === "col" || x.type === "group")) this.actions(it, [["ungroup", "Ungroup all rows and columns", () => this.ungroupAll(p, [b])]]);
    this.lookControls(this.section(body, "Look", true, { shut: !lookOn(b), hint: lookHint(b) }), b, { sides: true });
    const n = this.section(body, "Note", true, { shut: true, hint: b.note ? b.note.split("\n")[0].slice(0, 26) : "empty" });
    this.text(n, () => b.note ?? "", (v) => {
      if (v.trim()) b.note = v;
      else delete b.note;
    }, { area: true, placeholder: "What goes here, what is wrong (for the agent)" });
  }
  // several blocks: lined up with each other (to the outline around them all), spaced out evenly, copied, deleted
  groupPanel(body, many) {
    const s = this.section(body, "Blocks");
    s.createDiv({ cls: "vl-frameinfo", text: `${many.length} blocks chosen. Drag one to move them all; Shift+click adds or takes one out.` });
    const L = () => Math.min(...many.map((b) => b.x)), T = () => Math.min(...many.map((b) => b.y));
    const Rr = () => Math.max(...many.map((b) => b.x + b.w)), B = () => Math.max(...many.map((b) => b.y + b.h));
    const spread2 = (axis) => {
      const len = axis === "x" ? "w" : "h", list = [...many].sort((a2, b) => a2[axis] - b[axis]);
      const a = list[0][axis], z = Math.max(...list.map((b) => b[axis] + b[len])), used = list.reduce((n, b) => n + b[len], 0);
      const gap = (z - a - used) / Math.max(1, list.length - 1);
      let at = a;
      for (const b of list) {
        b[axis] = Math.round(at);
        at += b[len] + gap;
      }
    };
    const al = s.createDiv({ cls: "vl-align" });
    const A = [
      ["align-start-vertical", "Line up the left edges", () => {
        const v = L();
        for (const b of many) b.x = v;
      }],
      ["align-center-vertical", "Line up the middles across", () => {
        const v = (L() + Rr()) / 2;
        for (const b of many) b.x = Math.round(v - b.w / 2);
      }],
      ["align-end-vertical", "Line up the right edges", () => {
        const v = Rr();
        for (const b of many) b.x = v - b.w;
      }],
      ["|", "", () => {
      }],
      ["align-start-horizontal", "Line up the tops", () => {
        const v = T();
        for (const b of many) b.y = v;
      }],
      ["align-center-horizontal", "Line up the middles down", () => {
        const v = (T() + B()) / 2;
        for (const b of many) b.y = Math.round(v - b.h / 2);
      }],
      ["align-end-horizontal", "Line up the bottoms", () => {
        const v = B();
        for (const b of many) b.y = v - b.h;
      }],
      ["|", "", () => {
      }],
      ["align-horizontal-distribute-center", "Space out evenly across", () => spread2("x")],
      ["align-vertical-distribute-center", "Space out evenly down", () => spread2("y")]
    ];
    for (const [icon, label2, act] of A) {
      if (icon === "|") {
        al.createSpan({ cls: "vl-alsep" });
        continue;
      }
      this.icon(this.btn(al, icon, label2, () => this.edit(act)), icon, label2);
    }
    this.actions(body, [["copy", "Duplicate", () => this.duplicate()], ["trash-2", "Delete", () => this.remove()]]);
  }
  // several items: lined up (to the outline around them all, as drawn), spaced out, copied, deleted
  itemsPanel(body, mi) {
    const s = this.section(body, "Items");
    const nb = new Set(mi.map((x) => x.b)).size;
    s.createDiv({ cls: "vl-frameinfo", text: `${mi.length} items chosen${nb > 1 ? ` in ${nb} blocks` : ""}. Drag one to move them all; Shift+click adds or takes one out.` });
    const scr = () => this.wall.querySelector(".vl-screen");
    const boxes = () => mi.map((x) => {
      const bEl = scr()?.querySelector(`[data-block="${x.b.id}"]`), r = bEl ? this.itemBox(bEl, x.b, x.it) : null;
      return r ? { ...x, L: r.L + x.b.x, T: r.T + x.b.y, W: r.W, H: r.H } : null;
    }).filter((x) => !!x);
    const shift = (it, mx, my) => {
      const [ax, ay] = axes(it.g);
      if (it.w !== "fill") it.dx = Math.round((it.dx ?? 0) + (ax > 0 ? -mx : mx));
      if (it.h !== "fill") it.dy = Math.round((it.dy ?? 0) + (ay > 0 ? -my : my));
    };
    const line = (f) => () => {
      const all = boxes();
      if (!all.length) return;
      const g = f(all);
      for (const x of all) {
        const [mx, my] = g(x);
        shift(x.it, mx, my);
      }
    };
    const spread2 = (axis) => () => {
      const all = boxes().sort((a2, b) => axis === "x" ? a2.L - b.L : a2.T - b.T);
      if (all.length < 3) return;
      const p0 = (x) => axis === "x" ? x.L : x.T, len = (x) => axis === "x" ? x.W : x.H;
      const a = p0(all[0]), z = Math.max(...all.map((x) => p0(x) + len(x))), gap = (z - a - all.reduce((n, x) => n + len(x), 0)) / (all.length - 1);
      let at = a;
      for (const x of all) {
        const d = at - p0(x);
        shift(x.it, axis === "x" ? d : 0, axis === "y" ? d : 0);
        at += len(x) + gap;
      }
    };
    const L = (a) => Math.min(...a.map((x) => x.L)), T = (a) => Math.min(...a.map((x) => x.T));
    const Rr = (a) => Math.max(...a.map((x) => x.L + x.W)), B = (a) => Math.max(...a.map((x) => x.T + x.H));
    const al = s.createDiv({ cls: "vl-align" });
    const A = [
      ["align-start-vertical", "Line up the left edges", line((a) => {
        const v = L(a);
        return (x) => [v - x.L, 0];
      })],
      ["align-center-vertical", "Line up the middles across", line((a) => {
        const v = (L(a) + Rr(a)) / 2;
        return (x) => [v - x.L - x.W / 2, 0];
      })],
      ["align-end-vertical", "Line up the right edges", line((a) => {
        const v = Rr(a);
        return (x) => [v - x.L - x.W, 0];
      })],
      ["|", "", () => {
      }],
      ["align-start-horizontal", "Line up the tops", line((a) => {
        const v = T(a);
        return (x) => [0, v - x.T];
      })],
      ["align-center-horizontal", "Line up the middles down", line((a) => {
        const v = (T(a) + B(a)) / 2;
        return (x) => [0, v - x.T - x.H / 2];
      })],
      ["align-end-horizontal", "Line up the bottoms", line((a) => {
        const v = B(a);
        return (x) => [0, v - x.T - x.H];
      })],
      ["|", "", () => {
      }],
      ["align-horizontal-distribute-center", "Space out evenly across", spread2("x")],
      ["align-vertical-distribute-center", "Space out evenly down", spread2("y")]
    ];
    for (const [icon, label2, act] of A) {
      if (icon === "|") {
        al.createSpan({ cls: "vl-alsep" });
        continue;
      }
      this.icon(this.btn(al, icon, label2, () => this.edit(act)), icon, label2);
    }
    this.actions(body, [["group", `Group (${keyText(keyOf2("group"))})`, () => this.groupSel()], ["copy", "Duplicate", () => this.duplicate()], ["trash-2", "Delete", () => this.remove()]]);
  }
  // a frame's block on a page that inherits it: locked here; copy it in to change it here, or edit it where it belongs
  framePanel(body, p, l) {
    const owner = this.page(l.from), s = this.section(body, "From the frame");
    const lk = s.createDiv({ cls: "vl-lock" });
    (0, import_obsidian3.setIcon)(lk.createSpan({ cls: "vl-locki" }), "lock");
    lk.createSpan({ text: `${l.block.name} belongs to ${owner?.name ?? "the frame"}. It is drawn under this screen's own blocks and locked here.` });
    const acts = [["copy-plus", "Change it on this screen only", () => this.edit(() => {
      const c = JSON.parse(JSON.stringify(l.block));
      this.blocks(p, true).push(c);
      this.sel = { page: p.id, block: c.id };
    })]];
    if (owner) acts.push(["arrow-up-right", `Edit it in ${owner.name}`, () => {
      this.setView({ page: owner.id });
      this.sel = { page: owner.id, block: l.block.id };
      if (import_obsidian3.Platform.isMobile) this.setView({ rail: false });
      this.draw();
    }]);
    this.actions(s, acts);
  }
  // where a block sits, on a small phone: the safe areas, every block, the chosen one with its corner to resize; drag it
  // to move, click another to choose it; its distance to each edge of the room on the diagram (a click types it). Under
  // it the numbers (x, y, w, h: their labels drag), the align bar, and whether it may go under the bars
  placeTool(pl, p, b) {
    const room = this.room(p, b), { W, H, safe } = this.screen(p);
    const gap = { l: () => b.x - room.l, r: () => room.r - b.x - b.w, t: () => b.y - room.t, b: () => room.b - b.y - b.h };
    const setGap = (side, d) => {
      if (side === "l") b.x = room.l + d;
      else if (side === "r") b.x = room.r - b.w - d;
      else if (side === "t") b.y = room.t + d;
      else b.y = room.b - b.h - d;
    };
    const dia = pl.createDiv({ cls: "vl-gdia" });
    const k = Math.min(200 / H, 180 / W), ph = dia.createDiv({ cls: "vl-gphone" });
    Object.assign(ph.style, { width: `${W * k}px`, height: `${H * k}px` });
    for (const [side, v] of Object.entries(safe)) if (v) {
      const sa = ph.createDiv({ cls: `vl-gsafe is-${side}` });
      sa.style[side === "top" || side === "bottom" ? "height" : "width"] = `${v * k}px`;
    }
    const others = this.layers(p).map((l) => l.block).filter((x) => x.id !== b.id);
    for (const o of others) {
      const r = ph.createDiv({ cls: "vl-gblk", attr: { "aria-label": `Choose ${o.name}` } });
      Object.assign(r.style, { left: `${o.x * k}px`, top: `${o.y * k}px`, width: `${o.w * k}px`, height: `${o.h * k}px` });
      r.addEventListener("click", () => this.choose({ page: p.id, block: o.id }));
    }
    const me = ph.createDiv({ cls: "vl-gblk is-me" }), grip = me.createDiv({ cls: "vl-ggrip", attr: { "aria-label": "Resize" } });
    const tags = {};
    for (const [side, name] of [["l", "Left"], ["r", "Right"], ["t", "Top"], ["b", "Bottom"]]) {
      const t = dia.createEl("button", { cls: `vl-gdist is-${side}`, attr: { "aria-label": `${name} distance: click to type` } });
      tags[side] = t;
      t.addEventListener("click", () => {
        const i = createEl("input", { cls: "vl-gdin", attr: { type: "number" } });
        i.value = String(gap[side]());
        i.style.left = t.style.left;
        i.style.top = t.style.top;
        t.replaceWith(i);
        i.focus();
        i.select();
        let done = false;
        const fin = (keep) => {
          if (done) return;
          done = true;
          const n = Number(i.value);
          if (keep && i.value !== "" && !Number.isNaN(n)) this.edit(() => setGap(side, Math.round(n)));
          else this.drawPanel();
        };
        i.addEventListener("keydown", (e) => {
          if (e.key === "Enter") fin(true);
          if (e.key === "Escape") {
            e.stopPropagation();
            fin(false);
          }
        });
        i.addEventListener("blur", () => fin(true));
      });
    }
    const paint = () => {
      Object.assign(me.style, { left: `${b.x * k}px`, top: `${b.y * k}px`, width: `${b.w * k}px`, height: `${b.h * k}px` });
      const pr = ph.offsetLeft, pt = ph.offsetTop;
      tags.l.setText(String(gap.l()));
      tags.r.setText(String(gap.r()));
      tags.t.setText(String(gap.t()));
      tags.b.setText(String(gap.b()));
      Object.assign(tags.l.style, { left: `${pr + (room.l + gap.l() / 2) * k}px`, top: `${pt + (b.y + b.h / 2) * k}px` });
      Object.assign(tags.r.style, { left: `${pr + (b.x + b.w + gap.r() / 2) * k}px`, top: `${pt + (b.y + b.h / 2) * k}px` });
      Object.assign(tags.t.style, { left: `${pr + (b.x + b.w / 2) * k}px`, top: `${pt + (room.t + gap.t() / 2) * k}px` });
      Object.assign(tags.b.style, { left: `${pr + (b.x + b.w / 2) * k}px`, top: `${pt + (b.y + b.h + gap.b() / 2) * k}px` });
    };
    const drag = (el, resize) => el.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      el.setPointerCapture(e.pointerId);
      this.begin();
      const x0 = e.clientX, y0 = e.clientY, s0 = { ...b }, R = this.room(p, b), keep = !b.bleed && inRoom(b, R);
      const mv = (m) => {
        const dx = (m.clientX - x0) / k, dy = (m.clientY - y0) / k, sn = (v) => m.altKey ? Math.round(v) : Math.round(v / grid()) * grid();
        if (resize) {
          b.w = Math.max(8, sn(s0.w + dx));
          b.h = Math.max(8, sn(s0.h + dy));
        } else {
          b.x = sn(s0.x + dx);
          b.y = sn(s0.y + dy);
        }
        if (keep) clampTo(b, R, resize);
        paint();
        this.draftPut();
        this.drawPages();
        this.livePanel();
      };
      const up = () => {
        el.removeEventListener("pointermove", mv);
        el.removeEventListener("pointerup", up);
        el.removeEventListener("pointercancel", up);
        this.end();
        this.drawPanel();
      };
      el.addEventListener("pointermove", mv);
      el.addEventListener("pointerup", up);
      el.addEventListener("pointercancel", up);
    });
    drag(me, false);
    drag(grip, true);
    window.setTimeout(paint);
    const nums = pl.createDiv({ cls: "vl-nums is-four" });
    this.num(nums, "X", () => b.x, (v) => {
      b.x = Math.round(v);
    });
    this.num(nums, "Y", () => b.y, (v) => {
      b.y = Math.round(v);
    });
    this.num(nums, "W", () => b.w, (v) => {
      b.w = Math.max(8, Math.round(v));
    }, { min: 8 });
    this.num(nums, "H", () => b.h, (v) => {
      b.h = Math.max(8, Math.round(v));
    }, { min: 8 });
    const al = pl.createDiv({ cls: "vl-align" });
    const A = [
      ["align-horizontal-justify-start", "Align left", () => {
        b.x = room.l;
      }],
      ["align-horizontal-justify-center", "Centre across", () => {
        b.x = Math.round((room.l + room.r - b.w) / 2);
      }],
      ["align-horizontal-justify-end", "Align right", () => {
        b.x = room.r - b.w;
      }],
      ["|", "", () => {
      }],
      ["align-vertical-justify-start", "Align top", () => {
        b.y = room.t;
      }],
      ["align-vertical-justify-center", "Centre down", () => {
        b.y = Math.round((room.t + room.b - b.h) / 2);
      }],
      ["align-vertical-justify-end", "Align bottom", () => {
        b.y = room.b - b.h;
      }],
      ["|", "", () => {
      }],
      ["move-horizontal", "Full width", () => {
        b.x = room.l;
        b.w = room.r - room.l;
      }],
      ["maximize", "Fill the screen", () => {
        b.x = room.l;
        b.y = room.t;
        b.w = room.r - room.l;
        b.h = room.b - room.t;
      }]
    ];
    for (const [icon, label2, act] of A) {
      if (icon === "|") {
        al.createSpan({ cls: "vl-alsep" });
        continue;
      }
      this.icon(this.btn(al, icon, label2, () => this.edit(act)), icon, label2);
    }
    const live2 = dia.createSpan({ cls: "vl-gdlive" });
    this.liveText.set(live2, () => {
      paint();
      return "";
    });
  }
  // a block kind: its icon in its colour, its name in the tooltip
  kindChip(g, k, on) {
    const c = g.createEl("button", { cls: "vl-chip is-icon is-kind" + (on ? " is-on" : ""), attr: { "aria-label": k.name } });
    c.style.setProperty("--k", k.color);
    (0, import_obsidian3.setIcon)(c, k.icon ?? "square");
    if (!c.querySelector("svg")) c.setText(k.name);
    return c;
  }
  // an icon by name, else its words (an icon set may not have every name)
  icon(el, name, words) {
    if (!el.querySelector("svg")) {
      el.empty();
      el.setText(words);
      el.addClass("is-words");
    }
    return el;
  }
  itemList(parent, b, list) {
    const l = parent.createDiv({ cls: "vl-list" });
    list.forEach((it, i) => {
      const r = l.createDiv({ cls: "vl-row" });
      const grip = r.createSpan({ cls: "vl-igrip2", attr: { "aria-label": "Drag up or down to reorder" } });
      (0, import_obsidian3.setIcon)(grip, "grip-vertical");
      const pick = r.createEl("button", { cls: "vl-rowmain" });
      (0, import_obsidian3.setIcon)(pick.createSpan({ cls: "vl-rowty" }), TYPE_ICON[it.type]);
      pick.createSpan({ cls: "vl-rowtx", text: label(it) });
      const d = detail(it);
      if (d) pick.createSpan({ cls: "vl-rowsub", text: d });
      pick.addEventListener("click", () => this.choose({ page: this.sel.page, block: b.id, item: it.id }));
      this.lockBtn(r, it);
      const lit = (on) => this.wall?.querySelectorAll(`.vl-block[data-block="${b.id}"] .vl-it[data-id="${it.id}"]`).forEach((x) => x.toggleClass("is-hl", on));
      r.addEventListener("mouseenter", () => lit(true));
      r.addEventListener("mouseleave", () => lit(false));
      grip.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        grip.setPointerCapture(e.pointerId);
        const rows = [...l.querySelectorAll(":scope > .vl-row")];
        let to = i;
        const mv = (m) => {
          to = rows.findIndex((x) => m.clientY < x.getBoundingClientRect().top + x.offsetHeight / 2);
          if (to < 0) to = rows.length;
          rows.forEach((x, n) => {
            x.toggleClass("is-drop", n === to);
          });
          l.toggleClass("is-drop-end", to === rows.length);
          r.addClass("is-moving");
        };
        const up = () => {
          grip.removeEventListener("pointermove", mv);
          grip.removeEventListener("pointerup", up);
          grip.removeEventListener("pointercancel", up);
          rows.forEach((x) => x.removeClass("is-drop"));
          l.removeClass("is-drop-end");
          r.removeClass("is-moving");
          const dest = to > i ? to - 1 : to;
          if (dest !== i) this.edit(() => {
            const [x] = list.splice(i, 1);
            list.splice(dest, 0, x);
          });
        };
        grip.addEventListener("pointermove", mv);
        grip.addEventListener("pointerup", up);
        grip.addEventListener("pointercancel", up);
      });
    });
  }
  // lock: drawn, but the screen does not hear a click on it (it goes through to what is under); chosen from the lists
  lockBtn(r, x) {
    const on = !!x.lock;
    r.toggleClass("is-locked", on);
    const lb = this.btn(r, on ? "lock" : "lock-open", on ? "Locked: a click on the screen goes through it. Unlock" : "Lock: a click on the screen goes through it", () => this.edit(() => {
      if (x.lock) delete x.lock;
      else x.lock = true;
    }));
    lb.addClass("vl-rowlock");
    lb.toggleClass("is-on", on);
  }
  // the screen's blocks, top first: its own (a drag on the grip changes the order, Shift+click chooses several), then
  // its frame's under a label. A click chooses one (a locked one too); the pointer on a row lights it on the phone
  blockList(body, p) {
    const layers = this.layers(p), mine = layers.filter((l) => !l.from && !l.over).reverse(), framed2 = layers.filter((l) => l.from || l.over).reverse();
    const s = this.section(body, "Blocks", true, { hint: String(layers.length) });
    const add = s.createEl("button", { cls: "vl-act vl-addblock", attr: { "aria-label": "Add a block: choose its kind" } });
    (0, import_obsidian3.setIcon)(add.createSpan(), "plus");
    add.appendText("Block");
    this.popMenu(add, (m) => {
      for (const k of this.kinds) m.addItem((i) => i.setTitle(k.name.split(" / ")[0]).setIcon(k.icon ?? "square").onClick(() => this.addBlock(p, k)));
    });
    const own = this.blocks(p);
    const acts = [];
    if (this.land && p.land) acts.push(["trash", "Remove the landscape layout", () => this.edit(() => {
      delete p.land;
      this.sel = { page: p.id };
    })]);
    else if (this.land && p.blocks.length) acts.push(["rectangle-horizontal", "Make landscape from portrait", () => this.makeLand(p)]);
    if (own.some((b) => b.items.some((x) => x.type === "row" || x.type === "col" || x.type === "group"))) acts.push(["ungroup", "Ungroup all rows and columns on this screen", () => this.ungroupAll(p, own)]);
    if (!layers.length) {
      s.createDiv({ cls: "vl-frameinfo", text: "No blocks yet." });
      if (acts.length) this.actions(s, acts);
      return;
    }
    const { W, H } = this.screen(p);
    const row = (parent, l, grip) => {
      const b = l.block, kind = this.kinds.find((k) => k.id === b.kind) ?? this.kinds[0];
      const on = this.sel?.page === p.id && (this.sel.block === b.id || this.many.includes(b));
      const r = parent.createDiv({ cls: "vl-row" + (on ? " is-on" : "") });
      const g = r.createSpan({ cls: "vl-igrip2" + (grip ? "" : " is-off") });
      if (grip) {
        (0, import_obsidian3.setIcon)(g, "grip-vertical");
        g.setAttr("aria-label", "Drag up or down: above or below the others");
      }
      const pick = r.createEl("button", { cls: "vl-rowmain" });
      const ty = pick.createSpan({ cls: "vl-rowty" });
      (0, import_obsidian3.setIcon)(ty, kind?.icon ?? "square");
      ty.style.color = kind?.color ?? "";
      pick.createSpan({ cls: "vl-rowtx", text: b.name || "(no name)" });
      pick.createSpan({ cls: "vl-rowsub", text: isDraft(b, W, H) ? "draft" : l.over ? "changed here" : `${Math.round(b.w)} \xD7 ${Math.round(b.h)}` });
      pick.addEventListener("click", (e) => {
        if (e.shiftKey && grip) {
          const ids = /* @__PURE__ */ new Set([...this.many.map((x) => x.id), ...this.sel?.block ? [this.sel.block] : []]);
          if (ids.has(b.id)) ids.delete(b.id);
          else ids.add(b.id);
          if (ids.size) this.chooseMany(p, [...ids]);
          else this.choose({ page: p.id });
        } else this.choose({ page: p.id, block: b.id });
      });
      const lit = (v) => this.wall?.querySelectorAll(`.vl-block[data-block="${b.id}"]`).forEach((x) => x.toggleClass("is-hl", v));
      r.addEventListener("mouseenter", () => lit(true));
      r.addEventListener("mouseleave", () => lit(false));
      if (grip || l.over) this.lockBtn(r, b);
      return { r, g };
    };
    const list = s.createDiv({ cls: "vl-list" });
    const rows = mine.map((l) => row(list, l, true));
    rows.forEach(({ r, g }, i) => g.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      g.setPointerCapture(e.pointerId);
      const els = rows.map((x) => x.r);
      let to = i;
      const mv = (m) => {
        to = els.findIndex((x) => m.clientY < x.getBoundingClientRect().top + x.offsetHeight / 2);
        if (to < 0) to = els.length;
        els.forEach((x, n) => x.toggleClass("is-drop", n === to));
        list.toggleClass("is-drop-end", to === els.length);
        r.addClass("is-moving");
      };
      const up = () => {
        g.removeEventListener("pointermove", mv);
        g.removeEventListener("pointerup", up);
        g.removeEventListener("pointercancel", up);
        els.forEach((x) => x.removeClass("is-drop"));
        list.removeClass("is-drop-end");
        r.removeClass("is-moving");
        const dest = to > i ? to - 1 : to;
        if (dest === i) return;
        this.edit(() => {
          const order2 = mine.map((l) => l.block);
          const [x] = order2.splice(i, 1);
          order2.splice(dest, 0, x);
          const rest = own.filter((b) => !order2.includes(b));
          own.splice(0, own.length, ...rest, ...order2.reverse());
        });
      };
      g.addEventListener("pointermove", mv);
      g.addEventListener("pointerup", up);
      g.addEventListener("pointercancel", up);
    }));
    if (framed2.length) {
      const fr = frameOf(this.doc.pages, p);
      s.createDiv({ cls: "vl-listh", text: `From ${fr?.name ?? "the frame"}` });
      const fl = s.createDiv({ cls: "vl-list" });
      for (const l of framed2) row(fl, l, false);
    }
    if (acts.length) this.actions(s, acts);
  }
  addButtons(parent, b, list, types) {
    const names = { text: "Text", rect: "Shape", ellipse: "Circle", line: "Line", img: "Picture", icon: "Icon", group: "Group", row: "Row", col: "Column" };
    const g = parent.createDiv({ cls: "vl-addgrid is-items" });
    for (const t of types) {
      const c = g.createEl("button", { cls: "vl-addt", attr: { "aria-label": `Add a ${names[t].toLowerCase()}` } });
      (0, import_obsidian3.setIcon)(c.createSpan({ cls: "vl-addi" }), t === "icon" ? "smile-plus" : TYPE_ICON[t]);
      c.createSpan({ text: names[t] });
      c.addEventListener("click", () => this.edit(() => {
        const it = newItem(t);
        const holder = list === b.items ? null : (function find(xs) {
          for (const x of xs) {
            if (x.items === list) return x;
            const f = x.items && find(x.items);
            if (f) return f;
          }
        })(b.items);
        if (holder && holder.type !== "group") {
          delete it.g;
          delete it.dx;
          delete it.dy;
        }
        list.push(it);
        this.sel = { page: this.sel.page, block: b.id, item: it.id };
      }));
    }
  }
  itemPanel(body, b, it, top) {
    this.titleHead(body, label(it), null, (h) => {
      h.createSpan({ cls: "vl-kchip is-static", text: TYPE_NAME[it.type] });
    });
    this.placePanel(body, b, it, top);
    this.stylePanel(body, b, it);
    this.text(this.section(body, "Note", true, { shut: true, hint: it.note ? it.note.split("\n")[0].slice(0, 26) : "empty" }), () => it.note ?? "", (v) => {
      if (v.trim()) it.note = v;
      else delete it.note;
    }, { area: true, placeholder: "Why it is here, what to change (for the agent)" });
  }
  // a panel's title: the name (a click renames it, when it has one of its own), a chip beside it (its kind)
  titleHead(body, name, rename, chip) {
    const h = body.createDiv({ cls: "vl-phead" });
    const t = h.createEl(rename ? "button" : "span", { cls: "vl-ptitle", text: name || "(no name)" });
    if (rename) {
      t.setAttr("aria-label", "Rename");
      t.addEventListener("click", () => {
        const i = createEl("input", { cls: "vl-ptitlein", attr: { type: "text", spellcheck: "false", "aria-label": "Name" } });
        i.value = name;
        t.replaceWith(i);
        i.focus();
        i.select();
        let done = false;
        const fin = (keep) => {
          if (done) return;
          done = true;
          const v = i.value.trim();
          if (keep && v && v !== name) this.edit(() => rename(v));
          else this.drawPanel();
        };
        i.addEventListener("keydown", (k) => {
          k.stopPropagation();
          if (k.key === "Enter") {
            k.preventDefault();
            fin(true);
          }
          if (k.key === "Escape") {
            k.preventDefault();
            fin(false);
          }
        });
        i.addEventListener("blur", () => fin(true));
      });
    }
    chip(h);
  }
  stylePanel(body, b, it) {
    if (it.type === "text") {
      const s = this.section(body, "Text");
      this.text(s, () => it.v ?? "", (v) => {
        it.v = v;
      }, { area: true });
      const fc = this.frow(s, "Font");
      this.menu(fc, Object.keys(this.theme.fonts).map((k) => [k, k]), it.font ?? "ui", (v) => {
        it.font = v === "ui" ? void 0 : v;
      }, "Font");
      this.menu(fc, [["100", "Thin"], ["300", "Light"], ["400", "Regular"], ["500", "Medium"], ["600", "Semibold"], ["700", "Bold"], ["900", "Black"]], String(it.wt ?? 400), (v) => {
        it.wt = v === "400" ? void 0 : Number(v);
      }, "Weight");
      const r = s.createDiv({ cls: "vl-nums is-row4" });
      this.num(r, "Size", () => it.size ?? 15, (v) => {
        it.size = v;
      }, { min: 4, max: 400 });
      this.num(r, "Spacing", () => it.ls ?? 0, (v) => {
        it.ls = v || void 0;
      }, { step: 0.01 });
      this.num(r, "Line", () => it.lh ?? 1.2, (v) => {
        it.lh = v;
      }, { step: 0.05, min: 0.5 });
      const cs = r.createDiv({ cls: "vl-num is-tog" + (it.upper ? " is-on" : ""), attr: { tabindex: "0", role: "button", "aria-label": it.upper ? "Case: CAPITALS (click: as typed)" : "Case: as typed (click: CAPITALS)" } });
      cs.createSpan({ cls: "vl-numl", text: "Case" });
      cs.createDiv({ cls: "vl-numv" }).createSpan({ cls: "vl-numt", text: it.upper ? "AA" : "Aa" });
      const flip = () => this.edit(() => {
        it.upper = !it.upper || void 0;
      });
      cs.addEventListener("click", flip);
      cs.addEventListener("keydown", (k) => {
        if (k.key === "Enter" || k.key === " ") {
          k.preventDefault();
          flip();
        }
      });
      this.colors(this.section(body, "Colour"), it.color ?? "text", (v) => {
        it.color = v === "text" ? void 0 : v;
      }, false, true);
      this.lookControls(this.section(body, "Box", true, { shut: !lookOn(it), hint: lookHint(it) }), it, { pad: true });
    } else if (it.type === "line") {
      const s = this.section(body, "Line");
      const r = s.createDiv({ cls: "vl-nums" });
      this.num(r, "Thickness", () => typeof it.h === "number" ? it.h : 1, (v) => {
        it.h = v;
      }, { min: 1, unit: "pt" });
      this.num(r, "Opacity", () => it.op ?? 100, (v) => {
        it.op = v >= 100 ? void 0 : v;
      }, { min: 0, max: 100, unit: "%" });
      this.colors(this.section(body, "Colour"), it.fill ?? "line", (v) => {
        it.fill = v;
      });
    } else if (it.type === "img") {
      this.picturePanel(body, b, it);
    } else if (it.type === "icon") {
      const s = this.section(body, "Icon");
      const sug = createDiv({ cls: "vl-chips is-icons vl-iconpick" });
      const fill = () => {
        sug.empty();
        const q = (it.name ?? "").trim().toLowerCase(), all = iconNames();
        const hits = q ? all.filter((n) => n.includes(q)).sort((a, z) => Number(!a.startsWith(q)) - Number(!z.startsWith(q)) || a.length - z.length) : all;
        for (const n of hits.slice(0, 48)) {
          const c = sug.createEl("button", { cls: "vl-chip is-icon" + (n === it.name ? " is-on" : ""), attr: { "aria-label": n } });
          (0, import_obsidian3.setIcon)(c, n);
          c.addEventListener("click", () => this.edit(() => {
            it.name = n;
          }));
        }
        if (!hits.length) sug.createDiv({ cls: "vl-frameinfo", text: "No icon by that name: it shows as a ?" });
      };
      this.text(s, () => it.name ?? "", (v) => {
        it.name = v.trim();
        fill();
      }, { placeholder: "A Lucide name: sparkles, house\u2026", title: "Icon name" });
      s.appendChild(sug);
      fill();
      const r = s.createDiv({ cls: "vl-nums is-three" });
      this.num(r, "Size", () => it.size ?? 20, (v) => {
        it.size = v;
      }, { min: 4, max: 400 });
      this.num(r, "Stroke", () => it.sw ?? 0, (v) => {
        it.sw = v || void 0;
      }, { step: 0.25, min: 0, max: 4 });
      this.num(r, "Opacity", () => it.op ?? 100, (v) => {
        it.op = v >= 100 ? void 0 : v;
      }, { min: 0, max: 100, unit: "%" });
      this.colors(this.section(body, "Colour"), it.color ?? "text", (v) => {
        it.color = v === "text" ? void 0 : v;
      });
    } else if (it.type === "group") {
      const s = this.section(body, "Group");
      s.createDiv({ cls: "vl-frameinfo", text: `${itemCount(it.items?.length ?? 0)}, moved as one. Click in it again (or double-click) to choose one of them; Esc goes back up.` });
      const acts = [["scan", "Fit to its items", () => {
        const scr = this.wall.querySelector(".vl-screen");
        if (scr) this.edit(() => this.refit(scr, b, it));
      }]];
      if (canUngroup(it, parentOf(b.items, it.id))) acts.unshift(["ungroup", `Ungroup (${keyText(keyOf2("ungroup"))})`, () => this.ungroup()]);
      this.actions(s, acts);
      this.num(s.createDiv({ cls: "vl-nums" }), "Opacity", () => it.op ?? 100, (v) => {
        it.op = v >= 100 ? void 0 : v;
      }, { min: 0, max: 100 });
      const c = this.section(body, "Items in it");
      this.itemList(c, b, it.items ?? (it.items = []));
      this.addButtons(c, b, it.items, ["text", "rect", "ellipse", "img", "icon", "row", "col"]);
    } else if (it.type === "row" || it.type === "col") {
      const s = this.section(body, "Layout"), across = it.type === "row";
      this.seg(this.frow(s, "Direction"), [["row", "Across", "arrow-right"], ["col", "Down", "arrow-down"]], it.type, (v) => {
        it.type = v;
      });
      this.seg(this.frow(s, "Line up"), across ? [["start", "Top"], ["center", "Middle"], ["end", "Bottom"]] : [["start", "Left"], ["center", "Middle"], ["end", "Right"]], it.cross ?? "start", (v) => {
        it.cross = v;
      });
      this.seg(this.frow(s, "Spread"), [["start", "Start"], ["center", "Middle"], ["end", "End"], ["between", "Apart"]], it.main ?? "start", (v) => {
        it.main = v;
      });
      const r = s.createDiv({ cls: "vl-nums" });
      this.num(r, "Gap", () => it.gap ?? 0, (v) => {
        it.gap = v;
      }, { min: 0, unit: "pt" });
      this.num(r, "Padding", () => it.pad ?? 0, (v) => {
        it.pad = v || void 0;
      }, { min: 0, unit: "pt" });
      if (canUngroup(it, parentOf(b.items, it.id))) this.actions(s, [["ungroup", `Ungroup (${keyText(keyOf2("ungroup"))})`, () => this.ungroup()]]);
      const c = this.section(body, "Items in it", true, { hint: String(it.items?.length ?? 0) });
      this.itemList(c, b, it.items ?? (it.items = []));
      this.addButtons(c, b, it.items, ["text", "rect", "img", "icon", "row", "col", "ellipse"]);
      this.lookControls(this.section(body, "Look", true, { shut: !lookOn(it), hint: lookHint(it) }), it, {});
    } else {
      this.shapeStyle(body, it, false);
      this.sizeNums(body, it, b.items.includes(it));
      this.rectToLook(body, b, it);
    }
  }
  // a picture's settings: the whole picture with the part the box shows framed (click or drag it to choose that part),
  // its address (or a picture of the vault), how it fits, the focus as a 3 × 3 grid, its size
  picturePanel(body, b, it) {
    const s = this.section(body, "Picture");
    const prev = s.createDiv({ cls: "vl-imgprev" }), info = s.createDiv({ cls: "vl-frameinfo" });
    const fit = () => it.fit ?? "cover";
    const box = () => {
      const el = (this.wall ?? activeDocument).querySelector(`.vl-it[data-id="${it.id}"]`);
      return { W: el?.offsetWidth || (typeof it.w === "number" ? it.w : 80), H: el?.offsetHeight || (typeof it.h === "number" ? it.h : 80) };
    };
    let im = null, crop = null;
    const layout = () => {
      if (!im || !crop || !im.naturalWidth) return;
      const nw = im.naturalWidth, nh = im.naturalHeight, PW = prev.clientWidth || 240;
      const ph = Math.min(180, PW * nh / nw), pw = ph * nw / nh, k = pw / nw;
      Object.assign(im.style, { width: `${pw}px`, height: `${ph}px` });
      prev.style.height = `${ph}px`;
      const { W, H } = box();
      info.setText(`Picture ${nw} \xD7 ${nh} px \xB7 box ${W} \xD7 ${H}`);
      if (fit() !== "cover") {
        crop.hide();
        return;
      }
      const sc = Math.max(W / nw, H / nh), vw = W / sc, vh = H / sc, [fx, fy] = focusOf(it.pos);
      crop.show();
      Object.assign(crop.style, { left: `${(PW - pw) / 2 + (nw - vw) * fx * k}px`, top: `${(nh - vh) * fy * k}px`, width: `${vw * k}px`, height: `${vh * k}px` });
    };
    const draw = () => {
      prev.empty();
      prev.removeClass("is-empty", "is-broken");
      prev.setCssStyles({ height: "" });
      im = crop = null;
      const url = pictureUrl(it.src);
      if (!url) {
        prev.addClass("is-empty");
        (0, import_obsidian3.setIcon)(prev.createDiv(), "image");
        info.setText("No picture yet: an https address or a vault path.");
        return;
      }
      info.setText("Loading\u2026");
      im = prev.createEl("img", { attr: { alt: "", draggable: "false" } });
      crop = prev.createDiv({ cls: "vl-imgcrop" });
      crop.hide();
      im.addEventListener("load", layout, { once: true });
      im.addEventListener("error", () => {
        prev.empty();
        prev.addClass("is-broken");
        (0, import_obsidian3.setIcon)(prev.createDiv(), "image-off");
        info.setText("This address can not be loaded.");
      }, { once: true });
      im.src = url;
      if (im.complete && im.naturalWidth) layout();
    };
    draw();
    prev.addEventListener("pointerdown", (e) => {
      if (!im?.naturalWidth || fit() === "fill") return;
      e.preventDefault();
      prev.setPointerCapture(e.pointerId);
      this.begin();
      const at = (m) => {
        const r3 = im.getBoundingClientRect(), nw = im.naturalWidth, nh = im.naturalHeight, { W, H } = box();
        const cx = Math.min(1, Math.max(0, (m.clientX - r3.left) / r3.width)), cy = Math.min(1, Math.max(0, (m.clientY - r3.top) / r3.height));
        let fx = cx, fy = cy;
        if (fit() === "cover") {
          const sc = Math.max(W / nw, H / nh), vw = W / sc, vh = H / sc;
          fx = nw - vw > 1 ? Math.min(1, Math.max(0, (cx * nw - vw / 2) / (nw - vw))) : 0.5;
          fy = nh - vh > 1 ? Math.min(1, Math.max(0, (cy * nh - vh / 2) / (nh - vh))) : 0.5;
        }
        const pc = (v) => Math.round(v * 100);
        if (pc(fx) === 50 && pc(fy) === 50) delete it.pos;
        else it.pos = `${pc(fx)}% ${pc(fy)}%`;
        this.draftPut();
        this.drawPages();
        layout();
      };
      at(e);
      const up = () => {
        prev.removeEventListener("pointermove", at);
        prev.removeEventListener("pointerup", up);
        this.end();
        this.drawPanel();
      };
      prev.addEventListener("pointermove", at);
      prev.addEventListener("pointerup", up);
    });
    const row = s.createDiv({ cls: "vl-srcrow" });
    let t = 0;
    this.text(row, () => it.src ?? "", (v) => {
      it.src = v;
      window.clearTimeout(t);
      t = window.setTimeout(draw, 400);
    }, { placeholder: "https://\u2026 or a vault path", title: "Picture address" });
    this.btn(row, "folder-open", "A picture of the vault", () => new ImagePick(this.plugin.app, (f) => this.edit(() => {
      it.src = f.path;
    })).open());
    const fs = this.section(body, "Fit");
    this.chips(fs, [["cover", "Cover"], ["contain", "Contain"], ["fill", "Stretch"]], fit(), (v) => {
      it.fit = v;
    });
    fs.createDiv({ cls: "vl-frameinfo", text: { cover: "Fills the box; the edges are cut off.", contain: "All of the picture, inside the box.", fill: "Pulled to the box's shape." }[fit()] });
    if (fit() !== "fill") {
      const ps = this.section(body, "Focus");
      const wrap = ps.createDiv({ cls: "vl-gwrap" });
      const grid2 = wrap.createDiv({ cls: "vl-grav" });
      const [fx, fy] = focusOf(it.pos);
      for (const y of [0, 0.5, 1]) for (const x of [0, 0.5, 1]) {
        const name = `${["left", "center", "right"][x * 2]} ${["top", "center", "bottom"][y * 2]}`;
        const d = grid2.createEl("button", { cls: fx === x && fy === y ? "is-on" : "", attr: { "aria-label": name === "center center" ? "Middle" : name } });
        d.createSpan();
        d.addEventListener("click", () => this.edit(() => {
          if (x === 0.5 && y === 0.5) delete it.pos;
          else it.pos = name;
        }));
      }
      const side = wrap.createDiv({ cls: "vl-secb" });
      side.createDiv({ cls: "vl-frameinfo", text: "Or click the picture above. Exact (CSS object-position):" });
      this.text(side, () => it.pos ?? "", (v) => {
        if (v.trim()) it.pos = v;
        else delete it.pos;
      }, { placeholder: "center \xB7 50% 30%", title: "Focus" });
    }
    this.sizeNums(body, it, b.items.includes(it));
    this.actions(body.lastElementChild?.querySelector(".vl-secb") ?? body, [["ratio", "Height from the picture's shape", () => {
      if (!im?.naturalWidth) {
        new import_obsidian3.Notice("Vellum: the picture is not loaded yet");
        return;
      }
      const W = typeof it.w === "number" ? it.w : box().W, H = Math.round(W * im.naturalHeight / im.naturalWidth);
      this.edit(() => {
        it.w = W;
        it.h = H;
      });
    }]]);
    const r = this.section(body, "Corners and opacity").createDiv({ cls: "vl-nums" });
    this.num(r, "Radius", () => Array.isArray(it.r) ? it.r[0] ?? 0 : it.r ?? 0, (v) => {
      it.r = v || void 0;
    }, { min: 0 });
    this.num(r, "Opacity", () => it.op ?? 100, (v) => {
      it.op = v >= 100 ? void 0 : v;
    }, { min: 0, max: 100 });
  }
  // exact size and offset as numbers (a hug / fill size shows as drawn; typing a number fixes it); the corner handles change them too
  sizeNums(body, it, top) {
    const r = this.section(body, "Size and place").createDiv({ cls: "vl-nums" });
    const drawn = (axis) => {
      const el = (this.wall ?? activeDocument).querySelector(`.vl-it[data-id="${it.id}"]`);
      return el ? axis === "w" ? el.offsetWidth : el.offsetHeight : 40;
    };
    this.num(r, "W", () => typeof it.w === "number" ? it.w : drawn("w"), (v) => {
      it.w = v;
    }, { min: 1 });
    this.num(r, "H", () => typeof it.h === "number" ? it.h : drawn("h"), (v) => {
      it.h = v;
    }, { min: 1 });
    if (top) {
      this.num(r, "X", () => it.dx ?? 0, (v) => {
        it.dx = v;
      });
      this.num(r, "Y", () => it.dy ?? 0, (v) => {
        it.dy = v;
      });
    }
  }
  // a box's own look (a block, a text): its fill, an outline (all round, or on some sides), a radius, a padding
  lookControls(sec, o, opt = {}) {
    this.colors(sec, o.fill ?? "none", (v) => {
      if (v === "none") delete o.fill;
      else o.fill = v;
    }, true);
    const r = sec.createDiv({ cls: "vl-nums is-three" });
    this.num(r, "Outline", () => o.sw ?? 0, (v) => {
      o.sw = v || void 0;
    }, { min: 0, step: 0.5, unit: "pt" });
    this.num(r, "Radius", () => Array.isArray(o.r) ? o.r[0] ?? 0 : o.r ?? 0, (v) => {
      o.r = v || void 0;
    }, { min: 0, unit: "pt" });
    if (opt.pad) this.num(r, "Padding", () => o.pad ?? 0, (v) => {
      o.pad = v || void 0;
    }, { min: 0, unit: "pt" });
    if (opt.sides && o.sw) {
      const g = sec.createDiv({ cls: "vl-chips is-icons" }), cur = o.sides || "trbl";
      for (const [k, icon, name] of [["t", "panel-top", "Top"], ["r", "panel-right", "Right"], ["b", "panel-bottom", "Bottom"], ["l", "panel-left", "Left"]]) {
        const c = g.createEl("button", { cls: "vl-chip is-icon" + (cur.includes(k) ? " is-on" : ""), attr: { "aria-label": `${name} side` } });
        (0, import_obsidian3.setIcon)(c, icon);
        c.addEventListener("click", () => this.edit(() => {
          const now = (o.sides || "trbl").includes(k) ? (o.sides || "trbl").replace(k, "") : (o.sides || "") + k;
          const sorted = "trbl".split("").filter((x) => now.includes(x)).join("");
          if (!sorted || sorted === "trbl") delete o.sides;
          else o.sides = sorted;
        }));
      }
    }
    if (o.sw) this.colors(sec, o.stroke ?? "line", (v) => {
      o.stroke = v;
    });
  }
  // a rectangle drawn as a frame: one that covers its block becomes the block's look; one under a single text becomes
  // that text's box (a chip, a tile, a button). Agents draw frames with rectangles; this turns them into what they are
  rectToLook(body, b, it) {
    if (it.type !== "rect" || !b.items.includes(it)) return;
    const bEl = this.wall?.querySelector(`.vl-block[data-block="${b.id}"]`);
    if (!bEl) return;
    const box = this.itemBox(bEl, b, it);
    if (!box) return;
    const look = (to) => {
      if (it.fill) to.fill = it.fill;
      if (it.sw) {
        to.sw = it.sw;
        to.stroke = it.stroke;
      }
      if (it.r) to.r = it.r;
    };
    const drop = () => b.items.splice(b.items.indexOf(it), 1);
    if (box.L < 1 && box.T < 1 && Math.abs(box.W - b.w) < 1 && Math.abs(box.H - b.h) < 1) {
      this.actions(body, [["square-dashed-bottom", "Make it the block's look", () => this.edit(() => {
        look(b);
        drop();
        this.sel = { page: this.sel.page, block: b.id };
      })]]);
      return;
    }
    const on = b.items.filter((x) => x !== it).map((x) => ({ x, r: this.itemBox(bEl, b, x) })).filter((o) => o.r && o.r.L + o.r.W / 2 > box.L && o.r.L + o.r.W / 2 < box.L + box.W && o.r.T + o.r.H / 2 > box.T && o.r.T + o.r.H / 2 < box.T + box.H);
    if (on.length !== 1 || on[0].x.type !== "text") return;
    const t = on[0].x, tr = on[0].r;
    this.actions(body, [["text-select", "Make it the text's box", () => this.edit(() => {
      look(t);
      const centred = Math.abs(tr.L + tr.W / 2 - (box.L + box.W / 2)) < 3;
      t.w = Math.round(box.W);
      t.h = Math.round(box.H);
      t.dy = Math.round(box.T);
      if (centred) {
        t.g = "t";
        t.dx = toD(0, box.L, box.W, b.w);
      } else {
        t.g = "tl";
        t.dx = Math.round(box.L);
        t.pad = Math.max(0, Math.round(tr.L - box.L)) || void 0;
      }
      drop();
      this.sel = { page: this.sel.page, block: b.id, item: t.id };
    })]]);
  }
  shapeStyle(body, it, box) {
    if (!box) this.seg(this.section(body, "Shape"), [["rect", "Rectangle", "square"], ["ellipse", "Circle", "circle"]], it.type, (v) => {
      it.type = v;
    });
    this.colors(this.section(body, box ? "Background" : "Fill"), it.fill, (v) => {
      if (v === "none") delete it.fill;
      else it.fill = v;
    }, true);
    const o = this.section(body, "Outline", true, { shut: !it.sw, hint: it.sw ? `${it.sw} pt` : "none" });
    const r = o.createDiv({ cls: "vl-nums is-three" });
    this.num(r, "Width", () => it.sw ?? 0, (v) => {
      it.sw = v || void 0;
    }, { min: 0, step: 0.5, unit: "pt" });
    if (it.type !== "ellipse") this.num(r, "Radius", () => Array.isArray(it.r) ? it.r[0] ?? 0 : it.r ?? 0, (v) => {
      it.r = v || void 0;
    }, { min: 0 });
    this.num(r, "Opacity", () => it.op ?? 100, (v) => {
      it.op = v >= 100 ? void 0 : v;
    }, { min: 0, max: 100, unit: "%" });
    if (it.sw) this.colors(o, it.stroke ?? "line", (v) => {
      it.stroke = v;
    });
  }
  placePanel(body, b, it, top) {
    const s = this.section(body, "Place", true);
    const holder = top ? null : parentOf(b.items, it.id), grp = holder?.type === "group" ? holder : null;
    if (top || grp) {
      const bEl = this.wall?.querySelector(`.vl-block[data-block="${b.id}"]`);
      const gb = grp && bEl ? this.itemBox(bEl, b, grp) : null, ib0 = bEl ? this.itemBox(bEl, b, it) : null;
      const fw = grp ? Math.max(1, Math.round(gb?.W ?? (typeof grp.w === "number" ? grp.w : 40))) : b.w, fh = grp ? Math.max(1, Math.round(gb?.H ?? (typeof grp.h === "number" ? grp.h : 40))) : b.h;
      const ib = ib0 && grp ? gb ? { ...ib0, L: ib0.L - gb.L, T: ib0.T - gb.T } : null : ib0;
      const k = Math.min(250 / fw, 110 / fh), pv = s.createDiv({ cls: "vl-apv" });
      Object.assign(pv.style, { width: `${fw * k}px`, height: `${fh * k}px` });
      if (ib) {
        const r = pv.createDiv({ cls: "vl-abox" });
        Object.assign(r.style, { left: `${ib.L * k}px`, top: `${ib.T * k}px`, width: `${Math.max(2, ib.W * k)}px`, height: `${Math.max(2, ib.H * k)}px` });
      }
      const [cx, cy] = axes(it.g);
      for (const g of GRAVITIES) {
        const [ax, ay] = axes(g);
        const d = pv.createEl("button", { cls: "vl-adot" + (g === (it.g ?? "tl") ? " is-on" : ""), attr: { "aria-label": `Anchor to the ${{ tl: "top left", t: "top", tr: "top right", l: "left", c: "middle", r: "right", bl: "bottom left", b: "bottom", br: "bottom right" }[g]}${grp ? " of the group" : ""}` } });
        Object.assign(d.style, { left: `${(ax + 1) * 50}%`, top: `${(ay + 1) * 50}%` });
        d.addEventListener("click", () => this.edit(() => {
          if (ib) {
            if (it.w !== "fill") it.dx = toD(ax, ib.L, ib.W, fw);
            if (it.h !== "fill") it.dy = toD(ay, ib.T, ib.H, fh);
          }
          it.g = g;
        }));
      }
      if (ib) {
        const px2 = (cx + 1) / 2, py = (cy + 1) / 2;
        const svg = pv.createSvg("svg", { cls: "vl-aline", attr: { width: fw * k, height: fh * k } });
        svg.createSvg("line", { attr: { x1: px2 * fw * k, y1: py * fh * k, x2: (ib.L + px2 * ib.W) * k, y2: (ib.T + py * ib.H) * k } });
      }
      if (!grp) s.createDiv({ cls: "vl-apvcap", text: `In ${b.name || "the block"}, ${fw} \xD7 ${fh}` });
      const nums = s.createDiv({ cls: "vl-nums is-four" });
      if (it.w !== "fill") this.num(nums, cx < 0 ? "\u2190 X" : cx > 0 ? "X \u2192" : "X \u2194", () => it.dx ?? 0, (v) => {
        it.dx = v;
      });
      if (it.h !== "fill") this.num(nums, cy < 0 ? "\u2191 Y" : cy > 0 ? "Y \u2193" : "Y \u2195", () => it.dy ?? 0, (v) => {
        it.dy = v;
      });
      if (grp) {
        const p = this.page();
        s.createDiv({ cls: "vl-frameinfo", text: `In a group of ${itemCount(grp.items?.length ?? 0)}, ${fw} \xD7 ${fh}` + (gb ? `, at x ${Math.round(gb.L)} y ${Math.round(gb.T)} in the block.` : ".") + " Moved by dragging, the group fits its items again." });
        if (p) this.actions(s, [["group", "Choose the group", () => this.choose({ page: p.id, block: b.id, item: grp.id })]]);
      }
    }
    if (it.type === "icon") {
      s.createDiv({ cls: "vl-frameinfo", text: "An icon is as big as its Size." });
      return;
    }
    for (const [axis, name] of [["w", "Width"], ["h", "Height"]]) {
      const row = s.createDiv({ cls: "vl-frow" });
      row.createSpan({ cls: "vl-frowl", text: name });
      const ctl = row.createDiv({ cls: "vl-frowc" });
      const cur = it[axis];
      const rule = cur === "fill" ? "fill" : typeof cur === "number" ? "fixed" : "hug";
      this.chips(ctl, [["hug", "Hug: as big as its content", axis === "w" ? "fold-horizontal" : "fold-vertical"], ["fixed", "Fixed: a set size", "lock"], ["fill", grp ? "Fill: the group's box" : "Fill: the block's room", axis === "w" ? "unfold-horizontal" : "unfold-vertical"]], rule, (v) => {
        if (v === "fixed") {
          const el = (this.wall ?? activeDocument).querySelector(`.vl-it[data-id="${it.id}"]`);
          it[axis] = Math.round(el ? axis === "w" ? el.offsetWidth : el.offsetHeight : 40);
        } else it[axis] = v;
      });
      if (rule === "fixed") this.num(ctl, "pt", () => it[axis], (v) => {
        it[axis] = v;
      }, { min: 1 });
      if (rule === "fill" && (top || grp)) this.num(ctl, "Margin", () => Math.abs((axis === "w" ? it.dx : it.dy) ?? 0), (v) => {
        if (axis === "w") it.dx = v;
        else it.dy = v;
      }, { min: 0 });
    }
  }
};
var focusOf = (pos) => {
  const w = (pos ?? "").trim().toLowerCase().split(/\s+/).filter(Boolean);
  const kw = { left: [0, "x"], right: [1, "x"], top: [0, "y"], bottom: [1, "y"], center: [0.5, ""] };
  let x = 0.5, y = 0.5, i = 0;
  for (const t of w.slice(0, 2)) {
    const k = kw[t], n = /^(-?\d+(?:\.\d+)?)%$/.exec(t);
    if (k) {
      if (k[1] === "y") y = k[0];
      else if (k[1] === "x") x = k[0];
    } else if (n) {
      if (i === 0 && w.length > 1) x = Number(n[1]) / 100;
      else if (i === 0) x = Number(n[1]) / 100;
      else y = Number(n[1]) / 100;
    }
    i++;
  }
  return [x, y];
};
var ImagePick = class extends import_obsidian3.FuzzySuggestModal {
  constructor(app2, pick) {
    super(app2);
    this.pick = pick;
    this.setPlaceholder("A picture of the vault");
  }
  getItems() {
    return this.app.vault.getFiles().filter((f) => /^(png|jpe?g|gif|webp|svg|avif|bmp)$/i.test(f.extension));
  }
  getItemText(f) {
    return f.path;
  }
  onChooseItem(f) {
    this.pick(f);
  }
};
var inRoom = (b, R) => b.x >= R.l && b.y >= R.t && b.x + b.w <= R.r && b.y + b.h <= R.b;
var isDraft = (b, W, H) => b.x >= W || b.y >= H || b.x + b.w <= 0 || b.y + b.h <= 0;
var clampTo = (b, R, resize) => {
  if (resize) {
    b.w = Math.max(8, Math.min(b.w, R.r - b.x));
    b.h = Math.max(8, Math.min(b.h, R.b - b.y));
    return;
  }
  b.x = Math.max(R.l, Math.min(b.x, R.r - b.w));
  b.y = Math.max(R.t, Math.min(b.y, R.b - b.h));
};
var hexOf = (c) => "#" + [c.r, c.g, c.b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("") + (c.a < 1 ? Math.round(c.a * 255).toString(16).padStart(2, "0") : "");
var rgbToHsl = (r, g, b) => {
  r /= 255;
  g /= 255;
  b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  let h = 0, s = 0;
  if (d) {
    s = d / (1 - Math.abs(2 * l - 1));
    h = mx === r ? (g - b) / d % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h = (h * 60 + 360) % 360;
  }
  return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
};
var hslToRgb = (h, s, l) => {
  s /= 100;
  l /= 100;
  const k = (n) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l), f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return { r: Math.round(f(0) * 255), g: Math.round(f(8) * 255), b: Math.round(f(4) * 255) };
};
var rgbToHsv = (r, g, b) => {
  const mx = Math.max(r, g, b) / 255, mn = Math.min(r, g, b) / 255, d = mx - mn, h = rgbToHsl(r, g, b).h;
  return { h, s: Math.round(mx ? d / mx * 100 : 0), v: Math.round(mx * 100) };
};
var hsvToRgb = (h, s, v) => {
  s /= 100;
  v /= 100;
  const f = (n) => {
    const k = (n + h / 60) % 6;
    return v - v * s * Math.max(0, Math.min(k, 4 - k, 1));
  };
  return { r: Math.round(f(5) * 255), g: Math.round(f(3) * 255), b: Math.round(f(1) * 255) };
};
var TYPE_ICON = { text: "type", rect: "square", ellipse: "circle", line: "minus", img: "image", icon: "smile", group: "group", row: "columns-3", col: "rows-3" };
var detail = (it) => it.type === "text" ? `${it.font ?? "ui"} ${it.size ?? 15}` : it.type === "icon" ? `${it.size ?? 20}` : it.type === "img" ? it.fit ?? "cover" : it.type === "row" || it.type === "col" ? `${it.items?.length ?? 0} in it` : it.fill && typeof it.fill === "string" && !it.fill.includes("(") ? it.fill : "";
var lookOn = (o) => !!(o.fill && o.fill !== "none") || !!o.sw;
var lookHint = (o) => {
  const f = o.fill && o.fill !== "none" ? o.fill.includes("(") ? "custom fill" : o.fill : "", line = o.sw ? `outline ${o.sw}${o.sides ? ` ${o.sides}` : ""}` : "";
  return [f, line].filter(Boolean).join(" \xB7 ") || "none";
};
var RESIZE = ["img", "rect", "ellipse"];
var HOLD = 300;
var ZOOMMAX = 16;
var MAPMAX = 16;
var itemCount = (n) => `${n} ${n === 1 ? "item" : "items"}`;
var KIND_NAME = { row: "Row", col: "Column", group: "Group" };
var TYPE_NAME = { text: "Text", rect: "Rectangle", ellipse: "Circle", line: "Line", row: "Row", col: "Column", group: "Group", img: "Picture", icon: "Icon" };
var label = (it) => it.type === "text" ? (it.v ?? "").split("\n")[0].slice(0, 24) || "(empty text)" : it.type === "row" || it.type === "col" || it.type === "group" ? `${KIND_NAME[it.type]} \xB7 ${itemCount(it.items?.length ?? 0)}` : it.type === "img" ? (it.src ?? "").split(/[/?#]/).filter(Boolean).pop()?.slice(0, 24) || "picture" : it.type === "icon" ? it.name || "icon" : it.type === "ellipse" ? "circle" : it.type;
var LOOK_WORDS = {
  obsidian: "Your Obsidian theme's colours (and Settings \u2192 Vellum)",
  fresh: "New theme: any name, a copy of the colours shown"
};
var icons = null;
var iconNames = () => icons ?? (icons = [...new Set((0, import_obsidian3.getIconIds)().map((n) => n.replace(/^lucide-/, "")))].sort());
var folderThere = async (app2, dir) => app2.vault.getAbstractFileByPath(dir) instanceof import_obsidian3.TFolder || await app2.vault.adapter.exists(dir).catch(() => false);
var ref = null;
async function folderEditor(dir) {
  if (!ref) return void 0;
  const ex = editors.get(`vellum:${dir}`);
  if (ex) return ex;
  const store = new FolderStore(ref.plugin.app, dir);
  return new Editor(ref.plugin, ref.host(), "", void 0, void 0, store, await store.load());
}
function refreshLook() {
  if (ref) for (const ed of editors.values()) ed.relook(ref.host());
}
function refreshAuto() {
  for (const ed of editors.values()) ed.lookAgain();
}
async function openVellum(dir, page) {
  (await folderEditor(dir))?.openWs(page);
}
function registerVellum(plugin, host = {}) {
  ref = { plugin, host: () => typeof host === "function" ? host() : host };
  const vault = plugin.app.vault;
  setPictureResolver((src) => {
    const path = (0, import_obsidian3.normalizePath)(src), f = vault.getAbstractFileByPath(path);
    return f instanceof import_obsidian3.TFile ? vault.getResourcePath(f) : vault.adapter.getResourcePath(path);
  });
  const frame = (x) => `<g transform="scale(4.1667)" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M21 3H3C1.89543 3 1 3.89543 1 5V19C1 20.1046 1.89543 21 3 21H21C22.1046 21 23 20.1046 23 19V5C23 3.89543 22.1046 3 21 3Z"/><path d="M${x} 4V20"/></g>`;
  (0, import_obsidian3.addIcon)("vellum-side-left", frame(7));
  (0, import_obsidian3.addIcon)("vellum-side-right", frame(17));
  plugin.registerView(VIEW, (leaf) => new VellumWindow(leaf));
  window.addEventListener("beforeunload", noteFocus);
  plugin.register(() => window.removeEventListener("beforeunload", noteFocus));
  plugin.registerMarkdownCodeBlockProcessor("vellum", async (source, el, ctx) => {
    const h = typeof host === "function" ? host() : host, dir = srcOf(source);
    if (!dir) {
      new Editor(plugin, h, source, el, ctx);
      return;
    }
    const store = new FolderStore(plugin.app, dir);
    new Editor(plugin, h, source, el, ctx, store, await store.load());
  });
  const due = /* @__PURE__ */ new Map();
  const touched = (path) => {
    for (const ed of live) {
      const st = ed.store;
      if (!st || !st.watches(path) || Date.now() < st.ownUntil) continue;
      window.clearTimeout(due.get(ed));
      due.set(ed, window.setTimeout(() => {
        due.delete(ed);
        void ed.outside();
      }, 400));
    }
  };
  const v = plugin.app.vault;
  for (const ev of ["create", "modify", "delete"]) plugin.registerEvent(v.on(ev, (f) => touched(f.path)));
  plugin.registerEvent(v.on("rename", (f, old) => {
    touched(f.path);
    touched(old);
  }));
}
var parseSnap = (s) => JSON.parse(s.startsWith(BACK) ? s.slice(BACK.length) : s);
function stepName(a, b, back, redo) {
  if (back) {
    const n = (d) => d.pages.reduce((t, p2) => t + (p2.marks?.length ?? 0), 0);
    const what = n(b) < n(a) ? "a note" : Object.keys(b.themes ?? {}).length < Object.keys(a.themes ?? {}).length ? "a theme" : "a colour";
    return `${redo ? "Delete" : "Bring back"} ${what}`;
  }
  const pa = new Map(a.pages.map((p2) => [p2.id, p2])), pb = new Map(b.pages.map((p2) => [p2.id, p2]));
  const added = b.pages.filter((p2) => !pa.has(p2.id)), gone = a.pages.filter((p2) => !pb.has(p2.id));
  if (added.length) return added.length === 1 ? `New screen ${added[0].name}` : `${added.length} new screens`;
  if (gone.length) return gone.length === 1 ? `Delete screen ${gone[0].name}` : `Delete ${gone.length} screens`;
  const changed = b.pages.filter((p2) => JSON.stringify(p2) !== JSON.stringify(pa.get(p2.id)));
  if (!changed.length) return a.pages.map((p2) => p2.id).join() !== b.pages.map((p2) => p2.id).join() ? "Screens reordered" : "App settings";
  if (changed.length > 1) return `${changed.length} screens changed`;
  const q = changed[0], p = pa.get(q.id);
  if (p.name !== q.name) return `Rename ${p.name} to ${q.name}`;
  const all = (pg) => new Map([...pg.blocks, ...pg.land ?? []].map((x) => [x.id, x]));
  const ba = all(p), bb = all(q), on = (t) => `${q.name}: ${t}`;
  const bAdd = [...bb.values()].filter((x) => !ba.has(x.id)), bGone = [...ba.values()].filter((x) => !bb.has(x.id));
  const bCh = [...bb.values()].filter((x) => ba.has(x.id) && JSON.stringify(x) !== JSON.stringify(ba.get(x.id)));
  if (bAdd.length) return on(bAdd.length === 1 ? `new ${bAdd[0].name}` : `${bAdd.length} new blocks`);
  if (bGone.length) return on(bGone.length === 1 ? `delete ${bGone[0].name}` : `delete ${bGone.length} blocks`);
  if (bCh.length > 1) return on(`${bCh.length} blocks changed`);
  if (bCh.length === 1) {
    const y = bCh[0], x = ba.get(y.id), rest = (k) => JSON.stringify({ ...k, x: 0, y: 0, w: 0, h: 0 });
    if (rest(x) === rest(y)) return on(`${x.w !== y.w || x.h !== y.h ? "resize" : "move"} ${y.name}`);
    if (x.name !== y.name) return on(`rename ${x.name} to ${y.name}`);
    return on(`edit ${y.name}`);
  }
  return on("screen settings");
}
function crisp(scr, z, move = true) {
  if (!scr.isConnected || z <= 0) return;
  const dpr = scr.win.devicePixelRatio || 1, u = z * dpr;
  const dev = (v) => Math.max(1, Math.round(v * u)) / u;
  const own = (el) => /inset 0 0 0 [\d.]+px/.test(el.style.getPropertyValue("--vl-own")) || !!el.style.borderWidth;
  for (const sel of move ? [".vl-block", ".vl-it"] : [".vl-it"]) {
    const els = [...scr.querySelectorAll(sel)].filter((el) => !el.closest(".vl-past"));
    for (const el of els) el.setCssStyles({ translate: "" });
    const plan = els.map((el) => {
      const r = el.getBoundingClientRect(), w = r.width / z, h = r.height / z, thinW = w <= 1.5, thinH = h <= 1.5;
      return { el, r, w, h, thinW, thinH, out: move && sel === ".vl-block" || own(el) };
    }).filter((x) => x.r.width > 0 && x.r.height > 0 && (x.thinW || x.thinH || x.out));
    for (const { el, w, h, thinW, thinH, out } of plan) {
      if ((thinW || out) && el.style.width.endsWith("px")) el.setCssStyles({ width: `${dev(w)}px` });
      if ((thinH || out) && el.style.height.endsWith("px")) el.setCssStyles({ height: `${dev(h)}px` });
    }
    const at = plan.map((x) => x.el.getBoundingClientRect());
    for (const [i, { el, out }] of plan.entries()) {
      const r = at[i];
      const dx = (Math.round(r.left * dpr) - r.left * dpr) / u, dy = (Math.round(r.top * dpr) - r.top * dpr) / u;
      if (move) el.setCssStyles({ translate: `${dx}px ${dy}px` });
      if (!out) continue;
      const o = el.style.getPropertyValue("--vl-own"), m = /inset 0 0 0 ([\d.]+)px/.exec(o);
      if (m) el.style.setProperty("--vl-own", o.replace(m[0], `inset 0 0 0 ${dev(parseFloat(m[1]))}px`));
      const bw = parseFloat(el.style.borderWidth);
      if (bw > 0) el.setCssStyles({ borderWidth: `${dev(bw)}px` });
    }
  }
}

// src/news.ts
var import_obsidian4 = require("obsidian");
var NEWS = [
  {
    version: "0.14.0",
    items: [
      ["history", "History", "Press Tab: each round of the agent's changes on one card, in plain words, and your edits not built into the app yet."],
      ["undo-2", "Undo to any step", "Hold Undo or Redo for the list of steps, each named for what it changed. A run of arrow-key moves is one step."],
      ["keyboard", "Keys for the left hand", "Q E fold the sides, T G switch screens, W A S D move like the arrows, ` hides the bars, Ctrl+Alt+F goes full screen."],
      ["git-fork", "A calmer Map", "Names and labels stay readable at any zoom, tags sit on the screen's ring, and the Map no longer blinks when it redraws."]
    ]
  },
  {
    version: "0.13.0",
    items: [
      ["git-compare", "Review what the agent changed", "A screen the agent changed shows Changed: hold B to see it as it was, then Keep or Undo. Screens you edit show Edited, mocks wait to be chosen."],
      ["app-window", "The editor in its own window", "On a computer it opens in a window of its own, its top bar the window's bar. Keys 1, 2, 3 for Edit, Show and Map; set every key in Settings \u2192 Keys."],
      ["palette", "Themes for the app and the editor", "An app's own colours and themes (light, dark, any name) for its screens, and a theme for the editor: Obsidian, Light, Dark or your own."],
      ["ruler", "Measure", "Hold M and drag over an area: every size, gap and padding in it."],
      ["mouse-pointer-click", "Quicker choosing and snapping", "A click chooses an item, Shift+click several; items snap to equal gaps and sizes, and several move as one."],
      ["git-fork", "A Map you can work in", "Zoom in to 1600 %, smoothly; arrows move through the tree and Enter opens a screen. Changed, Edited and Mock tags on the frames."],
      ["sticky-note", "Notes that stay readable", "A note's text sits on any side of its pin; notes that would overlap stack, with a line back to their pin. Marks zoom with the screen."],
      ["list-tree", "Blocks and Items lists", "Every block and item in a list, each with a lock; the mouse's back button goes up a level."]
    ]
  },
  {
    version: "0.12.0",
    items: [
      ["folders", "Switch apps from the top bar", "Several screen folders in a vault? Click the app's name at the top left: each keeps its own device and last screen."],
      ["git-fork", "Opens in the Map", "The editor starts on the whole tree of screens; click one to edit it."]
    ]
  },
  {
    version: "0.11.0",
    items: [
      ["ungroup", "Take rows and columns apart", "Ctrl+Shift+G on a row or column: its items stay exactly where they are, and each one can be dragged."],
      ["layers", "Ungroup all", "For a block, a whole screen, or with a command, every screen in a folder."]
    ]
  },
  {
    version: "0.10.0",
    items: [
      ["smartphone", "Your own corner and status bar", "Under Device: a square or rounded screen, an iOS, Android or no status bar, and the safe areas, for every screen."],
      ["square-dashed-bottom", "Drafts beside the screen", "Push a block off the screen to park it there: it stays beside the phone while you edit, out of Show and previews."],
      ["message-square-text", "Marks you can read", "Set a mark's text size and a note's width, with defaults in Settings \u2192 Editing. The Mark button shows or hides them."],
      ["link", "Point the agent at a block", "Copy reference (Ctrl+Shift+C) copies [file \u203A block (id)], ready to paste with what to change."],
      ["folder-search", "Finds your screens", "If the screens folder is empty, the ribbon opens the folder your agent wrote the screens to."]
    ]
  },
  {
    version: "0.9.0",
    items: [
      ["zoom-in", "Zoom and move freely", "Zoom to 1600 %, drag the view with the middle button; handles stay their size at any zoom."],
      ["square-dashed", "Choose several at once", "Drag over empty space to choose blocks or the items inside them; Ctrl+G groups items."],
      ["message-square-plus", "Marks for you and the agent", "Press N: pin a note, name an area, lay a guide line. They are saved with the screen, where the agent reads them."],
      ["layout-grid", "Overlays", "Grids, columns, thirds, the golden ratio and spiral, vanishing points: the grid button under the phone."],
      ["presentation", "Show as a preview", "The way to a screen and the screens it opens, with \u2190 / \u2192 to the next one."]
    ]
  }
];
var newer = (a, b) => {
  const x = a.split(".").map(Number), y = b.split(".").map(Number);
  for (let i = 0; i < 3; i++) if ((x[i] ?? 0) !== (y[i] ?? 0)) return (x[i] ?? 0) > (y[i] ?? 0);
  return false;
};
var newsSince = (seen, now) => NEWS.filter((n) => newer(n.version, seen) && !newer(n.version, now));
var NewsModal = class extends import_obsidian4.Modal {
  constructor(app2, news, stop) {
    super(app2);
    this.news = news;
    this.stop = stop;
  }
  onOpen() {
    const { contentEl: c, modalEl } = this;
    modalEl.addClass("vl-news");
    this.setTitle(`Vellum ${this.news[0].version}: what's new`);
    for (const n of this.news) {
      if (this.news.length > 1) c.createDiv({ cls: "vl-newsver", text: n.version });
      const list = c.createDiv({ cls: "vl-newslist" });
      for (const [icon, title, words] of n.items) {
        const row = list.createDiv({ cls: "vl-newsrow" });
        (0, import_obsidian4.setIcon)(row.createDiv({ cls: "vl-newsicon" }), icon);
        const t = row.createDiv();
        t.createDiv({ cls: "vl-newstitle", text: title });
        t.createDiv({ cls: "vl-newswords", text: words });
      }
    }
    const foot = modalEl.createDiv({ cls: "vl-newsfoot" });
    foot.createEl("a", { text: "All release notes", href: "https://github.com/zelvet-velvet/vellum/releases" });
    const right = foot.createDiv({ cls: "vl-newsbtns" });
    const off2 = right.createEl("button", { text: "Don't show after updates" });
    off2.addEventListener("click", () => {
      this.stop();
      this.close();
    });
    const ok = right.createEl("button", { cls: "mod-cta", text: "Got it" });
    ok.addEventListener("click", () => this.close());
  }
  onClose() {
    this.contentEl.empty();
    this.modalEl.querySelector(":scope > .vl-newsfoot")?.remove();
  }
};

// src/guide.ts
var import_obsidian5 = require("obsidian");
var GUIDE = '# Vellum: a guide for coding agents\n\nYou are helping someone design an app\'s screens with **Vellum**, an Obsidian plugin. The screens are JSON files in their\nvault; they edit them on a phone frame in Obsidian, you read and write the same files. Field by field, the format is in\nthe Field reference at the end of this file.\n\n## The workflow\nDesign and code meet in the same files, and changes go both ways. Each way leaves a copy of the screen as it was, so\nVellum can show what changed and nothing is lost:\n\n| | Your change to a screen | The user\'s edit to a screen |\n| :--- | :--- | :--- |\n| **Who** | You write the screen\'s file | The user changes it in Vellum and saves |\n| **The copy** | You copy the screen to `_before/` first (section 3) | Vellum copies it to `_edited/` by itself, only when `_doc.json` has `"build": true` |\n| **Vellum shows** | **From the agent**, in its History window | **Not built**, in its History window |\n| **Then** | The user accepts it (the copy goes) or reverts it (the copy comes back) | You build it in the code and delete the copy (section 8) |\n\nSo "change the screen" is your change, reviewed by the user; "build my edits" is theirs, built by you. One round goes\nlike this:\n\n1. **Frame first.** Find or make the app\'s folder (section 1), set its device and colours in `_doc.json` (section 2).\n2. **Draft the screens.** One JSON file per screen, one item per part (section 5), each block named. Link them with\n   `parent` and `link` so the Map shows the flow. Tell the user which files you wrote and where.\n3. **The user looks and edits.** In Vellum they drag and restyle in **Edit**, tap through in **Show**, see every screen\n   as a tree in the **Map**. They change things by hand, leave **marks** (notes) on the screen, or press **Copy\n   reference** on a block and paste it to you with what to change.\n4. **You answer.** Read the files again first: the user may have moved things since. Change only what a reference or a\n   mark points at. Options are mock sub screens (section 3); a change to a real screen waits for review (`_before/`,\n   section 3). Answer marks with marks of your own (section 6).\n5. **The user keeps or undoes** each change in the Map, keeps one option, and you delete the other options.\n6. **Build from the screens** (section 8) once the user says a screen is ready, or when they ask you to build their\n   edits: in an app built into code (`"build": true` in `_doc.json`, which the user switches in Vellum\'s History\n   window), every screen they changed since the last build has a copy in `_edited/` (section 8, Edits to build). Ask\n   before building a screen that still has open marks, mock options, or a change waiting for review (`_before/`).\n7. **Keep them in step.** When the built app changes, change its screens too, so the next round starts from what is\n   real.\n\nRead a screen\'s file again before each change, never from memory of an earlier turn. If the user has the editor open,\nVellum reloads what you write; their unsaved edits are kept.\n\n## 1. Set up the folder\nEvery app is its own folder, inside one **Vellum folder** that holds this guide:\n\n```text\nVellum/\n\u251C\u2500 VELLUM.md              this guide: one copy for every app\n\u251C\u2500 Remote/                an app: the phone app\n\u2502  \u251C\u2500 _doc.json           its device, corner, bar, safe areas; "order": the screens\' ids in order\n\u2502  \u251C\u2500 Home.json           one JSON file per screen\n\u2502  \u2514\u2500 Settings.json\n\u2514\u2500 Console/               another app: the desktop companion\n   \u251C\u2500 _doc.json           "device": "custom-1280x800-window"\n   \u2514\u2500 Main window.json\n```\n\n- The Vellum folder is `Vellum/` at the vault\'s root unless the user already has one (in a code repo it may be\n  `Docs/Design/` or the like): look for `VELLUM.md`, or for folders with a `_doc.json`.\n- **Each app is a subfolder beside `VELLUM.md`**, even when there is only one app. Never put screens right in the Vellum\n  folder. Name each app\'s folder as the user calls the app: the editor\'s top bar shows that name and switches between\n  the apps.\n- Starting from nothing: make the Vellum folder, put this guide in it as `VELLUM.md` (the user can also run **Vellum: Add\n  the agent guide**), then the app\'s folder with its `_doc.json` (section 2) and its screens.\n- **Tell the user where it is.** Vellum\'s ribbon button opens the app in **Settings \u2192 Vellum \u2192 Screens folder**; if that\n  folder has no screens, Vellum offers the folders that do. The command **Vellum: Open screens from another folder** picks one.\n- To show an app\'s screens in a note, add a code block `vellum` with the line `src: Vellum/Remote`.\n\n### Rules of the folders\n- Each app has its **own frame**: set up each `_doc.json` on its own (section 2). A phone app and a desktop window never\n  share one folder.\n- A folder in the Vellum folder is an app only when it has a `_doc.json`. Pictures shared by the apps can go in a\n  folder of their own beside them (e.g. `Vellum/Images/`); Vellum leaves it alone.\n- Vellum reads only the files right in an app\'s folder: subfolders are not screens. Don\'t nest one app inside another; keep\n  anything else (notes, exports, images) out of an app\'s folder or in a subfolder of it. Any other `.json` file in the\n  folder is read as a screen and reported as broken.\n- A screen links only to screens of its own app: `parent` and `inherit` take the id of a screen in the same folder.\n  Screen ids are unique within an app; the same id may be used in another app.\n- A new screen goes in `order` in `_doc.json` where it belongs in the flow; a screen missing from `order` is listed last.\n\n## 2. Set up the frame, before the first screen\nEvery screen is drawn on the app\'s frame: its size, corner, status bar and safe areas. Set them in `_doc.json` to match\nthe real app, before drawing anything; blocks are placed inside the safe areas, so a wrong frame moves every screen.\nAsk the user which device or window size they target if you can\'t tell; if you can\'t ask now, pick the likeliest,\nsay which in your reply, and leave an `orange` mark asking. Each device\'s size and safe areas are in **Devices** at the\nend of this file: place blocks inside them.\n\n| The app | In `_doc.json` |\n| :--- | :--- |\n| An iPhone app | `"device": "iphone-16"` (or `iphone-16-pro`, `iphone-16-pro-max`, `iphone-air`, `iphone-14`, `iphone-se`\u2026): its own corner, notch or island and safe areas. Nothing else needed |\n| An Android app | `"device": "pixel-8"` (or `galaxy-s24`, `galaxy-s25-ultra`), and `"bar": {"style": "android"}` |\n| A desktop window, a panel | `"device": "custom-1280x800-window"` (its size in points): square, no bar, no safe areas |\n| A web page | `"device": "custom-1440x900-web"`: the same, for a browser\'s page |\n| A tablet | `"device": "custom-820x1180-tablet"`: an 18 pt corner, an iOS bar, 24 / 20 safe areas |\n\n- A custom size says what it is with its end: `-window`, `-web`, `-tablet`, or nothing for a phone (`custom-400x860`: a\n  40 pt corner, an iOS bar, 44 / 24 safe areas). Set `radius`, `bar` or `safe` only to differ from that.\n- `safeLand` is the same for landscape, if the app turns.\n- A window\'s own title bar, a browser\'s address bar or a tab bar are **blocks** on the screen, not the device\'s bar.\n\n**The app\'s colours.** Screens use colour names (`paper text dim line tile loud accent`), which follow Settings \u2192 Vellum.\nGive an app its own colours in `_doc.json` when it has a palette of its own (a dark desktop window beside a light phone\napp), or looks that must be checked side by side: light and dark, high contrast, a brand. Set it up with the frame,\nbefore the first screen:\n\n1. Ask which looks the real app has (or read its theme files): only one, light and dark, or more.\n2. One look: put its colours in `colors`. Several: one palette per look in `themes`, named as the app names them\n   (`light`, `dark`, `high contrast`, `brand-blue`\u2026; any name but `auto`).\n3. Give every palette all seven names, so no screen falls back to the user\'s own theme by accident. A colour the app\n   needs beyond those (a brand colour, a chart colour) gets a name of its own, in every palette.\n4. Set `theme` to the look the app opens in, or `"auto"` when it has a `light` and a `dark` and follows the system.\n   Without `theme` the app opens in the user\'s Obsidian colours (the editor\'s **Obsidian** theme).\n5. On the screens, use only the names (`"fill": "tile"`, `"color": "brand"`), never the hex values: then every theme\n   draws every screen.\n\n```json\n"themes": {\n  "dark":  {"paper": "#0F1113", "text": "#E6E8EB", "dim": "#9AA3AD", "line": "#2A2F36", "tile": "#181B1F", "loud": "#E5534B", "accent": "#5B8DEF"},\n  "light": {"paper": "#FFFFFF", "text": "#1B1F24", "dim": "#5F6B78", "line": "#D8DDE3", "tile": "#F3F5F7", "loud": "#C9372C", "accent": "#2F6FEB"}\n},\n"theme": "auto"\n```\n\n- `colors` and `themes` can go together: `colors` holds what every theme shares, a theme\'s colours go over it. Names\n  left out come from Settings \u2192 Vellum.\n- The user changes these in Settings \u2192 Vellum \u2192 Screen colours (with the app chosen) or in the editor\'s Colours window\n  (the palette button in its top bar), and switches between themes there; switching does not change the file. Read\n  `_doc.json` again before you build: the colours may have changed.\n- When you build, each theme is one of the app\'s colour sets (light, dark\u2026), and each name is a colour token in it.\n- Settings \u2192 Vellum \u2192 **Editor theme** colours only the editor around the screens (its panels, the stage). It is never\n  the app\'s look: don\'t read it, and don\'t build from it.\n\n## 3. When the user wants options: mocks, not an artifact\nFor "show me a few ways this could look", make the options **in Vellum**, not as an HTML page or image: they land on the\nphone frame, next to the real screens, in the same format you will build from.\n- Write two or three sub screens: `"parent": "<the screen\'s id>"`, `"mock": true`, names like `Home \xB7 option A`, ids\n  like `home-option-a`, each file named after its screen (`Home \xB7 option A.json`). Put them in `order` right after the\n  screen. No `link` is needed: they are options for that screen, not a way to it.\n- Each is a whole screen. The user compares them in the editor and the **Map**, keeps one, and you delete the rest.\n- **The one kept becomes the real screen**: copy the screen to `_before/` (a change, as below), put the option\'s blocks\n  in it (the screen keeps its own `id`, `name`, `parent`, `link`; no `mock`), then delete every option\'s file and take\n  them out of `order`. The user reviews it as any change.\n\n### A change to a screen that exists: it waits for review\nFor "change it", change the real screen, and leave its old version where Vellum can show it:\n- Before you change a screen, copy its file to `_before/<the same file name>` in the app folder, unless a copy is\n  already there (that copy is the version the user last approved; keep it). Then edit the screen in place.\n- Every change of yours to a screen goes through this, whatever the reason: the user\'s request, a fix you make on your\n  own, both at once. One copy covers them all; say in your reply what changed, so the user knows what Accept takes.\n- Never keep the old version in a temporary folder or anywhere else: Vellum can\'t see it, and the next session won\'t\n  know it is there.\n- Vellum marks the screen **From the agent**; the user holds **B** to see it as it was, then accepts the change (the copy goes)\n  or reverts it (the copy is put back). Don\'t write a copy again for a screen whose copy is gone until your next change.\n- Don\'t edit or delete files in `_before/` yourself, and never treat them as screens.\n- Options stay mock sub screens, as above.\n\n## 4. What a screen can hold\nA screen file, whole (the file is named after the screen: `Home.json`):\n\n```json\n{"id": "home", "name": "Home", "note": "What this screen is for.", "marks": [], "blocks": [\n  {"id": "header", "name": "Header", "kind": "nav", "x": 0, "y": 59, "w": 393, "h": 56, "items": [{"id": "title", "type": "text", "v": "Home", "size": 28, "wt": 700, "font": "display", "g": "l", "dx": 20}, {"id": "settings", "type": "icon", "name": "settings", "g": "r", "dx": 20}]},\n  {"id": "balance-card", "name": "Balance card", "kind": "card", "x": 16, "y": 127, "w": 361, "h": 120, "fill": "tile", "r": 16, "items": [{"id": "label", "type": "text", "v": "Balance", "size": 13, "color": "dim", "g": "tl", "dx": 16, "dy": 16}, {"id": "amount", "type": "text", "v": "$4,210", "size": 34, "wt": 700, "g": "bl", "dx": 16, "dy": 16}, {"id": "divider", "type": "line", "w": 329, "h": 1, "fill": "line", "g": "b", "dy": 0}, {"id": "send", "type": "text", "v": "Send", "size": 15, "color": "paper", "fill": "accent", "r": 10, "pad": 10, "g": "br", "dx": 16, "dy": 16}]}\n]}\n```\n\n- **Every screen, block and item has an `id`**: a screen without one isn\'t loaded; `order` in `_doc.json` lists the\n  screens\' `id`s; references and marks point at block and item ids. Unique within the screen, readable, never changed.\n- **An item\'s kind is its `type`**: `text rect ellipse line img icon row col group`.\n- **A block\'s `kind`** is one of `hero` (a summary or a big number), `nav` (a title or navigation bar), `card`, `list`,\n  `tiles` (a grid), `action` (inputs and buttons), `float` (floating over the rest). Another value shows as `hero`.\n- **A `line` is a thin box**: `w` long and `h: 1` across (or `w: 1`, `h` long down), its colour in `fill`. `h: 0` draws\n  nothing.\n- **A text lines up by its anchor**: `g` `t c b` centre it, `tr r br` set it right; there is no other alignment field.\n  Give it a `w` (or `"fill"`) to centre it across a width. On a centred anchor `dx` moves it from the middle (negative:\n  left); on `l` / `r` anchors it is the distance in from that side, as `dy` is for `t` / `b`.\n- **Marks** are in screen points, anywhere on the screen.\n\n| Want | Use |\n| :--- | :--- |\n| A card, a bar, a list | A **block**: a box at `x y w h` (points) with a `kind` and its own look: `fill stroke sw r`, `sides` |\n| Words, numbers, a chip or button | A `text` item; its own box (`fill stroke r pad`) makes a chip, tile or button |\n| Shapes and dividers | `rect`, `ellipse`, `line` |\n| Icons | `icon` with a [Lucide](https://lucide.dev/icons) name (`"name": "wallet"`); or an emoji in a `text` |\n| Pictures | `img` with `src`: an `https://` address or a vault path; `fit`, `r` |\n| A flow: a list of rows, chips, a label beside its value | `row` / `col` with `gap pad main cross` (spacing done for you) |\n| Several items moved as one | `group`: each item in it can still be chosen and dragged |\n| The same header on many screens | A frame: the parent screen\'s blocks, `"inherit": true` on the child |\n| How you get to a screen | `parent` and `link` (e.g. `"tap a row"`): the Map and Show draw it |\n| The phone | `_doc.json`: `device`, `safe` areas, `radius` (0: square), `bar` (iOS, Android, none): see section 2 |\n| Light and dark, or an app\'s own colours | `_doc.json`: `themes`, `theme`, `colors`: see section 2 |\n| Landscape | `land`: the landscape layout of the same screen |\n\nItems sit in their block by an anchor `g` (`tl t tr l c r bl b br`) and an inward offset `dx dy`; sizes are a number,\n`"hug"` or `"fill"`. Colours are theme names (`paper text dim line tile loud accent`, and any the app\'s `_doc.json`\nadds) so the screen follows the app\'s or the user\'s theme; fonts are `ui display mono`.\n\n**The anchor is what the item stays attached to** when the block or the item changes size (the editor\'s Place panel\nshows it as the dot the item is anchored to). Choose it by intent, not by where the item happens to be: a value, a\nchevron or a switch at the right edge takes `r` (or `tr` / `br`), a centred title `t` or `c`, a button at the bottom\n`b`. Then a longer text or a wider card keeps it in place. When you build from a screen, the anchor is the alignment\n(SwiftUI `alignment`, Compose `Alignment`, CSS `justify-self` / `align-self`), and `dx dy` are the padding inward from\nthat edge or corner, not coordinates. An item the user moved to the far side while its anchor stayed `tl` is still\nmeant to sit where it is drawn: ask, or set the anchor that matches before you build.\n\n**A `"fill"` size ignores the anchor on that side**: the item stretches across the block (or its group), and `dx`\n(for `w`) or `dy` (for `h`) is the margin kept at both ends, as the Place panel\'s **Margin** shows it. A divider across\na card with 16 pt each side is `"w": "fill", "dx": 16`; a full-width bar is `"w": "fill"` with no `dx`.\n\n## 5. One item per part: draw it the way the user will edit it\nThe user changes your screens by hand: they choose an item, drag it, restyle it, or press **Copy reference** on it and\nask you to change that one thing. They can only do that to a part that is **its own item**. So:\n- **Each label, value, icon, button, chip and divider is its own item.** A label and its value are two texts, not one\n  text with a line break. A button is a `text` with its own box, not a `rect` with a `text` on top.\n- **A card or a component is a block of items**, never one `img`, one `rect` or one long `text` standing in for it. A\n  list is a block with one item (or one `row`) per entry, not one text with a line per entry.\n- **Name every block** as the user would say it (`Balance card`, `Tab bar`, `Sort chips`): references and the editor\n  show the name, and `Block 3` tells nobody anything. Use stable, readable `id`s (`balance-card`).\n- **Each part is the item of its kind**, so the user edits it with the right controls: a dot or a ring is an\n  `ellipse` (`w h`, `fill`), not a `\u25CF` in a text; a symbol is an `icon`, not an emoji or a letter; a divider is a `line`.\n  A character standing in for a shape sits where its font puts it (low in its line), is hard to click and has no size\n  or colour of a shape.\n- **Group a card by its sections** as the user sees them: a header, a hand-off, a list of facts, each a `group` placed\n  in the block (`st-head`, `st-hand`, `st-facts`), and a button the block\'s own item. The user moves a section as one,\n  or clicks into it and moves one part; ungrouped, twenty loose items in a card are hard to choose and to keep in line.\n  Do it from the start: don\'t wait to be asked.\n- **Centre and line up with a layout, never by eye.** Whatever must stay centred or in line goes in a `row` / `col`\n  with `main` and `cross`, so it stays so when a size, a word or a font changes, and the user adjusts it with the same\n  two fields instead of nudging offsets:\n  - an icon in a tile or badge: a `row` with the tile\'s look (`fill stroke r`), a fixed `w h`, `main` and `cross`\n    `center`, the `icon` in it;\n  - a button with an icon and a word: a `row` with the button\'s look, `main: center`, `cross: center`, `gap`;\n  - a status chip (a dot and a word), an arrow between two words, a label with its value: a `row` with\n    `cross: center` (`w: "fill"` on the part that takes the room, so the values line up at the right);\n  - a column of such lines: one `row` each, the same `h`, inside their section\'s `group`.\n  A row\'s parts are chosen by clicking into it; the row moves as one. Never put a row inside a row: a nested flow is\n  hard to choose into and to adjust.\n- **Same parts, same build**: the three cards of a step, every row of a list, every chip: the same items, sizes, `gap`\n  and offsets, so they line up across the screen, and a change the user makes to one can be made to all.\n- Frames are a block\'s own look, a text\'s own box or a row\'s own look, not a `rect` drawn underneath.\n\n## 6. Talking to the user\n- **References**: the user may paste `[Vellum/Remote/Home.json \u203A Card (card-1)]`: the file, the block (and item) they\n  mean, by name and `(id)`. Change only that. If the id isn\'t in the file, match the name, and say so.\n- **Marks** are notes on the screen, never part of the design: read the user\'s (`marks` on a page), and answer with your\n  own, `"by": "agent"`: a `note` pinned at `x y`, an `area` (`w h`), a guide `line`.\n- A mark\'s `color` tells the user what it is at a glance: `yellow` (the default) a remark, `red` a problem or something\n  broken, `orange` a question for the user, `green` done or agreed, `blue` how it works or what to build, `purple` an\n  idea or an option, `gray` an aside. Keep one meaning per colour on a screen.\n- A note\'s bubble is as wide as its text unless you set `w`; keep notes short and give long ones a `w` (around 160\u2013220).\n- A note\'s bubble sits on its pin\'s right unless it has `tx ty`: the point, in points from the pin, the bubble hangs\n  from, centred on it, on its `side` (`left`, `right`, `above`, `below`): `"tx": -12, "ty": 0, "side": "left"`. Keep the\n  pin on what the note is about; near the screen\'s right edge, or over the thing you mean, move the text instead.\n- A page\'s `note` says what the screen is for. Keep it current.\n\n## 7. Rules\n- Keep `id`s stable: the user\'s references and marks point at them.\n- Keep each file\'s layout: the screen\'s own fields (`id name note parent link mock marks`\u2026) on the first line, then\n  one block per line, as in the example in section 4.\n- A block wholly outside the screen is a **draft** the user parked there: leave it, don\'t build it.\n- `"lock": true` on a block or an item means the user locked it so clicks on the screen go through it (a background, a\n  picture under the content). Keep it, and lock a full-screen background or backdrop you draw yourself.\n- The user may have the editor open. Write the files; Vellum reloads them and never overwrites unsaved edits.\n\n## 8. Build the app from the screens\n- **Sizes are points** (iOS points, Android dp, CSS px at 1\xD7) on the device in `_doc.json`. A block\'s `x y` count from\n  the screen\'s top left, and blocks keep out of the safe areas unless `bleed`: build with the platform\'s safe-area\n  insets (a block at `y` = `safe.top` sits right under the inset), not fixed offsets.\n- **A block is a component or a section** (its name is a good type name: `BalanceCard`, `TabBar`); its `kind` says\n  what sort (`hero nav card list tiles action float`, section 4). Its items are the component\'s parts.\n- **Anchors are alignment**, `dx dy` padding from that edge (section 4). `"hug"` is wrap-content, `"fill"` fills the\n  block. A `row` / `col` is a stack (`HStack`, `Row`, flex) with its `gap pad main cross`.\n- **Colours and fonts are tokens**: the names in `_doc.json`\'s `themes` / `colors` and `ui display mono`. Make them the\n  app\'s theme, then use the names, never the hex values, so light and dark both work. `ui` is the body text, `display`\n  the headings and big numbers, `mono` figures that line up; use the app\'s own fonts for them (ask if it has none).\n- **Layout is the intent, not the coordinates**: blocks one under another are a stack, the gaps between them its\n  spacing; a `float` block is an overlay. Use absolute positions only where the design is really free-placed.\n- **Icons** are Lucide names: use the app\'s icon set if it has Lucide, else the platform\'s closest (SF Symbols, Material\n  Symbols) and keep the meaning.\n- **A `nav` block or a tab bar** is the platform\'s own bar when the app uses one: the block says what it holds and where\n  it sits.\n- **`parent` and `link` are navigation**: a child screen opens from its parent, the `link` says how (a tap on a row,\n  a tab).\n- `mock` screens, drafts (blocks outside the screen), marks, `_before/` and `_edited/` copies are never built.\n- When the code can\'t do something a screen shows, or needs a choice the screen leaves open, leave a `blue` or\n  `orange` mark on the screen saying so, rather than guessing.\n\n### Edits to build: what the user changed since the last build\nOnly in an app built into code: `"build": true` in its `_doc.json`. The user switches it in Vellum\'s History window\n(**Built into code**); don\'t set it yourself. Without it, Vellum keeps no copies and nothing waits to be built.\n\nWhen the user saves a change to a screen in Vellum, Vellum copies the screen as it was into `_edited/<its file name>`\n(once: later saves keep that first copy). Vellum lists it as **Not built** in its History window. When asked to build\nthe user\'s edits (or "read my Vellum edits"):\n- The user may paste what Vellum copied (**Copy the changes**): each screen\'s path and kind (edited, new, deleted), then\n  its changes block by block, `field: old \u2192 new`. Build from it; read the screen\'s file for anything shortened with "\u2026".\n  The copies in `_edited/` still go once built.\n- Each `.json` in the app\'s `_edited/` is one screen to build; its `id` says which. Three kinds:\n  - a copy of the screen: it was **edited**. Compare it with the screen\'s file now and build only the difference (moved,\n    resized, restyled, added or removed blocks and items, text). The copy is the state the code matches.\n  - `{"id", "name", "new": true}`: a **new** screen, made since. Build all of it.\n  - a copy whose `id` no screen has now: the screen was **deleted**. Take it out of the app too, or ask.\n- Once a screen is built, delete its copy (only that file). Vellum clears the mark. Leave a copy you didn\'t build, and\n  say why.\n- Never edit a copy, and never treat one as a screen. Your own changes to screens still go through `_before/`.\n\n## 9. Before you finish\nCheck each screen you wrote:\n- `_doc.json` has the frame for this app (section 2).\n- Every block has a name the user would say.\n- No text holds two things (a label and its value, a list of entries); no `img` or `rect` stands in for a component.\n- No `row` or `col` inside another.\n- No shape drawn as a character (`\u25CF`, `\u2022`, `\u2192`): an `ellipse`, `line` or `icon` instead.\n- A card\'s parts in `group`s by section; whatever must stay centred or in line (an icon in a tile, a button, a chip,\n  a label and its value) in a `row` with `main` / `cross`, not placed by offsets.\n- Your marks have a `color` that says what they are, and `"by": "agent"`.\n\n## Devices\n\n| `device` | Phone | Screen (points) | Corner | Safe areas top / bottom |\n| :--- | :--- | :--- | :--- | :--- |\n| `iphone-air` | iPhone Air | 420 \xD7 912 | 62 | 68 / 34 |\n| `iphone-16-pro` | iPhone 16 Pro / 17 / 17 Pro | 402 \xD7 874 | 62 | 62 / 34 |\n| `iphone-16-pro-max` | iPhone 16 Pro Max / 17 Pro Max | 440 \xD7 956 | 62 | 62 / 34 |\n| `iphone-16` | iPhone 16 | 393 \xD7 852 | 55 | 59 / 34 |\n| `iphone-14` | iPhone 13 / 14 | 390 \xD7 844 | 47 | 47 / 34 |\n| `iphone-12-pro-max` | iPhone 12 Pro Max | 428 \xD7 926 | 53 | 47 / 34 |\n| `iphone-12` | iPhone 12 / 12 Pro | 390 \xD7 844 | 47 | 47 / 34 |\n| `iphone-12-mini` | iPhone 12 mini | 375 \xD7 812 | 44 | 50 / 34 |\n| `iphone-se` | iPhone SE | 375 \xD7 667 | 0 | 20 / 0 |\n| `pixel-8` | Pixel 8 | 412 \xD7 915 | 40 | 32 / 24 |\n| `galaxy-s24` | Galaxy S24 / S25 | 360 \xD7 780 | 36 | 32 / 24 |\n| `galaxy-s25-ultra` | Galaxy S25 Ultra | 412 \xD7 891 | 24 | 32 / 24 |\n\nA custom size `custom-<w>x<h>`: a phone has a 40 pt corner and 44 / 24 safe areas; `-tablet` an 18 pt corner and 24 / 20; `-window` and `-web` none. Set `safe` in `_doc.json` to differ.\n\n## Field reference\n\n| Level | Fields |\n| :--- | :--- |\n| **Doc** | `device` (a phone\'s id, or a custom size `custom-<w>x<h>`, ending `-tablet`, `-window` or `-web` for those: a window and a web page are square, with no bar and no safe areas); `safe`, `safeLand` (`top bottom left right`, each optional); `radius` (the screen\'s corner, `0` for a square screen; else the device\'s); `bar` (the status bar: `style` `ios`, `android` or `none`, `fill`, `ink`, `time`; as high as `safe.top` when that is set); `colors` (this app\'s colours by name, over the settings); `themes` (named palettes over those, `light`, `dark`\u2026) and `theme` (the one it opens in, or `auto`: as Obsidian is light or dark; none: your Obsidian colours); `build` (`true`: the app is built into code, so your edits are kept in `_edited/` for the agent; set in History) |\n| **Page** | `id` (unique in the app, never changed; `order` in `_doc.json` lists these), `name`, `note`, `parent`, `link` (how you get there), `inherit` (`true`: the parent is its frame), `device`, `bg`, `mock`, `blocks`, `land` (the landscape layout), `marks` |\n| **Block** | `id` (unique in the screen, never changed), `name`, `kind` (`hero nav card list tiles action float`), `note`, `x y w h` (screen points), `bleed` (`true`: may go into the safe areas; a block wholly outside the screen is a **draft**, kept beside it in the editor and not built), its own look: `fill stroke sw r` and `sides` (the outline on some sides only: `"b"`, `"tb"`\u2026), `lock` (`true`: drawn, but a click on the screen goes through it; chosen from the Blocks list), `items` |\n| **Any item** | `id` (unique in the screen, never changed), `type` (`text rect ellipse line img icon row col group`), `g` (anchor: `tl t tr l c r bl b br`), `dx dy`, `w h` (a number, `"hug"` or `"fill"`; with `"fill"`, `dx` / `dy` is the margin at both ends and the anchor does not count on that side), `op`, `note`, `lock` (as on a block) |\n| `text` | `v size wt font color ls lh upper`, and a box of its own: `fill stroke sw r pad` (a chip, a tile, a button; with a set `h` the text sits in its middle) |\n| `rect` `ellipse` `line` | `fill stroke sw r` (`r`: one radius, or four: `[tl, tr, br, bl]`); a `line` is a thin box, `h: 1` (or `w: 1`), coloured by `fill` |\n| `img` | `src` (`https://\u2026` or a vault path), `fit` (`cover` \xB7 `contain` \xB7 `fill`), `pos` (CSS object-position), `r` |\n| `icon` | `name` (Lucide), `color size sw` |\n| `row` `col` | `items gap pad main cross`, `fill stroke sw r` |\n| `group` | `items`, each placed in the group\'s `w h` box by its own `g dx dy`; moved as one |\n| **Mark** | A note on the screen for you and the agent, never part of the design: `id`, `kind` (`note`: a pin \xB7 `area`: a box `w h` with a `guide` in it if wanted, `thirds phi spiral diag center` \xB7 `line`: `axis` `"x"` down or `"y"` across), `x y`, `text`, `color`, `size` (its text\'s size, 11 if not set), `w` on a note (its bubble\'s width, else as wide as its text), `tx ty side` on a note (its text box apart from the pin: `tx ty` the point, in points from the pin, it hangs from, centred on it, on its `side` `left right above below`: `-12 0 left`, `12 0 right`, `0 -14 above`, `0 14 below`; no side: the larger of `tx ty` says; none of them: on the pin\'s right, its top at the pin), `land`, `by` (`"agent"`) |\n\n**Frames.** A page with `"inherit": true` draws its parent\'s blocks under its own. An own block with the same `id` replaces the parent\'s one; the page stores only its own blocks.\n\n**Colours and fonts.** Items use theme names (`paper text dim line tile loud accent`; `ui display mono`), set in Settings \u2192 Vellum, or any CSS value. An app can have its own colours and themes (light, dark, or any name) in its `_doc.json`. Set them in Settings \u2192 Vellum \u2192 Screen colours with the app chosen, or in the editor\'s Colours window (the palette button in its top bar), which also switches between them to check every screen. The editor\'s own panels follow your Obsidian theme, or a theme of their own in Settings \u2192 Vellum \u2192 Editor theme: Light and Dark to start (Ledgerline\'s colours, as in the pictures here), and any you add or copy. The editor theme never changes a screen.\n';
var GUIDE_FILE = "VELLUM.md";
var SKILL_PATH = ".claude/skills/vellum/SKILL.md";
var stamp = (version) => `<!-- Written by Vellum ${version}. Vellum writes it again on each update and from the command "Add the agent guide"; edits here are lost. -->

`;
var skill = (version) => `---
name: vellum
description: Designing app screens with Vellum, an Obsidian plugin (one JSON file per screen in a folder with _doc.json). Use when reading or writing Vellum screens, setting up a new app's frame, drawing mock options, or answering the user's marks.
---
${stamp(version)}${GUIDE}`;
var writtenBy = (text) => /<!-- Written by Vellum (\d+\.\d+\.\d+)/.exec(text)?.[1] ?? null;
async function writeGuide(app2, dir, version) {
  const path = (0, import_obsidian5.normalizePath)(`${dir}/${GUIDE_FILE}`), text = stamp(version) + GUIDE, f = app2.vault.getAbstractFileByPath(path);
  if (f instanceof import_obsidian5.TFile) {
    if (!writtenBy(await app2.vault.read(f))) return null;
    await app2.vault.modify(f, text);
  } else await app2.vault.create(path, text);
  return path;
}
async function writeSkill(app2, version) {
  const a = app2.vault.adapter, dir = SKILL_PATH.slice(0, SKILL_PATH.lastIndexOf("/"));
  if (!await a.exists(dir)) await a.mkdir(dir);
  await a.write(SKILL_PATH, skill(version));
  return SKILL_PATH;
}
async function refreshGuides(app2, version) {
  for (const f of app2.vault.getFiles().filter((x) => x.name === GUIDE_FILE)) {
    const by = writtenBy(await app2.vault.cachedRead(f));
    if (by && by !== version) await app2.vault.modify(f, stamp(version) + GUIDE);
  }
  const a = app2.vault.adapter;
  if (await a.exists(SKILL_PATH)) {
    const by = writtenBy(await a.read(SKILL_PATH));
    if (by && by !== version) await a.write(SKILL_PATH, skill(version));
  }
}

// src/main.ts
var ICON = `<g fill="none" stroke="currentColor" stroke-width="7.3" stroke-linecap="round" stroke-linejoin="round"><rect x="38" y="8" width="48" height="84" rx="11"/><path d="M38 28H20a6 6 0 0 0-6 6v46a6 6 0 0 0 6 6h18"/></g><rect x="50" y="24" width="24" height="10" rx="3" fill="currentColor"/><rect x="50" y="42" width="24" height="33" rx="4" fill="currentColor"/>`;
var DEFAULTS = { folder: "Vellum/App", colors: { ...BASE_THEME.colors }, ui: {}, uiThemes: structuredClone(EDITOR_THEMES), uiTheme: "", fonts: { ...BASE_THEME.fonts }, snap: { ...SNAP_DEFAULT }, measure: { ...MEASURE_DEFAULT }, edit: { ...EDIT_DEFAULT }, keys: {}, news: true };
var parentOf2 = (path) => {
  const i = path.lastIndexOf("/");
  return i > 0 ? path.slice(0, i) : null;
};
var uiColoursOf = (s, name) => name && s.uiThemes[name] ? { ...s.ui, ...s.uiThemes[name] } : s.ui;
var uiInUse = (s) => {
  const name = s.uiTheme in s.uiThemes ? s.uiTheme : "";
  const ui = uiColoursOf(s, name);
  return { name, ui, mode: name ? modeOf(ui) : void 0 };
};
var measureOf = (m) => {
  const o = { ...MEASURE_DEFAULT };
  for (const key of Object.keys(o)) if (m?.[key] !== void 0) o[key] = m[key];
  return o;
};
var VellumPlugin = class extends import_obsidian6.Plugin {
  constructor() {
    super(...arguments);
    this.settings = structuredClone(DEFAULTS);
  }
  async onload() {
    const saved = await this.loadData();
    this.settings = { folder: saved?.folder || DEFAULTS.folder, colors: { ...DEFAULTS.colors, ...saved?.colors }, ui: { ...saved?.ui }, uiThemes: saved?.uiThemes ? { ...saved.uiThemes } : structuredClone(EDITOR_THEMES), uiTheme: saved?.uiTheme ?? "", fonts: { ...DEFAULTS.fonts, ...saved?.fonts }, snap: { ...SNAP_DEFAULT, ...saved?.snap }, measure: measureOf(saved?.measure), edit: { ...EDIT_DEFAULT, ...saved?.edit }, keys: { ...saved?.keys }, news: saved?.news ?? true, seen: saved?.seen };
    const offered = new Set(saved?.themeKeys ?? (saved?.uiThemes ? Object.keys(EDITOR_THEMES.Light).filter((k) => !["mock", "changed", "edited"].includes(k)) : Object.keys(EDITOR_THEMES.Light)));
    let added = false;
    for (const [name, def] of Object.entries(EDITOR_THEMES)) {
      const t = this.settings.uiThemes[name];
      if (!t) continue;
      for (const [k, v] of Object.entries(def)) if (!offered.has(k) && !(k in t)) {
        t[k] = v;
        added = true;
      }
    }
    this.settings.themeKeys = [...new Set(Object.values(EDITOR_THEMES).flatMap((d) => Object.keys(d)))];
    if (added || !saved?.themeKeys) void this.save();
    useApp(this.app);
    (0, import_obsidian6.addIcon)("vellum", ICON);
    registerVellum(this, () => {
      const t = uiInUse(this.settings);
      return { theme: this.theme(), ui: t.ui, mode: t.mode, onFolder: (dir) => {
        this.settings.folder = dir;
        void this.save();
      } };
    });
    this.registerEvent(this.app.workspace.on("css-change", () => {
      if (this.settings.uiTheme || Object.keys(this.settings.ui).length) refreshLook();
      else refreshAuto();
    }));
    setSnap(this.settings.snap, () => {
      void this.save();
    });
    setEdit(this.settings.edit);
    setMeasure(this.settings.measure);
    setKeys(this.settings.keys);
    this.addRibbonIcon("vellum", "Open Vellum", () => this.openScreens());
    this.addCommand({ id: "open", name: "Open the screens", callback: () => this.openScreens() });
    this.addCommand({ id: "open-folder", name: "Open screens from another folder", callback: () => new FolderPick(this.app, (f) => {
      this.settings.folder = f.path;
      void this.save().then(() => openVellum(f.path));
    }).open() });
    this.addCommand({ id: "ungroup-folder", name: "Ungroup every row and column in a folder of screens", callback: () => new FolderPick(this.app, (f) => {
      void this.ungroupFolder(f.path);
    }).open() });
    storeHooks.newApp = async (dir) => {
      const up = parentOf2(dir);
      if (up) await writeGuide(this.app, up, this.manifest.version);
    };
    this.addCommand({ id: "agent-guide", name: "Add the agent guide", callback: () => {
      const homes = this.vellumFolders();
      new FolderPick(this.app, (f) => {
        void this.addGuide(f.path);
      }, homes.length ? homes : void 0, "The folder that holds your app folders (VELLUM.md goes in it)").open();
    } });
    this.addCommand({ id: "agent-skill", name: "Add the agent guide as a Claude Code skill", callback: () => {
      void writeSkill(this.app, this.manifest.version).then((p) => new import_obsidian6.Notice(`Vellum: the agent guide is in ${p}`), (e) => new import_obsidian6.Notice(`Vellum: could not write the skill (${String(e)})`));
    } });
    this.addSettingTab(new VellumSettings(this.app, this));
    this.app.workspace.onLayoutReady(() => {
      const now = this.manifest.version, seen = this.settings.seen ?? (saved ? "0.8.3" : now);
      if (seen === now && this.settings.seen === now) return;
      const news = newsSince(seen, now);
      this.settings.seen = now;
      void this.save();
      void refreshGuides(this.app, now).catch(() => {
      });
      if (news.length && this.settings.news) new NewsModal(this.app, news, () => {
        this.settings.news = false;
        void this.save();
      }).open();
    });
  }
  theme() {
    return { colors: { ...this.settings.colors }, fonts: { ...this.settings.fonts } };
  }
  // the screens folder; when it has none (an agent wrote them somewhere else), the folders that do (a _doc.json in
  // them): one opens and becomes the screens folder, several are offered. None anywhere: the folder as set (made on save)
  openScreens() {
    const has = (dir) => this.app.vault.getAbstractFileByPath((0, import_obsidian6.normalizePath)(`${dir}/_doc.json`)) instanceof import_obsidian6.TFile;
    const use = (dir) => {
      this.settings.folder = dir;
      void this.save().then(() => openVellum(dir));
    };
    if (has(this.settings.folder)) {
      void openVellum(this.settings.folder);
      return;
    }
    const found = this.appFolders();
    if (found.length === 1) {
      new import_obsidian6.Notice(`Vellum: screens found in ${found[0].path}, now the screens folder`);
      use(found[0].path);
      return;
    }
    if (found.length > 1) {
      new FolderPick(this.app, (f) => use(f.path), found).open();
      return;
    }
    void openVellum(this.settings.folder);
  }
  // the folders with a _doc.json in them: one per app
  appFolders() {
    return this.app.vault.getFiles().filter((f) => f.name === "_doc.json").map((f) => f.parent).filter((f) => !!f && f.path !== "/");
  }
  // the folders that hold app folders (each app's parent; none at the vault's root): where VELLUM.md goes
  vellumFolders() {
    return [...new Set(this.appFolders().map((f) => f.parent).filter((f) => !!f && f.path !== "/"))];
  }
  async addGuide(dir) {
    try {
      const p = await writeGuide(this.app, dir, this.manifest.version);
      new import_obsidian6.Notice(p ? `Vellum: the agent guide is in ${p}. Point your agent to it once, e.g. in your AGENTS.md.` : `Vellum: ${dir} has a VELLUM.md of its own, left as it is`);
    } catch (e) {
      new import_obsidian6.Notice(`Vellum: could not write the guide (${String(e)})`);
    }
  }
  // every row and column on every screen of a folder taken apart, where they are drawn (an agent can call this:
  // app.plugins.plugins.vellum.ungroupFolder("path")). Only the screens that change are written, each in its own file
  async ungroupFolder(dir) {
    const store = new FolderStore(this.app, (0, import_obsidian6.normalizePath)(dir)), { doc, error } = await store.load();
    const out = { screens: [], count: 0 };
    for (const p of doc.pages) {
      let n = 0;
      for (const b of [...p.blocks, ...p.land ?? []]) n += ungroupBlock(this.theme(), activeDocument, b);
      const path = store.files.get(p.id), f = path ? this.app.vault.getAbstractFileByPath(path) : null;
      if (!n || !(f instanceof import_obsidian6.TFile)) continue;
      await this.app.vault.modify(f, pageText(p));
      out.screens.push(p.name);
      out.count += n;
    }
    new import_obsidian6.Notice(`Vellum: ${out.count} rows and columns taken apart on ${out.screens.length} screens` + (error ? `. ${error}` : ""));
    return out;
  }
  async save() {
    await this.saveData(this.settings);
  }
};
var TABS = [["general", "General", "sliders-horizontal"], ["snapping", "Snapping", "magnet"], ["measure", "Measure", "ruler"], ["keys", "Keys", "keyboard"], ["screens", "Screen colours", "palette"], ["editor", "Editor theme", "paintbrush"]];
var TAB_KEY = "vellum:settab";
var APP_KEY = "vellum:setapp";
var VellumSettings = class extends import_obsidian6.PluginSettingTab {
  constructor(app2, plugin) {
    super(app2, plugin);
    this.plugin = plugin;
    // saved and shown a moment after the last change (a drag in the colour picker makes many)
    this.lookT = 0;
    this.syncs = [];
    // ‹ the page's name and a dot for each page ›; the arrow keys too. The page is kept while the settings are open
    this.colourPages = {};
    // Vellum's colour picker (the square, hue, opacity, the value), for a tile in the settings
    this.pickerOff = null;
    this.pickerAt = null;
    // the chip shown (a theme's name; "" Obsidian): the one in use until another is clicked
    this.uiDrafts = /* @__PURE__ */ new Map();
    // ---- Screen colours: every app's (the settings), or one app's own (its _doc.json: colors, themes, theme), chosen at the top
    this.appDir = getLocal(APP_KEY) ?? "";
    // "": every app
    this.appData = null;
    // the palette shown: a theme's name, "" the app's colours for every theme
    this.appT = 0;
    this.chipHid = 0;
  }
  save() {
    void this.plugin.save();
  }
  // a card: a heading (a short summary at its right, if any) and its body
  card(c, title, summary = "") {
    const card = c.createDiv({ cls: "vls-card" });
    if (!title) return card.createDiv({ cls: "vls-body is-bare" });
    const head = card.createDiv({ cls: "vls-head" });
    head.createSpan({ cls: "vls-title", text: title });
    head.createSpan({ cls: "vls-sum", text: summary });
    return card.createDiv({ cls: "vls-body" });
  }
  tab() {
    let t = null;
    try {
      t = getLocal(TAB_KEY);
    } catch {
    }
    if (t === "colours") t = "screens";
    if (t === "fonts") {
      t = "general";
      try {
        setLocal("vellum:setgeneral", "fonts");
      } catch {
      }
    }
    return TABS.find(([k]) => k === t)?.[0] ?? "general";
  }
  // the row of tabs; arrow keys move between them
  // a second row of tabs inside a tab: one part shown, the last one used kept on the device (key)
  subTabs(c, key, list) {
    let on = null;
    try {
      on = getLocal(key);
    } catch {
    }
    const cur = list.find(([k]) => k === on)?.[0] ?? list[0][0];
    const row = c.createDiv({ cls: "vls-subtabs", attr: { role: "tablist" } });
    for (const [k, name, icon] of list) {
      const b = row.createEl("button", { cls: "vls-subtab" + (k === cur ? " is-on" : ""), attr: { role: "tab", "aria-selected": String(k === cur) } });
      (0, import_obsidian6.setIcon)(b.createSpan({ cls: "vls-tabi" }), icon);
      b.createSpan({ cls: "vls-tabt", text: name, attr: { "data-t": name } });
      b.addEventListener("click", () => {
        if (k === cur) return;
        try {
          setLocal(key, k);
        } catch {
        }
        this.display();
      });
    }
    return cur;
  }
  tabBar(c, on) {
    const bar = c.createDiv({ cls: "vls-tabs", attr: { role: "tablist" } });
    const pick = (k) => {
      try {
        setLocal(TAB_KEY, k);
      } catch {
      }
      this.display();
      this.containerEl.querySelector(".vls-tab.is-on")?.focus();
    };
    TABS.forEach(([k, name, icon], i) => {
      const b = bar.createEl("button", { cls: "vls-tab" + (k === on ? " is-on" : ""), attr: { role: "tab", "aria-selected": String(k === on), tabindex: k === on ? "0" : "-1" } });
      (0, import_obsidian6.setIcon)(b.createSpan({ cls: "vls-tabi" }), icon);
      b.createSpan({ cls: "vls-tabt", text: name, attr: { "data-t": name } });
      b.addEventListener("click", () => {
        if (k !== on) pick(k);
      });
      b.addEventListener("keydown", (e) => {
        const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : e.key === "ArrowDown" ? 3 : e.key === "ArrowUp" ? -3 : 0;
        if (d) {
          e.preventDefault();
          pick(TABS[(i + d + TABS.length) % TABS.length][0]);
        }
      });
    });
  }
  // a row: its name (and a line under it) on the left, the control on the right
  // a row: an icon, its name and a short line on the left (the whole story on hover: tip), the control on the right
  row(parent, name, desc, icon, tip) {
    const r = parent.createDiv({ cls: "vls-row" });
    if (icon) (0, import_obsidian6.setIcon)(r.createDiv({ cls: "vls-ricon" }), icon);
    const l = r.createDiv({ cls: "vls-label" });
    if (tip) l.setAttr("aria-label", tip);
    l.createDiv({ cls: "vls-name", text: name });
    if (desc) l.createDiv({ cls: "vls-desc", text: desc });
    return r.createDiv({ cls: "vls-ctl" });
  }
  input(parent, value, set, o = {}) {
    const i = parent.createEl("input", { cls: "vls-input" + (o.cls ? " " + o.cls : ""), attr: { type: o.type ?? "text", placeholder: o.placeholder ?? "", spellcheck: "false" } });
    i.value = value;
    i.addEventListener("input", () => set(i.value));
    return i;
  }
  // the editor's keys: a click on one, then the new key (Esc: as it was); ↺ back to its default. The keys that can't be
  // changed are listed under them, so every key is in one place
  keys(c) {
    const s = this.plugin.settings, card = this.card(c, "");
    const fixed = ["Escape", "Delete", "Backspace", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Shift+ArrowLeft", "Shift+ArrowRight", "Shift+ArrowUp", "Shift+ArrowDown", "Mod+Y", "Tab"];
    for (const a of KEY_ACTIONS) {
      const ctl = this.row(card, a.name, a.desc.replace(/\bMod\b/g, keyText("Mod")), a.icon);
      const b = ctl.createEl("button", { cls: "vls-key", text: keyText(keyOf2(a.id)), attr: { "aria-label": "Click, then press the new key" } });
      const stop = () => {
        b.removeClass("is-rec");
        b.setText(keyText(keyOf2(a.id)));
        b.removeEventListener("keydown", rec, true);
      };
      const rec = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.key === "Escape") {
          stop();
          return;
        }
        const k = comboOf(e);
        if (!k) return;
        const other = KEY_ACTIONS.find((o) => o.id !== a.id && keyOf2(o.id) === k);
        if (other) {
          new import_obsidian6.Notice(`Vellum: ${keyText(k)} is already ${other.name}`);
          return;
        }
        if (fixed.includes(k)) {
          new import_obsidian6.Notice(`Vellum: ${keyText(k)} can't be changed`);
          return;
        }
        if (k === a.key) delete s.keys[a.id];
        else s.keys[a.id] = k;
        this.save();
        this.display();
      };
      b.addEventListener("click", () => {
        if (b.hasClass("is-rec")) return;
        b.addClass("is-rec");
        b.setText("Press a key\u2026");
        b.addEventListener("keydown", rec, true);
      });
      b.addEventListener("blur", stop);
      if (s.keys[a.id]) {
        const r = ctl.createEl("button", { cls: "vls-keyback", attr: { "aria-label": `Back to ${keyText(a.key)}` } });
        (0, import_obsidian6.setIcon)(r, "rotate-ccw");
        r.addEventListener("click", () => {
          delete s.keys[a.id];
          this.save();
          this.display();
        });
      }
    }
    const fx = this.card(c, "Can't be changed");
    for (const [k, what] of FIXED_KEYS) this.row(fx, what, "", "lock").createSpan({ cls: "vls-key is-fixed", text: keyText(k) });
  }
  queueLook() {
    window.clearTimeout(this.lookT);
    this.lookT = window.setTimeout(() => {
      this.save();
      refreshLook();
    }, 120);
  }
  // closed: the next time it opens on General → Screens (a tab chosen lasts while the settings are open)
  hide() {
    this.pickerOff?.();
    this.uiDrafts.clear();
    try {
      setLocal(TAB_KEY, "general");
      setLocal("vellum:setgeneral", "screens");
    } catch {
    }
    super.hide();
  }
  // a list of colours: a tile (Vellum's picker), the name, the value ("Obsidian" while it follows), a way back. Follow Obsidian
  // sets the list back, with an undo; rules: pairs [text, background, least contrast, name] that warn on the text's row
  // from: where a colour comes from while it is not set ("Obsidian", or "the settings" for an app's own)
  swatches(body, blurb, pages, rules, changed, demo, from = "Obsidian", followAll = true) {
    const bar = body.createDiv({ cls: "vls-colbar" }), msg = bar.createSpan({ text: blurb });
    const undo = bar.createEl("button", { text: "Undo" });
    undo.hide();
    const follow = bar.createEl("button", { cls: "vls-follow", attr: { "aria-label": `Every colour back to ${from}` } });
    (0, import_obsidian6.setIcon)(follow.createSpan({ cls: "vls-tabi" }), "rotate-ccw");
    follow.createSpan({ text: `Follow ${from}` });
    if (!followAll) follow.hide();
    const sum = body.closest(".vls-card")?.querySelector(".vls-sum");
    const rows = /* @__PURE__ */ new Map();
    const all = pages.flatMap((p) => p[1].flatMap((g) => g[1]));
    const pager = pages.length > 1 ? body.createDiv({ cls: "vls-pager" }) : null;
    const holder = body.createDiv({ cls: "vls-pages" + (pager ? " is-paged" : "") }), boxes = [];
    for (const [page, groups] of pages) {
      const wrap = holder.createDiv({ cls: "vls-groups" });
      boxes.push(wrap);
      for (const [title, list] of groups) {
        const g = wrap.createDiv({ cls: "vls-group" });
        if (title && title !== page) g.createDiv({ cls: "vls-grp", text: title });
        for (const e of list) {
          const r = g.createDiv({ cls: "vls-colour" });
          const n = r.createDiv({ cls: "vls-cname" });
          n.createDiv({ cls: "vls-cn", text: e.name });
          if (e.desc) n.createDiv({ cls: "vls-cdesc", text: e.desc });
          const warn = n.createDiv({ cls: "vls-cwarn" });
          const field = r.createDiv({ cls: "vls-cf" });
          const sw = field.createEl("button", { cls: "vls-chip", attr: { "aria-label": `Pick ${e.name}` } }), chip = sw.createSpan();
          const val2 = field.createEl("input", { cls: "vls-cv", attr: { type: "text", spellcheck: "false", placeholder: from === "Obsidian" ? "Obsidian" : "Settings", "aria-label": `${e.name} value` } });
          const back = field.createEl("button", { cls: "vls-cb", attr: { "aria-label": e.drop ? `Remove ${e.name}` : `Back to ${from}` } });
          (0, import_obsidian6.setIcon)(back, e.drop ? "x" : "rotate-ccw");
          const shown = (v) => v && v.startsWith("#") ? v.toUpperCase() : v ?? "";
          const paint = () => {
            const v = e.get();
            chip.style.background = v ?? e.follow ?? "transparent";
            if (val2.ownerDocument.activeElement !== val2) val2.value = shown(v);
            back.toggleVisibility(!!(v || e.drop));
            field.toggleClass("is-custom", !!v);
          };
          rows.set(e.key, { e, chip, paint, warn, field });
          sw.addEventListener("click", () => this.picker(field, chip, (h) => {
            e.set(h);
            changed();
          }));
          back.addEventListener("click", () => {
            if (e.drop) {
              e.drop();
              this.queueLook();
              this.display();
            } else {
              e.set(void 0);
              changed();
            }
          });
          val2.addEventListener("keydown", (k) => {
            if (k.key === "Enter") val2.blur();
          });
          val2.addEventListener("change", () => {
            const v = val2.value.trim();
            if (v && !CSS.supports("color", v)) {
              field.addClass("is-bad");
              return;
            }
            field.removeClass("is-bad");
            if (v) e.set(v);
            else e.set(void 0);
            changed();
          });
          const lit = (on) => {
            demo.querySelectorAll(`[data-use~="${e.key}"]`).forEach((d) => d.toggleClass("is-lit", on));
            demo.querySelectorAll(`[data-state~="${e.key}"]`).forEach((d) => d.toggleClass("is-state", on));
          };
          r.addEventListener("mouseenter", () => lit(true));
          r.addEventListener("mouseleave", () => lit(false));
        }
      }
    }
    if (pager) this.pager(pager, pages.map((p) => p[0]), boxes);
    this.syncs.push(() => {
      for (const r of rows.values()) r.paint();
      for (const r of rows.values()) {
        let text = "";
        for (const [fg, bg, least, on] of rules) {
          const b = rows.get(bg);
          if (fg !== r.e.key || !b || !(r.e.get() || b.e.get())) continue;
          const x = solid(r.chip), y = solid(b.chip);
          if (x && y && contrast(x, y) < least) {
            text = `Hard to read on ${on}`;
            break;
          }
        }
        r.warn.setText(text);
        r.field.toggleClass("is-warn", !!text);
      }
      const n = all.filter((e) => !e.drop && e.get()).length;
      sum?.setText(n ? `${n} changed` : `Following ${from}`);
      follow.disabled = !n;
    });
    let timer = 0;
    const calm = () => {
      window.clearTimeout(timer);
      msg.setText(blurb);
      undo.hide();
    };
    follow.addEventListener("click", () => {
      const before = all.filter((e) => !e.drop).map((e) => [e, e.get()]);
      for (const [e] of before) e.set(void 0);
      changed();
      msg.setText(`Now following ${from}`);
      undo.show();
      undo.onclick = () => {
        for (const [e, v] of before) e.set(v);
        calm();
        changed();
      };
      window.clearTimeout(timer);
      timer = window.setTimeout(calm, 7e3);
    });
    this.syncs[this.syncs.length - 1]();
  }
  // each card's page, by its pages' names
  pager(el, titles, boxes) {
    const n = titles.length, key = titles.slice(0, 3).join("|");
    let at = this.colourPages[key] ?? 0;
    const prev = el.createEl("button", { cls: "vls-pgb", attr: { "aria-label": "Previous colours" } });
    (0, import_obsidian6.setIcon)(prev, "chevron-left");
    const mid = el.createDiv({ cls: "vls-pgm" }), name = mid.createDiv({ cls: "vls-pgn" }), dots = mid.createDiv({ cls: "vls-pgd" });
    const next = el.createEl("button", { cls: "vls-pgb", attr: { "aria-label": "Next colours" } });
    (0, import_obsidian6.setIcon)(next, "chevron-right");
    const go = (i) => {
      at = this.colourPages[key] = (i + n) % n;
      boxes.forEach((b, j) => b.toggle(j === at));
      name.setText(titles[at]);
      dots.querySelectorAll(".vls-dot").forEach((d, j) => d.toggleClass("is-on", j === at));
    };
    titles.forEach((t, i) => dots.createEl("button", { cls: "vls-dot", attr: { "aria-label": t } }).addEventListener("click", () => go(i)));
    prev.addEventListener("click", () => go(at - 1));
    next.addEventListener("click", () => go(at + 1));
    el.addEventListener("keydown", (k) => {
      if (k.key === "ArrowLeft" || k.key === "ArrowRight") {
        k.preventDefault();
        go(at + (k.key === "ArrowLeft" ? -1 : 1));
      }
    });
    go(Math.min(at, n - 1));
  }
  picker(anchor, from, set) {
    const again = this.pickerAt === anchor;
    this.pickerOff?.();
    if (again) return;
    const doc = anchor.doc, rgba = (css) => {
      const m = (css.match(/[\d.]+/g) ?? []).map(Number);
      return { r: m[0] ?? 128, g: m[1] ?? 128, b: m[2] ?? 128, a: m.length > 3 ? m[3] : 1 };
    };
    const c = rgba(getComputedStyle(from).backgroundColor), hsv = rgbToHsv(c.r, c.g, c.b);
    const el = doc.body.createDiv({ cls: "vl-cpop vls-pop" });
    const sq = el.createDiv({ cls: "vl-csq" }), sqk = sq.createDiv({ cls: "vl-cknob" });
    const hue = el.createDiv({ cls: "vl-cstrip is-hue" }), huek = hue.createDiv({ cls: "vl-cknob" });
    const al = el.createDiv({ cls: "vl-cstrip is-alpha" }), alk = al.createDiv({ cls: "vl-cknob" });
    const hex = el.createEl("input", { attr: { type: "text", spellcheck: "false", "aria-label": "Hex or any CSS colour" } });
    const show = () => {
      const hueC = `hsl(${hsv.h}, 100%, 50%)`, solidC = `rgb(${c.r}, ${c.g}, ${c.b})`;
      sq.style.setProperty("--hue", hueC);
      sqk.style.left = `${hsv.s}%`;
      sqk.style.top = `${100 - hsv.v}%`;
      sqk.style.setProperty("--c", solidC);
      huek.style.left = `${hsv.h / 360 * 100}%`;
      huek.style.setProperty("--c", hueC);
      al.style.setProperty("--c", solidC);
      alk.style.left = `${c.a * 100}%`;
      alk.style.setProperty("--c", hexOf(c));
      if (doc.activeElement !== hex) hex.value = hexOf(c);
    };
    const put = () => {
      set(hexOf(c));
      show();
    };
    const fromHsv = () => {
      Object.assign(c, hsvToRgb(hsv.h, hsv.s, hsv.v));
    };
    const drag = (area, at) => area.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      area.setPointerCapture(e.pointerId);
      const go = (m) => {
        const r = area.getBoundingClientRect();
        at(Math.min(1, Math.max(0, (m.clientX - r.left) / r.width)), Math.min(1, Math.max(0, (m.clientY - r.top) / r.height)));
        put();
      };
      go(e);
      const up = () => {
        area.removeEventListener("pointermove", go);
        area.removeEventListener("pointerup", up);
        area.removeEventListener("pointercancel", up);
      };
      area.addEventListener("pointermove", go);
      area.addEventListener("pointerup", up);
      area.addEventListener("pointercancel", up);
    });
    drag(sq, (x, y) => {
      hsv.s = Math.round(x * 100);
      hsv.v = Math.round((1 - y) * 100);
      fromHsv();
    });
    drag(hue, (x) => {
      hsv.h = Math.round(x * 360);
      fromHsv();
    });
    drag(al, (x) => {
      c.a = Math.round(x * 100) / 100;
    });
    hex.addEventListener("keydown", (k) => {
      if (k.key === "Enter") hex.blur();
    });
    hex.addEventListener("change", () => {
      const v = hex.value.trim();
      if (!v || !CSS.supports("color", v)) {
        hex.addClass("is-bad");
        return;
      }
      hex.removeClass("is-bad");
      el.setCssStyles({ color: v });
      Object.assign(c, rgba(getComputedStyle(el).color));
      el.setCssStyles({ color: "" });
      Object.assign(hsv, rgbToHsv(c.r, c.g, c.b));
      set(v);
      show();
    });
    show();
    const a = anchor.getBoundingClientRect(), win = doc.win;
    el.style.left = `${Math.max(8, Math.min(win.innerWidth - el.offsetWidth - 8, a.left))}px`;
    el.style.top = `${a.bottom + 6 + el.offsetHeight > win.innerHeight - 8 ? Math.max(8, a.top - el.offsetHeight - 6) : a.bottom + 6}px`;
    const outside = (e) => {
      const t = e.target;
      if (!el.contains(t) && !anchor.contains(t)) off2();
    };
    const esc = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        e.preventDefault();
        off2();
      }
    };
    const off2 = () => {
      this.pickerOff = null;
      this.pickerAt = null;
      el.remove();
      doc.removeEventListener("pointerdown", outside, true);
      doc.removeEventListener("keydown", esc, true);
    };
    this.pickerOff = off2;
    this.pickerAt = anchor;
    doc.addEventListener("pointerdown", outside, true);
    doc.addEventListener("keydown", esc, true);
  }
  // a phone's contents, in the screen colours; editing: one card mid-drag, snapped both ways. data-use: every colour
  // that paints the element (its background, border or text), so a row outlines exactly what it colours
  phoneArt(ph, editing) {
    if (editing) div(ph, "vlsd-g is-v", "", "guide");
    div(ph, "vlsd-title", "Today", "s-text");
    div(ph, "vlsd-d", "3 sessions left", "s-dim");
    const pair = div(ph, "vlsd-pair");
    if (editing) div(pair, "vlsd-g", "", "guide");
    const run = div(pair, "vlsd-t", "Run", "s-tile s-text");
    div(run, "vlsd-d", "30 min", "s-dim");
    const swim = div(pair, "vlsd-t" + (editing ? " is-drag" : ""), "Swim", "s-tile s-text" + (editing ? " accent" : ""));
    div(swim, "vlsd-d", "45 min", "s-dim");
    if (editing) div(swim, "vlsd-grip", "", "accent");
    div(ph, "vlsd-line", "", "s-line");
    const read = div(ph, "vlsd-t", "Reading", "s-tile s-text");
    div(read, "vlsd-loud", "Overdue", "s-loud");
    div(ph, "vlsd-a", "Start", "s-accent");
  }
  // the previews: a small editor, and a phone. The row under the pointer outlines where its colour is used
  demo(parent) {
    const d = parent.createDiv({ cls: "vls-demo" });
    const bar = div(d, "vlsd-bar is-area", "", "panels border");
    bar.createSpan({ text: "Weekly plan", attr: { "data-use": "muted" } });
    const saves = div(bar, "vlsd-saves");
    div(saves, "vlsd-save", "Save", "accent onaccent accenth").setAttr("data-state", "accenth");
    const body = div(d, "vlsd-body");
    const rail = div(body, "vlsd-rail is-area", "", "panels border");
    div(rail, "vlsd-h", "Screens \xB7 6", "faint");
    div(rail, "vlsd-r", "Home", "text");
    div(rail, "vlsd-r is-sub", "Search", "muted");
    div(rail, "vlsd-r is-on", "Plans", "accent");
    div(rail, "vlsd-r is-sub is-mock", "Plans B \xB7 mock", "mock");
    div(rail, "vlsd-r", "Detail", "hover text").setAttr("data-state", "hover");
    div(rail, "vlsd-r is-sub is-changed", "Log \xB7 changed", "changed");
    div(rail, "vlsd-r is-edited", "Goals \xB7 edited", "edited");
    const foot = div(rail, "vlsd-rfoot is-area", "", "device border");
    div(foot, "vlsd-h", "Device", "faint");
    const dv = div(foot, "vlsd-dev", "", "panels border");
    dv.createSpan({ text: "iPhone 16", attr: { "data-use": "text" } });
    dv.createSpan({ text: "Phone", attr: { "data-use": "muted" } });
    const stage = div(body, "vlsd-stage is-area", "", "side");
    const frame = div(stage, "vlsd-frame", "", "border");
    div(frame, "vlsd-fg", "", "guide");
    div(div(frame, "vlsd-blk", "", "accent"), "vlsd-grip", "", "accent");
    div(frame, "vlsd-ms", "", "measure").createSpan({ text: "16" });
    const side = div(body, "vlsd-side is-area", "", "panels border");
    div(side, "vlsd-h", "Block", "faint");
    const label2 = (t) => {
      const f = div(side, "");
      f.createSpan({ text: t, attr: { "data-use": "muted" } });
      return f;
    };
    div(label2("Name"), "vlsd-in", "Header", "field border text");
    div(label2("Height"), "vlsd-in", "80", "field border borderh text").setAttr("data-state", "borderh");
    const seg = div(label2("Status"), "vlsd-seg", "", "border");
    seg.createSpan({ cls: "is-on", text: "Real", attr: { "data-use": "accent onaccent" } });
    seg.createSpan({ text: "Mock", attr: { "data-use": "muted" } });
    div(side, "vlsd-del", "Delete block", "red");
    return d;
  }
  demoPhone(parent) {
    const d = parent.createDiv({ cls: "vlsd-solo" });
    this.phoneArt(div(d, "vlsd-phone is-area", "", "s-paper s-text"), false);
    return d;
  }
  paintDemo(d, over) {
    const s = this.plugin.settings, obsidian = getComputedStyle(d.doc.body), shown = this.uiShown(), draft = this.uiDrafts.get(shown), ui = draft ? shown ? { ...s.ui, ...draft } : draft : uiColoursOf(s, shown);
    for (const u of UI_COLORS) for (const name of u.vars) {
      if (ui[u.id]) d.style.setProperty(name, ui[u.id]);
      else d.style.removeProperty(name);
    }
    for (const name of Object.keys(DEFAULTS.colors)) d.style.setProperty(`--vls-${name}`, (over?.[name] ?? s.colors[name]).replace(/var\((--[\w-]+)[^)]*\)/g, (_, v) => obsidian.getPropertyValue(v).trim()));
  }
  // a colour card's preview on top, its colours under it
  stack(body) {
    return [body.createDiv({ cls: "vls-prev" }), body.createDiv({ cls: "vls-list" })];
  }
  // a chip's colours changed and not saved yet, by its name ("": Obsidian)
  uiShown() {
    const s = this.plugin.settings, p = this.uiPart ?? s.uiTheme;
    return p in s.uiThemes ? p : "";
  }
  editorTheme(c) {
    const s = this.plugin.settings, themes = s.uiThemes, names = Object.keys(themes), part = this.uiShown();
    const card = c.createDiv({ cls: "vls-card vls-studio is-editor" });
    const bar = card.createDiv({ cls: "vls-sbar" });
    const use = (k) => {
      s.uiTheme = k;
      this.uiPart = k;
      this.queueLook();
      this.display();
    };
    this.themeChips(bar, names, part, {
      tip: "Your Obsidian theme's colours, with any you change here",
      taken: (n) => n in themes,
      pick: use,
      rename: (n, to) => {
        s.uiThemes = Object.fromEntries(Object.entries(themes).map(([k, v]) => [k === n ? to : k, v]));
        if (s.uiTheme === n) s.uiTheme = to;
        const d = this.uiDrafts.get(n);
        if (d) {
          this.uiDrafts.delete(n);
          this.uiDrafts.set(to, d);
        }
        this.uiPart = to;
        this.queueLook();
        this.display();
      },
      copy: (n, to) => {
        themes[to] = { ...themes[n] };
        use(to);
      },
      drop: (n) => {
        delete themes[n];
        this.uiDrafts.delete(n);
        if (s.uiTheme === n) s.uiTheme = "";
        this.uiPart = void 0;
        this.queueLook();
        this.display();
      },
      // a new theme starts as the colours shown now
      add: (n) => {
        themes[n] = { ...uiColoursOf(s, part), ...this.uiDrafts.get(part) };
        use(n);
      }
    });
    c.addClass("is-fill");
    const split = card.createDiv({ cls: "vls-edsplit" });
    const edPrev = split.createDiv({ cls: "vls-prev" }), edList = split.createDiv({ cls: "vls-list" });
    const edDemo = this.demo(edPrev);
    const saved = () => part ? themes[part] ?? {} : s.ui;
    const pal = () => {
      let d = this.uiDrafts.get(part);
      if (!d) this.uiDrafts.set(part, d = { ...saved() });
      return d;
    };
    let state = () => {
    };
    const changed = () => {
      const d = this.uiDrafts.get(part);
      if (d && JSON.stringify(Object.entries(d).sort()) === JSON.stringify(Object.entries(saved()).sort())) this.uiDrafts.delete(part);
      for (const f of this.syncs) f();
      this.paintDemo(edDemo);
      state();
    };
    const groups = [...new Set(UI_COLORS.map((u) => u.group))].map((g) => [g, UI_COLORS.filter((u) => u.group === g).map((u) => ({
      key: u.id,
      name: u.name,
      follow: (part ? s.ui[u.id] : void 0) ?? u.follow ?? `var(${u.vars[0]})`,
      get: () => (this.uiDrafts.get(part) ?? saved())[u.id],
      set: (v) => {
        if (v) pal()[u.id] = v;
        else delete pal()[u.id];
      }
      // (reading starts no draft)
    }))]);
    const blurb = part ? "Unset ones: as the Obsidian chip." : "Point at one to see it.";
    this.swatches(
      edList,
      blurb,
      [["", groups]],
      [["text", "panels", 4.5, "Panels"], ["text", "field", 4.5, "Input boxes"], ["muted", "panels", 3, "Panels"], ["onaccent", "accent", 3, "Accent"]],
      changed,
      edDemo,
      "Obsidian",
      !part
    );
    const cb = edList.querySelector(".vls-colbar"), msg = cb.firstElementChild;
    const reset = cb.createEl("button", { text: "Reset", attr: { "aria-label": "Back to the colours last saved" } });
    const save = cb.createEl("button", { cls: "mod-cta", text: "Save" });
    state = () => {
      const on = this.uiDrafts.has(part);
      reset.toggle(on);
      save.toggle(on);
      if (on) msg.setText("Colours changed");
      else if (msg.getText() === "Colours changed") msg.setText(blurb);
    };
    reset.addEventListener("click", () => {
      this.uiDrafts.delete(part);
      this.display();
    });
    save.addEventListener("click", () => {
      const d = this.uiDrafts.get(part);
      if (!d) return;
      if (part) themes[part] = d;
      else s.ui = d;
      this.uiDrafts.delete(part);
      this.queueLook();
      this.display();
    });
    state();
    this.paintDemo(edDemo);
  }
  // when a theme chip's menu last closed
  // Screen colours, in one view that fits the window: a bar (the app; its themes, the one it opens in), then its colours.
  // Every app: the settings' colours (what Obsidian's chip shows in every app). An app: its themes, in its _doc.json
  screenColours(c) {
    const apps = this.plugin.appFolders().map((f) => f.path).sort((x, y) => x.localeCompare(y));
    if (this.appDir && !apps.includes(this.appDir)) this.appDir = "";
    const card = c.createDiv({ cls: "vls-card vls-studio" });
    const bar = card.createDiv({ cls: "vls-sbar" });
    const ag = bar.createDiv({ cls: "vls-sgrp" });
    ag.createSpan({ cls: "vls-slabel", text: "App" });
    const sel = ag.createEl("select", { cls: "dropdown", attr: { "aria-label": "Whose colours: every app's, or one app's themes" } });
    sel.createEl("option", { value: "", text: "Every app" });
    for (const a of apps) sel.createEl("option", { value: a, text: a.split("/").pop() || a, attr: { title: a } });
    sel.value = this.appDir;
    sel.addEventListener("change", () => {
      this.appDir = sel.value;
      this.appPart = void 0;
      try {
        setLocal(APP_KEY, this.appDir || null);
      } catch {
      }
      this.display();
    });
    if (this.appDir && this.appData?.dir !== this.appDir) {
      card.createDiv({ cls: "vls-intro", text: "Reading the app\u2026" });
      void this.readApp(this.appDir);
      return;
    }
    const co = card.createDiv({ cls: "vls-list" }), demo = createDiv();
    if (this.appDir) this.oneApp(bar, co, demo);
    else this.everyApp(co, demo);
  }
  // the settings' screen colours: Obsidian's, unless changed here; every app shows them on its Obsidian chip
  everyApp(co, demo) {
    const s = this.plugin.settings;
    const changed = () => {
      for (const f of this.syncs) f();
      this.queueLook();
    };
    const list = this.screenOrder(Object.keys(s.colors)).map((name) => name in DEFAULTS.colors ? { key: `s-${name}`, name, follow: DEFAULTS.colors[name], get: () => s.colors[name] === DEFAULTS.colors[name] ? void 0 : s.colors[name], set: (v) => {
      s.colors[name] = v ?? DEFAULTS.colors[name];
    } } : { key: `s-${name}`, name, get: () => s.colors[name], set: (v) => {
      if (v) s.colors[name] = v;
    }, drop: () => {
      delete s.colors[name];
    } });
    this.swatches(co, "Every app, unless it has a theme.", [["", [["", list]]]], [["s-text", "s-paper", 4.5, "paper"], ["s-dim", "s-paper", 3, "paper"]], changed, demo);
    this.addName(co, (n) => n in s.colors, (n) => {
      s.colors[n] = "#888888";
      this.queueLook();
    });
  }
  // the base names in the order they read on a screen, then any others
  screenOrder(names) {
    const base = ["paper", "tile", "line", "text", "dim", "accent", "loud"];
    return [...base.filter((n) => names.includes(n)), ...names.filter((n) => !base.includes(n))];
  }
  addName(parent, taken, add) {
    const row = parent.createDiv({ cls: "vls-add" });
    let fresh = "";
    const ni = this.input(row, "", (v) => {
      fresh = v.trim();
    }, { placeholder: "New colour name" });
    const ab = row.createEl("button", { text: "Add" });
    const go = () => {
      if (!fresh || taken(fresh)) {
        ni.focus();
        return;
      }
      add(fresh);
      this.display();
    };
    ab.addEventListener("click", go);
    ni.addEventListener("keydown", (e) => {
      if (e.key === "Enter") go();
    });
  }
  async readApp(dir) {
    const f = this.app.vault.getAbstractFileByPath((0, import_obsidian6.normalizePath)(`${dir}/_doc.json`));
    let meta = {};
    try {
      if (f instanceof import_obsidian6.TFile) meta = JSON.parse(await this.app.vault.read(f));
    } catch {
      new import_obsidian6.Notice(`Vellum: ${dir}/_doc.json could not be read (fix the JSON)`);
      this.appDir = "";
    }
    if (this.appDir === dir) this.appData = { dir, meta };
    this.display();
  }
  // the app's colours as a doc (only colors, themes, theme), and back into its _doc.json a moment after the last change,
  // its other fields as they were (the screen order last)
  appDoc() {
    const d = { id: "", device: "", pages: [] };
    coloursOfDoc(this.appData?.meta ?? {}, d);
    return d;
  }
  writeApp(d) {
    const a = this.appData;
    if (!a) return;
    if (d.colors && !Object.keys(d.colors).length) delete d.colors;
    const { colors: _c, themes: _t, theme: _n, order: order2, ...rest } = a.meta;
    a.meta = { ...rest, ...d.colors ? { colors: d.colors } : {}, ...d.themes ? { themes: d.themes } : {}, ...d.theme ? { theme: d.theme } : {}, ...order2 !== void 0 ? { order: order2 } : {} };
    const text = JSON.stringify(a.meta, null, 2) + "\n", path = (0, import_obsidian6.normalizePath)(`${a.dir}/_doc.json`);
    window.clearTimeout(this.appT);
    this.appT = window.setTimeout(() => {
      const f = this.app.vault.getAbstractFileByPath(path);
      if (f instanceof import_obsidian6.TFile) void this.app.vault.modify(f, text);
      else new import_obsidian6.Notice(`Vellum: ${path} is gone; not written`);
    }, 300);
  }
  // a bar's theme chips: Obsidian, then each theme (a click on the one shown opens its menu: rename, copy, delete), + a new
  // one of any name. Shared by Screen colours (an app's themes) and Editor theme
  themeChips(bar, names, part, o) {
    const taken = (n) => !n || n === "Obsidian" || o.taken(n);
    const tg = bar.createDiv({ cls: "vls-sgrp is-themes" });
    tg.createSpan({ cls: "vls-slabel", text: "Theme" });
    const chips = tg.createDiv({ cls: "vls-chips" });
    const field = (at, value, done) => {
      const i = createEl("input", { cls: "vls-chipin", attr: { type: "text", spellcheck: "false", placeholder: "Theme name" } });
      i.value = value;
      at.replaceWith(i);
      i.focus();
      i.select();
      let over = false;
      const end = (keep) => {
        if (over) return;
        over = true;
        const v = i.value.trim();
        if (!keep || !v || v === value) {
          this.display();
          return;
        }
        if (taken(v)) {
          new import_obsidian6.Notice(`Vellum: ${v} is taken`);
          this.display();
          return;
        }
        done(v);
      };
      i.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          end(true);
        }
        if (e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          end(false);
        }
      });
      i.addEventListener("blur", () => end(true));
    };
    const chip = (label2, key) => {
      const b = chips.createEl("button", { cls: "vls-pill" + (part === key ? " is-on" : ""), text: label2 });
      if (key === "") b.setAttr("aria-label", o.tip);
      b.addEventListener("click", () => {
        if (part !== key) o.pick(key);
      });
      return b;
    };
    chip("Obsidian", "");
    for (const n of names) {
      const b = chip(n, n);
      if (part !== n) continue;
      const chev = b.createSpan({ cls: "vls-pillx" });
      (0, import_obsidian6.setIcon)(chev, "chevron-down");
      b.setAttr("aria-label", `${n}: rename, copy or delete`);
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        if (Date.now() - this.chipHid < 300) return;
        const m = new import_obsidian6.Menu();
        (0, import_obsidian6.setIcon)(chev, "chevron-up");
        b.addClass("is-open");
        m.onHide(() => {
          this.chipHid = Date.now();
          (0, import_obsidian6.setIcon)(chev, "chevron-down");
          b.removeClass("is-open");
        });
        m.addItem((i) => i.setTitle("Rename").setIcon("pencil").onClick(() => field(b, n, (to) => o.rename(n, to))));
        m.addItem((i) => i.setTitle("Copy").setIcon("copy").onClick(() => {
          let c = `${n} copy`, k = 2;
          while (taken(c)) c = `${n} copy ${k++}`;
          o.copy(n, c);
        }));
        m.addItem((i) => i.setTitle("Delete").setIcon("trash-2").onClick(() => o.drop(n)));
        const r = b.getBoundingClientRect();
        m.showAtPosition({ x: r.left, y: r.bottom + 4 }, b.doc);
      });
    }
    const plus = chips.createEl("button", { cls: "vls-pill is-add", attr: { "aria-label": LOOK_WORDS.fresh } });
    (0, import_obsidian6.setIcon)(plus, "plus");
    plus.addEventListener("click", () => field(plus, "", o.add));
    return tg;
  }
  // one app: its themes (chips, the one it opens in, a name, a copy, gone), then the colours of the theme shown beside a phone
  // one app: its themes as chips in the bar (Obsidian: the colours of every app; ⋯ on the one shown renames, copies or
  // deletes it; + a new one of any name), the one it opens in, then the colours of the theme shown. The same parts as
  // the editor's Colours window
  oneApp(bar, co, demo) {
    const s = this.plugin.settings, d = this.appDoc(), themes = d.themes ?? {}, names = Object.keys(themes);
    if (this.appPart && !(this.appPart in themes)) this.appPart = void 0;
    const part = this.appPart ?? (d.theme && d.theme in themes ? d.theme : "");
    const save = (redraw = true) => {
      this.writeApp(d);
      if (redraw) this.display();
    };
    const seed = () => {
      const o = {}, tmp = activeDocument.body.createDiv({ cls: "vlsd-solo" });
      this.paintDemo(tmp, docColours(d, part || void 0));
      const cs = getComputedStyle(tmp);
      for (const n of Object.keys(DEFAULTS.colors)) {
        tmp.style.color = `var(--vls-${n})`;
        const m = (cs.color.match(/[\d.]+/g) ?? []).map(Number);
        o[n] = hexOf({ r: m[0] ?? 0, g: m[1] ?? 0, b: m[2] ?? 0, a: m.length > 3 ? m[3] : 1 });
      }
      tmp.remove();
      return o;
    };
    this.themeChips(bar, names, part, {
      tip: LOOK_WORDS.obsidian,
      taken: (n) => n in themes || n === "auto",
      pick: (k) => {
        this.appPart = k;
        this.display();
      },
      rename: (n, to) => {
        d.themes = Object.fromEntries(Object.entries(themes).map(([k, v]) => [k === n ? to : k, v]));
        if (d.theme === n) d.theme = to;
        this.appPart = to;
        save();
      },
      copy: (n, to) => {
        d.themes = { ...themes, [to]: { ...themes[n] } };
        this.appPart = to;
        save();
      },
      drop: (n) => {
        const rest = { ...themes };
        delete rest[n];
        if (Object.keys(rest).length) d.themes = rest;
        else delete d.themes;
        if (d.theme === n || d.theme === "auto" && !hasAuto(d) || !d.themes) delete d.theme;
        this.appPart = void 0;
        save();
      },
      add: (n) => {
        d.themes = { ...themes, [n]: part ? { ...docColours(d, part) } : seed() };
        this.appPart = n;
        save();
      }
    });
    const og = createDiv({ cls: "vls-sgrp" });
    if (names.length) {
      og.createSpan({ cls: "vls-slabel", text: "Default theme" });
      const opens = og.createEl("select", { cls: "dropdown", attr: { "aria-label": "The theme the app opens in (its theme in _doc.json): the editor shows it first, an agent builds it as the default" } });
      opens.createEl("option", { value: "", text: "Obsidian" });
      if (hasAuto(d)) opens.createEl("option", { value: "auto", text: "Auto (light / dark)" });
      for (const n of names) opens.createEl("option", { value: n, text: n });
      opens.value = d.theme && (d.theme === "auto" ? hasAuto(d) : d.theme in themes) ? d.theme : "";
      opens.addEventListener("change", () => {
        if (opens.value) d.theme = opens.value;
        else delete d.theme;
        save(false);
      });
    }
    if (!part) {
      const cb = co.createDiv({ cls: "vls-colbar" });
      if (og.childElementCount) cb.appendChild(og);
      cb.createSpan({ text: "Set under Every app. + adds a theme." });
      const g = co.createDiv({ cls: "vls-groups" }).createDiv({ cls: "vls-group" });
      const look = docColours(d);
      for (const name of this.screenOrder(Object.keys(s.colors))) {
        const r = g.createDiv({ cls: "vls-colour is-fixed" });
        r.createDiv({ cls: "vls-cname" }).createDiv({ cls: "vls-cn", text: name });
        const f = r.createDiv({ cls: "vls-cf" });
        const ch = f.createSpan({ cls: "vls-chip" }).createSpan();
        ch.style.background = (look[name] ?? s.colors[name]).replace(/var\((--[\w-]+)[^)]*\)/g, (_, v) => getComputedStyle(activeDocument.body).getPropertyValue(v).trim());
        f.createSpan({ cls: "vls-cv", text: look[name] ?? (s.colors[name] === DEFAULTS.colors[name] ? "Obsidian" : s.colors[name]) });
      }
      return;
    }
    const pal = () => {
      var _a;
      return (_a = d.themes)[part] ?? (_a[part] = {});
    };
    const changed = () => {
      for (const f of this.syncs) f();
      save(false);
    };
    const own = [.../* @__PURE__ */ new Set([...Object.keys(d.colors ?? {}), ...names.flatMap((n) => Object.keys(themes[n]))])].filter((n) => !(n in s.colors));
    const list = this.screenOrder([...Object.keys(s.colors), ...own]).map((name) => ({
      key: `s-${name}`,
      name,
      follow: s.colors[name],
      get: () => pal()[name],
      set: (v) => {
        if (v) pal()[name] = v;
        else delete pal()[name];
      },
      ...name in s.colors ? {} : { drop: () => {
        for (const t of names) delete themes[t][name];
        save(false);
      } }
    }));
    this.swatches(co, "", [["", [["", list]]]], [["s-text", "s-paper", 4.5, "paper"], ["s-dim", "s-paper", 3, "paper"]], changed, demo, "Obsidian");
    if (og.childElementCount) co.querySelector(".vls-colbar")?.prepend(og);
    this.addName(co, (n) => n in s.colors || n in pal(), (n) => {
      for (const t of names) themes[t][n] = "#888888";
      save(false);
    });
  }
  // fonts (General → Fonts): a sample in the font, the name, its CSS value
  fonts(c) {
    const s = this.plugin.settings;
    c.createDiv({ cls: "vls-intro", text: "Follow Obsidian until changed." });
    const fo = this.card(c, "Fonts", `${Object.keys(s.fonts).length} named`);
    const fl = fo.createDiv({ cls: "vls-tokens" });
    for (const name of Object.keys(s.fonts)) {
      const t = fl.createDiv({ cls: "vls-token" });
      const aa = t.createDiv({ cls: "vls-aa", text: "Aa" });
      aa.style.fontFamily = s.fonts[name];
      t.createDiv({ cls: "vls-tname", text: name });
      this.input(t, s.fonts[name], (v) => {
        s.fonts[name] = v.trim();
        aa.style.fontFamily = v;
        this.queueLook();
      }, { cls: "is-mono" });
      t.createDiv();
    }
  }
  display() {
    const root = this.containerEl, s = this.plugin.settings;
    this.pickerOff?.();
    this.syncs = [];
    root.empty();
    root.addClass("vl-settings", "vls-split");
    const tab = this.tab();
    this.tabBar(root, tab);
    const pads = () => {
      const pad = root.win.getComputedStyle(root);
      root.setCssProps({ "--vls-pr": pad.paddingRight, "--vls-pb": pad.paddingBottom });
    };
    pads();
    root.win.requestAnimationFrame(pads);
    const c = root.createDiv({ cls: "vls-scroll" });
    const bar = root.querySelector(".vls-tabs");
    c.addEventListener("scroll", () => bar?.toggleClass("is-stuck", c.scrollTop > 2), { passive: true });
    let part = "";
    if (tab === "general") {
      part = this.subTabs(c, "vellum:setgeneral", [["screens", "Screens", "folder-open"], ["editing", "Editing", "mouse-pointer-2"], ["fonts", "Fonts", "type"], ["updates", "Updates", "sparkles"]]);
      if (part === "screens") {
        const sc = this.card(c, "");
        this.input(this.row(sc, "Screens folder", "Opened by the ribbon button.", "folder-open", "One JSON file per screen, made on the first save. If it has no screens, Vellum offers the folders that do."), s.folder, (v) => {
          s.folder = v.trim().replace(/\/+$/, "") || DEFAULTS.folder;
          this.save();
        }, { placeholder: "Vellum/App" });
      } else if (part === "editing") {
        const ed = s.edit;
        const eg = this.card(c, "");
        this.input(this.row(eg, "Drag step", "Per notch of a drag. Shift: \xD710.", "move"), String(ed.arrow), (v) => {
          const n = Number(v);
          if (n > 0 && n <= 1e3) {
            ed.arrow = n;
            this.save();
          }
        }, { cls: "is-num", type: "number" });
        this.input(this.row(eg, "Mark text size", "Notes and area names, in px.", "baseline", "In points on the screen, when a mark sets none: at 100 % zoom a pixel on the monitor. Marks zoom with the screen, as the Map's tags zoom with the Map."), String(ed.markSize), (v) => {
          const n = Math.round(Number(v));
          if (n >= 8 && n <= 40) {
            ed.markSize = n;
            this.save();
            refreshLook();
          }
        }, { cls: "is-num", type: "number" });
        this.input(this.row(eg, "Label size", "Block names, sizes, Map tags, in px.", "tag", "In pixels on the monitor: the name tag over a block and the size label under it at any zoom; the Mock, From the agent and Not built tags in the Map when zoomed in (zoomed out, they shrink with the screens; the screens' names zoom with them)."), String(ed.labelSize), (v) => {
          const n = Math.round(Number(v));
          if (n >= 8 && n <= 24) {
            ed.labelSize = n;
            this.save();
            refreshLook();
          }
        }, { cls: "is-num", type: "number" });
        this.input(this.row(eg, "Note width", "Empty: as wide as its text.", "sticky-note", "In points on the screen, when a note sets none. Empty or 0: as wide as its text, up to 200."), ed.noteW ? String(ed.noteW) : "", (v) => {
          const n = Math.round(Number(v || 0));
          if (n === 0 || n >= 60 && n <= 600) {
            ed.noteW = n;
            this.save();
            refreshLook();
          }
        }, { cls: "is-num", type: "number", placeholder: "Auto" });
        new import_obsidian6.ToggleComponent(this.row(eg, "Notes avoid each other", "Overlapping notes move apart.", "layers", "Notes whose text would overlap are shown one under the other, with a line to their pin. A text box dragged by hand stays where it is. Only how they show: the files keep where the notes were put.")).setValue(ed.noteStack).onChange((v) => {
          ed.noteStack = v;
          this.save();
          refreshLook();
        });
        this.input(this.row(eg, "Agent name", "What History calls it.", "bot", 'Claude, Codex, Gemini\u2026 Empty: "The agent".'), ed.agentName, (v) => {
          ed.agentName = v.trim();
          this.save();
        }, { cls: "is-short", placeholder: "The agent" });
        for (const [k, name, desc, def] of [["agentIcon", "Agent icon", "Its changes, in History.", "bot"], ["youIcon", "Not built icon", "Screens to build, in History.", "hammer"]]) {
          const row = this.row(eg, name, desc, "image", "A Lucide icon name (lucide.dev: bot, sparkles, user\u2026), or a picture in this vault (an .svg or .png path, such as a logo you keep there). Its colour: Editor theme \u2192 Agent or Not built.");
          const pv = row.createSpan({ cls: "vls-iconpv" });
          const show = () => {
            pv.empty();
            const v = ed[k] || def;
            if (/\.(svg|png|jpe?g|webp|gif)$/i.test(v) && !/^[a-z]+:/i.test(v)) {
              pv.createEl("img", { attr: { src: pictureUrl(v), alt: "" } });
              return;
            }
            (0, import_obsidian6.setIcon)(pv, v);
            if (!pv.querySelector("svg")) pv.setText("?");
          };
          this.input(row, ed[k], (v) => {
            ed[k] = v.trim() || def;
            this.save();
            show();
          }, { cls: "is-short", placeholder: def });
          show();
        }
        new import_obsidian6.ToggleComponent(this.row(eg, "Hold and drag", "Hold a number, drag to change.", "hand", "Hold a number box, then drag up or down. A click types the value.")).setValue(ed.hold).onChange((v) => {
          ed.hold = v;
          this.save();
        });
      } else if (part === "fonts") {
        this.fonts(c);
      } else {
        const up = this.card(c, "");
        new import_obsidian6.ToggleComponent(this.row(up, "Show what's new", "Once, after each update.", "sparkles")).setValue(s.news).onChange((v) => {
          s.news = v;
          this.save();
        });
      }
    } else if (tab === "snapping") {
      const sn = s.snap, sp = this.card(c, "");
      const master = this.row(sp, "Snap while dragging", "Alt during a drag: off.", "magnet", "Blocks and items snap to the lines near them. The magnet under the phone switches it too.");
      const rest = sp.createDiv({ cls: "vls-group" + (sn.on ? "" : " is-off") });
      new import_obsidian6.ToggleComponent(master).setValue(sn.on).onChange((v) => {
        sn.on = v;
        rest.toggleClass("is-off", !v);
        this.save();
      });
      const to = this.row(rest, "Snap to", "", "crosshair", "The frame: an item's block, or a block's screen and safe area.");
      const pill = (text, on, flip, icon = "") => {
        const b = to.createEl("button", { cls: "vls-pill" + (on() ? " is-on" : "") });
        if (icon) (0, import_obsidian6.setIcon)(b.createSpan({ cls: "vls-tabi" }), icon);
        b.createSpan({ text });
        b.addEventListener("click", () => {
          flip();
          b.toggleClass("is-on", on());
          this.save();
        });
      };
      pill("The frame", () => sn.frame, () => {
        sn.frame = !sn.frame;
      }, "frame");
      pill("Other items", () => sn.others, () => {
        sn.others = !sn.others;
      }, "layers");
      const di = this.row(rest, "Distance", "How near a line pulls.", "ruler", "In screen pixels.");
      new import_obsidian6.SliderComponent(di).setLimits(2, 16, 1).setValue(sn.dist).setDynamicTooltip().onChange((v) => {
        sn.dist = v;
        this.save();
      });
      this.input(this.row(rest, "Grid", "Step with no line near. 1: free.", "layout-grid", "Points a drag steps by when no line is near; Shift + arrow keys too."), String(sn.grid), (v) => {
        const n = Math.round(Number(v));
        if (n >= 1 && n <= 64) {
          sn.grid = n;
          this.save();
        }
      }, { cls: "is-num", type: "number" });
      this.input(this.row(rest, "Margins", "Lines inside each edge.", "square-dashed", "Comma separated, in points."), sn.margins.join(", "), (v) => {
        sn.margins = v.split(/[,\s]+/).map(Number).filter((n) => n > 0 && n < 400);
        this.save();
      }, { cls: "is-short", placeholder: "16, 24" });
      new import_obsidian6.ToggleComponent(this.row(rest, "Guide lines", "Show the line snapped to.", "align-center-vertical")).setValue(sn.guides).onChange((v) => {
        sn.guides = v;
        this.save();
      });
    } else if (tab === "measure") {
      const ms = s.measure, mc = this.card(c, "");
      const pick = (ctl, opts, get, set) => {
        const lit = () => bs.forEach((x, i) => x.toggleClass("is-on", opts[i][0] === get()));
        const bs = opts.map(([v, text]) => {
          const b = ctl.createEl("button", { cls: "vls-pill", text });
          b.addEventListener("click", () => {
            set(v);
            lit();
            this.save();
          });
          return b;
        });
        lit();
        return lit;
      };
      pick(this.row(mc, "Content", "Under the area.", "eye", "Dim: faded, so the measures read first. Hide: frames only."), [["show", "As is"], ["dim", "Dim"], ["hide", "Hide"]], () => ms.content, (v) => {
        ms.content = v;
      });
      pick(this.row(mc, "Lines", "Frames, edges, gaps.", "minus", "Their width on the monitor. Their colour: Editor theme \u2192 Measure."), [["1", "Thin"], ["1.5", "Normal"], ["2.5", "Bold"]], () => String(ms.weight), (v) => {
        ms.weight = Number(v);
      });
      const stripesLit = pick(this.row(mc, "Stripes", "In the blocks' empty space.", "hash"), [["off", "Off"], ["light", "Light"], ["strong", "Strong"]], () => ms.stripes, (v) => {
        ms.stripes = v;
        if (v === "light" || v === "strong") {
          Object.assign(ms, STRIPES[v]);
          this.save();
          this.display();
        }
      });
      pick(this.row(mc, "Grid", "The snapping grid, in the area.", "layout-grid", "Its step is Snapping \u2192 Grid. Hidden when zoomed out too far to read."), [["off", "Off"], ["on", "On"]], () => ms.grid ? "on" : "off", (v) => {
        ms.grid = v === "on";
      });
      pick(this.row(mc, "Far distances", "More room than spacing.", "move-horizontal", "Past a share of their block (Advanced \u2192 Far from), such as a short text's line to the far edge."), [["faint", "Faint"], ["hide", "Hide"]], () => ms.far, (v) => {
        ms.far = v;
      });
      const ADV = "vellum:measureAdv";
      let open = false;
      try {
        open = getLocal(ADV) === "1";
      } catch {
      }
      const adv = c.createDiv({ cls: "vls-card vls-fold" + (open ? " is-open" : "") });
      const head = adv.createEl("button", { cls: "vls-head vls-foldhead", attr: { "aria-expanded": String(open) } });
      (0, import_obsidian6.setIcon)(head.createSpan({ cls: "vls-foldi" }), "chevron-right");
      head.createSpan({ cls: "vls-title", text: "Advanced" });
      head.createSpan({ cls: "vls-sum", text: "The numbers behind the choices" });
      head.addEventListener("click", () => {
        open = !open;
        adv.toggleClass("is-open", open);
        head.setAttr("aria-expanded", String(open));
        try {
          setLocal(ADV, open ? "1" : "0");
        } catch {
        }
      });
      const ab = adv.createDiv({ cls: "vls-body" });
      const slide = (name, desc, icon, min, max, step, get, set) => new import_obsidian6.SliderComponent(this.row(ab, name, desc, icon)).setLimits(min, max, step).setValue(get()).setDynamicTooltip().onChange((v) => {
        set(v);
        this.save();
      });
      slide("Dim to", "How much of the content shows, %.", "sun-dim", 10, 90, 5, () => ms.dim, (v) => {
        ms.dim = v;
      });
      pick(this.row(ab, "Frames", "Around blocks and items.", "square-dashed", "The area's own edge stays dashed."), [["dashed", "Dashed"], ["solid", "Solid"]], () => ms.frames, (v) => {
        ms.frames = v;
      });
      slide("Line strength", "How solid the lines are, %.", "contrast", 20, 100, 5, () => ms.strength, (v) => {
        ms.strength = v;
      });
      const stripe = (v) => {
        v();
        if (ms.stripes !== "off") {
          ms.stripes = "custom";
          stripesLit();
        }
      };
      slide("Stripe gap", "Space between stripes, px.", "hash", 2, 16, 1, () => ms.hatch, (v) => stripe(() => {
        ms.hatch = v;
      }));
      slide("Stripe width", "Each stripe, px.", "minus", 0.5, 4, 0.5, () => ms.hatchW, (v) => stripe(() => {
        ms.hatchW = v;
      }));
      slide("Stripe strength", "How solid the stripes are, %.", "contrast", 5, 80, 5, () => ms.hatchS, (v) => stripe(() => {
        ms.hatchS = v;
      }));
      this.input(this.row(ab, "Grid step", "In points. Empty: Snapping \u2192 Grid.", "ruler"), ms.step ? String(ms.step) : "", (v) => {
        const n = Math.round(Number(v || 0));
        if (n >= 0 && n <= 64) {
          ms.step = n;
          this.save();
        }
      }, { cls: "is-num", type: "number", placeholder: String(s.snap.grid) });
      slide("Far from", "Share of the block, %.", "move-horizontal", 10, 60, 5, () => ms.farAt, (v) => {
        ms.farAt = v;
      });
      const back = ab.createDiv({ cls: "vls-row vls-advback" }).createEl("button", { cls: "vls-pill" });
      (0, import_obsidian6.setIcon)(back.createSpan({ cls: "vls-tabi" }), "rotate-ccw");
      back.createSpan({ text: "Back to the defaults" });
      back.addEventListener("click", () => {
        Object.assign(ms, MEASURE_DEFAULT);
        this.save();
        this.display();
      });
    } else if (tab === "keys") {
      this.keys(c);
    } else if (tab === "editor") {
      this.editorTheme(c);
    } else if (tab === "screens") {
      this.screenColours(c);
    }
    if (tab === "general" && part !== "fonts" || tab === "snapping" || tab === "measure" || tab === "editor" || tab === "screens" && this.appDir) return;
    const foot = c.createDiv({ cls: "vls-foot" });
    foot.createSpan({ text: "Back to Obsidian's colours and fonts." });
    const rb = foot.createEl("button", { cls: "mod-warning vls-follow" });
    (0, import_obsidian6.setIcon)(rb.createSpan({ cls: "vls-tabi" }), "rotate-ccw");
    rb.createSpan({ text: "Reset look" });
    rb.addEventListener("click", () => {
      this.plugin.settings = { ...structuredClone(DEFAULTS), folder: s.folder, snap: s.snap, measure: s.measure, edit: s.edit };
      this.queueLook();
      this.display();
    });
  }
};
var div = (p, cls, text = "", use = "") => {
  const e = p.createDiv({ cls });
  if (text) e.setText(text);
  if (use) e.setAttr("data-use", use);
  return e;
};
var solid = (e) => {
  const css = getComputedStyle(e).backgroundColor;
  if (!css.startsWith("rgb")) return null;
  const m = (css.match(/[\d.]+/g) ?? []).map(Number);
  return m.length === 3 || m[3] === 1 ? m : null;
};
var luma = (c) => {
  const [r, g, b] = c.map((v) => {
    const x = v / 255;
    return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
var contrast = (a, b) => {
  const x = luma(a), y = luma(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};
var FolderPick = class extends import_obsidian6.FuzzySuggestModal {
  constructor(app2, pick, only, hint) {
    super(app2);
    this.pick = pick;
    this.only = only;
    this.setPlaceholder(hint ?? (only ? "Screens found in these folders: open one" : "A folder of screens"));
  }
  getItems() {
    return this.only ?? this.app.vault.getAllLoadedFiles().filter((f) => f instanceof import_obsidian6.TFolder && f.path !== "/");
  }
  getItemText(f) {
    return f.path;
  }
  onChooseItem(f) {
    this.pick(f);
  }
};

/* nosourcemap */