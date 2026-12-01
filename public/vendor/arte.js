// GERADO a partir de https://github.com/marmottajr/habblaud (commit faa1a012b5fbf632c66dc6801c5383e53a542406).
// Não edite: os fontes estão em vendor/habblaud/. Licença MIT, Copyright (c) 2026 Márcio Junior
// (texto completo em vendor/habblaud/LICENSE).

// shared/appearance.ts
var PART_KEYS = [
  "skin",
  "hair",
  "hairStyle",
  "eyes",
  "top",
  "topAccent",
  "topStyle",
  "bottom",
  "bottomStyle",
  "shoes",
  "accessory",
  "accessoryColor",
  "facialHair"
];
function partsKey(parts) {
  return parts ? PART_KEYS.map((k) => parts[k] ?? "").join(",") : "";
}

// shared/hash.ts
function hash32(input) {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = a + 1831565813 >>> 0;
    let t2 = a;
    t2 = Math.imul(t2 ^ t2 >>> 15, t2 | 1);
    t2 ^= t2 + Math.imul(t2 ^ t2 >>> 7, t2 | 61);
    return ((t2 ^ t2 >>> 14) >>> 0) / 4294967296;
  };
}

// client/src/art/api.ts
var TILE = 16;
var FURNITURE = {
  desk: { mount: "floor", footprint: { w: 2, h: 1 }, blocks: true, variants: ["wood", "white", "dark"] },
  desk_back: { mount: "floor", footprint: { w: 2, h: 1 }, blocks: true, variants: ["wood", "white", "dark"] },
  office_chair_front: { mount: "floor", footprint: { w: 1, h: 1 }, blocks: false, seat: true, variants: ["black", "blue", "red", "green", "gray"] },
  office_chair: { mount: "floor", footprint: { w: 1, h: 1 }, blocks: false, seat: true, variants: ["black", "blue", "red", "green", "gray"] },
  bookshelf: { mount: "floor", footprint: { w: 2, h: 1 }, blocks: true },
  filing_cabinet: { mount: "floor", footprint: { w: 1, h: 1 }, blocks: true },
  printer: { mount: "floor", footprint: { w: 1, h: 1 }, blocks: true },
  trash_bin: { mount: "floor", footprint: { w: 1, h: 1 }, blocks: true },
  plant_small: { mount: "floor", footprint: { w: 1, h: 1 }, blocks: true, variants: ["fern", "succulent", "flower"] },
  plant_tall: { mount: "floor", footprint: { w: 1, h: 1 }, blocks: true, variants: ["palm", "ficus", "monstera", "bonsai"] },
  glass_partition: { mount: "floor", footprint: { w: 1, h: 1 }, blocks: true, variants: ["h", "v", "end"] },
  binder_shelf: { mount: "floor", footprint: { w: 1, h: 1 }, blocks: true },
  meeting_table: { mount: "floor", footprint: { w: 3, h: 2 }, blocks: true },
  stool: { mount: "floor", footprint: { w: 1, h: 1 }, blocks: false, seat: true },
  floor_lamp: { mount: "floor", footprint: { w: 1, h: 1 }, blocks: true },
  water_cooler: { mount: "floor", footprint: { w: 1, h: 1 }, blocks: true },
  whiteboard: { mount: "wall", footprint: { w: 3, h: 0 }, blocks: false },
  window: { mount: "wall", footprint: { w: 2, h: 0 }, blocks: false },
  clock: { mount: "wall", footprint: { w: 1, h: 0 }, blocks: false },
  poster: { mount: "wall", footprint: { w: 1, h: 0 }, blocks: false, variants: ["code", "coffee", "rocket", "cat", "bug", "ship_it"] },
  painting: { mount: "wall", footprint: { w: 2, h: 0 }, blocks: false },
  tv: { mount: "wall", footprint: { w: 2, h: 0 }, blocks: false },
  light_switch: { mount: "wall", footprint: { w: 1, h: 0 }, blocks: false, variants: ["on", "off"] },
  elevator: { mount: "wall", footprint: { w: 2, h: 0 }, blocks: false, states: 5 },
  door_frame: { mount: "wall", footprint: { w: 2, h: 0 }, blocks: false },
  sign: { mount: "wall", footprint: { w: 3, h: 0 }, blocks: false },
  mirror: { mount: "wall", footprint: { w: 1, h: 0 }, blocks: false },
  shelf_wall: { mount: "wall", footprint: { w: 2, h: 0 }, blocks: false },
  counter: { mount: "floor", footprint: { w: 1, h: 1 }, blocks: true, variants: ["plain", "drawers"] },
  counter_sink: { mount: "floor", footprint: { w: 1, h: 1 }, blocks: true },
  coffee_machine: { mount: "floor", footprint: { w: 1, h: 1 }, blocks: true, states: 2 },
  microwave: { mount: "floor", footprint: { w: 1, h: 1 }, blocks: true },
  fridge: { mount: "floor", footprint: { w: 1, h: 1 }, blocks: true },
  vending_machine: { mount: "floor", footprint: { w: 1, h: 1 }, blocks: true },
  cafe_table: { mount: "floor", footprint: { w: 1, h: 1 }, blocks: true },
  cafe_chair: { mount: "floor", footprint: { w: 1, h: 1 }, blocks: false, seat: true, variants: ["up", "down", "left", "right"] },
  sofa: { mount: "floor", footprint: { w: 3, h: 1 }, blocks: false, seat: true, variants: ["down", "up"] },
  armchair: { mount: "floor", footprint: { w: 1, h: 1 }, blocks: false, seat: true, variants: ["up", "down", "left", "right"] },
  coffee_table: { mount: "floor", footprint: { w: 2, h: 1 }, blocks: true },
  pingpong_table: { mount: "floor", footprint: { w: 3, h: 2 }, blocks: true },
  beanbag: { mount: "floor", footprint: { w: 1, h: 1 }, blocks: false, seat: true, variants: ["red", "blue", "yellow", "green"] },
  arcade: { mount: "floor", footprint: { w: 1, h: 1 }, blocks: true },
  toilet_stall: { mount: "floor", footprint: { w: 2, h: 2 }, blocks: true, states: 2 },
  sink: { mount: "floor", footprint: { w: 1, h: 1 }, blocks: true },
  reception_desk: { mount: "floor", footprint: { w: 3, h: 1 }, blocks: true },
  bench: { mount: "floor", footprint: { w: 2, h: 1 }, blocks: false, seat: true }
};

// shared/world/appearance-flat.ts
var SKINS = ["#ffe2cc", "#f6cfb0", "#eab894", "#d69f78", "#bd8560", "#9a6444", "#7a4a31", "#5a3623"];
var HAIR_NATURAL = [
  ["#2b2530", 5],
  // preto
  ["#3f2c22", 5],
  // castanho-escuro
  ["#5f3c28", 4],
  // castanho
  ["#87593a", 2.5],
  // castanho-claro
  ["#b0703c", 1.2],
  // ruivo-acobreado
  ["#8e3b2b", 1],
  // acaju
  ["#d6ae68", 1.8],
  // loiro
  ["#ebdcb0", 0.7],
  // platinado
  ["#8f929b", 0.7],
  // grisalho
  ["#d9dbe0", 0.5]
  // branco
];
var HAIR_FUN = ["#e47aa8", "#5b8fe0", "#8f6ad8", "#3fb3a0", "#e0584e", "#7cc45a", "#f0a24a"];
var EYES = ["#2b2236", "#2b2236", "#4a2f22", "#5a3b22", "#2f5f9e", "#3c7a52"];
var TOP_COLORS = [
  "#e2604f",
  "#4a86d8",
  "#4bab72",
  "#efb54a",
  "#8d66cf",
  "#36b0b0",
  "#e47aa8",
  "#3d4352",
  "#f1efe9",
  "#8a96a3",
  "#2f4c7d",
  "#c9713f",
  "#76913f",
  "#e3d3b2",
  "#f29b72",
  "#5bc0de",
  "#b04a5a",
  "#f2d16b"
];
var SHIRT_COLORS = ["#f4f4f0", "#d3e3f4", "#f3d6de", "#dfe3e8", "#e9f1dc", "#fbf0d6"];
var TIE_COLORS = ["#c0392b", "#2f4c7d", "#7b2d44", "#2e7d4f", "#d9a42e", "#5b3a8c", "#3d4352"];
var JACKET_COLORS = ["#2f3b55", "#3d4352", "#6b4a35", "#55613b", "#262a33", "#b08a5e", "#7a2f3a", "#4a6a8a"];
var LIGHT_ACCENTS = ["#f4f4f0", "#e8e3d6", "#dfe7ef", "#f6e7c8", "#c9ced6"];
var BOTTOMS = [
  ["#3f5f8c", 5],
  ["#2e3e5e", 4],
  ["#2c2c35", 4],
  ["#b49c72", 2],
  ["#6d7480", 2],
  ["#6e4c38", 1.5],
  ["#5f6845", 1.2],
  ["#2c3655", 2],
  ["#7f9cc4", 1.5],
  ["#e2ded5", 0.5],
  ["#9b3b3b", 0.4]
];
var SHOES = [
  ["#2b2b33", 5],
  ["#6b4630", 3],
  ["#ececec", 3],
  ["#d04848", 1],
  ["#3f63a8", 1],
  ["#b88752", 1.5],
  ["#7d8592", 1]
];
var ACC_COLORS = {
  none: ["#2b2b33"],
  glasses: ["#2b2b33", "#5a3a28", "#3f63a8", "#b03a3a", "#8a8f99"],
  sunglasses: ["#22232b"],
  headphones: ["#2b2b33", "#f1efe9", "#e2604f", "#4a86d8", "#efb54a", "#36b0b0"],
  cap: ["#e2604f", "#4a86d8", "#2b2b33", "#4bab72", "#efb54a", "#f1efe9", "#2f4c7d"],
  beanie: ["#e2604f", "#efb54a", "#4bab72", "#8d66cf", "#3d4352", "#36b0b0"],
  earrings: ["#f2c14e", "#d9dde3"],
  bow: ["#e2604f", "#e47aa8", "#efb54a", "#4a86d8", "#8d66cf"]
};
var LANYARDS = ["#f2b33d", "#e2604f", "#4a86d8", "#4bab72", "#8d66cf", "#36b0b0"];
var HAIR_W = {
  m: {
    short: 16,
    buzz: 9,
    spiky: 9,
    side_part: 12,
    curly: 9,
    afro: 6,
    bob: 2,
    long: 4,
    ponytail: 3,
    bun: 4,
    pigtails: 0.4,
    mohawk: 4,
    bald: 5,
    wavy: 9
  },
  f: {
    short: 4,
    buzz: 1.2,
    spiky: 2,
    side_part: 4,
    curly: 9,
    afro: 7,
    bob: 13,
    long: 16,
    ponytail: 13,
    bun: 10,
    pigtails: 6,
    mohawk: 1,
    bald: 0.4,
    wavy: 13
  }
};
var TOP_W = {
  m: { tshirt: 20, hoodie: 16, shirt_tie: 10, sweater: 13, jacket: 13, blouse: 2, polo: 14 },
  f: { tshirt: 17, hoodie: 14, shirt_tie: 5, sweater: 14, jacket: 12, blouse: 20, polo: 8 }
};
var ACC_W = {
  m: { none: 40, glasses: 18, sunglasses: 4, headphones: 13, cap: 7, beanie: 6, earrings: 2, bow: 0.3 },
  f: { none: 36, glasses: 16, sunglasses: 4, headphones: 11, cap: 4, beanie: 5, earrings: 13, bow: 7 }
};
var FACIAL_W = { none: 62, stubble: 12, beard: 13, mustache: 7, goatee: 6 };
var BOTTOM_W = {
  m: { pants: 88, shorts: 12, skirt: 0 },
  f: { pants: 62, shorts: 10, skirt: 28 }
};
function scramble(seed) {
  let h = (seed ^ 2654435769) >>> 0;
  h = Math.imul(h ^ h >>> 16, 2246822507);
  h = Math.imul(h ^ h >>> 13, 3266489909);
  return (h ^ h >>> 16) >>> 0;
}
function appearanceFromSeed(seed, opts = {}) {
  const rnd = mulberry32(scramble(seed));
  const pick2 = (arr) => arr[Math.floor(rnd() * arr.length) % arr.length];
  const weighted = (w) => {
    const entries = Object.entries(w);
    const total = entries.reduce((s, [, v]) => s + v, 0);
    let x = rnd() * total;
    for (const [k, v] of entries) {
      x -= v;
      if (x < 0) return k;
    }
    return entries[entries.length - 1][0];
  };
  const weightedPair = (arr) => weighted(Object.fromEntries(arr));
  const lookRoll = rnd();
  const look = opts.look ?? (lookRoll < 0.5 ? "f" : "m");
  const skin = pick2(SKINS);
  const fun = rnd() < 0.08;
  const hair = fun ? pick2(HAIR_FUN) : weightedPair(HAIR_NATURAL);
  let hairStyle = weighted(HAIR_W[look]);
  const eyes = pick2(EYES);
  const topStyle = weighted(TOP_W[look]);
  let top;
  let topAccent;
  switch (topStyle) {
    case "shirt_tie":
      top = pick2(SHIRT_COLORS);
      topAccent = pick2(TIE_COLORS);
      break;
    case "jacket":
      top = pick2(JACKET_COLORS);
      topAccent = rnd() < 0.7 ? pick2(LIGHT_ACCENTS) : pick2(TOP_COLORS);
      break;
    case "hoodie":
    case "polo":
      top = pick2(TOP_COLORS);
      topAccent = rnd() < 0.6 ? pick2(LIGHT_ACCENTS) : pick2(TOP_COLORS);
      break;
    default:
      top = pick2(TOP_COLORS);
      topAccent = pick2(TOP_COLORS);
  }
  if (topAccent === top) topAccent = pick2(LIGHT_ACCENTS);
  const bottom = weightedPair(BOTTOMS);
  const shoes = weightedPair(SHOES);
  let accessory = weighted(ACC_W[look]);
  if ((accessory === "cap" || accessory === "beanie") && (hairStyle === "afro" || hairStyle === "bun" || hairStyle === "mohawk" || hairStyle === "pigtails")) {
    accessory = "glasses";
  }
  if (accessory === "bow" && (hairStyle === "bald" || hairStyle === "buzz")) accessory = "earrings";
  const accessoryColor = pick2(ACC_COLORS[accessory]);
  const lanyardRoll = rnd();
  const facialRoll = weighted(FACIAL_W);
  const facialHair = look === "m" ? facialRoll : "none";
  const bottomStyle = weighted(BOTTOM_W[look]);
  if (look === "f" && hairStyle === "bald") hairStyle = "buzz";
  const a = {
    skin,
    hair,
    hairStyle,
    eyes,
    top,
    topAccent,
    topStyle,
    bottom,
    shoes,
    accessory,
    accessoryColor,
    lanyard: opts.sub ? LANYARDS[Math.floor(lanyardRoll * LANYARDS.length) % LANYARDS.length] : null,
    look,
    facialHair,
    bottomStyle
  };
  const parts = opts.parts;
  if (!parts) return a;
  const chosen = Object.fromEntries(PART_KEYS.filter((k) => parts[k] !== void 0).map((k) => [k, parts[k]]));
  return { ...a, ...chosen };
}

// client/src/art/character/appearance.ts
function appearanceKey(a) {
  return [
    a.skin,
    a.hair,
    a.hairStyle,
    a.eyes,
    a.top,
    a.topAccent,
    a.topStyle,
    a.bottom,
    a.shoes,
    a.accessory,
    a.accessoryColor,
    a.lanyard ?? "-",
    a.look,
    a.facialHair ?? "-",
    a.bottomStyle ?? "-"
  ].join("|");
}
var uniq = (list) => [...new Set(list)];
var ACCENTS = uniq([...LIGHT_ACCENTS, ...TOP_COLORS]);

// client/src/art/core/color.ts
var parseCache = /* @__PURE__ */ new Map();
var MAGENTA = [255, 0, 255, 255];
function parseColor(c) {
  let v = parseCache.get(c);
  if (!v) {
    v = parseUncached(c);
    parseCache.set(c, v);
  }
  return v;
}
function parseUncached(c) {
  const s = c.trim().toLowerCase();
  if (s === "transparent") return [0, 0, 0, 0];
  if (s.startsWith("#")) {
    const hex = s.slice(1);
    if (hex.length === 3 || hex.length === 4) {
      const n = [...hex].map((ch) => parseInt(ch + ch, 16));
      return [n[0], n[1], n[2], hex.length === 4 ? n[3] : 255];
    }
    if (hex.length === 6 || hex.length === 8) {
      const n = (i) => parseInt(hex.slice(i, i + 2), 16);
      return [n(0), n(2), n(4), hex.length === 8 ? n(6) : 255];
    }
    return MAGENTA;
  }
  const fn = /^(rgba?|hsla?)\(([^)]*)\)$/.exec(s);
  if (!fn) return MAGENTA;
  const parts = fn[2].split(/[\s,/]+/).filter(Boolean);
  const num = (p, scale) => {
    if (p === void 0) return 1;
    return p.endsWith("%") ? parseFloat(p) / 100 * scale : parseFloat(p);
  };
  const alphaOf = (p) => {
    if (p === void 0) return 255;
    const a = p.endsWith("%") ? parseFloat(p) / 100 : parseFloat(p);
    return Math.round(clamp01(a) * 255);
  };
  if (fn[1].startsWith("rgb")) {
    return [
      Math.round(num(parts[0], 255)),
      Math.round(num(parts[1], 255)),
      Math.round(num(parts[2], 255)),
      alphaOf(parts[3])
    ];
  }
  const h = parseFloat(parts[0] ?? "0");
  const sat = num(parts[1], 1);
  const lig = num(parts[2], 1);
  const [r, g, b] = hslToRgb(h, sat, lig);
  return [r, g, b, alphaOf(parts[3])];
}
function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}
var hex2 = (n) => Math.round(Math.max(0, Math.min(255, n))).toString(16).padStart(2, "0");
function toHex(r, g, b, a = 255) {
  return a >= 255 ? `#${hex2(r)}${hex2(g)}${hex2(b)}` : `#${hex2(r)}${hex2(g)}${hex2(b)}${hex2(a)}`;
}
function rgbToHsl(r, g, b) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h;
  if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0);
  else if (max === gn) h = (bn - rn) / d + 2;
  else h = (rn - gn) / d + 4;
  return [h * 60, s, l];
}
function hslToRgb(h, s, l) {
  const hh = (h % 360 + 360) % 360 / 360;
  if (s === 0) {
    const v = Math.round(l * 255);
    return [v, v, v];
  }
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const ch = (t2) => {
    let x = t2;
    if (x < 0) x += 1;
    if (x > 1) x -= 1;
    if (x < 1 / 6) return p + (q - p) * 6 * x;
    if (x < 1 / 2) return q;
    if (x < 2 / 3) return p + (q - p) * (2 / 3 - x) * 6;
    return p;
  };
  return [Math.round(ch(hh + 1 / 3) * 255), Math.round(ch(hh) * 255), Math.round(ch(hh - 1 / 3) * 255)];
}
function towardHue(h, target, deg) {
  let d = (target - h + 540) % 360 - 180;
  if (Math.abs(d) < deg) return target;
  d = Math.sign(d) * deg;
  return (h + d + 360) % 360;
}
var shadeCache = /* @__PURE__ */ new Map();
function shade(c, k) {
  if (k === 0) return c;
  const key = `${c}|${k}`;
  const hit = shadeCache.get(key);
  if (hit) return hit;
  const [r, g, b, a] = parseColor(c);
  let [h, s, l] = rgbToHsl(r, g, b);
  const amt = Math.abs(k);
  if (k < 0) {
    h = towardHue(h, 235, amt * 55 * Math.min(1, s * 2 + 0.2));
    s = clamp01(s + amt * 0.12);
  } else {
    h = towardHue(h, 48, amt * 35 * Math.min(1, s * 2 + 0.2));
    s = clamp01(s - amt * 0.05);
  }
  l = clamp01(l + k);
  const [nr, ng, nb] = hslToRgb(h, s, l);
  const out = toHex(nr, ng, nb, a);
  shadeCache.set(key, out);
  return out;
}
function mix(a, b, t2) {
  const ca = parseColor(a);
  const cb = parseColor(b);
  const u = clamp01(t2);
  return toHex(
    ca[0] + (cb[0] - ca[0]) * u,
    ca[1] + (cb[1] - ca[1]) * u,
    ca[2] + (cb[2] - ca[2]) * u,
    ca[3] + (cb[3] - ca[3]) * u
  );
}
function luminance(c) {
  const [r, g, b] = parseColor(c);
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}
var rampCache = /* @__PURE__ */ new Map();
function ramp(base, step = 0.08) {
  const key = `${base}|${step}`;
  let r = rampCache.get(key);
  if (!r) {
    r = {
      hi: shade(base, step * 2),
      lt: shade(base, step),
      base,
      dk: shade(base, -step),
      dd: shade(base, -step * 2)
    };
    rampCache.set(key, r);
  }
  return r;
}
var OUTLINE = "#272b3b";
var outlineCache = /* @__PURE__ */ new Map();
function outlineFor(r, g, b) {
  const key = r << 16 | g << 8 | b;
  let v = outlineCache.get(key);
  if (!v) {
    v = mix(shade(toHex(r, g, b), -0.45), OUTLINE, 0.7);
    outlineCache.set(key, v);
  }
  return v;
}

// client/src/art/core/pixbuf.ts
var PixelBuf = class _PixelBuf {
  constructor(w, h) {
    this.w = w;
    this.h = h;
    this.data = new Uint8ClampedArray(w * h * 4);
  }
  w;
  h;
  data;
  /**
   * Origem de desenho: todas as operações de pintura (set, rect, stamp, draw, shadow...) somam
   * (ox, oy). Operações globais (outline, bounds, crop) usam coordenadas absolutas.
   */
  ox = 0;
  oy = 0;
  inside(x, y) {
    return x >= 0 && y >= 0 && x < this.w && y < this.h;
  }
  alpha(x, y) {
    const xi = x + this.ox;
    const yi = y + this.oy;
    if (!this.inside(xi, yi)) return 0;
    return this.data[(yi * this.w + xi) * 4 + 3];
  }
  /** Pinta um pixel; cores com alfa < 1 são compostas por cima (source-over). */
  set(x, y, c) {
    if (!c) return;
    const xi = Math.floor(x) + this.ox;
    const yi = Math.floor(y) + this.oy;
    if (!this.inside(xi, yi)) return;
    const [r, g, b, a] = parseColor(c);
    this.blend(xi, yi, r, g, b, a);
  }
  /** Escrita rápida de cor opaca já convertida (sem parse nem mistura); respeita a origem. */
  put(x, y, c) {
    const xi = x + this.ox;
    const yi = y + this.oy;
    if (xi < 0 || yi < 0 || xi >= this.w || yi >= this.h) return;
    const i = (yi * this.w + xi) * 4;
    this.data[i] = c[0];
    this.data[i + 1] = c[1];
    this.data[i + 2] = c[2];
    this.data[i + 3] = c[3];
  }
  blend(x, y, r, g, b, a) {
    const i = (y * this.w + x) * 4;
    const d = this.data;
    if (a >= 255) {
      d[i] = r;
      d[i + 1] = g;
      d[i + 2] = b;
      d[i + 3] = 255;
      return;
    }
    if (a <= 0) return;
    const sa = a / 255;
    const da = d[i + 3] / 255;
    const oa = sa + da * (1 - sa);
    d[i] = (r * sa + d[i] * da * (1 - sa)) / oa;
    d[i + 1] = (g * sa + d[i + 1] * da * (1 - sa)) / oa;
    d[i + 2] = (b * sa + d[i + 2] * da * (1 - sa)) / oa;
    d[i + 3] = oa * 255;
  }
  /** Pinta POR BAIXO do que já existe (destination-over) — usado em sombras de contato. */
  under(x, y, c) {
    const xi = Math.floor(x) + this.ox;
    const yi = Math.floor(y) + this.oy;
    if (!this.inside(xi, yi)) return;
    const i = (yi * this.w + xi) * 4;
    const d = this.data;
    const [r, g, b, a] = parseColor(c);
    const da = d[i + 3] / 255;
    if (da >= 1) return;
    const sa = a / 255 * (1 - da);
    const oa = da + sa;
    if (oa <= 0) return;
    d[i] = (d[i] * da + r * sa) / oa;
    d[i + 1] = (d[i + 1] * da + g * sa) / oa;
    d[i + 2] = (d[i + 2] * da + b * sa) / oa;
    d[i + 3] = oa * 255;
  }
  clear(x, y) {
    const xi = x + this.ox;
    const yi = y + this.oy;
    if (!this.inside(xi, yi)) return;
    this.data.fill(0, (yi * this.w + xi) * 4, (yi * this.w + xi) * 4 + 4);
  }
  clearRect(x, y, w, h) {
    for (let yy = y; yy < y + h; yy++) for (let xx = x; xx < x + w; xx++) this.clear(xx, yy);
  }
  rect(x, y, w, h, c) {
    if (!c || w <= 0 || h <= 0) return;
    for (let yy = y; yy < y + h; yy++) for (let xx = x; xx < x + w; xx++) this.set(xx, yy, c);
  }
  /** Linha horizontal inclusiva de x0 a x1. */
  hline(x0, x1, y, c) {
    const a = Math.min(x0, x1);
    const b = Math.max(x0, x1);
    for (let x = a; x <= b; x++) this.set(x, y, c);
  }
  /** Linha vertical inclusiva de y0 a y1. */
  vline(x, y0, y1, c) {
    const a = Math.min(y0, y1);
    const b = Math.max(y0, y1);
    for (let y = a; y <= b; y++) this.set(x, y, c);
  }
  /** Linha de Bresenham (com pincel quadrado opcional de `size` px). */
  line(x0, y0, x1, y1, c, size = 1) {
    let x = Math.round(x0);
    let y = Math.round(y0);
    const xe = Math.round(x1);
    const ye = Math.round(y1);
    const dx = Math.abs(xe - x);
    const dy = -Math.abs(ye - y);
    const sx = x < xe ? 1 : -1;
    const sy = y < ye ? 1 : -1;
    let err = dx + dy;
    for (; ; ) {
      if (size <= 1) this.set(x, y, c);
      else this.rect(x, y, size, size, c);
      if (x === xe && y === ye) break;
      const e2 = 2 * err;
      if (e2 >= dy) {
        err += dy;
        x += sx;
      }
      if (e2 <= dx) {
        err += dx;
        y += sy;
      }
    }
  }
  /** Elipse preenchida com centro (cx, cy) e raios rx, ry (aceita meios pixels). */
  ellipse(cx, cy, rx, ry, c) {
    if (!c) return;
    for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) {
      for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
        const nx = (x + 0.5 - cx) / rx;
        const ny = (y + 0.5 - cy) / ry;
        if (nx * nx + ny * ny <= 1) this.set(x, y, c);
      }
    }
  }
  /** Sombra de contato (elipse) composta por baixo do sprite. */
  shadow(cx, cy, rx, ry, c = "#1c2034", alpha = 0.22) {
    const [r, g, b] = parseColor(c);
    const col = `rgba(${r},${g},${b},${alpha})`;
    const inner = `rgba(${r},${g},${b},${Math.min(1, alpha * 1.35)})`;
    for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) {
      for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
        const nx = (x + 0.5 - cx) / rx;
        const ny = (y + 0.5 - cy) / ry;
        const d = nx * nx + ny * ny;
        if (d <= 1) this.under(x, y, d < 0.45 ? inner : col);
      }
    }
  }
  /**
   * Carimba um template ASCII: cada caractere é procurado na paleta; '.' e ' ' (ou ausentes) são
   * ignorados. `flip` espelha horizontalmente dentro da largura do template.
   */
  stamp(rows, x, y, pal, flip = false) {
    for (let r = 0; r < rows.length; r++) {
      const row = rows[r];
      for (let i = 0; i < row.length; i++) {
        const ch = row[i];
        if (ch === "." || ch === " ") continue;
        const col = pal[ch];
        if (!col) continue;
        const cx = flip ? row.length - 1 - i : i;
        this.set(x + cx, y + r, col);
      }
    }
  }
  /** Copia outro buffer por cima deste (com alfa), opcionalmente espelhado. */
  draw(src, dx, dy, flip = false) {
    for (let y = 0; y < src.h; y++) {
      for (let x = 0; x < src.w; x++) {
        const i = (y * src.w + x) * 4;
        const a = src.data[i + 3];
        if (!a) continue;
        const tx = dx + this.ox + (flip ? src.w - 1 - x : x);
        const ty = dy + this.oy + y;
        if (!this.inside(tx, ty)) continue;
        this.blend(tx, ty, src.data[i], src.data[i + 1], src.data[i + 2], a);
      }
    }
  }
  flipped() {
    const out = new _PixelBuf(this.w, this.h);
    out.draw(this, 0, 0, true);
    return out;
  }
  /** Recorta uma região em um novo buffer. */
  crop(x, y, w, h) {
    const out = new _PixelBuf(w, h);
    for (let yy = 0; yy < h; yy++) {
      for (let xx = 0; xx < w; xx++) {
        if (!this.inside(x + xx, y + yy)) continue;
        const si = ((y + yy) * this.w + (x + xx)) * 4;
        const di = (yy * w + xx) * 4;
        out.data[di] = this.data[si];
        out.data[di + 1] = this.data[si + 1];
        out.data[di + 2] = this.data[si + 2];
        out.data[di + 3] = this.data[si + 3];
      }
    }
    return out;
  }
  /**
   * Contorno automático de 1px (vizinhança 4) ao redor dos pixels opacos: usa uma versão escura da
   * cor vizinha mais escura, puxada para o cinza-azulado padrão (nunca preto puro).
   * `only` restringe a uma região (x, y, w, h).
   */
  outline(only) {
    const { w, h } = this;
    const src = this.data.slice();
    const x0 = only ? Math.max(0, only.x) : 0;
    const y0 = only ? Math.max(0, only.y) : 0;
    const x1 = only ? Math.min(w, only.x + only.w) : w;
    const y1 = only ? Math.min(h, only.y + only.h) : h;
    const opaque = (x, y) => x >= 0 && y >= 0 && x < w && y < h && src[(y * w + x) * 4 + 3] >= 160;
    for (let y = y0; y < y1; y++) {
      for (let x = x0; x < x1; x++) {
        const i = (y * w + x) * 4;
        if (src[i + 3] >= 160) continue;
        let best = -1;
        let bestLum = 1e9;
        const tryN = (nx, ny) => {
          if (!opaque(nx, ny)) return;
          const j = (ny * w + nx) * 4;
          const lum = src[j] * 0.3 + src[j + 1] * 0.59 + src[j + 2] * 0.11;
          if (lum < bestLum) {
            bestLum = lum;
            best = j;
          }
        };
        tryN(x, y - 1);
        tryN(x - 1, y);
        tryN(x + 1, y);
        tryN(x, y + 1);
        if (best < 0) continue;
        const [r, g, b] = parseColor(outlineFor(src[best], src[best + 1], src[best + 2]));
        this.data[i] = r;
        this.data[i + 1] = g;
        this.data[i + 2] = b;
        this.data[i + 3] = 255;
      }
    }
  }
  /** Caixa delimitadora dos pixels visíveis, ou null se vazio. */
  bounds() {
    let minX = this.w;
    let minY = this.h;
    let maxX = -1;
    let maxY = -1;
    for (let y = 0; y < this.h; y++) {
      for (let x = 0; x < this.w; x++) {
        if (this.data[(y * this.w + x) * 4 + 3] === 0) continue;
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
    return maxX < 0 ? null : { x: minX, y: minY, w: maxX - minX + 1, h: maxY - minY + 1 };
  }
  /** Quantidade de pixels visíveis (alfa > 0). */
  countOpaque() {
    let n = 0;
    for (let i = 3; i < this.data.length; i += 4) if (this.data[i]) n++;
    return n;
  }
};

// client/src/art/character/hair.ts
var t = (x, y, rows) => ({ x, y, rows });
var HEAD_BASE = {
  down: t(0, 4, [
    "...ssssssss...",
    "..ssssssssss..",
    ".sssssssssssS.",
    ".sssssssssssS.",
    ".sssssssssssS.",
    ".sssssssssssS.",
    "ssssessssessSs",
    "SsssEssssEssSS",
    ".ssbssssssbsS.",
    "..ssssmmsssS..",
    "...sssssssS..."
  ]),
  up: t(0, 4, [
    "...ssssssss...",
    "..ssssssssss..",
    ".sssssssssssS.",
    ".sssssssssssS.",
    ".sssssssssssS.",
    ".sssssssssssS.",
    "ssssssssssssSs",
    "SssssssssssSSS",
    ".sssssssssssS.",
    "..ssssssssSS..",
    "...sssssssS..."
  ]),
  side: t(0, 4, [
    "...ssssssss...",
    "..ssssssssss..",
    ".sssssssssssS.",
    ".sssssssssssS.",
    ".sssssssssssS.",
    ".sssssssssssS.",
    ".sseSssssrsSS.",
    "sssEsssssrsSS.",
    ".sssbsssssSS..",
    ".smssssssSS...",
    "..sssssssS...."
  ])
};
var HAIR = {
  short: {
    down: {
      front: t(0, 2, [
        "....oooooo....",
        "..ooohhhhooo..",
        ".oohhHHhhoood.",
        "oohhhhhhoooodd",
        "ohhooooooooddd",
        "oooooooo...odd",
        "ood.d.......dd",
        "od..........dd"
      ])
    },
    up: {
      front: t(0, 2, [
        "....oooooo....",
        "..ooohhhhooo..",
        ".oohhHHhhoood.",
        "oohhhhhhoooodd",
        "ohhooooooooddd",
        "oooooooooooodd",
        "oooooooooooodd",
        "oooooooooooddd",
        ".oooooooooodd.",
        ".dooooooooodd.",
        "..ddoooooddd..",
        "....dddddd...."
      ])
    },
    side: {
      front: t(0, 2, [
        "....oooooo....",
        "..oohhhhhooo..",
        ".ohhHHhhhoood.",
        "oohhhhhhoooodd",
        "oooooohooooodd",
        ".o.o.ooooooodd",
        ".......oooodd.",
        ".......ooooddd",
        ".......d.oodd.",
        ".........oddd.",
        "..........dd.."
      ])
    }
  },
  buzz: {
    down: {
      front: t(0, 3, [
        "...oooooooo...",
        "..ohhhhooood..",
        ".ohhooooooood.",
        ".oooooooooood.",
        ".od........do.",
        ".d..........d."
      ])
    },
    up: {
      front: t(0, 3, [
        "...oooooooo...",
        "..ohhhhooood..",
        ".ohhooooooood.",
        ".oooooooooood.",
        ".oooooooooood.",
        ".oooooooooodd.",
        ".oooooooooodd.",
        ".dooooooooodd.",
        "..dooooooodd..",
        "...dddddddd..."
      ])
    },
    side: {
      front: t(0, 3, [
        "...oooooooo...",
        "..ohhhhooood..",
        ".ohhooooooood.",
        ".oooooooooood.",
        "....oooooood..",
        ".......ooood..",
        ".......d.ood..",
        ".........od...",
        ".........dd..."
      ])
    }
  },
  spiky: {
    down: {
      front: t(0, 0, [
        "...o...o..o...",
        "..oo..oho.oo..",
        ".ooohhhhhoood.",
        ".ohhHHhhooood.",
        "oohhhhhooooodd",
        "ohhooooooooodd",
        "oooo.ooo.oo.dd",
        "oo.o..o.....dd",
        "od..........dd",
        ".d..........d."
      ])
    },
    up: {
      front: t(0, 0, [
        "...o...o..o...",
        "..oo..oho.oo..",
        ".ooohhhhhoood.",
        ".ohhHHhhooood.",
        "oohhhhhooooodd",
        "ohhooooooooodd",
        "oooooooooooodd",
        "oooooooooooodd",
        "oooooooooooddd",
        ".oooooooooodd.",
        ".dooooooooodd.",
        "..ddoooooddd..",
        "....dddddd...."
      ])
    },
    side: {
      front: t(0, 0, [
        ".......o...o..",
        "....oo.oo.oo..",
        "..ooohhhhooo..",
        ".ohhHHhhhoood.",
        "oohhhhhhoooodd",
        "oooooohooooodd",
        "oo.o.ooooooodd",
        ".......oooodd.",
        ".......ooooddd",
        ".......d.oodd.",
        ".........oddd.",
        "..........dd.."
      ])
    }
  },
  side_part: {
    down: {
      front: t(0, 2, [
        "....oooooo....",
        "..ooDhhhhooo..",
        ".ooDhHHhhhood.",
        "oooDhhhhhhoodd",
        "ooo.oooooooddd",
        "oo....oooooodd",
        "od.......oo.dd",
        "od..........dd"
      ])
    },
    up: {
      front: t(0, 2, [
        "....oooooo....",
        "..ooDhhhhooo..",
        ".ooDhHHhhhood.",
        "oooDhhhhhhoodd",
        "oooDoooooooddd",
        "oooooooooooodd",
        "oooooooooooodd",
        "oooooooooooddd",
        ".oooooooooodd.",
        ".dooooooooodd.",
        "..ddoooooddd..",
        "....dddddd...."
      ])
    },
    side: {
      front: t(0, 2, [
        "....oooooo....",
        "..oohhhhhooo..",
        ".ohhHHhhhoood.",
        "oohhhhhhoooodd",
        "ohhhooooooodd.",
        "oo.ooooooooodd",
        "o......oooodd.",
        ".......ooooddd",
        ".......d.oodd.",
        ".........oddd.",
        "..........dd.."
      ])
    }
  },
  curly: {
    down: {
      front: t(0, 1, [
        "....ohoooo....",
        "..ohoHohooho..",
        ".oHohhohohood.",
        "ohohoohooohodd",
        "oohoohoooohodd",
        "ohoodoohodoodd",
        "oodo.o..o.oodd",
        "odo........odd",
        "do..........dd"
      ])
    },
    up: {
      front: t(0, 1, [
        "....ohoooo....",
        "..ohoHohooho..",
        ".oHohhohohood.",
        "ohohoohooohodd",
        "oohoohoooohodd",
        "ohoodoohodoodd",
        "oodoohoodoohdd",
        "odohoodohoodod",
        "ooodohooododdd",
        ".ohoodohoodod.",
        ".dodoohodoodd.",
        "..ddodooddd...",
        "....dddddd...."
      ])
    },
    side: {
      front: t(0, 1, [
        "....ohoooo....",
        "..ohoHohooho..",
        ".oHohhohohood.",
        "ohohoohooohodd",
        "oohoohoooohodd",
        "odo.dooohodood",
        ".o.o..oodoohdd",
        ".......ohooddd",
        ".......doodod.",
        "........d.odd.",
        ".........oddd.",
        "..........dd.."
      ])
    }
  },
  afro: {
    down: {
      front: t(-1, 0, [
        "....oohhhooo....",
        "..oohhHHhhoooo..",
        ".oohhHHhhhooooo.",
        "oohhhhhhoooooodd",
        "ohhhhooooooooodd",
        "ohhooooooooooodd",
        "oooooooooooooodd",
        "oooo........oodd",
        "ooo..........odd",
        "ood..........ddd",
        "od............dd",
        ".d............d."
      ])
    },
    up: {
      front: t(-1, 0, [
        "....oohhhooo....",
        "..oohhHHhhoooo..",
        ".oohhHHhhhooooo.",
        "oohhhhhhoooooodd",
        "ohhhhooooooooodd",
        "ohhooooooooooodd",
        "oooooooooooooodd",
        "oooooooooooooodd",
        "oooooooooooooddd",
        "oooooooooooooddd",
        ".oooooooooooodd.",
        ".ddooooooooddd..",
        "...ddddddddd...."
      ])
    },
    side: {
      front: t(-1, 0, [
        "....oohhhooo....",
        "..oohhHHhhoooo..",
        ".oohhHHhhhooooo.",
        "oohhhhhhoooooodd",
        "ohhhoooooooooodd",
        "ohhooooooooooodd",
        "oooooooooooooodd",
        "oo...ooooooooodd",
        "........oooooddd",
        "........d.oooddd",
        "..........oooddd",
        "..........oddd..",
        "...........dd..."
      ])
    }
  },
  bob: {
    down: {
      front: t(0, 2, [
        "....oooooo....",
        "..oohhhhhooo..",
        ".ohhHHhhhoood.",
        "ohhhhhhhoooodd",
        "ohhooooooooodd",
        "oooooooooooodd",
        "ooo........odd",
        "ood........odd",
        "od..........dd",
        "od..........dd",
        "od..........dd",
        "odd........ddd",
        ".dd........dd."
      ])
    },
    up: {
      front: t(0, 2, [
        "....oooooo....",
        "..oohhhhhooo..",
        ".ohhHHhhhoood.",
        "ohhhhhhhoooodd",
        "ohhooooooooodd",
        "oooooooooooodd",
        "oooooooooooodd",
        "oooooooooooodd",
        "oooooooooooddd",
        "oooooooooooddd",
        "oooooooooooddd",
        "odoooooooodddd",
        ".dddddddddddd."
      ])
    },
    side: {
      front: t(0, 2, [
        "....oooooo....",
        "..oohhhhhooo..",
        ".ohhHHhhhoood.",
        "oohhhhhhoooodd",
        "ohhooooooooood",
        "ooooooooooood.",
        "oo....oooooodd",
        "o.....oooooddd",
        "......ohoooddd",
        "......oooooddd",
        "......ooooodd.",
        "......dddoddd.",
        ".......ddddd.."
      ])
    }
  },
  long: {
    down: {
      front: t(0, 2, [
        "....oooooo....",
        "..oohhhhhooo..",
        ".ohhHhDhhHood.",
        "ohhhhDDohhoodd",
        "ohhoo....ooodd",
        "oho........odd",
        "oho........odd",
        "oo..........dd",
        "oo..........dd",
        "oh..........dd",
        "oo..........dd",
        "oo..........dd",
        "oho........odd",
        "ooo........odd",
        "odd........ddd",
        ".dd........dd."
      ]),
      back: t(-1, 8, [
        "oooooooooooooodd",
        "oooooooooooooodd",
        "oooooooooooooodd",
        "oooooooooooooodd",
        "oooooooooooooodd",
        "oooooooooooooodd",
        "oooooooooooooodd",
        "oooooooooooooodd",
        "dooooooooooooddd",
        "dddoooooooooddd.",
        ".dddddddddddd..."
      ])
    },
    up: {
      front: t(0, 2, [
        "....oooooo....",
        "..oohhhhhooo..",
        ".ohhHHhhhoood.",
        "ohhhhhhhoooodd",
        "ohhooooooooodd",
        "oooooooooooodd",
        "ohoooooooooodd",
        "ohoooooooooodd",
        "oooooooooooddd",
        "oooooooooooddd",
        "ooohoooooooddd",
        "oooooooooooddd",
        "ooohooooooodd.",
        "oooooooooooddd",
        "odoooooooooddd",
        "oddooooooodddd",
        ".dddoooooddd..",
        "...dddddddd..."
      ])
    },
    side: {
      front: t(0, 2, [
        "....oooooo....",
        "..oohhhhhooo..",
        ".ohhHHhhhoood.",
        "oohhhhhhoooodd",
        "ohhooooooooodd",
        "ooooooooooood.",
        "oo....oooooodd",
        "o.....ooooodd.",
        "......ohooodd.",
        "......oooooddd",
        "......ooohoddd",
        ".......oooodd.",
        ".......ooooddd",
        ".......ohooodd",
        ".......oooodd.",
        ".......ooood..",
        "........dddd.."
      ])
    }
  },
  ponytail: {
    down: {
      front: t(0, 2, [
        "....oooooo....",
        "..oohhhhhooo..",
        ".ohhHHhhhoood.",
        "ohhhhhhhoooodd",
        "ohoooooooooodd",
        "oo..........dd",
        "od..........dd",
        ".d...........d"
      ]),
      back: t(12, 4, [
        ".aa",
        "ohd",
        "ohd",
        "ood",
        "ohd",
        ".od",
        ".od",
        ".od",
        ".dd",
        "..d"
      ])
    },
    up: {
      front: t(0, 2, [
        "....oooooo....",
        "..oohhhhhooo..",
        ".ohhHHhhhoood.",
        "ohhhhhhhoooodd",
        "ohoooohooooddd",
        "ooooodaadooodd",
        "oooooohhoooodd",
        "ooooohoodooood",
        ".ooooohoddood.",
        ".dooooohodood.",
        "..ddooohodod..",
        "....ddohoddd..",
        "......ohod....",
        "......ohdd....",
        "......ood.....",
        ".......dd....."
      ])
    },
    side: {
      front: t(0, 2, [
        "....oooooo.....",
        "..oohhhhhoooo..",
        ".ohhHHhhhooaad.",
        "oohhhhhhoooohd.",
        "ohoooooooooohd.",
        "oo.ooooooooohd.",
        ".......ooood.od",
        ".......oood..od",
        ".......d.od..od",
        ".........dd..dd",
        "..............d"
      ])
    }
  },
  bun: {
    down: {
      front: t(0, 0, [
        ".....oooo.....",
        "....ohHhod....",
        "...ooddddoo...",
        "..oohhhhhooo..",
        ".ohhHHhhhoood.",
        "ohhhhhhhoooodd",
        "ohoooooooooodd",
        "oo..........dd",
        "od..........dd",
        ".d..........d."
      ])
    },
    up: {
      front: t(0, 0, [
        ".....oooo.....",
        "....ohHhod....",
        "...ooddddoo...",
        "..oohhhhhooo..",
        ".ohhHHhhhoood.",
        "ohhhhhhhoooodd",
        "ohoooooooooodd",
        "oooooooooooodd",
        "oooooooooooodd",
        "oooooooooooddd",
        ".oooooooooodd.",
        ".dooooooooodd.",
        "..ddoooooddd..",
        "....dddddd...."
      ])
    },
    side: {
      front: t(0, 0, [
        ".........ooo..",
        "........ohHod.",
        "....ooooodddd.",
        "..oohhhhhooo..",
        ".ohhHHhhhoood.",
        "oohhhhhhoooodd",
        "ohoooooooooodd",
        "oo.ooooooooodd",
        ".......oooodd.",
        ".......ooooddd",
        ".......d.oodd.",
        ".........oddd.",
        "..........dd.."
      ])
    }
  },
  pigtails: {
    down: {
      front: t(0, 2, [
        "....oooooo....",
        "..oohhDhhooo..",
        ".ohhHhDhHhood.",
        "ohhhhhDhhhoodd",
        "ohhooooooooodd",
        "ooo.o....o.odd",
        "od..........dd",
        "od..........dd"
      ]),
      back: t(-2, 8, [
        ".a..............a.",
        "oho............ohd",
        "ohd............ohd",
        "ohd............odd",
        "ood............odd",
        ".od............dd.",
        ".d..............d."
      ])
    },
    up: {
      front: t(-2, 2, [
        "......oooooo......",
        "....oohhDhhooo....",
        "...ohhHhDhHhood...",
        "..ohhhhhDhhhoodd..",
        "..ohhoooDooooodd..",
        "..ooooooDoooooddd.",
        "..ooooooDoooooodd.",
        ".aooooooDooooodda.",
        "ohooooooDoooooodhd",
        "ohd.ooooDooooo.ohd",
        "ohd..ddoDoodd..odd",
        "ood....dddd....odd",
        ".od............dd.",
        ".d..............d."
      ])
    },
    side: {
      front: t(0, 2, [
        "....oooooo....",
        "..oohhhhhooo..",
        ".ohhHHhhhoood.",
        "oohhhhhhoooodd",
        "ohhooooooooodd",
        "oo.o.ooooooodd",
        ".......oooodd.",
        ".......oooaad.",
        ".......d.oohd.",
        ".........ohdd.",
        ".........ohd..",
        ".........ood..",
        ".........odd..",
        "..........d..."
      ])
    }
  },
  mohawk: {
    down: {
      front: t(0, 0, [
        "......oo......",
        ".....ohoo.....",
        ".....hHod.....",
        "...zzhhodzz...",
        "..zzzohodzzz..",
        ".zzzzoooodzzz.",
        ".zzzzoood.zzz.",
        ".z..........z."
      ])
    },
    up: {
      front: t(0, 0, [
        "......oo......",
        ".....ohoo.....",
        ".....hHod.....",
        "...zzhhodzz...",
        "..zzzohodzzz..",
        ".zzzzoooodzzz.",
        ".zzzzoooodzzz.",
        ".zzzzoooodzzz.",
        ".zzzzoooodzzz.",
        ".zzzzzoodzzzz.",
        ".zzzzzoodzzzz.",
        "..zzzzoddzzz..",
        "....zzddzz...."
      ])
    },
    side: {
      front: t(0, 0, [
        "...ooo.o......",
        "..oohhoooo.o..",
        "..ohHHhhoooo..",
        "..zzzzzzzzodd.",
        ".zzzzzzzzzzzz.",
        ".zzzzzzzzzzzz.",
        ".......zzzzzz.",
        "........zzzzz.",
        ".......z.zzzz.",
        ".........zzz.."
      ])
    }
  },
  bald: {
    down: {
      front: t(0, 4, [
        "..............",
        "....kk........",
        "...k..........",
        "..............",
        "zz..........zz",
        "zz..........zz"
      ])
    },
    up: {
      front: t(0, 4, [
        "..............",
        "....kk........",
        "...k..........",
        "..............",
        ".zzzzzzzzzzzz.",
        "zzzzzzzzzzzzzz",
        ".zzzzzzzzzzzz.",
        "..zzzzzzzzzz.."
      ])
    },
    side: {
      front: t(0, 4, [
        "..............",
        "....kk........",
        "...k..........",
        "..............",
        ".......zzzzzz.",
        ".......z.zzzz.",
        ".........zzz.."
      ])
    }
  },
  wavy: {
    down: {
      front: t(0, 2, [
        "....oooooo....",
        "..oohhhhhooo..",
        ".ohhHHhhhoood.",
        "ohhhhhhhoooodd",
        "ohhooooooooddd",
        "oooooo....oodd",
        "ohd.......oodd",
        "oo........ohdd",
        "ho..........dh",
        "oh..........od",
        "oo..........hd",
        "ho..........do",
        "dho........ohd",
        ".dd........dd."
      ]),
      back: t(-1, 9, [
        "oooooooooooooodd",
        "hoooooooooooooho",
        "oooooooooooooodd",
        "ohooooooooooodhd",
        "oooooooooooooodd",
        "dhooooooooooohdd",
        ".ddoooooooooddd."
      ])
    },
    up: {
      front: t(0, 2, [
        "....oooooo....",
        "..oohhhhhooo..",
        ".ohhHHhhhoood.",
        "ohhhhhhhoooodd",
        "ohhooooooooddd",
        "oooooooooooodd",
        "ohoooohooooodd",
        "oohooooohooodd",
        "ooohoooooohodd",
        "oohooooohooodd",
        "ohoooohooooddd",
        "oohoooooohoddd",
        "ooohoooohooddd",
        "dohooohooohodd",
        ".ddohooohoddd.",
        "...dddddddd..."
      ])
    },
    side: {
      front: t(0, 2, [
        "....oooooo....",
        "..oohhhhhooo..",
        ".ohhHHhhhoood.",
        "oohhhhhhoooodd",
        "ohhooooooooodd",
        "oooooo.oooood.",
        "oo....oooooodd",
        "......ohoooodd",
        "......oohoohd.",
        "......ohooohdd",
        ".......oohoodd",
        ".......ohoohd.",
        ".......dohodd.",
        "........ddd..."
      ])
    }
  }
};
var TEXTURED = /* @__PURE__ */ new Set(["curly", "afro"]);

// client/src/art/character/render.ts
var CHAR_W = 24;
var CHAR_H = 34;
var CHAR_AX = 12;
var CHAR_AY = 31;
var HX = 5;
var HY = 3;
var SEAT_DROP = 4;
var POSE_FRAMES = {
  stand: 2,
  walk: 4,
  run: 4,
  sit: 2,
  type: 4,
  sleep: 2,
  drink: 2,
  use: 2,
  raise_hand: 2,
  talk: 2,
  stretch: 2,
  read: 2,
  play: 2,
  wait: 2,
  cheer: 2,
  laugh: 2,
  game: 2,
  rps: 2,
  groom: 2,
  sulk: 2
};
var POSE_DURATION = {
  stand: 650,
  walk: 140,
  run: 95,
  sit: 800,
  type: 120,
  sleep: 1e3,
  drink: 700,
  use: 380,
  raise_hand: 320,
  talk: 280,
  stretch: 800,
  read: 1100,
  play: 200,
  wait: 480,
  cheer: 260,
  laugh: 190,
  game: 150,
  rps: 300,
  groom: 420,
  sulk: 1300
};
var SEATED_ONLY = /* @__PURE__ */ new Set(["sit", "type", "sleep", "wait"]);
var NEVER_SEATED = /* @__PURE__ */ new Set(["walk", "run", "stretch", "play", "groom"]);
var OWN_HANDS = /* @__PURE__ */ new Set(["play", "drink", "raise_hand", "stretch", "cheer", "laugh", "game", "rps", "groom", "sulk"]);
var GESTURES = /* @__PURE__ */ new Set(["rock", "paper", "scissors"]);
function isSeated(pose, seated) {
  return SEATED_ONLY.has(pose) || !!seated && !NEVER_SEATED.has(pose);
}
var palCache = /* @__PURE__ */ new Map();
function paletteOf(a) {
  let p = palCache.get(a);
  if (p) return p;
  const skin = ramp(a.skin, 0.07);
  const dark = luminance(a.skin) < 0.38;
  p = {
    skin,
    hair: ramp(a.hair, 0.09),
    top: ramp(a.top, 0.08),
    acc: ramp(a.topAccent, 0.08),
    bottom: ramp(a.bottom, 0.07),
    shoes: ramp(a.shoes, 0.08),
    item: ramp(a.accessoryColor, 0.1),
    eyeTop: dark ? "#ece8f2" : "#1d1826",
    eyeBot: dark ? mix(a.eyes, "#0c0910", 0.55) : mix(a.eyes, "#1d1826", 0.25),
    blush: mix(a.skin, "#ff7a7a", 0.32),
    mouth: shade(a.skin, -0.2),
    mouthOpen: "#7a2e35",
    shaved: mix(a.skin, a.hair, 0.42),
    stubble: mix(a.skin, a.hair, 0.3)
  };
  if (palCache.size > 4096) palCache.clear();
  palCache.set(a, p);
  return p;
}
var DOWN_A = { pts: [[6, 18], [6, 22]] };
var DOWN_B = { pts: [[16, 18], [16, 22]] };
function arm(...pts) {
  return { pts };
}
var TWO_HANDED = /* @__PURE__ */ new Set(["box", "laptop", "papers", "book"]);
function makeRig(req, view) {
  const pose = req.pose;
  const n = POSE_FRAMES[pose];
  const f = (Math.floor(req.frame) % n + n) % n;
  const seated = isSeated(pose, req.seated);
  const held = req.held ?? "none";
  const rig = {
    view,
    seated,
    ub: seated ? SEAT_DROP : 0,
    hd: 0,
    lean: 0,
    legA: { dx: 0, dy: 0 },
    legB: { dx: 0, dy: 0 },
    armA: view === "side" ? arm([12, 18], [12, 22]) : DOWN_A,
    armB: view === "side" ? arm([10, 18], [10, 22]) : DOWN_B,
    eyes: "open",
    mouth: "none",
    held,
    itemBehind: view === "up",
    twoHands: false,
    itemAt: null,
    toeTap: false,
    tapAt: null,
    kernelAt: null,
    crossFront: null
  };
  const side = view === "side";
  switch (pose) {
    case "stand":
    case "sit":
      if (f === 1) rig.hd = 1;
      break;
    case "walk":
    case "run": {
      const run = pose === "run";
      const amp = run ? 2 : 1;
      if (f === 1 || f === 3) rig.ub -= 1;
      if (side) {
        const sw = [amp + 2, 0, -(amp + 2), 0][f];
        rig.legB = { dx: -sw, dy: f === 3 ? -2 : 0 };
        rig.legA = { dx: sw, dy: f === 1 ? -2 : 0 };
        const hs = [-2 - (run ? 1 : 0), 0, 2 + (run ? 1 : 0), 0][f];
        rig.armB = arm([10, 18], [10 + hs, run ? 21 : 22]);
        rig.armA = arm([12, 18], [12 - hs, run ? 21 : 22]);
        if (run) rig.lean = -1;
      } else {
        rig.legA.dy = [1, 0, 0, -amp][f];
        rig.legB.dy = [0, -amp, 1, 0][f];
        const sA = [-1, 0, 1, 0][f] * (run ? 2 : 1);
        rig.armA = arm([6, 18], [6 - (run ? 1 : 0), 22 + sA]);
        rig.armB = arm([16, 18], [16 + (run ? 1 : 0), 22 - sA]);
      }
      break;
    }
    case "type": {
      const up = f % 2 === 0;
      if (view === "up") {
        rig.armA = arm([7, 19], [5, 21], [6, 18 + (up ? -1 : 0)]);
        rig.armB = arm([15, 19], [17, 21], [16, 18 + (up ? 0 : -1)]);
      } else if (view === "down") {
        rig.armA = arm([6, 18], [6, 21], [8, 22 + (up ? 0 : 1)]);
        rig.armB = arm([16, 18], [16, 21], [14, 22 + (up ? 1 : 0)]);
      } else {
        rig.armB = arm([10, 18], [9, 21], [6, 21 + (up ? 0 : -1)]);
        rig.armA = arm([12, 18], [11, 21], [7, 21 + (up ? -1 : 0)]);
      }
      break;
    }
    case "sleep":
      rig.hd = f === 0 ? 2 : 3;
      rig.eyes = "closed";
      if (view === "down") {
        rig.armA = arm([6, 18], [7, 21], [9, 22]);
        rig.armB = arm([16, 18], [15, 21], [13, 22]);
      }
      break;
    case "raise_hand": {
      const wave = f === 1 ? 1 : 0;
      if (side) {
        rig.armB = arm([10, 18], [4, 14], [3 - wave, 6]);
      } else {
        rig.armB = arm([16, 18], [19, 14], [19 + wave, 7 + wave]);
      }
      rig.mouth = view === "down" && f === 0 ? "open" : "none";
      break;
    }
    case "talk":
      rig.mouth = f === 0 ? "open" : "none";
      if (side) {
        rig.armB = arm([10, 18], [9, 21], f === 0 ? [6, 19] : [7, 21]);
      } else if (f === 0) {
        rig.armB = arm([16, 18], [17, 21], [18, 19]);
      } else {
        rig.armA = arm([6, 18], [5, 21], [4, 19]);
      }
      break;
    case "stretch":
      rig.eyes = "closed";
      rig.mouth = view === "down" ? "open" : "none";
      if (f === 1) rig.ub -= 1;
      if (side) {
        rig.armB = arm([10, 18], [5, 13], [5, f === 0 ? 4 : 3]);
        rig.armA = arm([12, 18], [17, 12], [16, f === 0 ? 4 : 3]);
      } else {
        rig.armA = arm([6, 18], [4, 13], f === 0 ? [5, 5] : [4, 4]);
        rig.armB = arm([16, 18], [18, 13], f === 0 ? [17, 5] : [18, 4]);
      }
      break;
    case "read": {
      rig.held = held === "none" ? "book" : held;
      if (f === 1) rig.hd = 1;
      break;
    }
    case "play":
      rig.held = "paddle";
      if (side) {
        rig.armB = f === 0 ? arm([10, 18], [13, 20], [15, 18]) : arm([10, 18], [8, 19], [5, 18]);
      } else {
        rig.armB = f === 0 ? arm([16, 18], [18, 20], [19, 18]) : arm([16, 18], [18, 17], [19, 14]);
      }
      break;
    case "use": {
      const p = f === 1 ? 1 : 0;
      if (view === "up") rig.armB = arm([16, 18], [17, 15], [16, 12 - p]);
      else if (view === "down") rig.armB = arm([16, 18], [16, 21], [14, 23 + p]);
      else rig.armB = arm([10, 18], [8, 20], [5 - p, 20]);
      break;
    }
    case "wait":
      waitRig(rig, view, f, held);
      break;
    case "drink": {
      if (held === "none") rig.held = "coffee";
      const up = f === 1;
      if (side) rig.armB = up ? arm([10, 18], [8, 19], [6, 15]) : arm([10, 18], [10, 21], [8, 21]);
      else if (view === "down") rig.armB = up ? arm([16, 18], [16, 19], [13, 15]) : arm([16, 18], [17, 21], [16, 21]);
      else rig.armB = up ? arm([16, 18], [18, 17], [16, 14]) : arm([16, 18], [17, 21], [16, 21]);
      break;
    }
    case "cheer":
      cheerRig(rig, view, f);
      break;
    case "laugh":
      laughRig(rig, view, f);
      break;
    case "game":
      gameRig(rig, view, f);
      break;
    case "rps":
      rpsRig(rig, view, f, held);
      break;
    case "groom":
      groomRig(rig, view, f, held);
      break;
    case "sulk":
      sulkRig(rig, view, f);
      break;
  }
  const h = rig.held;
  if (h !== "none" && !rig.itemAt && !OWN_HANDS.has(pose)) {
    if (TWO_HANDED.has(h) || pose === "read") {
      rig.twoHands = true;
      if (side) {
        rig.armB = arm([10, 18], [10, 21], [7, 21]);
        rig.armA = arm([12, 18], [12, 21], [8, 20]);
      } else {
        rig.armA = arm([6, 18], [6, 20], [8, 21]);
        rig.armB = arm([16, 18], [16, 20], [14, 21]);
      }
    } else if (pose !== "type" && pose !== "use" && pose !== "sleep" && pose !== "talk") {
      if (side) rig.armB = arm([10, 18], [10, 21], [8, 21]);
      else rig.armB = arm([16, 18], [17, 21], [16, 21]);
    }
  }
  if (h === "paddle" && pose !== "play") rig.held = pose === "stand" || pose === "walk" || pose === "run" ? "paddle" : "none";
  return rig;
}
function waitRig(rig, view, f, held) {
  if (view === "down") rig.ub -= 1;
  else if (view === "up") rig.ub += 1;
  else rig.lean = 1;
  const eat = f === 1;
  if (held === "popcorn") {
    rig.itemBehind = false;
    if (view === "down") {
      rig.itemAt = [9, 17];
      rig.armA = arm([6, 18], [6, 21], [9, 21]);
      rig.armB = eat ? arm([16, 18], [17, 19], [11, 15]) : arm([16, 18], [16, 20], [15, 20]);
      rig.mouth = eat ? "none" : "open";
      if (eat) rig.kernelAt = [11, 14];
    } else if (view === "up") {
      rig.itemAt = [0, 18];
      rig.armB = arm([16, 18], [16, 22]);
      rig.armA = eat ? arm([6, 18], [3, 16], [6, 13]) : arm([6, 18], [4, 20], [3, 18]);
    } else {
      rig.itemAt = [3, 18];
      rig.armA = arm([12, 18], [12, 21], [8, 22]);
      rig.armB = eat ? arm([10, 18], [9, 21], [5, 16]) : arm([10, 18], [10, 21], [6, 19]);
      rig.mouth = eat ? "none" : "open";
      if (eat) rig.kernelAt = [5, 15];
    }
    return;
  }
  if (held !== "none") return;
  const lifted = f === 1;
  rig.eyes = "half";
  rig.toeTap = lifted;
  const tap = lifted ? -1 : 0;
  if (view === "down") {
    rig.crossFront = lifted ? 1 : 0;
  } else if (view === "up") {
    rig.armA = arm([6, 18], [4, 20], [6, 22]);
    rig.armB = arm([16, 18], [18, 20], [16, 22]);
    rig.tapAt = [3, 19 + tap];
  } else {
    rig.armA = arm([12, 18], [12, 21], [9, 21]);
    rig.armB = arm([10, 18], [10, 21], [7, 20 + tap]);
  }
}
function cheerRig(rig, view, f) {
  const jump = f === 1;
  rig.mouth = "open";
  if (jump) rig.eyes = "happy";
  if (jump) {
    if (rig.seated) rig.ub -= 1;
    else {
      rig.ub -= 2;
      rig.legA = { dx: 0, dy: -2 };
      rig.legB = { dx: 0, dy: -2 };
    }
  }
  if (view === "side") {
    rig.armB = jump ? arm([10, 18], [5, 13], [3, 3]) : arm([10, 18], [6, 13], [4, 4]);
    rig.armA = jump ? arm([12, 18], [17, 12], [18, 2]) : arm([12, 18], [16, 12], [17, 3]);
    return;
  }
  rig.armA = jump ? arm([6, 18], [3, 12], [2, 3]) : arm([6, 18], [4, 12], [3, 4]);
  rig.armB = jump ? arm([16, 18], [19, 12], [20, 3]) : arm([16, 18], [18, 12], [19, 4]);
}
function laughRig(rig, view, f) {
  rig.eyes = "happy";
  rig.mouth = f === 0 ? "wide" : "open";
  if (f === 0) rig.ub -= 1;
  if (view === "side") {
    rig.lean = f === 0 ? 1 : -1;
    rig.armB = arm([10, 18], [10, 21], [7, 22]);
    rig.armA = f === 0 ? arm([12, 18], [12, 22]) : arm([12, 18], [11, 21], [9, 23]);
    return;
  }
  if (view === "up") {
    rig.armA = arm([6, 18], [4, 21], [7, 22]);
    rig.armB = arm([16, 18], [18, 21], [15, 22]);
    return;
  }
  rig.armB = arm([16, 18], [17, 21], [14, 22]);
  rig.armA = f === 0 ? arm([6, 18], [6, 22]) : arm([6, 18], [5, 21], [4, 23]);
}
function gameRig(rig, view, f) {
  rig.held = "controller";
  rig.twoHands = true;
  const a = f === 0 ? 0 : 1;
  const b = 1 - a;
  if (view === "down") {
    rig.itemAt = [9, 20];
    rig.armA = arm([6, 18], [6, 20], [8, 20 + a]);
    rig.armB = arm([16, 18], [16, 20], [15, 20 + b]);
    return;
  }
  if (view === "side") {
    rig.lean = -1;
    rig.itemAt = [4, 19];
    rig.armA = arm([12, 18], [11, 21], [7, 20 + a]);
    rig.armB = arm([10, 18], [10, 21], [6, 20 + b]);
    return;
  }
  rig.held = "none";
  rig.twoHands = false;
  rig.armA = arm([6, 18], [4, 20], [7, 21 + a]);
  rig.armB = arm([16, 18], [18, 20], [15, 21 + b]);
}
function rpsRig(rig, view, f, held) {
  const reveal = GESTURES.has(held);
  rig.held = reveal ? held : "rock";
  rig.itemBehind = false;
  if (!reveal) {
    const up = f === 0;
    if (view !== "up") rig.mouth = up ? "open" : "none";
    if (view === "side") {
      rig.armB = up ? arm([10, 18], [6, 16], [3, 12]) : arm([10, 18], [6, 18], [3, 16]);
      rig.armA = arm([12, 18], [12, 22]);
    } else if (view === "down") {
      rig.armB = up ? arm([16, 18], [18, 15], [18, 11]) : arm([16, 18], [18, 18], [18, 15]);
      rig.armA = arm([6, 18], [5, 21], [6, 22]);
    } else {
      rig.armB = up ? arm([16, 18], [19, 15], [20, 11]) : arm([16, 18], [19, 18], [20, 15]);
      rig.armA = arm([6, 18], [6, 22]);
    }
    return;
  }
  const bob = f === 1 ? -1 : 0;
  if (view === "side") {
    rig.armB = arm([10, 18], [7, 19], [4, 19 + bob]);
    rig.armA = arm([12, 18], [12, 22]);
  } else if (view === "down") {
    rig.armB = arm([16, 18], [16, 20], [13, 20 + bob]);
    rig.armA = arm([6, 18], [6, 22]);
  } else {
    rig.armB = arm([16, 18], [19, 18], [21, 17 + bob]);
    rig.armA = arm([6, 18], [6, 22]);
  }
}
function groomRig(rig, view, f, held) {
  rig.itemBehind = false;
  const comb = held === "comb";
  if (view === "up") {
    rig.armB = f === 0 ? arm([16, 18], [20, 15], [18, 11]) : arm([16, 18], [20, 14], [17, 9]);
    return;
  }
  if (view === "side") {
    rig.armB = comb ? f === 0 ? arm([10, 18], [8, 15], [9, 9]) : arm([10, 18], [8, 14], [11, 8]) : f === 0 ? arm([10, 18], [9, 17], [6, 15]) : arm([10, 18], [9, 16], [6, 14]);
    return;
  }
  rig.armB = comb ? f === 0 ? arm([16, 18], [19, 14], [18, 9]) : arm([16, 18], [19, 13], [16, 8]) : f === 0 ? arm([16, 18], [18, 17], [14, 15]) : arm([16, 18], [18, 17], [13, 15]);
  if (!comb) rig.mouth = "none";
}
function sulkRig(rig, view, f) {
  rig.eyes = "half";
  rig.mouth = "frown";
  rig.hd = f === 0 ? 1 : 2;
  if (!rig.seated) rig.ub += 1;
  if (view === "side") {
    rig.lean = -1;
    rig.armB = arm([10, 18], [10, 22]);
    rig.armA = arm([12, 18], [12, 22]);
    return;
  }
  rig.armA = arm([6, 18], [7, 22]);
  rig.armB = arm([16, 18], [15, 22]);
}
function drawCrossedArms(dc, sleeveCol, sleeve, fingersUp) {
  const { b, p, r } = dc;
  const y = r.ub;
  const sl = sleeveCol;
  const fa = sleeve < 4 ? p.skin : sl;
  const sk = p.skin;
  for (let yy = 18; yy <= 20; yy++) {
    b.set(6, yy + y, yy === 20 ? sl.dk : sl.base);
    b.set(7, yy + y, sl.dk);
    b.set(16, yy + y, sl.base);
    b.set(17, yy + y, yy === 20 ? sl.dd : sl.dk);
  }
  b.hline(8, 15, 21 + y, fa.dk);
  b.set(16, 21 + y, sk.base);
  b.set(17, 21 + y, sk.dk);
  b.hline(8, 17, 19 + y, fa.lt);
  b.hline(8, 17, 20 + y, fa.base);
  b.set(17, 20 + y, fa.dk);
  b.set(12, 20 + y, fa.dk);
  const hy = fingersUp ? 18 : 19;
  b.set(5, hy + y, sk.lt);
  b.set(6, hy + y, sk.base);
  b.set(5, hy + 1 + y, sk.base);
  b.set(6, hy + 1 + y, sk.dk);
  b.set(7, 19 + y, sk.base);
  b.set(7, 20 + y, sk.dk);
}
function hairPalette(p, buzz) {
  const h = p.hair;
  if (buzz) {
    const b = mix(h.base, p.skin.base, 0.3);
    return { o: b, h: mix(h.lt, p.skin.base, 0.3), H: mix(h.hi, p.skin.base, 0.35), d: mix(h.dk, p.skin.base, 0.2), D: h.dd, z: p.shaved, k: p.skin.hi };
  }
  return { o: h.base, h: h.lt, H: h.hi, d: h.dk, D: h.dd, z: p.shaved, k: p.skin.hi };
}
function stampTpl(dc, tpl, pal, dy, textured = false) {
  const { b } = dc;
  const ox = HX + tpl.x + dc.r.lean;
  const oy = HY + tpl.y + dy;
  if (!textured) {
    b.stamp(tpl.rows, ox, oy, pal);
    return;
  }
  for (let r = 0; r < tpl.rows.length; r++) {
    const row = tpl.rows[r];
    for (let i = 0; i < row.length; i++) {
      let ch = row[i];
      if (ch === "." || ch === " ") continue;
      if (ch === "o") {
        const k = (i * 5 + (tpl.y + r) * 3) % 7;
        if (k === 0) ch = "d";
        else if (k === 3 && r < tpl.rows.length / 2) ch = "h";
      }
      b.set(ox + i, oy + r, pal[ch]);
    }
  }
}
function drawHead(dc) {
  const { p, r } = dc;
  const tpl = HEAD_BASE[r.view];
  const dy = r.ub + r.hd;
  const closed = r.eyes === "closed" || r.eyes === "happy";
  const half = r.eyes === "half";
  const pupil = luminance(p.eyeTop) > 0.5 ? p.eyeBot : p.eyeTop;
  const pal = {
    s: p.skin.base,
    S: p.skin.dk,
    L: p.skin.lt,
    e: closed ? p.skin.base : half ? shade(p.skin.base, -0.16) : p.eyeTop,
    E: closed ? shade(p.skin.base, -0.3) : half ? pupil : p.eyeBot,
    b: p.blush,
    m: r.mouth === "open" || r.mouth === "wide" ? p.mouthOpen : dc.a.look === "f" ? mix(p.mouth, "#c0505a", 0.25) : p.mouth,
    r: p.skin.dk
  };
  dc.b.stamp(tpl.rows, HX + tpl.x + r.lean, HY + tpl.y + dy, pal);
  const ox = HX + tpl.x + r.lean;
  const oy = HY + tpl.y + dy;
  if (r.eyes === "happy" && r.view !== "up") {
    const ink = mix(p.skin.base, "#1d1826", 0.7);
    for (const cx of r.view === "down" ? [4, 9] : [3]) {
      dc.b.set(ox + cx, oy + 6, ink);
      dc.b.set(ox + cx, oy + 7, p.skin.base);
      dc.b.set(ox + cx - 1, oy + 7, ink);
      dc.b.set(ox + cx + 1, oy + 7, ink);
    }
  }
  if (r.mouth === "frown" && r.view !== "up") {
    const corner = shade(p.mouth, -0.12);
    if (r.view === "down") {
      dc.b.set(ox + 5, oy + 10, corner);
      dc.b.set(ox + 8, oy + 10, corner);
    } else dc.b.set(ox + 3, oy + 10, corner);
  }
  if (r.mouth === "wide" && r.view !== "up") {
    const tongue = "#d8646e";
    if (r.view === "down") {
      dc.b.set(ox + 5, oy + 9, p.mouthOpen);
      dc.b.set(ox + 8, oy + 9, p.mouthOpen);
      dc.b.set(ox + 6, oy + 10, tongue);
      dc.b.set(ox + 7, oy + 10, tongue);
    } else {
      dc.b.set(ox + 1, oy + 9, p.mouthOpen);
      dc.b.set(ox + 2, oy + 10, tongue);
    }
  }
  if (r.view !== "up") dc.b.set(HX + 3 + r.lean, HY + 7 + dy, p.skin.lt);
}
function drawFacialHair(dc) {
  const style = dc.a.facialHair ?? "none";
  if (style === "none" || dc.r.view === "up") return;
  const { b, p, r } = dc;
  const ox = HX + r.lean;
  const oy = HY + r.ub + r.hd;
  const c = style === "stubble" ? p.stubble : p.hair.base;
  const cd = style === "stubble" ? shade(p.stubble, -0.04) : p.hair.dk;
  const put = (cx, cy, col = c) => b.set(ox + cx, oy + cy, col);
  if (r.view === "down") {
    if (style === "beard" || style === "stubble") {
      for (const cx of [1, 12]) for (const cy of [10, 11]) put(cx, cy, cd);
      for (let cx = 1; cx <= 12; cx++) put(cx, 12, cx > 9 ? cd : c);
      for (let cx = 2; cx <= 11; cx++) if (cx < 6 || cx > 7) put(cx, 13, cx > 9 ? cd : c);
      for (let cx = 3; cx <= 10; cx++) put(cx, 14, cd);
      if (style === "beard") {
        put(5, 12, p.hair.dk);
        put(8, 12, p.hair.dk);
      }
    } else if (style === "mustache") {
      for (let cx = 5; cx <= 8; cx++) put(cx, 12, cx === 8 ? cd : c);
    } else if (style === "goatee") {
      put(5, 13, c);
      put(8, 13, cd);
      for (let cx = 5; cx <= 8; cx++) put(cx, 14, cx > 6 ? cd : c);
    }
  } else {
    if (style === "beard" || style === "stubble") {
      for (const cy of [10, 11]) put(7, cy, cd);
      for (let cx = 1; cx <= 8; cx++) put(cx, 12, c);
      for (let cx = 1; cx <= 8; cx++) if (cx !== 2) put(cx, 13, cx > 5 ? cd : c);
      for (let cx = 2; cx <= 8; cx++) put(cx, 14, cd);
    } else if (style === "mustache") {
      put(1, 12, c);
      put(2, 12, c);
      put(3, 12, cd);
    } else if (style === "goatee") {
      put(1, 13, c);
      put(2, 14, c);
      put(3, 14, cd);
    }
  }
}
function drawHair(dc, layer) {
  const style = dc.a.hairStyle;
  const set = HAIR[style]?.[dc.r.view];
  const tpl = set?.[layer];
  if (!tpl) return;
  const pal = hairPalette(dc.p, style === "buzz");
  const pal2 = { ...pal, a: dc.a.accessory === "bow" ? dc.p.item.base : shade(dc.a.top, 0.05) };
  stampTpl(dc, tpl, pal2, dc.r.ub + dc.r.hd, TEXTURED.has(style));
}
function drawAccessory(dc) {
  const { b, p, r, a } = dc;
  const ox = HX + r.lean;
  const oy = HY + r.ub + r.hd;
  const put = (cx, cy, col) => b.set(ox + cx, oy + cy, col);
  const it = p.item;
  const v = r.view;
  switch (a.accessory) {
    case "glasses": {
      const fr = shade(it.dk, -0.08);
      const lens = "rgba(225,240,255,0.6)";
      if (v === "down") {
        for (const x0 of [3, 8]) {
          put(x0, 10, fr);
          put(x0 + 1, 10, fr);
          put(x0 + 2, 10, fr);
          put(x0, 11, fr);
          put(x0 + 2, 11, lens);
        }
        for (const cx of [1, 2, 6, 7, 11, 12]) put(cx, 10, it.base);
      } else if (v === "side") {
        put(2, 10, fr);
        put(3, 10, fr);
        put(4, 10, fr);
        put(2, 11, fr);
        put(4, 11, fr);
        for (let cx = 5; cx <= 8; cx++) put(cx, 10, it.base);
      } else {
        put(0, 10, it.dk);
        put(13, 10, it.dk);
      }
      break;
    }
    case "sunglasses": {
      if (v === "down") {
        for (let cx = 2; cx <= 11; cx++) put(cx, 10, "#15161c");
        for (const cx of [2, 3, 4, 5, 8, 9, 10, 11]) put(cx, 11, cx === 3 || cx === 9 ? "#5a6b8a" : "#15161c");
        put(0, 10, "#15161c");
        put(13, 10, "#15161c");
      } else if (v === "side") {
        for (let cx = 1; cx <= 4; cx++) put(cx, 10, "#15161c");
        for (let cx = 1; cx <= 3; cx++) put(cx, 11, cx === 2 ? "#5a6b8a" : "#15161c");
        for (let cx = 5; cx <= 8; cx++) put(cx, 10, "#15161c");
      } else {
        put(0, 10, "#15161c");
        put(13, 10, "#15161c");
      }
      break;
    }
    case "headphones": {
      if (v === "side") {
        for (let cx = 5; cx <= 9; cx++) put(cx, 2, cx === 7 ? it.lt : it.base);
        put(4, 3, it.base);
        put(10, 3, it.dk);
        for (let cy = 4; cy <= 8; cy++) put(7, cy, it.dk);
        for (let cy = 9; cy <= 12; cy++) for (let cx = 6; cx <= 9; cx++) put(cx, cy, cy === 9 || cx === 6 ? it.lt : it.base);
        put(9, 12, it.dk);
      } else {
        for (let cx = 3; cx <= 10; cx++) put(cx, 1, cx < 6 ? it.lt : it.base);
        put(2, 2, it.base);
        put(11, 2, it.dk);
        for (let cy = 3; cy <= 8; cy++) {
          put(1, cy, it.base);
          put(12, cy, it.dk);
        }
        for (let cy = 9; cy <= 12; cy++) {
          put(0, cy, it.base);
          put(1, cy, cy === 9 ? it.lt : it.base);
          put(12, cy, it.dk);
          put(13, cy, it.dk);
        }
      }
      break;
    }
    case "cap": {
      const brim = it.dk;
      if (v === "down") {
        const rows = ["....oooooo....", "..oohhhhoooo..", ".ohhHhhhooood.", ".oohhhooooood.", "bbbbbbbbbbbbbb"];
        b.stamp(rows, ox, oy + 2, { o: it.base, h: it.lt, H: it.hi, d: it.dk, b: brim });
        put(6, 3, "#f4f2ee");
        put(7, 3, "#f4f2ee");
      } else if (v === "up") {
        const rows = ["....oooooo....", "..oohhhhoooo..", ".ohhHhhhooood.", ".oohhhooooood.", ".oooo....oodd.", ".....d..d....."];
        b.stamp(rows, ox, oy + 2, { o: it.base, h: it.lt, H: it.hi, d: it.dk });
      } else {
        const rows = [".....oooooo...", "...oohhhhooo..", "..ohHhhhoooood", "..ohhhooooooo.", "bbbbbboooood.."];
        b.stamp(rows, ox - 1, oy + 2, { o: it.base, h: it.lt, H: it.hi, d: it.dk, b: brim });
      }
      break;
    }
    case "beanie": {
      const rib = it.dk;
      const rows = v === "side" ? [".....ww.......", "....oooooo....", "..oohhhooooo..", ".ohhHhhoooood.", ".ohhhhooooood.", ".rrrrrrrrrrrr."] : ["......ww......", "....oooooo....", "..oohhhooooo..", ".ohhHhhoooood.", ".ohhhhooooood.", "rrrrrrrrrrrrrr"];
      b.stamp(rows, ox, oy + 1, { o: it.base, h: it.lt, H: it.hi, d: it.dk, r: rib, w: "#f4f2ee" });
      for (let cx = 1; cx <= 12; cx += 2) put(cx, 6, shade(rib, -0.06));
      break;
    }
    case "earrings": {
      if (v === "down") {
        put(0, 12, it.base);
        put(13, 12, it.dk);
      } else if (v === "side") put(8, 12, it.base);
      break;
    }
    case "bow": {
      const rows = ["oo.oo", "ohdho", ".o.o."];
      const pal = { o: it.base, h: it.lt, d: it.dd };
      if (v === "down") b.stamp(rows, ox + 8, oy + 2, pal);
      else if (v === "up") b.stamp(rows, ox + 1, oy + 2, pal);
      else b.stamp(rows, ox + 7, oy + 1, pal);
      break;
    }
    case "none":
      break;
  }
}
function drawArm(dc, a, sleeveCol, sleeve, dim = 0, backShadow = false) {
  const { b, p, r } = dc;
  const pts = [];
  for (let i = 0; i < a.pts.length - 1; i++) {
    const [x0, y0] = a.pts[i];
    const [x1, y1] = a.pts[i + 1];
    const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
    for (let s = i === 0 ? 0 : 1; s <= steps; s++) {
      pts.push([Math.round(x0 + (x1 - x0) * s / Math.max(1, steps)), Math.round(y0 + (y1 - y0) * s / Math.max(1, steps))]);
    }
  }
  if (a.pts.length === 1) pts.push([a.pts[0][0], a.pts[0][1]]);
  const dy = r.ub;
  const lean = r.lean;
  const sk = dim ? ramp(shade(p.skin.base, -dim), 0.07) : p.skin;
  const sl = dim ? ramp(shade(sleeveCol.base, -dim), 0.08) : sleeveCol;
  if (backShadow) {
    const sep = shade(sleeveCol.dd, -0.06);
    for (const [x, y] of pts) {
      if (b.alpha(x + 2 + lean, y + dy) > 0) b.set(x + 2 + lean, y + dy, sep);
    }
  }
  pts.forEach(([x, y], i) => {
    const last = i === pts.length - 1;
    const isSleeve = i < sleeve && !last;
    const c = isSleeve ? sl : sk;
    b.set(x + lean, y + dy, c.base);
    b.set(x + 1 + lean, y + dy, c.dk);
    b.set(x + lean, y + 1 + dy, isSleeve && i === sleeve - 1 ? c.dk : c.base);
    b.set(x + 1 + lean, y + 1 + dy, c.dk);
  });
  const [hx, hy] = pts[pts.length - 1];
  b.set(hx + lean, hy + dy, sk.lt);
  b.set(hx + 1 + lean, hy + dy, sk.base);
  b.set(hx + lean, hy + 1 + dy, sk.base);
  b.set(hx + 1 + lean, hy + 1 + dy, sk.dk);
}
function sleeveLength(a) {
  switch (a.topStyle) {
    case "tshirt":
    case "polo":
      return 2;
    case "blouse":
      return 3;
    default:
      return 99;
  }
}
function drawLegs(dc) {
  const { b, p, r, a } = dc;
  const pants = p.bottom;
  const sh = p.shoes;
  const style = a.bottomStyle ?? "pants";
  const skinLeg = style !== "pants";
  if (r.view === "side") {
    drawLegsSide(dc, pants, sh, skinLeg);
    return;
  }
  if (r.seated) {
    if (r.view === "down") {
      const y0 = 24 + r.ub;
      const lapTop = style === "skirt" ? p.bottom : pants;
      b.rect(8, y0, 8, 1, lapTop.lt);
      b.rect(8, y0 + 1, 8, 1, lapTop.base);
      b.set(15, y0, lapTop.base);
      b.set(15, y0 + 1, lapTop.dk);
      b.set(11, y0 + 1, lapTop.dk);
      if (skinLeg) {
        b.rect(9, y0 + 2, 2, 1, p.skin.base);
        b.rect(13, y0 + 2, 2, 1, p.skin.dk);
      } else {
        b.rect(8, y0 + 2, 3, 1, pants.dk);
        b.rect(13, y0 + 2, 3, 1, pants.dk);
      }
      b.rect(8, 30, 3, 1, sh.base);
      b.set(8, 30, sh.lt);
      if (r.toeTap) {
        b.rect(13, 29, 3, 1, sh.base);
        b.set(13, 29, sh.lt);
        b.set(14, 30, sh.dk);
      } else {
        b.rect(13, 30, 3, 1, sh.base);
        b.set(13, 30, sh.lt);
      }
    } else {
      const y0 = 24 + r.ub;
      b.rect(8, y0, 8, 2, pants.base);
      b.rect(8, y0 + 1, 8, 1, pants.dk);
      b.set(11, y0, pants.dk);
      b.set(12, y0, pants.dk);
    }
    return;
  }
  const top = 24 + r.ub;
  b.rect(8, top, 8, 2, pants.base);
  b.set(15, top, pants.dk);
  b.set(15, top + 1, pants.dk);
  if (style === "skirt") {
    b.rect(7, top + 2, 10, 1, pants.base);
    b.set(16, top + 2, pants.dk);
    b.rect(8, top + 2, 1, 1, pants.lt);
    b.set(11, top + 1, pants.dk);
    b.set(12, top + 2, pants.dk);
  }
  const leg = (x, dyFoot, shadeRight) => {
    const y1 = 28 + dyFoot;
    for (let y = top + 2; y <= y1; y++) {
      const isSkin = skinLeg && y >= top + 3;
      const c = isSkin ? p.skin : pants;
      b.set(x, y, c.base);
      b.set(x + 1, y, c.base);
      b.set(x + 2, y, shadeRight ? c.dk : c.base);
    }
    b.rect(x, y1 + 1, 3, 1, sh.base);
    b.set(x, y1 + 1, sh.lt);
    b.rect(x, y1 + 2, 3, 1, sh.dk);
  };
  const a1 = r.view === "up" ? r.legB.dy : r.legA.dy;
  const b1 = r.view === "up" ? r.legA.dy : r.legB.dy;
  leg(8, a1, true);
  leg(13, b1, true);
  if (!skinLeg || style === "shorts") {
    b.set(10, top + 2, pants.dk);
    b.set(13, top + 2, pants.base);
  }
}
function drawLegsSide(dc, pants, sh, skinLeg) {
  const { b, p, r, a } = dc;
  const style = a.bottomStyle ?? "pants";
  if (r.seated) {
    const y0 = 24 + r.ub;
    b.rect(7, y0 - 1, 7, 2, pants.base);
    b.rect(7, y0 - 1, 6, 1, pants.lt);
    b.set(13, y0, pants.dk);
    const shin = skinLeg ? p.skin : pants;
    b.rect(7, y0 + 1, 2, 30 - (y0 + 1), shin.base);
    b.set(8, y0 + 1, shin.dk);
    if (r.toeTap) {
      b.rect(5, 29, 2, 1, sh.base);
      b.set(5, 29, sh.lt);
      b.rect(7, 30, 2, 1, sh.base);
    } else {
      b.rect(5, 30, 4, 1, sh.base);
      b.set(5, 30, sh.lt);
    }
    return;
  }
  const top = 24 + r.ub;
  b.rect(9, top, 5, 2, pants.base);
  b.set(9, top, pants.lt);
  b.set(13, top, pants.dk);
  b.set(13, top + 1, pants.dk);
  if (style === "skirt") {
    b.rect(8, top + 1, 7, 2, pants.base);
    b.set(8, top + 1, pants.lt);
    b.set(14, top + 2, pants.dk);
  }
  const leg = (dx, lift, dim) => {
    const pc = dim ? ramp(pants.dk, 0.07) : pants;
    const sc = dim ? ramp(p.skin.dk, 0.07) : p.skin;
    const shc = dim ? ramp(sh.dk, 0.08) : sh;
    const y0 = top + 2;
    const y1 = 28 - lift;
    for (let y = y0; y <= y1; y++) {
      const tt = (y - y0) / Math.max(1, y1 - y0);
      const x = Math.round(10 + dx * tt);
      const c = skinLeg && y >= top + 3 ? sc : pc;
      b.set(x, y, c.lt);
      b.set(x + 1, y, c.base);
      b.set(x + 2, y, c.dk);
    }
    const fx = Math.round(10 + dx);
    b.rect(fx - 1, y1 + 1, 4, 1, shc.base);
    b.set(fx - 1, y1 + 1, shc.lt);
    b.rect(fx - 1, y1 + 2, 4, 1, shc.dk);
  };
  leg(r.legA.dx, -r.legA.dy, true);
  leg(r.legB.dx, -r.legB.dy, false);
}
function drawTorso(dc) {
  const { b, p, r, a } = dc;
  const y = 18 + r.ub;
  const t2 = p.top;
  const ac = p.acc;
  const lx = r.lean;
  if (r.view === "side") {
    b.rect(8 + lx, y, 7, 6, t2.base);
    for (let yy = y; yy < y + 6; yy++) {
      b.set(8 + lx, yy, t2.lt);
      b.set(14 + lx, yy, t2.dk);
    }
    b.rect(8 + lx, y + 5, 7, 1, t2.dk);
    switch (a.topStyle) {
      case "hoodie":
        b.rect(12 + lx, y - 1, 3, 2, t2.dk);
        b.set(13 + lx, y - 1, t2.base);
        b.set(9 + lx, y + 1, ac.base);
        b.set(9 + lx, y + 2, ac.base);
        b.rect(9 + lx, y + 4, 4, 1, t2.dk);
        break;
      case "shirt_tie":
        b.set(9 + lx, y, t2.hi);
        b.set(10 + lx, y, t2.hi);
        for (let yy = y + 1; yy <= y + 4; yy++) b.set(9 + lx, yy, ac.base);
        b.set(9 + lx, y, ac.dk);
        break;
      case "jacket":
        b.set(9 + lx, y + 1, ac.base);
        b.set(9 + lx, y + 2, ac.base);
        b.set(9 + lx, y + 3, ac.base);
        b.set(10 + lx, y, t2.hi);
        break;
      case "sweater":
        b.rect(9 + lx, y + 2, 6, 1, ac.base);
        b.rect(9 + lx, y + 5, 6, 1, t2.dd);
        break;
      case "polo":
        b.set(10 + lx, y, ac.base);
        b.set(11 + lx, y, ac.base);
        break;
      case "blouse":
        b.set(9 + lx, y, ac.lt);
        b.set(10 + lx, y, ac.lt);
        b.set(9 + lx, y + 2, ac.base);
        b.rect(8 + lx, y + 5, 7, 1, t2.dk);
        break;
      case "tshirt":
        b.set(9 + lx, y + 2, ac.base);
        break;
    }
    drawLanyard(dc);
    return;
  }
  b.rect(8, y, 8, 6, t2.base);
  for (let yy = y; yy < y + 6; yy++) {
    b.set(8, yy, t2.lt);
    b.set(15, yy, t2.dk);
  }
  b.rect(8, y + 5, 8, 1, t2.dk);
  b.set(8, y + 5, t2.base);
  const front = r.view === "down";
  switch (a.topStyle) {
    case "tshirt":
      b.rect(10, y, 4, 1, t2.dk);
      if (front) {
        b.rect(10, y + 2, 2, 2, ac.base);
        b.set(11, y + 3, ac.dk);
      }
      break;
    case "hoodie":
      if (front) {
        b.rect(9, y, 6, 1, t2.dk);
        b.set(9, y, t2.lt);
        b.set(10, y + 1, ac.lt);
        b.set(10, y + 2, ac.base);
        b.set(13, y + 1, ac.lt);
        b.set(13, y + 2, ac.base);
        b.rect(9, y + 3, 6, 2, t2.dk);
        b.rect(10, y + 3, 4, 1, t2.base);
      } else {
        b.rect(9, y, 6, 3, t2.dk);
        b.rect(10, y, 4, 2, t2.dd);
        b.rect(10, y, 4, 1, t2.dk);
      }
      b.rect(8, y + 5, 8, 1, t2.dd);
      break;
    case "shirt_tie":
      if (front) {
        b.set(9, y, t2.hi);
        b.set(10, y, t2.hi);
        b.set(13, y, t2.hi);
        b.set(14, y, t2.hi);
        b.set(11, y, ac.lt);
        b.set(12, y, ac.base);
        for (let yy = y + 1; yy <= y + 4; yy++) {
          b.set(11, yy, ac.base);
          b.set(12, yy, ac.dk);
        }
        b.set(11, y + 5, ac.dk);
      } else {
        b.rect(9, y, 6, 1, t2.hi);
      }
      break;
    case "sweater":
      if (front) b.rect(10, y, 4, 1, t2.dd);
      b.rect(8, y + 2, 8, 1, ac.base);
      b.set(15, y + 2, ac.dk);
      b.rect(8, y + 5, 8, 1, t2.dd);
      break;
    case "jacket":
      if (front) {
        b.rect(10, y, 4, 6, ac.base);
        b.set(13, y, ac.dk);
        for (let yy = y; yy < y + 6; yy++) b.set(13, yy, ac.dk);
        b.set(10, y, t2.hi);
        b.set(13, y, t2.lt);
        b.set(10, y + 1, t2.lt);
        b.set(13, y + 1, t2.base);
      } else {
        b.vline(11, y + 1, y + 5, t2.dk);
        b.rect(9, y, 6, 1, t2.lt);
      }
      break;
    case "blouse":
      if (front) {
        b.rect(9, y, 6, 1, ac.lt);
        b.set(11, y + 1, ac.lt);
        b.set(12, y + 1, ac.base);
        b.set(11, y + 3, ac.dk);
      } else b.rect(9, y, 6, 1, ac.base);
      b.rect(7, y + 5, 10, 1, t2.dk);
      b.set(7, y + 5, t2.base);
      break;
    case "polo":
      if (front) {
        b.set(9, y, ac.lt);
        b.set(10, y, ac.base);
        b.set(13, y, ac.base);
        b.set(14, y, ac.dk);
        b.set(11, y, t2.dk);
        b.set(12, y, t2.dk);
        b.set(11, y + 1, t2.dk);
        b.set(11, y + 2, ac.lt);
      } else b.rect(9, y, 6, 1, ac.base);
      break;
  }
  drawLanyard(dc);
}
function drawLanyard(dc) {
  const col = dc.a.lanyard;
  if (!col) return;
  const { b, r } = dc;
  const y = 18 + r.ub;
  const card = "#f6f4ee";
  const lx = r.lean;
  if (r.view === "down") {
    b.set(10, y, col);
    b.set(13, y, col);
    b.set(10, y + 1, col);
    b.set(13, y + 1, col);
    b.set(11, y + 2, col);
    b.set(12, y + 2, col);
    b.rect(10, y + 3, 4, 3, card);
    b.rect(10, y + 3, 4, 1, shade(col, -0.05));
    b.set(11, y + 4, "#7f93b3");
    b.set(12, y + 4, "#c9d2e0");
    b.set(13, y + 5, "#d6d3cb");
  } else if (r.view === "up") {
    b.hline(9, 14, y, col);
    b.set(9, y + 1, shade(col, -0.1));
    b.set(14, y + 1, shade(col, -0.1));
  } else {
    b.set(11 + lx, y, col);
    b.set(10 + lx, y + 1, col);
    b.set(9 + lx, y + 2, col);
    b.rect(8 + lx, y + 3, 2, 3, card);
    b.set(8 + lx, y + 3, shade(col, -0.05));
    b.set(9 + lx, y + 3, shade(col, -0.05));
  }
}
var MUG = ["wwwo", "cccw", "rrrh", "wwwh", "www."];
var CUP = ["bbb", "www", "www", ".w."];
function drawItem(dc, x, y) {
  const { b, r } = dc;
  const it = r.held;
  const side = r.view === "side";
  switch (it) {
    case "coffee":
      b.stamp(MUG, x, y, { w: "#f4f2ee", c: "#6b4226", r: "#e2604f", h: "#cfcac0", o: "#f4f2ee" }, side);
      break;
    case "water":
      b.stamp(CUP, x, y, { b: "#9ad4f5", w: "#eef6fb" });
      break;
    case "papers":
      if (side) {
        b.rect(x, y, 2, 6, "#f6f4ee");
        b.vline(x + 1, y, y + 5, "#d9d5cb");
      } else {
        b.rect(x + 1, y - 1, 6, 6, "#e7e3d8");
        b.rect(x, y, 6, 6, "#f8f6f0");
        for (let i = 0; i < 3; i++) b.hline(x + 1, x + 3 + i % 2, y + 1 + i * 2, "#a6b0c0");
      }
      break;
    case "book":
      if (side) {
        b.rect(x, y, 2, 6, "#3f63a8");
        b.vline(x + 1, y + 1, y + 4, "#f2efe6");
      } else if (r.view === "down" && r.twoHands) {
        b.rect(x, y, 8, 5, "#f6f3ea");
        b.vline(x + 3, y, y + 4, "#cfc8b8");
        b.vline(x + 4, y, y + 4, "#e2dccd");
        for (let i = 0; i < 2; i++) {
          b.hline(x + 1, x + 2, y + 1 + i * 2, "#a8b0bf");
          b.hline(x + 5, x + 6, y + 1 + i * 2, "#a8b0bf");
        }
        b.hline(x, x + 7, y + 5, "#3f63a8");
      } else {
        b.rect(x, y, 5, 6, "#3f63a8");
        b.rect(x + 1, y + 1, 3, 1, "#f2c14e");
        b.vline(x + 4, y, y + 5, "#2d4a85");
      }
      break;
    case "laptop":
      if (side) {
        b.rect(x, y, 2, 7, "#aeb6c2");
        b.vline(x, y, y + 6, "#d3d8df");
      } else {
        b.rect(x, y, 8, 5, "#b9c0cb");
        b.hline(x, x + 7, y, "#d9dee5");
        b.rect(x + 3, y + 2, 2, 1, "#eef1f5");
        b.hline(x, x + 7, y + 4, "#8d96a5");
      }
      break;
    case "box": {
      const w = side ? 6 : 10;
      b.rect(x, y, w, 7, "#c99a5e");
      b.hline(x, x + w - 1, y, "#dcb27a");
      b.hline(x, x + w - 1, y + 6, "#a87b45");
      b.rect(x + Math.floor(w / 2) - 1, y, 2, 7, "#e8d3a8");
      b.vline(x + w - 1, y + 1, y + 5, "#b3854d");
      break;
    }
    case "paddle":
      b.stamp([".rr.", "rRrr", "rrrd", ".rd.", ".h..", ".h.."], x, y, { r: "#d64545", R: "#ef7a6a", d: "#a83232", h: "#6b4a32" }, side);
      break;
    case "popcorn":
      b.stamp(POPCORN, x, y, POPCORN_PAL);
      break;
    case "controller":
      b.stamp(side ? CONTROLLER_SIDE : CONTROLLER, x, y, CONTROLLER_PAL);
      break;
    case "phone":
      b.stamp(side ? PHONE_SIDE : PHONE, x, y, PHONE_PAL);
      break;
    case "lipstick":
      if (r.view !== "up") b.stamp(["rgG"], x, y, { r: "#d8365a", g: "#f0c75a", G: "#b38a2e" });
      break;
    case "comb":
      b.stamp(["cccc", "c.c."], x, y, { c: "#3d4252" });
      break;
    case "rock":
    case "paper":
    case "scissors":
      drawGesture(dc, it, x, y);
      break;
    case "none":
      break;
  }
}
var CONTROLLER = [".hLLLL.", "LdLLrbL", "cc...cc"];
var CONTROLLER_SIDE = ["hLL", "cLr"];
var CONTROLLER_PAL = { L: "#4c5263", h: "#737b8f", d: "#1d2029", r: "#e8545a", b: "#4f8fe6", c: "#363b48" };
var PHONE = ["dDd", "dBd", "dbd", "dbd", "ddd"];
var PHONE_SIDE = ["dB", "db", "db", "dd"];
var PHONE_PAL = { d: "#2b2f3a", D: "#5a6172", b: "#6fbdf0", B: "#c8eaff" };
var GESTURE_SIDE = {
  // Punho redondo, maior que a mão parada.
  rock: { rows: [".LLs", "LsLs", "sssS", ".SS."], dx: -2, dy: -1 },
  // Mão aberta em leque: quatro dedos separados e o polegar para cima.
  paper: { rows: ["..L.L.", "L.L.Ls", ".LsLss", "LsssSS", ".SSSS."], dx: -4, dy: -3 },
  // Indicador e médio abertos em V para a frente.
  scissors: { rows: ["L....", ".L...", "..Lss", ".SsSS", "S...."], dx: -3, dy: -2 }
};
var GESTURE_FRONT = {
  rock: { rows: [".LL.", "LsLs", "sSsS", ".SS."], dx: -1, dy: -1 },
  paper: { rows: ["L.L.L", "L.L.s", "sLsLs", "sssss", "SsssS", ".SSS."], dx: -2, dy: -4 },
  scissors: { rows: ["L...s", "L...s", ".L.s.", ".LsS.", ".sSS.", "..S.."], dx: -2, dy: -4 }
};
function drawGesture(dc, kind, hx, hy) {
  const { b, p, r } = dc;
  const pal = { L: p.skin.lt, s: p.skin.base, S: p.skin.dk };
  let rows;
  let x0;
  let flip = false;
  if (r.view === "down") {
    const g = GESTURE_FRONT[kind];
    rows = g.rows;
    x0 = hx + g.dx;
    hy += g.dy;
  } else {
    const g = GESTURE_SIDE[kind];
    rows = g.rows;
    flip = r.view === "up";
    x0 = flip ? hx - g.dx - rows[0].length + 2 : hx + g.dx;
    hy += g.dy;
  }
  b.stamp(rows, x0, hy, pal, flip);
  const ink = mix(p.skin.dd, "#1d2433", 0.45);
  const w = rows[0].length;
  const on = (cx, cy) => {
    if (cy < 0 || cy >= rows.length || cx < 0 || cx >= w) return false;
    const ch = rows[cy][flip ? w - 1 - cx : cx];
    return ch !== "." && ch !== " ";
  };
  const skins = [p.skin.lt, p.skin.base, p.skin.dk, p.skin.hi].map(hexKey);
  for (let cy = -1; cy <= rows.length; cy++) {
    for (let cx = -1; cx <= w; cx++) {
      if (on(cx, cy)) continue;
      if (!(on(cx - 1, cy) || on(cx + 1, cy) || on(cx, cy - 1) || on(cx, cy + 1))) continue;
      const X = x0 + cx;
      const Y = hy + cy;
      if (b.alpha(X, Y) < 160 || skins.includes(pixelKey(b, X, Y))) continue;
      b.set(X, Y, ink);
    }
  }
}
function hexKey(c) {
  const m = /^#([0-9a-f]{6})$/i.exec(c);
  return m ? parseInt(m[1], 16) : -1;
}
function pixelKey(b, x, y) {
  const xi = x + b.ox;
  const yi = y + b.oy;
  if (!b.inside(xi, yi)) return -1;
  const i = (yi * b.w + xi) * 4;
  return b.data[i] << 16 | b.data[i + 1] << 8 | b.data[i + 2];
}
var POPCORN = [".pk.p.", "kpypkK", "aAAAAa", "lwrwrW", "lwrwrW", "lwrwrW", ".wrwr."];
var POPCORN_PAL = {
  p: "#fff9e6",
  // pipoca (luz)
  k: "#f3e3b8",
  // pipoca (sombra)
  K: "#e2cc92",
  y: "#ffd75e",
  // manteiga
  a: "#e9e3d6",
  // aro (bordas)
  A: "#fbf8f1",
  // aro
  l: "#ef6457",
  // listra vermelha iluminada (borda esquerda)
  r: "#d8413f",
  // listra vermelha
  w: "#f6f1e6",
  // listra branca
  W: "#cfc6b6"
  // listra branca na sombra (borda direita)
};
function itemPos(dc) {
  const { r } = dc;
  const it = r.held;
  if (it === "none") return null;
  if (r.itemAt) return [r.itemAt[0] + r.lean, r.itemAt[1] + r.ub];
  const hand = r.armB.pts[r.armB.pts.length - 1];
  const hx = hand[0] + r.lean;
  const hy = hand[1] + r.ub;
  if (GESTURES.has(it)) return [hx, hy];
  if (r.twoHands) {
    if (r.view === "side") return [hx - 2, hy - 3];
    const y = 18 + r.ub + 1;
    if (it === "phone") return [10, y];
    if (it === "box") return [7, y];
    if (it === "laptop") return [8, y + 1];
    if (it === "book" && r.view === "down") return [8, y + 1];
    return [9, y];
  }
  switch (it) {
    case "coffee":
      return r.view === "side" ? [hx - 3, hy - 3] : [hx, hy - 3];
    case "water":
      return r.view === "side" ? [hx - 2, hy - 3] : [hx, hy - 3];
    case "paddle":
      return r.view === "side" ? [hx - 2, hy - 5] : [hx + 1, hy - 4];
    case "popcorn":
      return r.view === "side" ? [hx - 5, hy - 4] : [hx + 1, hy - 4];
    case "controller":
      return r.view === "side" ? [hx - 2, hy] : [hx - 2, hy];
    case "phone":
      return r.view === "side" ? [hx - 2, hy - 3] : [hx, hy - 4];
    case "lipstick":
      return r.view === "side" ? [hx - 2, hy + 1] : [hx - 2, hy + 1];
    case "comb":
      return [hx - 1, hy - 2];
    default:
      return [hx, hy - 2];
  }
}
function drawCostume(dc, costume) {
  if (!costume) return;
  const { b, r } = dc;
  const x = HX + r.lean;
  const y = HY + r.ub + r.hd;
  if (costume === "santa") {
    b.rect(x + 2, y, 9, 4, "#c93945");
    b.rect(x + 4, y - 2, 5, 2, "#e95452");
    b.rect(x + 9, y - 1, 3, 3, "#a82436");
    b.rect(x + 11, y + 1, 3, 3, "#fff3d9");
    b.rect(x + 1, y + 4, 11, 2, "#fff3d9");
    b.hline(x + 2, x + 10, y + 5, "#ddd9cb");
  } else if (costume === "witch") {
    b.rect(x + 6, y - 2, 2, 2, "#50336f");
    b.rect(x + 5, y, 4, 2, "#69428e");
    b.rect(x + 3, y + 2, 7, 3, "#50336f");
    b.hline(x + 3, x + 9, y + 4, "#e9a548");
    b.rect(x - 1, y + 5, 15, 2, "#372641");
    b.set(x + 7, y + 4, "#ffe0a3");
  } else if (costume === "pumpkin") {
    b.rect(x + 6, y - 2, 2, 3, "#47754b");
    b.rect(x + 2, y + 1, 10, 4, "#ed963c");
    b.rect(x + 1, y + 2, 12, 3, "#dc792e");
    b.vline(x + 4, y + 1, y + 4, "#f9ae48");
    b.vline(x + 8, y + 1, y + 4, "#f9ae48");
    b.hline(x + 2, x + 11, y + 5, "#8d4930");
  } else {
    b.rect(x, y + 12, 2, 5, "#702743");
    b.rect(x + 12, y + 12, 2, 5, "#702743");
  }
}
function renderCharacter(req) {
  if (req.dir === "right") {
    const left = renderCharacter({ ...req, dir: "left" });
    return { buf: left.buf.flipped(), ax: CHAR_W - left.ax, ay: left.ay };
  }
  const view = req.dir === "up" ? "up" : req.dir === "down" ? "down" : "side";
  const b = new PixelBuf(CHAR_W, CHAR_H);
  const a = req.appearance;
  const dc = { b, a, p: paletteOf(a), r: makeRig(req, view) };
  const r = dc.r;
  const sleeve = sleeveLength(a);
  const sr = dc.p.top;
  const ip = itemPos(dc);
  if (req.costume === "vampire") {
    b.rect(5 + r.lean, 18 + r.ub, 14, 8, "#35283e");
    b.rect(6 + r.lean, 19 + r.ub, 12, 6, "#702743");
  }
  drawHair(dc, "back");
  if (ip && r.itemBehind) drawItem(dc, ip[0], ip[1]);
  const headStack = () => {
    drawHead(dc);
    drawFacialHair(dc);
    drawHair(dc, "front");
    drawAccessory(dc);
    drawCostume(dc, req.costume);
  };
  if (view !== "side" && r.itemAt) {
    drawLegs(dc);
    drawTorso(dc);
    if (view === "up") {
      if (ip) drawItem(dc, ip[0], ip[1]);
      drawArm(dc, r.armA, sr, sleeve);
      drawArm(dc, r.armB, sr, sleeve);
      headStack();
    } else {
      headStack();
      if (ip) drawItem(dc, ip[0], ip[1]);
      drawArm(dc, r.armA, sr, sleeve);
      drawArm(dc, r.armB, sr, sleeve);
    }
  } else if (view === "side") {
    drawArm(dc, r.armA, sr, sleeve, 0.08);
    drawLegs(dc);
    drawTorso(dc);
    drawHead(dc);
    drawFacialHair(dc);
    drawHair(dc, "front");
    drawAccessory(dc);
    drawCostume(dc, req.costume);
    if (ip && !r.itemBehind) drawItem(dc, ip[0], ip[1]);
    drawArm(dc, r.armB, sr, sleeve, 0, true);
  } else {
    drawLegs(dc);
    const armsBehindHead = r.view === "up" && (req.pose === "type" || req.pose === "use" || req.pose === "drink");
    drawTorso(dc);
    if (armsBehindHead) {
      drawArm(dc, r.armA, sr, sleeve);
      drawArm(dc, r.armB, sr, sleeve);
    }
    const raisedHigh = (arm2) => arm2.pts[arm2.pts.length - 1][1] < 16;
    if (r.crossFront === null && !armsBehindHead) {
      if (!raisedHigh(r.armA)) drawArm(dc, r.armA, sr, sleeve);
      if (!raisedHigh(r.armB) && !(ip && !r.itemBehind && r.twoHands)) drawArm(dc, r.armB, sr, sleeve);
    }
    drawHead(dc);
    drawFacialHair(dc);
    drawHair(dc, "front");
    drawAccessory(dc);
    drawCostume(dc, req.costume);
    if (r.crossFront !== null) drawCrossedArms(dc, sr, sleeve, r.crossFront === 1);
    if (ip && !r.itemBehind) {
      drawItem(dc, ip[0], ip[1]);
      if (r.twoHands) {
        drawArm(dc, r.armA, sr, sleeve);
        drawArm(dc, r.armB, sr, sleeve);
      }
    }
    if (!armsBehindHead && r.crossFront === null) {
      if (raisedHigh(r.armA)) drawArm(dc, r.armA, sr, sleeve);
      if (raisedHigh(r.armB)) drawArm(dc, r.armB, sr, sleeve);
    }
  }
  if (r.tapAt) {
    const [tx, ty] = r.tapAt;
    b.set(tx + r.lean, ty + r.ub, dc.p.skin.base);
    b.set(tx + r.lean, ty + 1 + r.ub, dc.p.skin.dk);
  }
  if (r.kernelAt) {
    const [kx, ky] = r.kernelAt;
    b.set(kx + r.lean, ky + r.ub, POPCORN_PAL.p);
    b.set(kx + 1 + r.lean, ky + r.ub, POPCORN_PAL.y);
  }
  b.outline();
  if (!r.seated) b.shadow(CHAR_AX, CHAR_AY - 0.5, 6, 2, "#1c2034", 0.2);
  return { buf: b, ax: CHAR_AX, ay: CHAR_AY };
}

// client/src/art/dynamic.ts
var clipX0 = -Infinity;
var clipY0 = -Infinity;
var clipX1 = Infinity;
var clipY1 = Infinity;
function clipTo(x, y, w, h) {
  clipX0 = x;
  clipY0 = y;
  clipX1 = x + w;
  clipY1 = y + h;
}
function fill(ctx, x, y, w, h, c) {
  const x0 = Math.max(x, clipX0);
  const y0 = Math.max(y, clipY0);
  const x1 = Math.min(x + w, clipX1);
  const y1 = Math.min(y + h, clipY1);
  if (x1 <= x0 || y1 <= y0) return;
  ctx.fillStyle = c;
  ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
}
function h32(a, b = 0) {
  let x = (Math.imul(a | 0, 668265261) ^ Math.imul(b | 0, 374761393)) >>> 0;
  x ^= x >>> 15;
  x = Math.imul(x, 2246822507) >>> 0;
  x ^= x >>> 13;
  return x >>> 0;
}
function frac(n) {
  return n - Math.floor(n);
}
var SYNTAX = ["#ff79c6", "#8be9fd", "#f1fa8c", "#50fa7b", "#bd93f9", "#ffb86c", "#f8f8f2"];
function drawScreen(ctx, r, mode, t2, seed) {
  const x = Math.round(r.x);
  const y = Math.round(r.y);
  const w = Math.round(r.w);
  const h = Math.round(r.h);
  if (w <= 0 || h <= 0) return;
  clipTo(x, y, w, h);
  const s = seed >>> 0;
  switch (mode) {
    case "off": {
      fill(ctx, x, y, w, h, "#22324f");
      fill(ctx, x, y, w, 1, "#2a3d5f");
      fill(ctx, x, y + h - 1, w, 1, "#1d2b45");
      const k0 = w - 3 - Math.floor(h / 3);
      for (let i = 0; i < h; i++) {
        const sx = x + k0 - i;
        fill(ctx, sx, y + i, 2, 1, "#2f4569");
        fill(ctx, sx + 2, y + i, 1, 1, "#293c5e");
        fill(ctx, sx + 5, y + i, 1, 1, "#283b5b");
      }
      break;
    }
    case "standby": {
      const bands = ["#2d63ad", "#285a9f", "#235192", "#1f4884"];
      for (let i = 0; i < h; i++) fill(ctx, x, y + i, w, 1, bands[Math.min(bands.length - 1, Math.floor(i * bands.length / h))]);
      fill(ctx, x, y, w, 1, "#3a74c0");
      const cx = x + Math.floor((w - 1) / 2);
      const cy = y + Math.floor((h - 1) / 2) - (h >= 9 ? 1 : 0);
      const pulse = (Math.floor(t2 / 700) + s % 3) % 4;
      const logo = ["#9fcaf5", "#b7d8f8", "#d3e8fb", "#b7d8f8"][pulse];
      fill(ctx, cx, cy - 1, 1, 1, logo);
      fill(ctx, cx - 1, cy, 1, 1, logo);
      fill(ctx, cx + 1, cy, 1, 1, logo);
      fill(ctx, cx, cy + 1, 1, 1, logo);
      fill(ctx, cx, cy, 1, 1, "#6aa6e6");
      if (h >= 7) fill(ctx, cx - 2, cy + 3, 5, 1, "#4f86c9");
      break;
    }
    case "idle": {
      for (let i = 0; i < h; i++) fill(ctx, x, y + i, w, 1, mix("#1b2a4a", "#2c1f4a", i / h));
      const px = bounce(t2 / 140 + s % 17, Math.max(1, w - 2));
      const py = bounce(t2 / 190 + s % 11, Math.max(1, h - 2));
      const hue = Math.floor(t2 / 900 + s) % 4;
      fill(ctx, x + px, y + py, 2, 2, ["#7fd0ff", "#ff9ad5", "#9be59b", "#ffd36b"][hue]);
      break;
    }
    case "code": {
      fill(ctx, x, y, w, h, "#1d2130");
      fill(ctx, x, y, Math.min(2, w), h, "#252a3c");
      const rows = Math.floor(h / 2);
      const scroll = Math.floor(t2 / 420 + s % 50);
      for (let i = 0; i < rows; i++) {
        const line = scroll + i;
        const hh = h32(s, line);
        const yy = y + i * 2 + 1;
        if (yy >= y + h) break;
        fill(ctx, x, yy, 1, 1, "#4a5170");
        let cx = x + 3 + hh % 4;
        const tokens = 1 + (hh >>> 3) % 3;
        if ((hh >>> 7) % 7 === 0) continue;
        for (let k = 0; k < tokens && cx < x + w - 1; k++) {
          const tw = 1 + (hh >>> 9 + k * 4) % 4;
          fill(ctx, cx, yy, Math.min(tw, x + w - 1 - cx), 1, SYNTAX[(hh >>> 5 + k * 3) % SYNTAX.length]);
          cx += tw + 1;
        }
        if (i === rows - 1 && Math.floor(t2 / 500) % 2 === 0 && cx < x + w) fill(ctx, cx, yy, 1, 1, "#f8f8f2");
      }
      break;
    }
    case "terminal": {
      fill(ctx, x, y, w, h, "#0c120f");
      const rows = Math.floor((h - 1) / 2);
      const step = Math.floor(t2 / 260) + s % 40;
      const lineLen = (n) => 2 + h32(s, n) % Math.max(2, w - 4);
      const slot = Math.max(2, w - 4) + 3;
      const line = Math.floor(step / slot);
      const typed = Math.min(lineLen(line), step - line * slot);
      for (let i = 0; i < rows; i++) {
        const n = line - (rows - 1) + i;
        if (n < 0) continue;
        const yy = y + 1 + i * 2;
        const len = n === line ? typed : lineLen(n);
        fill(ctx, x + 1, yy, 1, 1, "#5cff7a");
        fill(ctx, x + 3, yy, Math.min(len, w - 4), 1, n === line ? "#8ef0a0" : "#3fae5c");
        if (n === line && Math.floor(t2 / 450) % 2 === 0) fill(ctx, x + 3 + Math.min(len, w - 5), yy, 1, 1, "#d6ffe0");
      }
      break;
    }
    case "browser": {
      fill(ctx, x, y, w, h, "#f3f5f8");
      fill(ctx, x, y, w, 2, "#d5dbe4");
      fill(ctx, x + 1, y, 1, 1, "#ff6b6b");
      if (w > 6) fill(ctx, x + 3, y, 1, 1, "#f7c948");
      if (w > 8) fill(ctx, x + 5, y + 1, w - 6, 1, "#ffffff");
      const off = Math.floor(t2 / 900 + s % 9) % 4;
      const accent = ["#5b8fe0", "#4cae6a", "#e2604f", "#8d66cf"][s % 4];
      const top = y + 3;
      for (let i = 0; i < h - 3; i++) {
        const row = i + off;
        const yy = top + i;
        if (row % 6 < 3) {
          if (row % 12 < 3) fill(ctx, x + 1, yy, Math.max(1, Math.floor(w * 0.45)), 1, accent);
          else fill(ctx, x + 1, yy, Math.max(1, w - 2 - row % 5), 1, row % 6 === 0 ? "#9aa5b5" : "#c8cfd9");
        } else if (row % 6 === 3) {
          fill(ctx, x + 1, yy, Math.floor(w / 2) - 1, 2, mix(accent, "#ffffff", 0.55));
          fill(ctx, x + Math.floor(w / 2) + 1, yy, Math.ceil(w / 2) - 2, 1, "#c8cfd9");
        }
      }
      break;
    }
    case "search": {
      fill(ctx, x, y, w, h, "#ffffff");
      fill(ctx, x + 1, y + 1, w - 2, 2, "#e3e8ef");
      fill(ctx, x + 2, y + 1, Math.max(1, w - 6), 1, "#ffffff");
      fill(ctx, x + w - 3, y + 1, 1, 1, "#3f7fd8");
      fill(ctx, x + w - 2, y + 2, 1, 1, "#3f7fd8");
      const sel = Math.floor(t2 / 700 + s % 5) % 3;
      for (let i = 0; i < 3; i++) {
        const yy = y + 4 + i * 3;
        if (yy + 1 >= y + h) break;
        if (i === sel) fill(ctx, x, yy - 1, w, 3, "#eef4ff");
        fill(ctx, x + 1, yy, Math.max(1, w - 4 - (s + i) % 4), 1, "#3f7fd8");
        fill(ctx, x + 1, yy + 1, Math.max(1, w - 6 + (s + i) % 3), 1, "#b6bfcc");
      }
      break;
    }
    case "chat": {
      fill(ctx, x, y, w, h, "#eef1f6");
      const step = Math.floor(t2 / 1100 + s % 13);
      const bubbles = Math.floor(h / 3);
      for (let i = 0; i < bubbles; i++) {
        const n = step + i;
        const mine = (h32(s, n) & 1) === 1;
        const bw = Math.max(3, Math.min(w - 3, 4 + (h32(s, n) >>> 2) % Math.max(1, w - 5)));
        const yy = y + h - 3 - (bubbles - 1 - i) * 3;
        if (yy < y) continue;
        fill(ctx, mine ? x + w - 1 - bw : x + 1, yy, bw, 2, mine ? "#5b8fe0" : "#d6dce6");
      }
      const dot = Math.floor(t2 / 250) % 3;
      for (let k = 0; k < 3; k++) fill(ctx, x + 2 + k * 2, y + 1, 1, 1, k === dot ? "#5b6b85" : "#b8c2d2");
      break;
    }
    case "docs": {
      fill(ctx, x, y, w, h, "#e9edf2");
      fill(ctx, x + 1, y, w - 2, h, "#ffffff");
      const off = Math.floor(t2 / 1500 + s % 7) % 3;
      fill(ctx, x + 2, y + 1, Math.max(1, Math.floor(w * 0.5)), 1, "#2b2f3b");
      for (let i = 0; i < h - 3; i++) {
        const row = i + off;
        const yy = y + 3 + i;
        if (row % 4 === 3) continue;
        fill(ctx, x + 2, yy, Math.max(1, w - 4 - h32(s, row) % 4), 1, row % 4 === 0 ? "#7d8796" : "#b9c1cd");
      }
      break;
    }
    case "tasks": {
      fill(ctx, x, y, w, h, "#fffaf0");
      const rows = Math.floor((h - 1) / 2);
      const done = Math.floor(t2 / 900 + s % 6) % (rows + 2);
      for (let i = 0; i < rows; i++) {
        const yy = y + 1 + i * 2;
        const ok = i < done;
        fill(ctx, x + 1, yy, 1, 1, ok ? "#3fae5c" : "#b9c1cd");
        fill(ctx, x + 3, yy, Math.max(1, w - 5 - (s + i) % 3), 1, ok ? "#a8d8b3" : "#8b95a5");
      }
      break;
    }
    case "progress": {
      fill(ctx, x, y, w, h, "#0b1210");
      fill(ctx, x, y + h - 1, w, 1, "#0f1916");
      const tiny = h < 9;
      fill(ctx, x + 1, y + 1, 1, 1, "#5cff7a");
      fill(ctx, x + 3, y + 1, Math.max(1, Math.min(w - 5, 4 + h32(s, 1) % Math.max(1, w - 7))), 1, "#3c8f57");
      if (h >= 13) {
        fill(ctx, x + 3, y + 3, Math.max(1, Math.min(w - 5, 3 + h32(s, 2) % Math.max(1, w - 6))), 1, "#2a5c3c");
        fill(ctx, x + 3, y + 5, Math.max(1, Math.min(w - 5, 2 + h32(s, 3) % Math.max(1, w - 6))), 1, "#2a5c3c");
      }
      const by = tiny ? y + 3 : h >= 13 ? y + h - 7 : y + 3;
      const bh = tiny ? 1 : 2;
      const inner = Math.max(1, w - 4);
      fill(ctx, x + 1, by, 1, bh, "#7d8ea0");
      fill(ctx, x + w - 2, by, 1, bh, "#7d8ea0");
      fill(ctx, x + 2, by, inner, bh, "#163322");
      const period = 3400 + s % 5 * 300;
      const cycle = (t2 + s % 997 * 37) / period;
      const p = frac(cycle);
      const filled = p < 0.85 ? Math.floor(p / 0.85 * (inner + 1)) : inner;
      const done = p >= 0.85;
      if (filled > 0) {
        const blink = done && Math.floor(t2 / 160) % 2 === 0;
        fill(ctx, x + 2, by, filled, bh, blink ? "#b9ffca" : "#3ccf63");
        if (bh > 1) fill(ctx, x + 2, by, filled, 1, blink ? "#e4ffe9" : "#7cf09a");
        if (!done) fill(ctx, x + 1 + filled, by, 1, bh, "#d8ffe2");
      }
      const sy = tiny ? y + h - 3 : h >= 13 ? y + h - 4 : y + h - 4;
      if (sy + 2 < y + h) {
        const RING = [[1, 0], [2, 0], [2, 1], [2, 2], [1, 2], [0, 2], [0, 1], [0, 0]];
        const head = Math.floor(t2 / 110 + s % 8) % 8;
        for (let k = 0; k < 8; k++) {
          const age = (head - k + 8) % 8;
          const c = age === 0 ? "#9ff3ff" : age === 1 ? "#4fb8d6" : age === 2 ? "#2b6f86" : "#173a45";
          fill(ctx, x + 1 + RING[k][0], sy + RING[k][1], 1, 1, c);
        }
        const dots = Math.floor(t2 / 420 + s % 3) % 4;
        for (let k = 0; k < dots && 5 + k * 2 < w - 2; k++) fill(ctx, x + 5 + k * 2, sy + 2, 1, 1, "#3c8f57");
        if (Math.floor(t2 / 500) % 2 === 0 && x + 11 < x + w) fill(ctx, x + 11, sy + 1, 1, 2, "#d6ffe0");
      }
      break;
    }
    case "show": {
      const prog = s % 3;
      if (prog === 0) drawFootball(ctx, x, y, w, h, t2, s);
      else if (prog === 1) drawSoap(ctx, x, y, w, h, t2, s);
      else drawCartoon(ctx, x, y, w, h, t2, s);
      break;
    }
    case "game": {
      if (s % 2 === 0) drawRace(ctx, x, y, w, h, t2, s);
      else drawFight(ctx, x, y, w, h, t2, s);
      break;
    }
    case "alert": {
      const on = Math.floor(t2 / 380) % 2 === 0;
      fill(ctx, x, y, w, h, on ? "#f2b33d" : "#8a5a12");
      const cx = x + Math.floor(w / 2);
      const cy = y + Math.floor(h / 2);
      const ink = on ? "#3a2a08" : "#f7d27a";
      fill(ctx, cx, cy - 2, 1, 3, ink);
      fill(ctx, cx, cy + 2, 1, 1, ink);
      if (h >= 9) {
        fill(ctx, cx - 1, cy - 3, 3, 1, ink);
        fill(ctx, cx, cy - 4, 1, 1, ink);
      }
      break;
    }
  }
}
var GLYPHS = {
  G: ["###", "#..", "#.#", "#.#", "###"],
  O: ["###", "#.#", "#.#", "#.#", "###"],
  L: ["#..", "#..", "#..", "#..", "###"],
  K: ["#.#", "##.", "#..", "##.", "#.#"]
};
function drawWord(ctx, word, x, y, c) {
  for (let i = 0; i < word.length; i++) {
    const g = GLYPHS[word[i]];
    if (!g) continue;
    for (let r = 0; r < g.length; r++) {
      const row = g[r];
      let k = 0;
      while (k < row.length) {
        if (row[k] !== "#") {
          k++;
          continue;
        }
        let e = k;
        while (e < row.length && row[e] === "#") e++;
        fill(ctx, x + i * 4 + k, y + r, e - k, 1, c);
        k = e;
      }
    }
  }
}
function banner(ctx, word, x, y, w, h, c) {
  const ww = word.length * 4 - 1;
  const bx = x + Math.floor((w - ww) / 2);
  const by = y + Math.floor((h - 5) / 2);
  fill(ctx, bx - 2, by - 1, ww + 4, 7, "rgba(12,16,28,0.78)");
  drawWord(ctx, word, bx, by, c);
}
var FOOTBALL_LANCE_MS = 7e3;
var FOOTBALL_GOAL_AT = 0.8;
function footballLance(t2, s) {
  const k = Math.floor((t2 + s % 997 * 13) / FOOTBALL_LANCE_MS);
  const p = frac((t2 + s % 997 * 13) / FOOTBALL_LANCE_MS);
  return { lance: k, progress: p, right: (h32(s, k) & 1) === 1, period: FOOTBALL_LANCE_MS, goalAt: FOOTBALL_GOAL_AT };
}
function drawFootball(ctx, x, y, w, h, t2, s) {
  const { lance: k, progress: p } = footballLance(t2, s);
  fill(ctx, x, y, w, h, "#3f9a4a");
  for (let i = 0; i * 4 < w; i += 2) fill(ctx, x + i * 4, y, 4, h, "#48a855");
  const mx = x + Math.floor(w / 2);
  const my = y + Math.floor(h / 2);
  fill(ctx, mx, y, 1, h, "#cfeccd");
  if (h >= 9) {
    fill(ctx, mx - 2, my - 1, 1, 3, "#cfeccd");
    fill(ctx, mx + 2, my - 1, 1, 3, "#cfeccd");
    fill(ctx, mx - 1, my - 2, 3, 1, "#cfeccd");
    fill(ctx, mx - 1, my + 2, 3, 1, "#cfeccd");
  }
  const gh = Math.max(3, Math.floor(h / 3));
  fill(ctx, x, my - Math.floor(gh / 2), 1, gh, "#ffffff");
  fill(ctx, x + w - 1, my - Math.floor(gh / 2), 1, gh, "#ffffff");
  const right = footballLance(t2, s).right;
  const u = Math.min(1, p / 0.8);
  const ease = u * u * (3 - 2 * u);
  const span = Math.floor(w / 2) - 1;
  const bx = mx + Math.round((right ? 1 : -1) * span * ease);
  const sway = Math.round(Math.sin(u * Math.PI * 3 + s % 7) * Math.max(1, (h - 6) / 3) * (1 - ease));
  const by = my + sway;
  for (let i = 0; i < 6; i++) {
    const red = i < 3;
    const hh = h32(s + i * 31, 7);
    const baseX = mx + (red ? -1 : 1) * Math.floor(w / 2 * (0.25 + i % 3 * 0.22));
    const baseY = y + 2 + Math.floor((i % 3 + 0.5) * ((h - 4) / 3));
    const pull = 0.35 + hh % 5 * 0.08;
    const jx = Math.round(Math.sin(t2 / (420 + hh % 300) + i) * 1.2);
    const px = Math.round(baseX + (bx - baseX) * pull) + jx;
    const py = Math.round(baseY + (by - baseY) * pull * 0.6);
    fill(ctx, px, py - 1, 1, 2, red ? "#e8454a" : "#3d7ce0");
  }
  fill(ctx, bx, by + 1, 1, 1, "rgba(10,40,10,0.45)");
  fill(ctx, bx, by, 1, 1, "#ffffff");
  if (w >= 16 && h >= 9) {
    const goals = [0, 0];
    for (let j = k - k % 4; j < k; j++) goals[h32(s, j) & 1]++;
    fill(ctx, x + 1, y + 1, 11, 3, "rgba(12,16,28,0.8)");
    fill(ctx, x + 2, y + 2, 1, 1, "#e8454a");
    for (let g = 0; g < goals[0]; g++) fill(ctx, x + 4 + g, y + 2, 1, 1, "#ffffff");
    fill(ctx, x + 9, y + 2, 1, 1, "#3d7ce0");
    for (let g = 0; g < goals[1]; g++) fill(ctx, x + 8 - g - 1, y + 2, 1, 1, "#9fc4ff");
  }
  if (p >= FOOTBALL_GOAL_AT) {
    const blink = Math.floor(t2 / 180) % 2 === 0;
    const c = blink ? "#ffd84d" : "#ffffff";
    fill(ctx, x, y, w, 1, c);
    fill(ctx, x, y + h - 1, w, 1, c);
    fill(ctx, x, y, 1, h, c);
    fill(ctx, x + w - 1, y, 1, h, c);
    if (w >= 15 && h >= 9) banner(ctx, "GOL", x, y, w, h, c);
  }
}
function soapFace(ctx, cx, cy, sc, skin, hair, long, look, blush) {
  const fw = 6 * sc;
  const fh = 7 * sc;
  const fx = cx - Math.floor(fw / 2);
  const fy = cy - Math.floor(fh / 2);
  if (long) fill(ctx, fx - sc, fy, fw + 2 * sc, fh + 2 * sc, hair);
  fill(ctx, fx, fy + sc, fw, fh - sc, skin);
  fill(ctx, fx + sc, fy + fh, fw - 2 * sc, sc, skin);
  fill(ctx, fx, fy - sc, fw, 2 * sc, hair);
  if (!long) fill(ctx, fx, fy + sc, sc, 2 * sc, hair);
  const ex = look === 0 ? sc : 0;
  fill(ctx, fx + sc + ex, fy + 3 * sc, sc, sc, "#2b2236");
  fill(ctx, fx + 4 * sc + ex - sc, fy + 3 * sc, sc, sc, "#2b2236");
  if (blush) {
    fill(ctx, fx + sc - (sc > 1 ? 0 : 1) + ex, fy + 4 * sc + (sc > 1 ? 1 : 0), sc, sc > 1 ? 1 : 1, "#f08a96");
    fill(ctx, fx + 4 * sc + ex - sc + (sc > 1 ? 0 : 1), fy + 4 * sc + (sc > 1 ? 1 : 0), sc, 1, "#f08a96");
  }
  fill(ctx, fx + 2 * sc + ex, fy + 5 * sc, Math.max(1, sc + Math.floor(sc / 2)), Math.max(1, Math.floor(sc / 2)), "#b4475a");
}
function heart(ctx, x, y, c) {
  fill(ctx, x, y, 1, 1, c);
  fill(ctx, x + 2, y, 1, 1, c);
  fill(ctx, x, y + 1, 3, 1, c);
  fill(ctx, x + 1, y + 2, 1, 1, c);
}
function drawSoap(ctx, x, y, w, h, t2, s) {
  const CUT = 2600;
  const shot = Math.floor((t2 + s % 97 * 31) / CUT) % 4;
  const wall = ["#c98a6a", "#b77a62", "#d6a27c", "#8f6f9e"][s % 4];
  fill(ctx, x, y, w, h, wall);
  fill(ctx, x, y + h - Math.max(2, Math.floor(h / 5)), w, Math.max(2, Math.floor(h / 5)), mix(wall, "#2b2236", 0.35));
  fill(ctx, x + w - Math.floor(w / 3), y + 1, Math.floor(w / 4), Math.floor(h / 2), "#ffd59a");
  fill(ctx, x + w - Math.floor(w / 3) + Math.floor(w / 8), y + 1, 1, Math.floor(h / 2), mix(wall, "#2b2236", 0.2));
  const sc = h >= 13 ? 2 : 1;
  const her = { skin: "#f2c3a0", hair: "#5a2f24" };
  const him = { skin: "#c98f68", hair: "#2b2530" };
  const my = y + Math.floor(h / 2) + (sc > 1 ? 1 : 0);
  if (shot === 0) soapFace(ctx, x + Math.floor(w / 2), my, sc, her.skin, her.hair, true, 0, true);
  else if (shot === 1) soapFace(ctx, x + Math.floor(w / 2), my, sc, him.skin, him.hair, false, 1, false);
  else {
    const s1 = w >= 34 ? sc : 1;
    soapFace(ctx, x + Math.floor(w * 0.3), my, s1, her.skin, her.hair, true, 0, shot === 3);
    soapFace(ctx, x + Math.floor(w * 0.7), my, s1, him.skin, him.hair, false, 1, false);
    if (shot === 3) {
      for (let i = 0; i < 2; i++) {
        const life = frac((t2 + i * 700) / 1400);
        heart(ctx, x + Math.floor(w / 2) - 1 + (i ? 1 : -1), y + h - 3 - Math.floor(life * (h - 2)), i ? "#ff7aa8" : "#ff4f7e");
      }
    }
  }
}
function drawCartoon(ctx, x, y, w, h, t2, s) {
  fill(ctx, x, y, w, h, "#7fd3ff");
  fill(ctx, x, y, w, Math.floor(h / 3), "#9fe0ff");
  const gh = Math.max(2, Math.floor(h / 4));
  fill(ctx, x, y + h - gh, w, gh, "#6cc04a");
  fill(ctx, x, y + h - gh, w, 1, "#8ee070");
  fill(ctx, x + w - 4, y + 1, 3, 3, "#ffd84d");
  fill(ctx, x + w - 3, y + 2, 1, 1, "#fff2a8");
  for (let i = 0; i < 2; i++) {
    const cx = x + w - 1 - Math.floor(frac(t2 / (9e3 + i * 4e3) + i * 0.5 + s % 5 * 0.1) * (w + 8));
    const cy = y + 1 + i * 3;
    fill(ctx, cx, cy + 1, 5, 2, "#ffffff");
    fill(ctx, cx + 1, cy, 3, 1, "#ffffff");
  }
  const run = frac(t2 / 5200 + s % 11 * 0.09);
  const ground = y + h - gh;
  const hop = Math.abs(Math.sin(t2 / 260 % Math.PI)) * Math.max(2, h / 3);
  const px = x + Math.floor(run * (w + 6)) - 3;
  const py = ground - 4 - Math.round(hop);
  fill(ctx, px, py, 4, 4, "#ff7ab8");
  fill(ctx, px + 1, py + 1, 1, 1, "#2b2236");
  fill(ctx, px + 3, py + 1, 1, 1, "#2b2236");
  fill(ctx, px + 1, py + 3, 2, 1, "#d84a8a");
  const qx = px - 7;
  const qy = ground - 3 - Math.round(Math.abs(Math.sin((t2 / 260 + 1.2) % Math.PI)) * Math.max(1, h / 4));
  fill(ctx, qx, qy, 3, 3, "#ffd84d");
  fill(ctx, qx + 2, qy + 1, 1, 1, "#2b2236");
}
function drawRace(ctx, x, y, w, h, t2, s) {
  const half = Math.floor(h / 2);
  const cars = ["#e8454a", "#3d7ce0"];
  for (let i = 0; i < 2; i++) {
    const hy = y + i * (h - half);
    const hh = i === 0 ? half : h - half;
    fill(ctx, x, hy, w, hh, "#6a7280");
    fill(ctx, x, hy, w, 1, "#4caf50");
    fill(ctx, x, hy + hh - 1, w, 1, "#4caf50");
    const speed = 0.045 + i * 6e-3;
    const off = Math.floor(t2 * speed + s % 13) % 6;
    const lane = hy + Math.floor(hh / 2);
    for (let lx = -off; lx < w; lx += 6) fill(ctx, x + lx, lane, 3, 1, "#f4f4f0");
    const tree = Math.floor(t2 * speed * 0.8 + i * 9) % (w + 6);
    fill(ctx, x + w - tree, hy, 2, 1, "#2e7d32");
    const lead = Math.sin(t2 / 2300 + s % 9 + i * Math.PI);
    const cx = x + Math.floor(w * 0.3) + Math.round(lead * Math.max(1, w / 8));
    const cy = lane - 1 + (Math.floor(t2 / 130 + i) % 2 === 0 ? 0 : hh >= 6 ? 1 : 0);
    fill(ctx, cx, cy, 4, 2, cars[i]);
    fill(ctx, cx + 2, cy, 1, 1, "#cfe6ff");
    fill(ctx, cx, cy + 2 <= hy + hh - 2 ? cy + 2 : cy + 1, 1, 1, "#1d2029");
    fill(ctx, cx + 3, cy + 2 <= hy + hh - 2 ? cy + 2 : cy + 1, 1, 1, "#1d2029");
  }
  fill(ctx, x, y + half - (h % 2 === 0 ? 1 : 0), w, 1, "#11141c");
}
function drawFight(ctx, x, y, w, h, t2, s) {
  const ROUND = 9e3;
  const tt = t2 + s % 991 * 17;
  const k = Math.floor(tt / ROUND);
  const p = frac(tt / ROUND);
  fill(ctx, x, y, w, h, "#3b2a6b");
  fill(ctx, x, y + Math.floor(h / 3), w, Math.floor(h / 3), "#4b3784");
  const floorH = Math.max(2, Math.floor(h / 4));
  fill(ctx, x, y + h - floorH, w, floorH, "#7a4f2a");
  fill(ctx, x, y + h - floorH, w, 1, "#a8723f");
  const loser = h32(s, k) & 1;
  const bw = Math.max(3, Math.floor(w / 2) - 2);
  const fight = Math.min(1, p / 0.82);
  const lifeOf = (who) => Math.max(0, 1 - fight * (who === loser ? 1 : 0.55));
  for (let who = 0; who < 2; who++) {
    const bx = who === 0 ? x + 1 : x + w - 1 - bw;
    fill(ctx, bx, y + 1, bw, 2, "#5a1d2a");
    const lw = Math.round(bw * lifeOf(who));
    if (lw > 0) fill(ctx, who === 0 ? bx : bx + bw - lw, y + 1, lw, 2, lifeOf(who) > 0.35 ? "#ffd84d" : "#ff6b4a");
  }
  const ground = y + h - floorH;
  const gap = Math.max(3, Math.round(w * (0.18 + 0.12 * Math.abs(Math.sin(tt / 900)))));
  const mx = x + Math.floor(w / 2);
  const hitter = h32(s, Math.floor(tt / 300)) % 3;
  const ko = p >= 0.82;
  for (let who = 0; who < 2; who++) {
    const dir = who === 0 ? 1 : -1;
    const fx = who === 0 ? mx - gap - 2 : mx + gap;
    const down = ko && who === loser;
    const body = who === 0 ? "#e8454a" : "#3d7ce0";
    const hit = !ko && hitter === 1 - who;
    if (down) {
      fill(ctx, fx - 1, ground - 2, 4, 2, body);
      fill(ctx, who === 0 ? fx - 3 : fx + 3, ground - 2, 2, 2, "#f2c3a0");
      continue;
    }
    const bob = Math.floor(tt / 220 + who) % 2;
    fill(ctx, fx, ground - 7 + bob, 2, 2, hit ? "#ffffff" : "#f2c3a0");
    fill(ctx, fx, ground - 5 + bob, 2, 3, hit ? "#ffffff" : body);
    fill(ctx, fx, ground - 2, 1, 2, "#2b2530");
    fill(ctx, fx + 1, ground - 2, 1, 2, "#2b2530");
    const punching = !ko && hitter === who;
    const ax = dir > 0 ? fx + 2 : fx - (punching ? 3 : 1);
    fill(ctx, ax, ground - 5 + bob, punching ? 3 : 1, 1, "#f2c3a0");
  }
  if (ko && Math.floor(tt / 200) % 2 === 0 && w >= 12 && h >= 9) banner(ctx, "KO", x, y, w, h, "#ffd84d");
}
function bounce(v, span) {
  const p = frac(v / (span * 2)) * span * 2;
  return Math.floor(p < span ? p : span * 2 - p);
}
var SKY = [
  [0, "#0b1230", "#1f2b57"],
  [4.6, "#0e1838", "#28335f"],
  [5.6, "#38397a", "#e48a6c"],
  [6.6, "#6ea6df", "#f5c99c"],
  [8, "#79b8eb", "#d2ebfa"],
  [16, "#70b0e8", "#d8edf8"],
  [17.4, "#5f86c8", "#f5b37c"],
  [18.4, "#4a4f96", "#ef8a68"],
  [19.4, "#26295f", "#7a4e86"],
  [20.4, "#111b42", "#2b3565"],
  [24, "#0b1230", "#1f2b57"]
];
function skyAt(hour) {
  const hr = (hour % 24 + 24) % 24;
  let i = 0;
  while (i < SKY.length - 2 && SKY[i + 1][0] <= hr) i++;
  const [h0, t0, b0] = SKY[i];
  const [h1, t1, b1] = SKY[i + 1];
  const u = (hr - h0) / Math.max(1e-3, h1 - h0);
  const night = hr < 5 || hr > 20 ? 1 : hr < 6.2 ? Math.max(0, (6.2 - hr) / 1.2) : hr > 19 ? Math.min(1, (hr - 19) / 1.2) : 0;
  const day = hr > 7 && hr < 17 ? 1 : hr >= 6 && hr <= 7 ? hr - 6 : hr >= 17 && hr <= 18.5 ? (18.5 - hr) / 1.5 : 0;
  return { top: mix(t0, t1, u), bottom: mix(b0, b1, u), night, day };
}
function drawWindowView(ctx, r, hour, t2, seed) {
  const x = Math.round(r.x);
  const y = Math.round(r.y);
  const w = Math.round(r.w);
  const h = Math.round(r.h);
  if (w <= 0 || h <= 0) return;
  clipTo(x, y, w, h);
  const s = seed >>> 0;
  const sky = skyAt(hour);
  for (let i = 0; i < h; i++) fill(ctx, x, y + i, w, 1, mix(sky.top, sky.bottom, i / Math.max(1, h - 1)));
  if (sky.night > 0.3) {
    for (let k2 = 0; k2 < 7; k2++) {
      const hh = h32(s, k2 + 101);
      const sx = x + hh % w;
      const sy = y + (hh >>> 8) % Math.max(1, Math.floor(h * 0.55));
      const tw = Math.floor(t2 / 600 + k2) % 5 === 0;
      fill(ctx, sx, sy, 1, 1, tw ? "#8090c0" : "#f2f4ff");
    }
    const mx = x + Math.floor(w * 0.72);
    fill(ctx, mx, y + 2, 3, 3, "#f4efd2");
    fill(ctx, mx + 2, y + 2, 1, 1, sky.top);
    fill(ctx, mx, y + 4, 1, 1, "#d9d2ad");
  }
  const hr = (hour % 24 + 24) % 24;
  if (hr > 5.6 && hr < 19) {
    const p = (hr - 5.6) / 13.4;
    const sx = x + Math.floor(p * (w - 3));
    const sy = y + Math.floor((1 - Math.sin(p * Math.PI)) * (h * 0.55)) + 1;
    const warm = sky.day < 0.7;
    fill(ctx, sx - 1, sy, 5, 3, warm ? "rgba(255,190,120,0.35)" : "rgba(255,250,210,0.35)");
    fill(ctx, sx, sy, 3, 3, warm ? "#ffcf86" : "#fff6c8");
  }
  if (sky.night < 0.8) {
    const cloud = sky.day > 0.5 ? "rgba(255,255,255,0.9)" : "rgba(255,214,190,0.75)";
    for (let k2 = 0; k2 < 2; k2++) {
      const hh = h32(s, k2 + 7);
      const span = w + 12;
      const cx = x - 6 + Math.floor(frac(t2 / 1e3 * (0.35 + k2 * 0.2) / span + hh % 100 / 100) * span);
      const cy = y + 2 + k2 * 3 + (hh >>> 4) % 2;
      const cw = 5 + hh % 3;
      for (let i = 0; i < cw; i++) {
        const xx = cx + i;
        if (xx < x || xx >= x + w) continue;
        fill(ctx, xx, cy + 1, 1, 1, cloud);
        if (i > 0 && i < cw - 1) fill(ctx, xx, cy, 1, 1, cloud);
      }
    }
  }
  const city = mix("#8ea8c6", "#1a2138", Math.max(sky.night, 1 - sky.day) * 0.9);
  const cityFar = mix("#b3c6dc", "#262f4d", Math.max(sky.night, 1 - sky.day) * 0.9);
  let bx = x;
  let k = 0;
  while (bx < x + w) {
    const hh = h32(s, k + 300);
    const bw = 3 + hh % 4;
    const bh = 3 + (hh >>> 4) % Math.max(2, Math.floor(h * 0.42));
    const far = (hh >>> 9) % 3 === 0;
    const ww = Math.min(bw, x + w - bx);
    fill(ctx, bx, y + h - bh - (far ? 2 : 0), ww, bh + (far ? 2 : 0), far ? cityFar : city);
    if (sky.night > 0.2) {
      for (let wy = y + h - bh + 1; wy < y + h - 1; wy += 2) {
        for (let wx = bx + 1; wx < bx + ww - 1; wx += 2) {
          const on = h32(s + wx * 31, wy) % 3 === 0;
          if (on) fill(ctx, wx, wy, 1, 1, Math.floor(t2 / 3e3 + wx + wy) % 17 === 0 ? "#c99a40" : "#f7d77a");
        }
      }
    } else if (!far && bw > 3) {
      for (let wy = y + h - bh + 1; wy < y + h - 1; wy += 2) fill(ctx, bx + 1, wy, ww - 2, 1, mix(city, "#e6f0fa", 0.35));
    }
    bx += bw;
    k++;
  }
}
function drawClock(ctx, r, date) {
  clipTo(Math.round(r.x), Math.round(r.y), Math.round(r.w), Math.round(r.h));
  const cx = r.x + r.w / 2;
  const cy = r.y + r.h / 2;
  const sec = date.getSeconds();
  const min = date.getMinutes() + sec / 60;
  const hr = date.getHours() % 12 + min / 60;
  const hand = (angle, len, color) => {
    const a = angle - Math.PI / 2;
    const steps = Math.ceil(len * 2);
    let lx = -999;
    let ly = -999;
    for (let i = 1; i <= steps; i++) {
      const d = len * i / steps;
      const px = Math.floor(cx + Math.cos(a) * d);
      const py = Math.floor(cy + Math.sin(a) * d);
      if (px === lx && py === ly) continue;
      fill(ctx, px, py, 1, 1, color);
      lx = px;
      ly = py;
    }
  };
  const size = Math.min(r.w, r.h);
  hand(hr / 12 * Math.PI * 2, size * 0.26, "#2b2f3b");
  hand(min / 60 * Math.PI * 2, size * 0.4, "#3a3f4b");
  hand(sec / 60 * Math.PI * 2, size * 0.38, "rgba(224,90,90,0.85)");
  fill(ctx, Math.floor(cx), Math.floor(cy), 1, 1, "#e05a5a");
}

// client/src/art/core/sprite.ts
function floorSheet(wTiles, hTiles, up, side = 4, down = 3) {
  const buf = new PixelBuf(wTiles * TILE + side * 2, up + hTiles * TILE + down);
  buf.ox = side;
  buf.oy = up;
  return { buf, ax: side + wTiles * TILE / 2, ay: up + hTiles * TILE };
}
function wallSheet(wTiles, side = 2) {
  const up = TILE * 2 + 4;
  const buf = new PixelBuf(wTiles * TILE + side * 2, up + 2);
  buf.ox = side;
  buf.oy = up;
  return { buf, ax: side + wTiles * TILE / 2, ay: up };
}
function rectAt(s, x, y, w, h) {
  return { x: x + s.buf.ox, y: y + s.buf.oy, w, h };
}
function trim(s) {
  const b = s.buf.bounds();
  if (!b) return s;
  const buf = s.buf.crop(b.x, b.y, b.w, b.h);
  let rects;
  if (s.rects) {
    rects = {};
    for (const [k, r] of Object.entries(s.rects)) {
      rects[k] = { x: r.x - b.x, y: r.y - b.y, w: r.w, h: r.h };
    }
  }
  return { buf, ax: s.ax - b.x, ay: s.ay - b.y, rects };
}

// client/src/art/furniture/kit.ts
var M = {
  oak: ramp("#d9b88e", 0.06),
  oakDark: ramp("#b88c5e", 0.06),
  white: ramp("#e9e8e4", 0.045),
  walnut: ramp("#7a5a45", 0.065),
  steel: ramp("#b9c0ca", 0.06),
  steelDark: ramp("#6d7583", 0.07),
  graphite: ramp("#474d5c", 0.065),
  plastic: ramp("#e4e6ea", 0.045),
  stone: ramp("#e8e6e1", 0.04),
  terracotta: ramp("#c9714a", 0.07),
  ceramic: ramp("#eeebe4", 0.05),
  leaf: ramp("#4c9a55", 0.08),
  leafDark: ramp("#2f7044", 0.07),
  cardboard: ramp("#c99a5e", 0.06),
  blueFabric: ramp("#4f78b8", 0.07),
  orange: ramp("#ec8a3c", 0.07)
};
var ACCENTS2 = ["#3f7fd8", "#ec8a3c", "#4cae6a", "#e05a5a", "#f2c14e", "#8d66cf", "#36b0b0", "#e47aa8"];
var SCREEN_BG = "#22324f";
function rngOf(seed, salt = 0) {
  return mulberry32((seed * 2654435761 ^ salt * 40503 ^ 1540483477) >>> 0);
}
function pick(r, arr) {
  return arr[Math.floor(r() * arr.length) % arr.length];
}
function topFace(b, x, y, w, h, m) {
  b.rect(x, y, w, h, m.lt);
  if (h > 2) b.hline(x, x + w - 1, y, m.base);
  b.hline(x, x + w - 1, y + h - 1, m.hi);
}
function frontFace(b, x, y, w, h, m) {
  b.rect(x, y, w, h, m.base);
  b.hline(x, x + w - 1, y + h - 1, m.dk);
  b.vline(x + w - 1, y, y + h - 1, m.dk);
  if (h > 1) b.hline(x, x + w - 1, y, m.base);
}
function woodGrain(b, x, y, w, h, m, seed, vertical = false) {
  const r = rngOf(seed, 7);
  if (vertical) {
    for (let xx = x + 2; xx < x + w - 1; xx += 3 + Math.floor(r() * 2)) {
      const y0 = y + Math.floor(r() * h);
      const len = 2 + Math.floor(r() * (h - 1));
      for (let yy = y0; yy < Math.min(y + h, y0 + len); yy++) b.set(xx, yy, m.base);
    }
    return;
  }
  for (let yy = y + 1; yy < y + h - 1; yy += 2 + Math.floor(r() * 2)) {
    const x0 = x + Math.floor(r() * w);
    const len = 3 + Math.floor(r() * (w / 2));
    for (let xx = x0; xx < Math.min(x + w, x0 + len); xx++) b.set(xx, yy, m.base);
  }
}
function contact(b, x, y, w, h, alpha = 0.2) {
  const c = `rgba(28,32,52,${alpha})`;
  const c2 = `rgba(28,32,52,${alpha * 0.55})`;
  for (let yy = y; yy < y + h; yy++) {
    for (let xx = x; xx < x + w; xx++) {
      const corner = (xx === x || xx === x + w - 1) && (yy === y || yy === y + h - 1);
      if (corner) continue;
      const edge = xx === x || xx === x + w - 1 || yy === y + h - 1;
      b.under(xx, yy, edge ? c2 : c);
    }
  }
}
function underRect(b, x, y, w, h, c) {
  for (let yy = y; yy < y + h; yy++) for (let xx = x; xx < x + w; xx++) b.under(xx, yy, c);
}
function glass(b, x, y, w, h, opts = {}) {
  const a = opts.alpha ?? 0.42;
  b.rect(x, y, w, h, `rgba(168,212,238,${a})`);
  if (opts.streaks === false) return;
  const period = opts.period ?? 9;
  for (let k = -h + (opts.offset ?? 0); k < w; k += period) {
    for (let i = 0; i < h; i++) {
      const xx = x + k + (h - 1 - i);
      const yy = y + i;
      if (xx >= x && xx < x + w) b.set(xx, yy, "rgba(255,255,255,0.42)");
      if (xx + 1 >= x && xx + 1 < x + w) b.set(xx + 1, yy, "rgba(255,255,255,0.22)");
    }
  }
  b.hline(x, x + w - 1, y, "rgba(255,255,255,0.35)");
}
var SURFACE_SHADOW = "rgba(60,40,40,0.2)";
var SURFACE_SHADOW_LIGHT = "rgba(40,46,70,0.3)";
function mug(b, x, y, color) {
  b.hline(x + 1, x + 3, y + 3, SURFACE_SHADOW);
  b.hline(x, x + 2, y, "#f4f2ee");
  b.set(x + 1, y, "#6b4226");
  b.rect(x, y + 1, 3, 2, color);
  b.set(x, y + 1, shade(color, 0.12));
  b.set(x + 2, y + 2, shade(color, -0.12));
  b.set(x + 3, y + 1, shade(color, -0.08));
  b.set(x + 3, y + 2, shade(color, -0.15));
}
function papers(b, x, y, w = 6, h = 4, tone = "light") {
  const on = tone === "onLight";
  b.hline(x + 1, x + w, y + h, on ? SURFACE_SHADOW_LIGHT : SURFACE_SHADOW);
  if (on) b.vline(x + w, y, y + h - 1, SURFACE_SHADOW_LIGHT);
  b.rect(x + 1, y - 1, w, h, on ? "#c4bfb2" : "#dedad0");
  b.rect(x, y, w, h, on ? "#fbfaf6" : "#f8f7f3");
  b.hline(x, x + w - 1, y + h - 1, on ? "#b9b3a6" : "#d6d2c8");
  if (on) b.vline(x + w - 1, y, y + h - 1, "#cfcabd");
  for (let i = 1; i < h - 1; i++) b.hline(x + 1, x + 1 + Math.max(1, w - 3 - i % 2), y + i, on ? "#93a0b4" : "#b9c2d0");
}
function keyboard(b, x, y, w = 10, tone = "light") {
  const pal = tone === "dark" ? { base: "#3d4250", key: "#5a6070", edge: "#2a2e38", sh: SURFACE_SHADOW } : tone === "onLight" ? { base: "#b9c0cc", key: "#e4e8ee", edge: "#7d8696", sh: SURFACE_SHADOW_LIGHT } : { base: "#d9dce2", key: "#f4f5f7", edge: "#a9aeb8", sh: SURFACE_SHADOW };
  b.hline(x + 1, x + w, y + 3, pal.sh);
  b.rect(x, y, w, 3, pal.base);
  for (let i = 0; i < w - 1; i += 2) {
    b.set(x + 1 + i, y, pal.key);
    b.set(x + i, y + 1, pal.key);
  }
  b.hline(x, x + w - 1, y + 2, pal.edge);
  if (tone === "onLight") {
    b.vline(x, y, y + 2, "#a3abb8");
    b.vline(x + w - 1, y, y + 2, pal.edge);
  }
}
function mouse(b, x, y, tone = "light") {
  const on = tone === "onLight";
  const dark = tone === "dark";
  b.hline(x + 1, x + 2, y + 2, on ? SURFACE_SHADOW_LIGHT : SURFACE_SHADOW);
  if (on) b.set(x + 2, y + 1, SURFACE_SHADOW_LIGHT);
  b.rect(x, y, 2, 2, dark ? "#3d4250" : on ? "#c3c9d3" : "#eceef1");
  b.set(x + 1, y + 1, dark ? "#2a2e38" : on ? "#7d8696" : "#b4b9c2");
  if (on) b.set(x, y, "#e4e8ee");
}
function monitorFront(b, x, y, w = 16, h = 11) {
  const body = "#2c313d";
  b.hline(x + 3, x + w - 2, y + h + 3, SURFACE_SHADOW);
  b.rect(x, y, w, h, body);
  b.hline(x, x + w - 1, y, "#3e4554");
  b.vline(x, y, y + h - 1, "#363c4a");
  b.hline(x, x + w - 1, y + h - 1, "#232732");
  const sx = x + 1;
  const sy = y + 1;
  const sw = w - 2;
  const sh = h - 2;
  b.rect(sx, sy, sw, sh, SCREEN_BG);
  b.rect(sx, sy, sw, 1, "#2a3d5f");
  for (let i = 0; i < sh; i++) b.set(sx + sw - 3 - i, sy + i, "#2f4569");
  b.set(x + w - 2, y + h - 1, "#5fd07a");
  const cx = x + Math.floor(w / 2) - 1;
  b.rect(cx, y + h, 2, 2, "#4a5060");
  b.rect(cx - 2, y + h + 2, 6, 1, "#5b6272");
  b.set(cx - 2, y + h + 2, "#6b7282");
  return { x: sx, y: sy, w: sw, h: sh };
}
function staticScreen(b, r, kind, seed) {
  const { x, y, w, h } = r;
  const rnd = rngOf(seed, 41);
  if (kind === "sheet") {
    b.rect(x, y, w, h, "#b4c0d2");
    b.hline(x, x + w - 1, y, "#5f86c4");
    b.vline(x, y + 1, y + h - 1, "#9aa8bd");
    for (let yy = y + 2; yy < y + h; yy += 2) b.hline(x + 1, x + w - 1, yy, "#a2afc3");
    for (let xx = x + 4; xx < x + w; xx += 4) b.vline(xx, y + 1, y + h - 1, "#a2afc3");
    for (let k = 0; k < 3; k++) {
      const cx = x + 1 + 4 * Math.floor(rnd() * Math.max(1, Math.floor((w - 1) / 4)));
      const cy = y + 1 + 2 * Math.floor(rnd() * Math.max(1, Math.floor((h - 1) / 2)));
      b.rect(cx, cy, Math.min(3, x + w - cx), 1, pick(rnd, ["#6fa784", "#d29b58", "#7d9ad0"]));
    }
    return;
  }
  if (kind === "chart") {
    b.rect(x, y, w, h, "#22304a");
    b.hline(x + 1, x + Math.max(1, Math.floor(w / 2)), y + 1, "#6d7f9e");
    const base = y + h - 1;
    b.hline(x, x + w - 1, base, "#3d4f70");
    const cols = ["#4a86c8", "#4fae7a", "#d09a4a"];
    for (let xx = x + 1, i = 0; xx < x + w - 1; xx += 2, i++) {
      const bh = Math.max(1, Math.min(h - 3, 1 + Math.floor(rnd() * (h - 3)) + Math.floor(i / 2)));
      b.vline(xx, base - bh, base - 1, cols[i % cols.length]);
    }
    return;
  }
  const syn = ["#a0628e", "#4f8fa6", "#a8a35f", "#4f9c68", "#8a72b0", "#b08156"];
  b.rect(x, y, w, h, "#232a3d");
  b.vline(x, y, y + h - 1, "#2c3449");
  for (let yy = y + 1; yy < y + h; yy += 2) {
    let cx = x + 2 + Math.floor(rnd() * 3);
    const tokens = 1 + Math.floor(rnd() * 3);
    for (let k = 0; k < tokens && cx < x + w - 1; k++) {
      const tw = Math.min(1 + Math.floor(rnd() * 4), x + w - 1 - cx);
      b.hline(cx, cx + tw - 1, yy, pick(rnd, syn));
      cx += tw + 1;
    }
  }
}
function monitorBack(b, x, y, w = 16, h = 10, tone = "light") {
  const p = tone === "mid" ? { hi: "#b4bcc8", lt: "#a3abb8", base: "#8f98a6", dk: "#747d8c", line: "#454c5a", stand: "#6b7383", foot: "#596170" } : { hi: "#e6eaf0", lt: "#d8dee6", base: "#c9d0da", dk: "#aab3c0", line: "#5b6577", stand: "#9aa3b0", foot: "#7d8696" };
  const cx = x + Math.floor(w / 2);
  b.hline(x + 2, x + w - 1, y + h + 3, SURFACE_SHADOW_LIGHT);
  b.rect(cx - 4, y + h + 1, 8, 2, p.foot);
  b.hline(cx - 4, cx + 3, y + h + 1, p.stand);
  b.set(cx - 4, y + h + 2, p.line);
  b.set(cx + 3, y + h + 2, p.line);
  b.rect(cx - 1, y + h - 1, 2, 3, p.stand);
  b.vline(cx, y + h - 1, y + h + 1, p.dk);
  b.rect(x, y, w, h, p.base);
  b.hline(x + 1, x + w - 2, y + 1, p.lt);
  b.vline(x + 1, y + 1, y + h - 2, p.lt);
  b.vline(x + w - 2, y + 1, y + h - 2, p.dk);
  b.hline(x + 1, x + w - 2, y + h - 2, p.dk);
  b.hline(x, x + w - 1, y, p.hi);
  b.vline(x, y + 1, y + h - 1, p.line);
  b.vline(x + w - 1, y + 1, y + h - 1, p.line);
  b.hline(x, x + w - 1, y + h - 1, p.line);
  b.set(x, y, p.lt);
  b.set(x + w - 1, y, p.dk);
  for (let xx = x + 3; xx <= x + w - 4; xx += 2) b.set(xx, y + 2, p.dk);
  b.rect(cx - 3, y + 4, 6, Math.max(2, h - 6), p.lt);
  b.hline(cx - 3, cx + 2, y + 4, p.hi);
  b.hline(cx - 3, cx + 2, y + 4 + Math.max(2, h - 6) - 1, p.dk);
  b.vline(cx + 2, y + 5, y + 4 + Math.max(2, h - 6) - 1, p.dk);
  b.set(cx - 1, y + 5, tone === "mid" ? "#cfd5de" : "#f6f8fb");
  b.set(cx, y + 5, tone === "mid" ? "#cfd5de" : "#f6f8fb");
  b.vline(cx + 2, y + h, y + h + 2, p.line);
}
function pencilCup(b, x, y) {
  b.set(x, y - 2, "#e05a5a");
  b.set(x + 1, y - 3, "#3f7fd8");
  b.set(x + 2, y - 2, "#f2c14e");
  b.rect(x, y - 1, 3, 3, "#5b6272");
  b.set(x, y - 1, "#7a8292");
}
function smallSucculent(b, x, y) {
  b.rect(x, y, 4, 3, "#e3e1db");
  b.set(x + 3, y + 1, "#c2bfb7");
  b.set(x + 3, y + 2, "#c2bfb7");
  b.set(x + 1, y - 1, "#6fbf6a");
  b.set(x + 2, y - 1, "#4c9a55");
  b.set(x, y - 2, "#6fbf6a");
  b.set(x + 3, y - 2, "#4c9a55");
  b.set(x + 1, y - 3, "#8fd68a");
  b.set(x + 2, y - 2, "#3e8a4c");
}
function photoFrame(b, x, y) {
  b.rect(x, y, 4, 4, "#3a3f4b");
  b.rect(x + 1, y + 1, 2, 2, "#8fc8f0");
  b.set(x + 1, y + 2, "#6fbf6a");
}
function book(b, x, y, w, h, color) {
  b.rect(x, y, w, h, color);
  b.vline(x, y, y + h - 1, shade(color, 0.1));
  b.vline(x + w - 1, y, y + h - 1, shade(color, -0.12));
  if (h > 4) b.hline(x, x + w - 1, y + 1, shade(color, 0.22));
  if (h > 6 && w > 1) b.hline(x, x + w - 1, y + h - 3, shade(color, 0.22));
}
function foliage(b, cx, cy, rx, ry, m, seed) {
  const r = rngOf(seed, 3);
  b.ellipse(cx, cy + 0.5, rx, ry, m.dd);
  const bubbles = [];
  const br = Math.max(1.6, Math.min(rx, ry) * 0.55);
  for (let gy = -ry + br * 0.6; gy <= ry - br * 0.4; gy += br * 1.05) {
    for (let gx = -rx + br * 0.6; gx <= rx - br * 0.4; gx += br * 1.15) {
      const jx = gx + (r() - 0.5) * br * 0.7;
      const jy = gy + (r() - 0.5) * br * 0.6;
      if ((jx / rx) ** 2 + (jy / ry) ** 2 > 0.82) continue;
      bubbles.push([cx + jx, cy + jy, br * (0.85 + r() * 0.35)]);
    }
  }
  bubbles.sort((a, c) => a[1] - c[1]);
  for (const [bx, by, rad] of bubbles) {
    const low = (by - cy) / ry;
    const left = (cx - bx) / rx;
    const body = low > 0.35 ? m.dk : low > -0.2 || left < -0.4 ? m.base : m.lt;
    for (let y = Math.floor(by - rad); y <= Math.ceil(by + rad); y++) {
      for (let x = Math.floor(bx - rad); x <= Math.ceil(bx + rad); x++) {
        const dx = (x + 0.5 - bx) / rad;
        const dy = (y + 0.5 - by) / (rad * 0.9);
        const d = dx * dx + dy * dy;
        if (d > 1) continue;
        let c = body;
        if (d > 0.4 && dx + dy * 1.3 < -0.75) c = body === m.lt ? m.hi : body === m.base ? m.lt : m.base;
        else if (d > 0.5 && dx * 0.4 + dy > 0.7) c = body === m.lt ? m.base : m.dd;
        b.set(x, y, c);
      }
    }
  }
}
function bigLeaf(b, x0, y0, x1, y1, width, m, cuts = "monstera") {
  const len = Math.hypot(x1 - x0, y1 - y0);
  const ux = (x1 - x0) / len;
  const uy = (y1 - y0) / len;
  const nx = -uy;
  const ny = ux;
  const steps = Math.ceil(len * 3);
  const shapeW = (t2) => width / 2 * Math.sin(Math.PI * Math.pow(Math.min(1, t2), 0.7));
  const paint = (grow, color) => {
    for (let i = 0; i <= steps; i++) {
      const t2 = i / steps;
      const w = shapeW(t2) + grow;
      for (let k = -w; k <= w; k += 0.4) {
        b.set(Math.round(x0 + ux * len * t2 + nx * k), Math.round(y0 + uy * len * t2 + ny * k), color(k));
      }
    }
    if (grow > 0) b.set(Math.round(x1 + ux * grow), Math.round(y1 + uy * grow), m.dd);
  };
  paint(0.9, () => m.dd);
  paint(0, (k) => nx * k + ny * k < 0 ? m.lt : m.base);
  b.line(Math.round(x0), Math.round(y0), Math.round(x0 + ux * len * 0.92), Math.round(y0 + uy * len * 0.92), m.dk);
  b.set(Math.round(x0 + ux * len * 0.3 + nx * -shapeW(0.3) * 0.5), Math.round(y0 + uy * len * 0.3 + ny * -shapeW(0.3) * 0.5), m.hi);
  if (cuts === "none") return;
  const cutList = cuts === "monstera" ? [[0.42, 1], [0.6, -1], [0.76, 1]] : Array.from({ length: Math.floor(len / 1.2) }, (_, i) => [0.18 + i * 1.2 / len, i % 2 ? 1 : -1]).filter(([t2]) => t2 < 0.95);
  for (const [t2, side] of cutList) {
    const w = shapeW(t2);
    for (let k = w * 0.35; k <= w + 0.5; k += 0.4) {
      const x = Math.round(x0 + ux * len * (t2 + 0.04) + nx * k * side);
      const y = Math.round(y0 + uy * len * (t2 + 0.04) + ny * k * side);
      if (cuts === "pinnate") b.clear(x, y);
      else b.set(x, y, m.dd);
    }
  }
}
function leafBlade(b, x0, y0, x1, y1, width, m, light) {
  const len = Math.hypot(x1 - x0, y1 - y0);
  const steps = Math.ceil(len * 2);
  const nx = -(y1 - y0) / len;
  const ny = (x1 - x0) / len;
  for (let i = 0; i <= steps; i++) {
    const t2 = i / steps;
    const w = width * Math.sin(Math.PI * Math.min(1, t2 * 1.15)) * 0.5;
    const px = x0 + (x1 - x0) * t2;
    const py = y0 + (y1 - y0) * t2;
    for (let k = -w; k <= w; k += 0.5) b.set(Math.round(px + nx * k), Math.round(py + ny * k), k < 0 === light ? m.lt : m.base);
  }
  b.line(x0, y0, Math.round(x0 + (x1 - x0) * 0.85), Math.round(y0 + (y1 - y0) * 0.85), m.dk);
}
function pot(b, x, y, w, h, m = M.terracotta) {
  b.rect(x, y, w, 2, m.lt);
  b.hline(x, x + w - 1, y, m.hi);
  b.hline(x + 1, x + w - 2, y + 1, shade(m.dd, -0.1));
  for (let i = 2; i < h; i++) {
    const inset = i >= h - 2 ? 1 : 0;
    b.hline(x + inset, x + w - 1 - inset, y + i, m.base);
    b.set(x + inset, y + i, m.lt);
    b.set(x + w - 1 - inset, y + i, m.dk);
    if (i === h - 1) b.hline(x + inset, x + w - 1 - inset, y + i, m.dk);
  }
}

// client/src/art/furniture/common.ts
var CAB = ramp("#d8b98f", 0.06);
var TOP = ramp("#eceae5", 0.04);
function seamless(b, w = 16) {
  for (let y = -b.oy; y < b.h - b.oy; y++) {
    b.clear(-1, y);
    b.clear(w, y);
  }
}
function counterBase(b, kind) {
  frontFace(b, 0, 5, 16, 11, CAB);
  b.vline(0, 5, 15, CAB.lt);
  b.vline(15, 5, 13, CAB.dd);
  b.rect(1, 14, 14, 2, "#5a4a3c");
  b.hline(1, 14, 14, "#43372d");
  if (kind === "drawers") {
    for (const y of [8, 11]) {
      b.hline(1, 14, y, CAB.dd);
      b.hline(1, 14, y + 1, CAB.lt);
    }
    for (const y of [6, 9, 12]) b.rect(6, y, 4, 1, "#8b939f");
  } else if (kind === "doors") {
    b.vline(7, 6, 13, CAB.dd);
    b.vline(8, 6, 13, CAB.lt);
    b.rect(5, 8, 1, 3, "#8b939f");
    b.rect(10, 8, 1, 3, "#8b939f");
  } else {
    b.rect(12, 8, 1, 3, "#8b939f");
    b.hline(1, 14, 6, CAB.lt);
  }
  topFace(b, 0, -3, 16, 7, TOP);
  b.hline(0, 15, 4, TOP.dk);
  b.hline(0, 15, 3, TOP.hi);
  for (const [x, y] of [[3, -1], [11, 1], [7, 0]]) b.set(x, y, TOP.base);
}
function counter(variant) {
  const s = floorSheet(1, 1, 6);
  counterBase(s.buf, variant === "drawers" ? "drawers" : "plain");
  s.buf.outline();
  seamless(s.buf);
  contact(s.buf, 0, 14, 16, 3, 0.2);
  return { base: s };
}
function counterSink() {
  const s = floorSheet(1, 1, 10);
  const b = s.buf;
  counterBase(b, "doors");
  b.rect(3, -1, 10, 4, "#aeb6c2");
  b.rect(4, 0, 8, 3, "#7d8592");
  b.hline(4, 11, 0, "#5d6573");
  b.set(8, 2, "#3d4350");
  b.hline(3, 12, -1, "#d3d8df");
  b.rect(7, -6, 2, 5, "#c3cad4");
  b.hline(7, 10, -7, "#e3e7ec");
  b.set(10, -6, "#c3cad4");
  b.set(9, -7, "#ffffff");
  b.rect(5, -3, 1, 2, "#c3cad4");
  b.outline();
  seamless(b);
  contact(b, 0, 14, 16, 3, 0.2);
  return { base: s };
}
function coffeeMachine(state) {
  const s = floorSheet(1, 1, 18);
  const b = s.buf;
  counterBase(b, "drawers");
  const on = state >= 1;
  const body = ramp("#3a3f4b", 0.06);
  const steel = ramp("#c3cad4", 0.06);
  topFace(b, 2, -15, 12, 3, steel);
  b.rect(2, -12, 12, 13, body.base);
  b.vline(2, -12, 0, body.lt);
  b.vline(13, -12, 0, body.dd);
  b.rect(3, -11, 10, 2, "#22262f");
  b.set(4, -10, on ? "#5fd07a" : "#3b4a3f");
  b.set(6, -10, on ? "#f2c14e" : "#4a4535");
  b.rect(9, -11, 3, 2, on ? "#7fd0ff" : "#2a3a52");
  b.rect(5, -7, 6, 2, steel.base);
  b.hline(5, 10, -7, steel.hi);
  b.rect(7, -5, 2, 1, steel.dk);
  b.rect(4, 0, 8, 1, steel.dk);
  b.hline(4, 11, -1, steel.base);
  b.rect(6, -3, 4, 3, "#f4f2ee");
  b.set(10, -2, "#d6d2c8");
  b.hline(6, 9, -3, on ? "#6b4226" : "#f4f2ee");
  if (on) {
    b.vline(7, -4, -3, "#7a4a2a");
    b.set(8, -4, "#9a6a3e");
  }
  b.rect(10, -18, 3, 3, "rgba(120,80,50,0.9)");
  b.hline(10, 12, -18, "rgba(240,240,240,0.8)");
  b.outline();
  seamless(b);
  contact(b, 0, 14, 16, 3, 0.2);
  if (on) {
    for (const [x, y, a] of [[12, -17, 0.55], [13, -18, 0.45], [12, -19, 0.35]]) b.set(x, y, `rgba(255,255,255,${a})`);
  }
  return { base: s };
}
function microwave() {
  const s = floorSheet(1, 1, 12);
  const b = s.buf;
  counterBase(b, "plain");
  const body = ramp("#e8eaee", 0.05);
  topFace(b, 1, -11, 14, 3, body);
  frontFace(b, 1, -8, 14, 9, body);
  b.rect(2, -7, 9, 6, "#2a303c");
  b.hline(2, 10, -7, "#3d4656");
  b.line(4, -7, 8, -2, "rgba(255,255,255,0.12)");
  b.rect(12, -7, 2, 2, "#1f2a1f");
  b.set(12, -7, "#7be08a");
  b.set(13, -7, "#7be08a");
  b.set(12, -4, "#9aa2ae");
  b.set(13, -4, "#9aa2ae");
  b.set(12, -3, "#9aa2ae");
  b.set(13, -3, "#9aa2ae");
  b.outline();
  seamless(b);
  contact(b, 0, 14, 16, 3, 0.2);
  return { base: s };
}
function fridge() {
  const s = floorSheet(1, 1, 24);
  const b = s.buf;
  const m = ramp("#dfe3e9", 0.05);
  topFace(b, 0, -23, 16, 3, m);
  frontFace(b, 0, -20, 16, 34, m);
  b.vline(0, -20, 13, m.hi);
  b.rect(1, 14, 14, 2, "#4a505c");
  b.hline(0, 15, -9, m.dd);
  b.hline(0, 15, -8, m.lt);
  b.rect(12, -17, 2, 6, "#9aa2ae");
  b.vline(12, -17, -12, "#c3cad4");
  b.rect(12, -5, 2, 9, "#9aa2ae");
  b.vline(12, -5, 3, "#c3cad4");
  b.rect(3, -4, 4, 5, "#fbf4c0");
  b.hline(4, 6, -2, "#c9b77a");
  b.hline(4, 5, 0, "#c9b77a");
  b.set(5, -5, "#e05a5a");
  b.set(8, 4, "#3f7fd8");
  b.set(4, 6, "#4cae6a");
  b.set(3, -15, "#f2c14e");
  b.rect(6, -16, 3, 3, "#e47aa8");
  b.outline();
  contact(b, 0, 13, 16, 4, 0.24);
  return { base: s };
}
function vendingMachine() {
  const s = floorSheet(1, 1, 24);
  const b = s.buf;
  const m = ramp("#c94a52", 0.07);
  topFace(b, 0, -23, 16, 3, m);
  frontFace(b, 0, -20, 16, 36, m);
  b.vline(0, -20, 15, m.lt);
  const gx = 2;
  const gy = -18;
  const gw = 9;
  const gh = 22;
  b.rect(gx, gy, gw, gh, "#fff7e0");
  const r = rngOf(7, 61);
  const snacks = ["#e05a5a", "#f2c14e", "#3f7fd8", "#4cae6a", "#ec8a3c", "#8d66cf", "#e47aa8"];
  for (let row = 0; row < 5; row++) {
    const y = gy + 1 + row * 4;
    for (let k = 0; k < 3; k++) {
      const c = pick(r, snacks);
      b.rect(gx + 1 + k * 3, y, 2, 3, c);
      b.set(gx + 1 + k * 3, y, shade(c, 0.2));
    }
    b.hline(gx, gx + gw - 1, y + 3, "#c9b98a");
  }
  glass(b, gx, gy, gw, gh, { alpha: 0.18 });
  b.rect(12, -16, 3, 12, "#2f333d");
  b.rect(13, -15, 1, 2, "#7fd0ff");
  for (let i = 0; i < 4; i++) b.set(13, -11 + i * 2, "#d9dde3");
  b.rect(12, -2, 3, 2, "#22262f");
  b.rect(2, 7, 9, 4, "#22262f");
  b.hline(2, 10, 7, "#3a3f4b");
  b.outline();
  contact(b, 0, 13, 16, 4, 0.26);
  s.rects = { glow: rectAt(s, gx, gy, gw, gh) };
  return { base: s };
}
function cafeTable() {
  const s = floorSheet(1, 1, 4);
  const b = s.buf;
  b.ellipse(8, 14.5, 3.5, 1.3, "#3a3f4b");
  b.rect(7, 7, 2, 7, "#4a505c");
  b.vline(7, 7, 13, "#6b7282");
  const t2 = ramp("#f2efe8", 0.05);
  b.ellipse(8, 5.5, 7, 3.5, t2.dk);
  b.ellipse(8, 4.8, 7, 3.2, t2.lt);
  b.set(4, 3, t2.hi);
  b.set(5, 3, t2.hi);
  b.rect(7, 2, 2, 2, "#8fc8f0");
  b.set(7, 1, "#4cae6a");
  b.set(8, 0, "#f26d8a");
  b.set(8, 1, "#4cae6a");
  b.outline();
  contact(b, 3, 13, 10, 3, 0.22);
  return { base: s };
}
var CAFE_SEAT = ramp("#e0a84a", 0.07);
function cafeChair(variant) {
  const v = variant ?? "down";
  const s = floorSheet(1, 1, 10);
  const b = s.buf;
  const legs2 = "#3a3f4b";
  for (const x of [4, 11]) b.vline(x, 9, 15, legs2);
  for (const x of [5, 10]) b.vline(x, 9, 13, "#5a6070");
  const seat = () => {
    b.rect(3, 5, 10, 4, CAFE_SEAT.lt);
    b.hline(3, 12, 5, CAFE_SEAT.hi);
    b.hline(3, 12, 8, CAFE_SEAT.dk);
    b.hline(3, 12, 9, CAFE_SEAT.dd);
  };
  const backPanel2 = (x, y, w, h, m) => {
    b.rect(x, y, w, h, m.base);
    b.hline(x, x + w - 1, y, m.hi);
    b.vline(x, y, y + h - 1, m.lt);
    b.vline(x + w - 1, y, y + h - 1, m.dk);
  };
  if (v === "down") {
    for (const x of [4, 11]) b.vline(x, -3, 5, legs2);
    backPanel2(3, -6, 10, 5, CAFE_SEAT);
    seat();
    b.outline();
    contact(b, 2, 13, 12, 3, 0.2);
    return { base: s };
  }
  if (v === "up") {
    seat();
    b.outline();
    const front = floorSheet(1, 1, 10);
    const f = front.buf;
    for (const x of [4, 11]) f.vline(x, 6, 10, legs2);
    f.rect(3, 3, 10, 5, CAFE_SEAT.base);
    f.hline(3, 12, 3, CAFE_SEAT.hi);
    f.hline(3, 12, 7, CAFE_SEAT.dk);
    f.vline(12, 3, 7, CAFE_SEAT.dk);
    f.outline();
    return { base: s, front };
  }
  seat();
  const bx = v === "left" ? 11 : 3;
  b.vline(bx + 1, 0, 8, legs2);
  backPanel2(bx, -6, 2, 12, CAFE_SEAT);
  b.outline();
  return { base: s };
}
var SOFA = ramp("#5b7fbd", 0.07);
var PILLOW = ramp("#ee8d3e", 0.07);
function pillow(b, x, y) {
  b.rect(x, y, 6, 5, PILLOW.base);
  b.hline(x + 1, x + 4, y, PILLOW.hi);
  b.vline(x, y + 1, y + 3, PILLOW.lt);
  b.vline(x + 5, y + 1, y + 4, PILLOW.dk);
  b.hline(x + 1, x + 5, y + 4, PILLOW.dk);
  b.set(x + 2, y + 2, PILLOW.dk);
}
function cushion(b, x, y, w, h, m, top = 1) {
  b.rect(x, y, w, h, m.base);
  b.rect(x, y, w, top, m.lt);
  b.hline(x + 1, x + w - 2, y, m.hi);
  b.hline(x, x + w - 1, y + h - 1, m.dk);
  b.vline(x + w - 1, y + 1, y + h - 1, m.dk);
  b.vline(x, y + 1, y + h - 2, m.lt);
  b.set(x, y, m.base);
  b.set(x + w - 1, y, m.dk);
  b.set(x, y + h - 1, m.dk);
}
function rollArm(b, x, top, w, bottom) {
  b.rect(x, top + 2, w, bottom - top - 2, SOFA.base);
  b.rect(x, top, w, 3, SOFA.lt);
  b.hline(x + 1, x + w - 2, top, SOFA.hi);
  b.hline(x, x + w - 1, top + 3, SOFA.dk);
  b.vline(x, top + 3, bottom, SOFA.lt);
  b.vline(x + w - 1, top + 1, bottom, SOFA.dk);
  b.hline(x, x + w - 1, bottom, SOFA.dd);
  b.clear(x, top);
  b.clear(x + w - 1, top);
}
function legs(b, xs, y) {
  for (const x of xs) {
    b.rect(x, y, 2, 2, "#5a4232");
    b.set(x, y, "#7a5a42");
  }
}
function sofa(variant) {
  const up = variant === "up";
  const s = floorSheet(3, 1, 14);
  const b = s.buf;
  if (!up) {
    b.rect(5, -11, 38, 13, SOFA.dk);
    b.hline(6, 41, -11, SOFA.base);
    for (let i = 0; i < 3; i++) cushion(b, 6 + i * 12, -10, 12, 11, SOFA, 2);
    b.hline(6, 41, 1, SOFA.dd);
    for (let i = 0; i < 3; i++) cushion(b, 6 + i * 12, 2, 12, 7, ramp(SOFA.lt, 0.06), 4);
    b.rect(5, 9, 38, 5, SOFA.dk);
    b.hline(5, 42, 9, SOFA.base);
    b.hline(5, 42, 13, SOFA.dd);
    legs(b, [7, 39], 14);
    rollArm(b, 0, -5, 6, 13);
    rollArm(b, 42, -5, 6, 13);
    legs(b, [1, 45], 14);
    pillow(b, 7, -5);
    pillow(b, 35, -5);
    b.outline();
    contact(b, -1, 13, 50, 4, 0.24);
    return { base: s };
  }
  backSeat(b, 5, 42);
  pillowTop(b, 8, -3);
  pillowTop(b, 34, -3);
  rollArm(b, 0, -7, 6, 13);
  rollArm(b, 42, -7, 6, 13);
  b.outline();
  contact(b, -1, 13, 50, 4, 0.24);
  const front = floorSheet(3, 1, 14);
  const f = front.buf;
  backPanel(f, 0, 47);
  darkLegs(f, [2, 23, 44], 14);
  f.outline();
  return { base: s, front };
}
function backSeat(b, x0, x1) {
  const seat = ramp(SOFA.lt, 0.06);
  b.rect(x0, -3, x1 - x0 + 1, 5, seat.base);
  b.hline(x0, x1, -3, SOFA.base);
  b.hline(x0, x1, -2, seat.lt);
}
function pillowTop(b, x, y) {
  b.rect(x, y, 6, 4, PILLOW.base);
  b.hline(x + 1, x + 4, y, PILLOW.hi);
  b.vline(x, y + 1, y + 3, PILLOW.lt);
  b.vline(x + 5, y + 1, y + 3, PILLOW.dk);
  b.set(x, y, PILLOW.lt);
  b.set(x + 5, y, PILLOW.dk);
}
function backPanel(f, x0, x1) {
  const back = SOFA.dk;
  const deep = SOFA.dd;
  f.hline(x0 + 3, x1 - 3, 1, SOFA.lt);
  f.hline(x0 + 1, x1 - 1, 2, SOFA.base);
  f.hline(x0 + 4, x0 + 9, 2, SOFA.lt);
  f.hline(x0, x1, 3, SOFA.base);
  f.set(x0 + 2, 1, SOFA.base);
  f.set(x1 - 2, 1, SOFA.base);
  f.hline(x0, x1, 4, deep);
  f.rect(x0, 5, x1 - x0 + 1, 7, back);
  f.hline(x0, x1, 5, mix(back, SOFA.base, 0.45));
  f.hline(x0, x1, 6, mix(back, SOFA.base, 0.2));
  f.vline(x0, 4, 12, SOFA.base);
  f.vline(x1, 3, 12, deep);
  f.hline(x0, x1, 12, deep);
  f.hline(x0, x1, 13, shade(deep, -0.05));
}
function darkLegs(b, xs, y) {
  for (const x of xs) {
    b.rect(x, y, 2, 2, "#3b2d24");
    b.set(x, y, "#54402f");
  }
}
function armchair(variant) {
  const v = variant ?? "down";
  const s = floorSheet(1, 1, 14);
  const b = s.buf;
  if (v === "down" || v === "up") {
    if (v === "down") {
      b.rect(3, -10, 10, 12, SOFA.dk);
      cushion(b, 3, -9, 10, 10, SOFA, 2);
      cushion(b, 3, 2, 10, 7, ramp(SOFA.lt, 0.06), 4);
      b.rect(3, 9, 10, 5, SOFA.dk);
      b.hline(3, 12, 9, SOFA.base);
      rollArm(b, 0, -4, 4, 13);
      rollArm(b, 12, -4, 4, 13);
      legs(b, [1, 13], 14);
      b.outline();
      contact(b, -1, 13, 18, 4, 0.24);
      return { base: s };
    }
    backSeat(b, 3, 12);
    rollArm(b, 0, -6, 4, 13);
    rollArm(b, 12, -6, 4, 13);
    b.outline();
    contact(b, -1, 13, 18, 4, 0.24);
    const front = floorSheet(1, 1, 14);
    const f = front.buf;
    backPanel(f, 0, 15);
    darkLegs(f, [1, 13], 14);
    f.outline();
    return { base: s, front };
  }
  const left = v === "left";
  const bx = left ? 11 : 0;
  cushion(b, 1, 2, 14, 8, ramp(SOFA.lt, 0.06), 5);
  b.rect(1, 9, 14, 5, SOFA.dk);
  b.hline(1, 14, 9, SOFA.base);
  b.rect(bx, -10, 5, 24, SOFA.base);
  b.rect(bx, -10, 5, 2, SOFA.lt);
  b.hline(bx + 1, bx + 3, -10, SOFA.hi);
  b.vline(bx, -8, 13, SOFA.lt);
  b.vline(bx + 4, -8, 13, SOFA.dk);
  b.clear(bx, -10);
  b.clear(bx + 4, -10);
  b.hline(bx, bx + 4, 13, SOFA.dd);
  legs(b, [1, 13], 14);
  b.outline();
  contact(b, -1, 13, 18, 4, 0.24);
  return { base: s };
}
function coffeeTable(seed) {
  const s = floorSheet(2, 1, 6);
  const b = s.buf;
  const w = ramp("#5d4637", 0.06);
  for (const x of [2, 28]) {
    b.rect(x, 9, 2, 5, w.dd);
  }
  topFace(b, 1, 1, 30, 8, w);
  woodGrain(b, 2, 2, 28, 6, w, seed);
  b.hline(1, 30, 9, w.base);
  b.hline(1, 30, 10, w.dk);
  b.ellipse(11, 4, 4, 2, "#f4f2ee");
  b.ellipse(11, 4.6, 3, 1.3, "#d6d2c8");
  for (const [x, y, c] of [[9, 2, "#ee8d3e"], [11, 2, "#e05a5a"], [13, 3, "#ee8d3e"], [10, 3, "#7cc45a"]]) {
    b.rect(x, y, 2, 2, c);
    b.set(x, y, shade(c, 0.2));
  }
  b.rect(19, 3, 8, 5, "#3f7fd8");
  b.rect(20, 2, 7, 5, "#f4f2ee");
  b.rect(21, 3, 4, 2, "#e05a5a");
  b.hline(21, 25, 6, "#b9c2d0");
  if (seed % 2) mug(b, 4, 4, "#f2c14e");
  b.outline();
  contact(b, 0, 12, 32, 4, 0.22);
  return { base: s };
}
function pingpongTable() {
  const s = floorSheet(3, 2, 8);
  const b = s.buf;
  const t2 = ramp("#2f72b8", 0.07);
  for (const x of [4, 42]) {
    b.rect(x, 22, 2, 9, "#3a3f4b");
    b.vline(x, 22, 30, "#5a6070");
  }
  b.rect(22, 22, 4, 7, "#3a3f4b");
  b.rect(0, -4, 48, 25, t2.lt);
  b.hline(0, 47, 20, t2.dk);
  b.hline(0, 47, 21, t2.dd);
  b.rect(0, 22, 48, 1, "#2a2e38");
  b.hline(0, 47, -4, "#f4f6f8");
  b.hline(0, 47, 19, "#f4f6f8");
  b.vline(0, -4, 19, "#f4f6f8");
  b.vline(47, -4, 19, "#f4f6f8");
  b.hline(1, 46, 7, "rgba(244,246,248,0.8)");
  for (let y = -8; y <= 18; y++) {
    b.set(23, y, y % 2 ? "rgba(240,244,248,0.55)" : "rgba(40,46,60,0.45)");
    b.set(24, y, "rgba(40,46,60,0.35)");
  }
  b.hline(22, 25, -9, "#3a3f4b");
  b.hline(22, 25, 19, "#3a3f4b");
  b.vline(22, -9, 15, "#f4f6f8");
  b.outline();
  contact(b, 0, 27, 48, 5, 0.22);
  return { base: s };
}
var BEANBAG = { red: "#d65454", blue: "#4f78c8", yellow: "#e8b83f", green: "#4fae6a" };
function beanbag(variant) {
  const m = ramp(BEANBAG[variant ?? "red"] ?? BEANBAG.red, 0.08);
  const s = floorSheet(1, 1, 6);
  const b = s.buf;
  b.ellipse(8, 9, 7.5, 6, m.dk);
  b.ellipse(7.6, 8, 7, 5.5, m.base);
  b.ellipse(7.2, 6.5, 5, 3.5, m.lt);
  b.ellipse(8, 7.5, 3.5, 2, m.base);
  b.set(4, 4, m.hi);
  b.set(5, 3, m.hi);
  b.set(6, 3, m.hi);
  b.hline(4, 12, 14, m.dd);
  b.outline();
  contact(b, 0, 12, 16, 4, 0.24);
  return { base: s };
}
function arcade() {
  const s = floorSheet(1, 1, 24);
  const b = s.buf;
  const m = ramp("#5b3f9a", 0.07);
  frontFace(b, 1, -20, 14, 36, m);
  b.vline(1, -20, 15, m.lt);
  b.rect(1, -22, 14, 4, "#f2c14e");
  b.hline(1, 14, -22, "#fff2b0");
  for (const x of [3, 5, 8, 10, 12]) b.set(x, -20, "#e05a5a");
  b.rect(2, -17, 12, 9, "#1a1f2e");
  const screen = { x: 3, y: -16, w: 10, h: 7 };
  b.rect(screen.x, screen.y, screen.w, screen.h, "#14213d");
  b.rect(5, -13, 2, 2, "#7be08a");
  b.rect(9, -15, 2, 1, "#ff79c6");
  b.set(8, -11, "#f2c14e");
  b.rect(1, -7, 14, 4, m.hi);
  b.hline(1, 14, -4, m.dk);
  b.rect(4, -7, 2, 2, "#e05a5a");
  b.set(4, -7, "#ff9a9a");
  b.vline(5, -5, -4, "#2a2e38");
  for (const [x, c] of [[9, "#3f7fd8"], [11, "#f2c14e"], [13, "#4cae6a"]]) b.set(x, -6, c);
  b.rect(5, 2, 6, 6, m.dd);
  b.set(6, 4, "#f2a03d");
  b.set(9, 4, "#f2a03d");
  b.line(2, 13, 6, 9, "#e47aa8");
  b.line(3, 13, 7, 9, "#36b0b0");
  b.outline();
  contact(b, 0, 13, 16, 4, 0.26);
  s.rects = { screen: rectAt(s, screen.x, screen.y, screen.w, screen.h) };
  return { base: s };
}
function toiletStall(state) {
  const occupied = state >= 1;
  const panel = ramp("#a9c4cf", 0.06);
  const rail = ramp("#c3cad4", 0.06);
  const s = floorSheet(2, 2, 26, 3, 4);
  const b = s.buf;
  const c = ramp("#f6f6f3", 0.045);
  b.rect(11, -7, 10, 6, c.base);
  b.hline(11, 20, -7, c.hi);
  b.hline(11, 20, -2, c.dk);
  b.rect(14, -6, 4, 1, "#c9ced6");
  b.ellipse(16, 3, 5.5, 4, c.dk);
  b.ellipse(16, 2.5, 5, 3.6, c.lt);
  b.ellipse(16, 3, 3, 2.2, "#cfd8e0");
  b.ellipse(16, 3.2, 2, 1.4, "#a9c9de");
  b.rect(3, 2, 3, 3, "#ffffff");
  b.set(5, 4, "#d9dde3");
  b.vline(3, 2, 4, "#9aa2ae");
  for (const x of [0, 29]) {
    b.rect(x, -22, 3, 34, panel.base);
    b.vline(x, -22, 11, panel.lt);
    b.vline(x + 2, -22, 11, panel.dk);
    b.hline(x, x + 2, -22, rail.hi);
  }
  b.outline();
  underRect(b, 2, 0, 28, 12, "rgba(30,34,52,0.12)");
  const front = floorSheet(2, 2, 26, 3, 4);
  const f = front.buf;
  f.rect(0, 10, 32, 20, panel.base);
  f.rect(0, 9, 32, 2, rail.lt);
  f.hline(0, 31, 9, rail.hi);
  f.vline(0, 11, 29, panel.lt);
  f.vline(31, 11, 29, panel.dk);
  f.hline(0, 31, 29, panel.dk);
  for (const x of [1, 30]) f.rect(x, 30, 1, 2, "#9aa2ae");
  if (occupied) {
    f.rect(7, 12, 18, 17, panel.lt);
    f.vline(7, 12, 28, panel.dk);
    f.vline(24, 12, 28, panel.dd);
    f.hline(7, 24, 12, panel.hi);
    f.rect(21, 18, 2, 3, "#5a6070");
    f.rect(21, 15, 2, 2, "#e05a5a");
  } else {
    f.rect(19, 12, 6, 17, "#3a4250");
    f.rect(20, 13, 4, 15, "#5a6577");
    f.rect(7, 12, 12, 17, panel.lt);
    f.vline(7, 12, 28, panel.dk);
    f.vline(18, 12, 28, panel.dk);
    f.hline(7, 18, 12, panel.hi);
    f.rect(16, 18, 2, 3, "#5a6070");
    f.rect(21, 15, 2, 2, "#5fd07a");
  }
  f.outline();
  return { base: s, front };
}
function sink() {
  const s = floorSheet(1, 1, 10);
  const b = s.buf;
  const cab = ramp("#e9e8e4", 0.05);
  frontFace(b, 1, 4, 14, 12, cab);
  b.vline(7, 5, 14, cab.dd);
  b.vline(8, 5, 14, cab.lt);
  b.rect(5, 8, 1, 3, "#9aa2ae");
  b.rect(10, 8, 1, 3, "#9aa2ae");
  topFace(b, 0, -3, 16, 7, ramp("#d7dbe1", 0.04));
  b.ellipse(8, 0.5, 5, 2.6, "#f8f8f6");
  b.ellipse(8, 0.8, 4, 1.8, "#dfe5ea");
  b.set(8, 1, "#7d8592");
  b.rect(7, -5, 2, 3, "#c3cad4");
  b.set(7, -5, "#ffffff");
  b.hline(7, 9, -6, "#d3d8df");
  b.rect(12, -4, 2, 3, "#f2c14e");
  b.set(12, -5, "#5a6070");
  b.outline();
  contact(b, 0, 14, 16, 3, 0.2);
  return { base: s };
}
function receptionDesk(seed) {
  const s = floorSheet(3, 1, 16);
  const b = s.buf;
  const wood = M.oak;
  const stone = ramp("#efede8", 0.04);
  topFace(b, 1, -10, 46, 6, M.white);
  monitorBack(b, 8, -15, 13, 7);
  pot(b, 38, -13, 5, 4, M.ceramic);
  foliage(b, 40.5, -16, 3.5, 3, M.leaf, seed + 1);
  frontFace(b, 0, -2, 48, 18, wood);
  woodGrain(b, 1, -1, 46, 14, wood, seed, true);
  b.rect(0, 5, 48, 3, "#3f7fd8");
  b.hline(0, 47, 5, "#6aa0ec");
  b.hline(0, 47, 7, "#2d62b3");
  b.rect(0, 14, 48, 2, wood.dd);
  topFace(b, -1, -6, 50, 5, stone);
  b.hline(-1, 48, -2, stone.dk);
  b.rect(30, -6, 4, 2, "#d9a42e");
  b.set(31, -7, "#f2c14e");
  b.set(32, -7, "#f2c14e");
  papers(b, 4, -5, 7, 3);
  b.line(14, -4, 18, -5, "#3a3f4b");
  b.outline();
  contact(b, -1, 13, 50, 4, 0.24);
  return { base: s };
}
function bench() {
  const s = floorSheet(2, 1, 10);
  const b = s.buf;
  const w = M.oak;
  const frame = "#3a3f4b";
  for (const x of [2, 29]) {
    b.vline(x, -6, 15, frame);
    b.vline(x + 1, 8, 15, "#5a6070");
  }
  b.hline(2, 30, 13, frame);
  for (const y of [-6, -3]) {
    b.rect(1, y, 30, 2, w.base);
    b.hline(1, 30, y, w.lt);
  }
  for (const y of [2, 5]) {
    b.rect(0, y, 32, 3, w.lt);
    b.hline(0, 31, y, w.hi);
    b.hline(0, 31, y + 2, w.dk);
  }
  b.rect(0, 8, 32, 1, w.dd);
  b.outline();
  contact(b, 0, 13, 32, 3, 0.22);
  return { base: s };
}

// client/src/art/furniture/office.ts
function deskMats(variant) {
  switch (variant) {
    case "white":
      return { top: M.white, edge: ramp("#d7d6d1", 0.05), legs: M.steel, ped: ramp("#dcdbd6", 0.05) };
    case "dark":
      return { top: M.walnut, edge: ramp("#5f4535", 0.06), legs: M.graphite, ped: ramp("#5a4334", 0.06) };
    default:
      return { top: M.oak, edge: M.oakDark, legs: ramp("#e9e8e4", 0.05), ped: ramp("#e6e4de", 0.05) };
  }
}
var MUG_COLORS = ["#e2604f", "#3f7fd8", "#f2c14e", "#4cae6a", "#f4f2ee", "#8d66cf"];
function deskShadow(b) {
  underRect(b, 3, 8, 26, 7, "rgba(30,34,52,0.2)");
  contact(b, -1, 13, 34, 4, 0.2);
}
function deskBody(s, m, seed, back) {
  const b = s.buf;
  if (back) {
    frontFace(b, 1, 8, 30, 6, m.ped);
    b.hline(1, 30, 8, m.ped.dk);
    b.hline(2, 29, 11, m.ped.lt);
  }
  for (const x of [0, 29]) {
    b.rect(x, 8, 3, 8, m.legs.base);
    b.vline(x, 8, 15, m.legs.lt);
    b.vline(x + 2, 8, 15, m.legs.dk);
    b.hline(x, x + 2, 15, m.legs.dd);
  }
  if (!back) {
    frontFace(b, 19, 8, 10, 8, m.ped);
    b.hline(19, 28, 11, m.ped.dk);
    b.hline(19, 28, 12, m.ped.lt);
    b.hline(22, 25, 9, m.ped.dd);
    b.hline(22, 25, 13, m.ped.dd);
  }
  topFace(b, 0, -6, 32, 12, m.top);
  woodGrain(b, 1, -5, 30, 10, m.top, seed);
  b.hline(0, 31, 6, m.edge.base);
  b.hline(0, 31, 7, m.edge.dk);
  b.set(0, 6, m.edge.lt);
}
function deskTop(s, seed, tone) {
  const b = s.buf;
  const r = rngOf(seed, 11);
  const v = seed % 6;
  const mugC = pick(r, MUG_COLORS);
  let screen;
  let screen2;
  switch (v) {
    case 1: {
      screen = monitorFront(b, 2, -17, 16, 11);
      screen2 = monitorFront(b, 18, -16, 13, 10);
      staticScreen(b, screen2, "sheet", seed);
      keyboard(b, 6, -1, 11, tone);
      mouse(b, 20, 0, tone);
      mug(b, 26, -2, mugC);
      break;
    }
    case 2: {
      screen = monitorFront(b, 5, -17, 16, 11);
      b.rect(22, -9, 9, 6, "#3a404d");
      b.hline(22, 30, -9, "#4d5464");
      screen2 = { x: 23, y: -8, w: 7, h: 4 };
      staticScreen(b, screen2, "ide", seed);
      b.rect(21, -3, 11, 2, "#c9ced6");
      b.hline(21, 31, -2, "#9aa1ad");
      b.hline(22, 31, -1, tone === "onLight" ? "rgba(40,46,70,0.3)" : "rgba(60,40,40,0.2)");
      keyboard(b, 8, -1, 10, tone);
      smallSucculent(b, 1, -3);
      break;
    }
    case 3: {
      screen = monitorFront(b, 8, -17, 16, 11);
      b.rect(22, -15, 2, 2, "#f7d154");
      b.rect(9, -15, 2, 2, "#ff9fb2");
      keyboard(b, 11, -1, 10, tone);
      mouse(b, 23, 0, tone);
      photoFrame(b, 2, -5);
      papers(b, 24, -4, 6, 4, tone);
      mug(b, 3, 0, mugC);
      break;
    }
    case 4: {
      screen = monitorFront(b, 4, -17, 15, 11);
      screen2 = monitorFront(b, 19, -17, 12, 10);
      staticScreen(b, screen2, "chart", seed);
      keyboard(b, 7, -1, 11, tone);
      mouse(b, 21, 0, tone);
      papers(b, 1, -2, 5, 4, tone);
      break;
    }
    case 5: {
      screen = monitorFront(b, 8, -17, 16, 11);
      keyboard(b, 11, -1, 10, tone);
      mouse(b, 23, 0, tone);
      b.hline(2, 6, -4, "#3a3f4b");
      b.set(1, -3, "#3a3f4b");
      b.set(7, -3, "#3a3f4b");
      b.rect(1, -2, 2, 2, "#e2604f");
      b.rect(6, -2, 2, 2, "#e2604f");
      mug(b, 26, -3, mugC);
      pencilCup(b, 28, 2);
      break;
    }
    default: {
      screen = monitorFront(b, 8, -17, 16, 11);
      keyboard(b, 11, -1, 10, tone);
      mouse(b, 23, 0, tone);
      mug(b, 3, -2, mugC);
      papers(b, 25, -4, 6, 4, tone);
      smallSucculent(b, 26, 2);
      break;
    }
  }
  return { screen, screen2 };
}
function itemTone(variant) {
  return variant === "white" ? "onLight" : "light";
}
function desk(variant, seed) {
  const s = floorSheet(2, 1, 20);
  const m = deskMats(variant);
  deskBody(s, m, seed, false);
  const scr = deskTop(s, seed, itemTone(variant));
  s.buf.outline();
  deskShadow(s.buf);
  s.rects = { screen: rectAt(s, scr.screen.x, scr.screen.y, scr.screen.w, scr.screen.h) };
  if (scr.screen2) s.rects.screen2 = rectAt(s, scr.screen2.x, scr.screen2.y, scr.screen2.w, scr.screen2.h);
  return { base: s };
}
function deskBack(variant, seed) {
  const s = floorSheet(2, 1, 12);
  const m = deskMats(variant);
  const b = s.buf;
  deskBody(s, m, seed, true);
  const r = rngOf(seed, 12);
  const v = seed % 4;
  const mugC = pick(r, MUG_COLORS);
  const tone = itemTone(variant);
  const plastic = variant === "dark" ? "mid" : "light";
  if (v === 1) {
    monitorBack(b, 2, -7, 15, 10, plastic);
    monitorBack(b, 17, -6, 13, 9, plastic);
  } else {
    monitorBack(b, 8, -7, 16, 10, plastic);
    if (v === 2) smallSucculent(b, 26, 0);
    else papers(b, 25, -1, 6, 4, tone);
    if (v === 3) photoFrame(b, 2, -3);
    else mug(b, 2, 0, mugC);
  }
  b.outline();
  deskShadow(b);
  return { base: s };
}
var CHAIR_COLORS = {
  black: "#41465a",
  blue: "#3f62a3",
  red: "#b44a4a",
  green: "#3f8a62",
  gray: "#8b929e"
};
function chairRamp(variant) {
  return ramp(CHAIR_COLORS[variant ?? "black"] ?? CHAIR_COLORS.black, 0.07);
}
function starBase(b) {
  const metal = "#565d6b";
  const caster = "#23262e";
  b.hline(3, 12, 13, metal);
  b.hline(5, 10, 14, metal);
  b.set(3, 13, "#6c7382");
  for (const [x, y] of [[2, 14], [13, 14], [4, 15], [11, 15]]) {
    b.set(x, y, caster);
    b.set(x + (x < 8 ? 1 : -1), y, caster);
  }
  b.rect(7, 9, 2, 4, "#a3aab6");
  b.vline(8, 9, 12, "#7d8592");
}
function officeChair(variant) {
  const c = chairRamp(variant);
  const base = floorSheet(1, 1, 6);
  const b = base.buf;
  starBase(b);
  b.rect(2, 4, 12, 6, c.lt);
  b.hline(3, 12, 4, c.hi);
  b.hline(2, 13, 8, c.base);
  b.hline(2, 13, 9, c.dk);
  b.set(2, 4, c.base);
  b.set(13, 4, c.base);
  b.outline();
  contact(b, 1, 13, 14, 3, 0.22);
  const front = floorSheet(1, 1, 6);
  const f = front.buf;
  f.rect(4, 7, 8, 6, c.base);
  f.hline(5, 10, 6, c.lt);
  f.hline(4, 11, 7, c.lt);
  f.set(5, 7, c.hi);
  f.set(6, 7, c.hi);
  f.vline(4, 8, 11, c.lt);
  f.vline(11, 7, 12, c.dk);
  f.hline(5, 10, 9, c.dk);
  f.hline(5, 10, 10, c.dk);
  f.hline(4, 11, 12, c.dd);
  f.rect(7, 13, 2, 1, "#4a505c");
  f.outline();
  return { base, front };
}
function officeChairFront(variant) {
  const c = chairRamp(variant);
  const s = floorSheet(1, 1, 10);
  const b = s.buf;
  starBase(b);
  b.rect(3, -6, 10, 10, c.base);
  b.hline(4, 11, -7, c.lt);
  b.rect(4, -5, 8, 7, c.lt);
  b.hline(5, 10, -5, c.hi);
  b.vline(12, -6, 3, c.dk);
  b.hline(3, 12, 3, c.dd);
  b.rect(7, 4, 2, 2, "#4a505c");
  b.rect(2, 5, 12, 5, c.lt);
  b.hline(3, 12, 5, c.hi);
  b.hline(2, 13, 9, c.dk);
  b.hline(2, 13, 10, c.dd);
  for (const x of [1, 13]) {
    b.rect(x, 3, 2, 5, "#3a3f4b");
    b.set(x, 3, "#5a6070");
  }
  b.outline();
  contact(b, 1, 13, 14, 3, 0.22);
  return { base: s };
}
function bookshelf(seed) {
  const s = floorSheet(2, 1, 22);
  const b = s.buf;
  const w = M.oak;
  const r = rngOf(seed, 21);
  topFace(b, 0, -21, 32, 3, w);
  b.rect(0, -18, 32, 34, w.dk);
  b.rect(2, -17, 28, 31, shade(w.dd, -0.12));
  b.vline(0, -18, 15, w.lt);
  b.vline(1, -18, 15, w.base);
  b.vline(30, -18, 15, w.base);
  b.vline(31, -18, 15, w.dd);
  const shelves = [-8, 3, 15];
  for (const y of shelves) {
    b.hline(1, 30, y, w.lt);
    b.hline(1, 30, y + 1, w.dk);
  }
  b.hline(0, 31, 15, w.dd);
  shelves.forEach((shelf, i) => {
    const bottom = shelf - 1;
    let x = 3;
    while (x < 29) {
      const kind = r();
      if (kind < 0.12 && x < 25) {
        pot(b, x, bottom - 3, 4, 4, M.ceramic);
        foliage(b, x + 2, bottom - 5, 2.5, 2, M.leaf, seed + x + i * 7);
        x += 5;
      } else if (kind < 0.2 && x < 24) {
        const bc = pick(r, ["#e9e4d6", "#c9a46e", "#9fb6cf"]);
        b.rect(x, bottom - 4, 5, 5, bc);
        b.hline(x, x + 4, bottom - 4, shade(bc, 0.1));
        b.rect(x + 1, bottom - 2, 3, 1, shade(bc, -0.2));
        x += 6;
      } else if (kind < 0.26 && x < 26) {
        b.rect(x + 1, bottom - 4, 3, 2, "#f2c14e");
        b.set(x, bottom - 4, "#d9a42e");
        b.set(x + 4, bottom - 4, "#d9a42e");
        b.set(x + 2, bottom - 2, "#d9a42e");
        b.rect(x + 1, bottom - 1, 3, 2, "#6b4a32");
        x += 6;
      } else {
        const n = 2 + Math.floor(r() * 4);
        for (let k = 0; k < n && x < 29; k++) {
          const bw = 1 + Math.floor(r() * 2);
          const bh = 6 + Math.floor(r() * 4);
          book(b, x, bottom - bh + 1, bw, bh, pick(r, ACCENTS2));
          x += bw;
        }
        if (r() < 0.3 && x < 26) {
          b.line(x, bottom, x + 3, bottom - 6, pick(r, ACCENTS2), 1);
          b.line(x + 1, bottom, x + 4, bottom - 6, pick(r, ACCENTS2), 1);
          x += 5;
        } else x += 1;
      }
    }
  });
  b.outline();
  contact(b, -1, 13, 34, 4, 0.22);
  return { base: s };
}
function binderShelf(seed) {
  const s = floorSheet(1, 1, 22);
  const b = s.buf;
  const w = ramp("#ecebe6", 0.05);
  const r = rngOf(seed, 23);
  topFace(b, 0, -21, 16, 3, w);
  b.rect(0, -18, 16, 34, w.dk);
  b.rect(1, -17, 14, 31, "#7d8592");
  b.vline(0, -18, 15, w.lt);
  b.vline(15, -18, 15, w.dd);
  const shelves = [-8, 3, 15];
  for (const y of shelves) {
    b.hline(1, 14, y, w.lt);
    b.hline(1, 14, y + 1, w.dk);
  }
  const tops = [-17, -6, 5];
  const binders = ["#3f7fd8", "#ec8a3c", "#4cae6a", "#3f7fd8", "#ec8a3c", "#e05a5a", "#f2c14e"];
  tops.forEach((top, i) => {
    const bottom = shelves[i] - 1;
    const h = bottom - top + 1;
    if (i === 2 && r() < 0.6) {
      b.rect(2, bottom - 6, 6, 7, M.cardboard.base);
      b.hline(2, 7, bottom - 6, M.cardboard.lt);
      b.rect(3, bottom - 4, 4, 2, "#f4efe2");
      b.rect(8, bottom - 5, 6, 6, M.cardboard.dk);
      b.hline(8, 13, bottom - 5, M.cardboard.base);
      b.rect(9, bottom - 3, 4, 2, "#f4efe2");
      return;
    }
    let x = 2;
    while (x < 14) {
      const c = pick(r, binders);
      const bh = Math.min(h - 1, 8 + Math.floor(r() * 2));
      b.rect(x, bottom - bh + 1, 2, bh, c);
      b.vline(x, bottom - bh + 1, bottom, shade(c, 0.1));
      b.set(x, bottom - bh + 3, "#f4f2ee");
      b.set(x + 1, bottom - bh + 3, "#f4f2ee");
      b.set(x + 1, bottom - 1, shade(c, -0.2));
      x += 2;
      if (r() < 0.12) x += 1;
    }
  });
  b.outline();
  contact(b, 0, 13, 16, 4, 0.22);
  return { base: s };
}
function filingCabinet() {
  const s = floorSheet(1, 1, 8);
  const b = s.buf;
  const m = ramp("#c3c9d2", 0.06);
  topFace(b, 1, -7, 14, 4, m);
  frontFace(b, 1, -3, 14, 19, m);
  for (const y of [3, 9]) {
    b.hline(1, 14, y, m.dd);
    b.hline(1, 14, y + 1, m.lt);
  }
  for (const y of [-1, 5, 11]) {
    b.rect(6, y, 4, 1, "#7d8592");
    b.rect(6, y + 1, 4, 1, "#eef1f5");
    b.set(5, y + 1, "#9aa2ae");
  }
  b.set(2, -3, m.hi);
  smallSucculent(b, 9, -9);
  b.outline();
  contact(b, 0, 13, 16, 4, 0.22);
  return { base: s };
}
function printer() {
  const s = floorSheet(1, 1, 14);
  const b = s.buf;
  const body = ramp("#dfe2e7", 0.05);
  const dark = ramp("#7b8391", 0.06);
  frontFace(b, 0, 2, 16, 14, body);
  for (const y of [6, 10]) {
    b.hline(1, 14, y, body.dd);
    b.rect(6, y + 1, 4, 1, dark.base);
  }
  topFace(b, 0, -11, 16, 6, body);
  b.rect(1, -10, 14, 3, "#f4f5f7");
  b.hline(1, 14, -8, "#c9ced6");
  frontFace(b, 0, -5, 16, 7, body);
  b.rect(10, -10, 5, 3, dark.base);
  b.rect(11, -9, 3, 1, "#7fd0ff");
  b.set(14, -8, "#5fd07a");
  b.rect(2, -4, 9, 2, "#3d4350");
  b.rect(3, -5, 7, 2, "#fbfbf8");
  b.hline(3, 9, -3, "#e3e1da");
  b.set(13, -2, "#5fd07a");
  b.outline();
  contact(b, -1, 13, 18, 4, 0.22);
  return { base: s };
}
function trashBin() {
  const s = floorSheet(1, 1, 2);
  const b = s.buf;
  const m = ramp("#8a96a8", 0.07);
  for (let y = 7; y <= 15; y++) {
    const inset = y > 13 ? 1 : 0;
    b.hline(4 + inset, 11 - inset, y, m.base);
    b.set(4 + inset, y, m.lt);
    b.set(11 - inset, y, m.dk);
  }
  b.hline(5, 10, 15, m.dk);
  b.ellipse(8, 6.5, 4.5, 2, m.lt);
  b.ellipse(8, 6.6, 3.5, 1.3, "#3b4150");
  b.rect(6, 5, 3, 2, "#f4f2ee");
  b.set(8, 5, "#d8d4ca");
  b.set(9, 6, "#f7d154");
  b.outline();
  contact(b, 3, 14, 10, 2, 0.22);
  return { base: s };
}
function plantSmall(variant, seed) {
  const s = floorSheet(1, 1, 10);
  const b = s.buf;
  const v = variant ?? "fern";
  if (v === "succulent") {
    pot(b, 4, 9, 8, 7, M.ceramic);
    b.rect(5, 9, 6, 1, "#5b4636");
    const g = ramp("#7fbf9f", 0.08);
    const petals = [[3, 8, 6, 5], [13, 8, 10, 5], [5, 5, 7, 3], [11, 5, 9, 3], [8, 3, 8, 6], [4, 7, 8, 6], [12, 7, 8, 6]];
    petals.forEach(([x1, y1, x0, y0], i) => leafBlade(b, x0, y0 + 2, x1, y1, 3, i < 2 ? ramp(g.dk, 0.08) : g, true));
    b.set(8, 5, g.hi);
    b.set(7, 6, g.lt);
  } else if (v === "flower") {
    pot(b, 4, 9, 8, 7, M.terracotta);
    b.rect(5, 9, 6, 1, "#5b4636");
    const g = M.leaf;
    for (const [x1, y1] of [[2, 6], [14, 5], [5, 2], [11, 2], [8, 4]]) leafBlade(b, 8, 9, x1, y1, 3, g, x1 < 8);
    const petals = pick(rngOf(seed, 5), ["#f26d8a", "#f2c14e", "#ffffff", "#b07ae8"]);
    for (const [x, y] of [[4, 1], [10, 0], [7, 3], [12, 4], [3, 5]]) {
      b.set(x, y, petals);
      b.set(x + 1, y, shade(petals, 0.12));
      b.set(x, y + 1, shade(petals, -0.12));
      b.set(x + 1, y + 1, "#f7d154");
    }
  } else {
    pot(b, 4, 9, 8, 7, M.terracotta);
    b.rect(5, 9, 6, 1, "#5b4636");
    const g = M.leaf;
    const fr = [[0, 7, 0], [16, 7, 0], [2, 1, 1], [14, 1, 0], [5, -3, 1], [11, -3, 1], [8, -5, 1], [-1, 11, 0], [17, 11, 0]];
    fr.forEach(([x1, y1, light]) => leafBlade(b, 8, 9, x1, y1, 2.6, light ? g : ramp(g.dk, 0.07), x1 < 8));
    b.set(8, -5, g.hi);
  }
  b.outline();
  contact(b, 3, 14, 10, 2, 0.24);
  return { base: s };
}
function plantTall(variant, seed) {
  const s = floorSheet(1, 1, 24, 6);
  const b = s.buf;
  const v = variant ?? "ficus";
  if (v === "bonsai") {
    const st = M.walnut;
    topFace(b, 1, 7, 14, 3, st);
    frontFace(b, 1, 10, 14, 3, st);
    for (const x of [2, 12]) b.rect(x, 13, 2, 3, st.dd);
    const tray = ramp("#4f6a8f", 0.07);
    b.rect(3, 4, 10, 1, tray.lt);
    b.rect(3, 5, 10, 2, tray.base);
    b.hline(4, 11, 4, "#5b4636");
    b.vline(12, 5, 6, tray.dk);
    b.hline(4, 11, 6, tray.dk);
    const tr2 = ramp("#7a5a40", 0.08);
    b.line(7, 4, 6, 0, tr2.base, 2);
    b.line(6, 0, 9, -4, tr2.base, 2);
    b.line(9, -4, 8, -8, tr2.base, 1);
    b.line(8, -3, 4, -5, tr2.base, 1);
    b.line(9, -5, 12, -6, tr2.base, 1);
    b.set(6, 3, tr2.dk);
    b.set(9, 4, tr2.lt);
    b.set(5, 4, tr2.lt);
    foliage(b, 4, -6.5, 3.6, 2.2, M.leafDark, seed + 3);
    foliage(b, 12.5, -7.5, 3.2, 2, M.leafDark, seed + 4);
    foliage(b, 8.5, -10.5, 4, 2.4, M.leaf, seed + 5);
  } else if (v === "palm") {
    pot(b, 3, 6, 10, 10, M.ceramic);
    b.rect(4, 6, 8, 1, "#5b4636");
    const g = M.leaf;
    const dark = ramp(M.leaf.dk, 0.07);
    for (const sx of [6, 8, 10]) b.line(8, 6, sx, -4, "#86a04f", 1);
    const fronds = [
      [7, -3, -2, -20, dark],
      [9, -3, 17, -19, dark],
      [7, -2, -5, -8, g],
      [9, -2, 21, -8, g],
      [8, -3, 8, -23, g]
    ];
    for (const [x0, y0, x1, y1, m] of fronds) bigLeaf(b, x0, y0, x1, y1, 6, m, "pinnate");
  } else if (v === "monstera") {
    pot(b, 3, 6, 10, 10, M.terracotta);
    b.rect(4, 6, 8, 1, "#5b4636");
    const g = ramp("#43995a", 0.08);
    const dark = ramp("#2f7a45", 0.08);
    const leaves = [
      [7, -7, 1, -17, 9, dark],
      [9, -7, 16, -16, 9, dark],
      [8, -6, 9, -21, 9, g],
      [6, 1, -3, -6, 9, g],
      [10, 1, 19, -5, 9, g],
      [8, 3, 6, -5, 7, dark]
    ];
    for (const [x0, y0] of leaves) b.line(8, 6, x0, y0, "#2f6b3d");
    for (const [x0, y0, x1, y1, w, m] of leaves) bigLeaf(b, x0, y0, x1, y1, w, m, "monstera");
  } else {
    pot(b, 3, 6, 10, 10, M.ceramic);
    b.rect(4, 6, 8, 1, "#5b4636");
    const tr2 = "#7a5a3c";
    b.line(8, 6, 8, -4, tr2, 1);
    b.line(7, 6, 7, 0, "#8e6b48", 1);
    b.line(8, -1, 5, -5, tr2, 1);
    b.line(8, -3, 11, -6, tr2, 1);
    foliage(b, 8, -10, 7, 5.5, M.leafDark, seed + 7);
    foliage(b, 6, -13, 4.6, 3.6, M.leaf, seed + 8);
    foliage(b, 11.5, -9, 3.8, 3.2, M.leaf, seed + 9);
    foliage(b, 4, -7, 3.2, 2.6, M.leaf, seed + 10);
  }
  b.outline();
  contact(b, 2, 14, 12, 3, 0.24);
  return { base: s };
}
function glassPartition(variant) {
  const v = variant ?? "h";
  const s = floorSheet(1, 1, 22, 2);
  const b = s.buf;
  const wall = ramp("#f1f1ee", 0.045);
  const metal = ramp("#c3cad4", 0.06);
  if (v === "v") {
    const cols = ["#aab2be", "#fbfbf9", "#f0f0ec", "#dce9f3", "rgba(130,190,230,0.75)", "#e1e1dc", "#d0d0cb", "#9aa2ae"];
    cols.forEach((c, i) => b.vline(4 + i, -16, 15, c));
    for (let y = -16; y < 16; y += 7) b.set(8, y, "rgba(255,255,255,0.8)");
    underRect(b, 12, -16, 2, 32, "rgba(30,34,52,0.12)");
    return { base: s };
  }
  if (v === "end") {
    topFace(b, 4, 3, 8, 4, wall);
    frontFace(b, 4, 7, 8, 9, wall);
    b.hline(4, 11, 13, mix(wall.dk, "#9aa2ae", 0.5));
    b.rect(6, -18, 4, 22, metal.base);
    b.vline(6, -18, 3, metal.hi);
    b.vline(9, -18, 3, metal.dk);
    b.hline(6, 9, -18, metal.hi);
    b.outline();
    contact(b, 3, 13, 10, 4, 0.2);
    return { base: s };
  }
  b.rect(0, -14, 16, 20, "#000000");
  b.rect(0, -17, 16, 3, metal.lt);
  b.hline(0, 15, -17, metal.hi);
  b.hline(0, 15, -15, metal.dk);
  topFace(b, 0, 6, 16, 3, wall);
  frontFace(b, 0, 9, 16, 7, wall);
  b.hline(0, 15, 14, mix(wall.dk, "#9aa2ae", 0.5));
  b.outline();
  b.clearRect(0, -14, 16, 20);
  b.rect(0, -14, 16, 20, "rgba(172,214,238,0.34)");
  b.rect(0, -14, 16, 3, "rgba(255,255,255,0.22)");
  for (let i = 0; i < 20; i++) {
    const x = 13 - Math.floor(i * 0.6);
    b.set(x, -14 + i, "rgba(255,255,255,0.3)");
    b.set(x - 2, -14 + i, "rgba(255,255,255,0.14)");
  }
  b.vline(0, -14, 5, "rgba(195,202,212,0.85)");
  b.hline(0, 15, 5, "rgba(120,150,175,0.35)");
  for (let y = 0; y < b.h; y++) {
    b.clear(-1, y - b.oy);
    b.clear(16, y - b.oy);
  }
  contact(b, 0, 14, 16, 3, 0.16);
  return { base: s };
}
function meetingTable(seed) {
  const s = floorSheet(3, 2, 10);
  const b = s.buf;
  const m = M.white;
  const r = rngOf(seed, 31);
  for (const x of [2, 43]) {
    b.rect(x, 21, 3, 11, M.steel.base);
    b.vline(x, 21, 31, M.steel.lt);
    b.vline(x + 2, 21, 31, M.steel.dk);
  }
  topFace(b, 0, -4, 48, 24, m);
  b.hline(0, 47, 20, m.base);
  b.hline(0, 47, 21, m.dk);
  b.rect(4, 2, 40, 10, M.oak.lt);
  b.hline(4, 43, 2, M.oak.base);
  b.hline(4, 43, 11, M.oak.hi);
  woodGrain(b, 4, 3, 40, 8, M.oak, seed);
  b.rect(21, 5, 6, 3, "#3a404d");
  b.rect(22, 5, 4, 1, "#5a6070");
  b.set(24, 6, "#5fd07a");
  const laptop = (x, y, facing) => {
    if (facing === "down") {
      b.rect(x, y, 9, 5, "#3a404d");
      b.hline(x, x + 8, y, "#4d5464");
      staticScreen(b, { x: x + 1, y: y + 1, w: 7, h: 3 }, x < 20 ? "ide" : "sheet", seed + x);
      b.rect(x - 1, y + 5, 11, 2, "#c9ced6");
      b.hline(x - 1, x + 9, y + 6, "#9aa1ad");
    } else {
      b.rect(x - 1, y, 11, 2, "#c9ced6");
      b.rect(x, y + 2, 9, 4, "#aeb5c0");
      b.hline(x, x + 8, y + 2, "#d6dbe2");
      b.set(x + 4, y + 4, "#eef1f5");
    }
  };
  laptop(6, -3, "down");
  laptop(32, 13, "up");
  if (seed % 2 === 0) laptop(34, -3, "down");
  else papers(b, 34, -1, 7, 5);
  papers(b, 8, 14, 6, 4);
  mug(b, 18, 14, pick(r, MUG_COLORS));
  b.rect(29, -1, 2, 3, "rgba(190,225,245,0.9)");
  b.set(29, -1, "#ffffff");
  b.rect(16, -2, 2, 3, "rgba(190,225,245,0.9)");
  b.set(16, -2, "#ffffff");
  b.outline();
  contact(b, -1, 28, 50, 5, 0.22);
  underRect(b, 4, 22, 40, 8, "rgba(30,34,52,0.16)");
  return { base: s };
}
function stool() {
  const s = floorSheet(1, 1, 2);
  const b = s.buf;
  b.ellipse(8, 14.5, 4, 1.4, "#5b6272");
  b.rect(7, 8, 2, 6, "#9aa1ad");
  b.vline(8, 8, 13, "#737b89");
  b.hline(5, 10, 11, "#9aa1ad");
  const seat = ramp("#3f7fd8", 0.07);
  b.ellipse(8, 6, 5.5, 3, seat.dk);
  b.ellipse(8, 5.4, 5.5, 2.6, seat.lt);
  b.set(5, 4, seat.hi);
  b.set(6, 4, seat.hi);
  b.outline();
  contact(b, 3, 13, 10, 3, 0.22);
  return { base: s };
}
function floorLamp() {
  const s = floorSheet(1, 1, 26);
  const b = s.buf;
  b.ellipse(8, 14, 4, 1.5, "#3a3f4b");
  b.hline(6, 9, 13, "#5a6070");
  b.vline(8, -17, 13, "#4a505c");
  b.vline(7, -17, 13, "#6b7282");
  const sh = ramp("#f3e6c8", 0.05);
  for (let i = 0; i < 7; i++) {
    const half = 3 + Math.floor(i / 2);
    b.hline(8 - half, 7 + half, -24 + i, i === 0 ? sh.hi : sh.lt);
    b.set(8 - half, -24 + i, sh.hi);
    b.set(7 + half, -24 + i, sh.dk);
  }
  b.hline(3, 12, -17, sh.dk);
  b.hline(5, 10, -16, "#fff6d8");
  b.outline();
  contact(b, 3, 13, 10, 3, 0.22);
  s.rects = { glow: rectAt(s, 4, -20, 8, 6) };
  return { base: s };
}
function waterCooler() {
  const s = floorSheet(1, 1, 20);
  const b = s.buf;
  const body = ramp("#eceef1", 0.05);
  topFace(b, 3, -5, 10, 3, body);
  frontFace(b, 3, -2, 10, 18, body);
  b.vline(3, -2, 15, body.hi);
  b.rect(5, 1, 2, 2, "#4a86d8");
  b.rect(9, 1, 2, 2, "#e05a5a");
  b.set(5, 1, "#8ab8f0");
  b.set(9, 1, "#f08a8a");
  b.rect(4, 5, 8, 2, "#c3c9d2");
  b.hline(5, 10, 5, "#9aa2ae");
  b.rect(4, 8, 8, 7, body.base);
  b.hline(4, 11, 8, body.dk);
  b.rect(10, 11, 1, 2, "#9aa2ae");
  const g = "rgba(92,170,240,0.78)";
  b.rect(5, -6, 6, 1, "#5b8fd0");
  for (let y = -17; y <= -7; y++) {
    const narrow = y < -15 ? 1 : 0;
    b.hline(4 + narrow, 11 - narrow, y, g);
  }
  b.rect(6, -19, 4, 2, "#3f74c0");
  b.vline(5, -15, -8, "rgba(255,255,255,0.65)");
  b.vline(6, -14, -9, "rgba(255,255,255,0.3)");
  b.hline(5, 10, -12, "rgba(60,120,200,0.6)");
  b.vline(10, -15, -8, "rgba(40,90,170,0.55)");
  b.rect(13, -1, 2, 6, "#f4f6f8");
  b.set(14, -1, "#c9ced6");
  b.outline();
  contact(b, 1, 13, 14, 4, 0.22);
  return { base: s };
}

// client/src/art/furniture/wall.ts
function wallShadow(b, x, y, w, h) {
  for (let yy = y + 1; yy <= y + h; yy++) b.under(x + w, yy, "rgba(30,34,52,0.16)");
  for (let xx = x + 1; xx <= x + w; xx++) b.under(xx, y + h, "rgba(30,34,52,0.16)");
}
function whiteboard() {
  const s = wallSheet(3);
  const b = s.buf;
  const frame = ramp("#c3cad4", 0.06);
  const x = 2;
  const y = -27;
  const w = 44;
  const h = 19;
  b.rect(x, y, w, h, frame.base);
  b.hline(x, x + w - 1, y, frame.hi);
  b.vline(x, y, y + h - 1, frame.lt);
  b.vline(x + w - 1, y, y + h - 1, frame.dk);
  b.hline(x, x + w - 1, y + h - 1, frame.dk);
  b.rect(x + 1, y + 1, w - 2, h - 2, "#fbfcfd");
  b.line(x + 30, y + 1, x + 24, y + h - 2, "rgba(210,225,240,0.5)");
  b.line(x + 33, y + 1, x + 27, y + h - 2, "rgba(210,225,240,0.35)");
  b.rect(x + 3, y + h, w - 6, 2, frame.base);
  b.hline(x + 3, x + w - 4, y + h, frame.lt);
  for (const [i, c] of [[0, "#e05a5a"], [3, "#3f7fd8"], [6, "#2b2f3b"], [9, "#4cae6a"]]) {
    b.rect(x + 8 + i, y + h - 1, 2, 1, c);
  }
  b.rect(x + w - 14, y + h - 2, 5, 2, "#3a3f4b");
  b.hline(x + w - 14, x + w - 10, y + h - 2, "#f2efe6");
  b.outline();
  wallShadow(b, x - 1, y - 1, w + 2, h + 3);
  s.rects = { board: rectAt(s, x + 2, y + 2, w - 4, h - 4) };
  return { base: s };
}
function windowItem() {
  const s = wallSheet(2);
  const b = s.buf;
  const fr = ramp("#f4f4f1", 0.05);
  const x = 2;
  const y = -27;
  const w = 28;
  const h = 19;
  b.rect(x, y, w, 2, fr.lt);
  b.rect(x, y + h - 2, w, 2, fr.base);
  b.rect(x, y, 2, h, fr.lt);
  b.rect(x + w - 2, y, 2, h, fr.base);
  b.hline(x, x + w - 1, y, fr.hi);
  b.vline(x + w - 1, y, y + h - 1, fr.dk);
  b.rect(x + 13, y + 2, 2, h - 4, fr.base);
  b.vline(x + 14, y + 2, y + h - 3, fr.dk);
  b.hline(x + 2, x + w - 3, y + 2, "rgba(40,50,70,0.25)");
  const gx = x + 2;
  const gy = y + 2;
  const gw = w - 4;
  const gh = h - 4;
  for (const off of [3, 16]) {
    b.line(gx + off + 6, gy, gx + off, gy + gh - 1, "rgba(255,255,255,0.28)");
    b.line(gx + off + 7, gy, gx + off + 1, gy + gh - 1, "rgba(255,255,255,0.16)");
  }
  b.rect(x - 1, y + h, w + 2, 2, fr.lt);
  b.hline(x - 1, x + w, y + h, fr.hi);
  b.hline(x - 1, x + w, y + h + 1, fr.dk);
  b.outline();
  wallShadow(b, x - 1, y, w + 2, h + 3);
  s.rects = { glass: rectAt(s, gx, gy, gw, gh) };
  return { base: s };
}
function clock() {
  const s = wallSheet(1);
  const b = s.buf;
  const cx = 8;
  const cy = -21.5;
  b.ellipse(cx, cy, 6.5, 6.5, "#3a3f4b");
  b.ellipse(cx, cy, 5.5, 5.5, "#fbfbf8");
  b.ellipse(cx - 1, cy - 1, 3, 3, "#ffffff");
  for (const [dx, dy] of [[0, -5], [5, 0], [0, 4], [-5, 0]]) b.set(Math.floor(cx + dx), Math.floor(cy + dy), "#5a6070");
  b.outline();
  wallShadow(b, 1, -29, 14, 14);
  s.rects = { face: rectAt(s, 3, -27, 10, 10) };
  return { base: s };
}
function poster(variant) {
  const s = wallSheet(1);
  const b = s.buf;
  const x = 2;
  const y = -28;
  const w = 12;
  const h = 16;
  b.rect(x, y, w, h, "#2f3440");
  const ix = x + 1;
  const iy = y + 1;
  const iw = w - 2;
  const ih = h - 2;
  switch (variant ?? "code") {
    case "coffee": {
      b.rect(ix, iy, iw, ih, "#f2d7b0");
      b.rect(ix, iy + ih - 4, iw, 4, "#c98a52");
      mug(b, ix + 3, iy + 5, "#e2604f");
      b.set(ix + 4, iy + 3, "#ffffff");
      b.set(ix + 5, iy + 2, "#ffffff");
      b.set(ix + 4, iy + 1, "#ffffff");
      b.hline(ix + 2, ix + 7, iy + ih - 2, "#f4efe2");
      break;
    }
    case "rocket": {
      b.rect(ix, iy, iw, ih, "#24325a");
      for (const [px, py] of [[1, 2], [8, 1], [6, 5], [2, 9], [9, 8]]) b.set(ix + px, iy + py, "#f7e7a1");
      b.rect(ix + 4, iy + 3, 2, 6, "#f4f2ee");
      b.set(ix + 4, iy + 2, "#e05a5a");
      b.set(ix + 5, iy + 2, "#e05a5a");
      b.set(ix + 4, iy + 5, "#5bc0de");
      b.set(ix + 3, iy + 8, "#e05a5a");
      b.set(ix + 6, iy + 8, "#e05a5a");
      b.rect(ix + 4, iy + 9, 2, 2, "#f2a03d");
      b.set(ix + 4, iy + 11, "#f7d154");
      b.hline(ix, ix + iw - 1, iy + ih - 1, "#3b4a7a");
      break;
    }
    case "cat": {
      b.rect(ix, iy, iw, ih, "#f7c9d4");
      const c = "#3a3f4b";
      b.set(ix + 2, iy + 4, c);
      b.set(ix + 7, iy + 4, c);
      b.rect(ix + 2, iy + 5, 6, 5, c);
      b.set(ix + 3, iy + 7, "#f7d154");
      b.set(ix + 6, iy + 7, "#f7d154");
      b.set(ix + 4, iy + 8, "#e47aa8");
      b.set(ix + 5, iy + 8, "#e47aa8");
      b.hline(ix + 1, ix + 8, iy + ih - 2, "#e47aa8");
      break;
    }
    case "bug": {
      b.rect(ix, iy, iw, ih, "#f7d154");
      const c = "#3a3f4b";
      b.rect(ix + 3, iy + 5, 4, 5, "#4cae6a");
      b.vline(ix + 5, iy + 5, iy + 9, c);
      b.rect(ix + 4, iy + 3, 2, 2, c);
      for (const dy of [5, 7, 9]) {
        b.set(ix + 2, iy + dy, c);
        b.set(ix + 7, iy + dy, c);
      }
      b.line(ix + 1, iy + 1, ix + 8, iy + 12, "#e05a5a");
      break;
    }
    case "ship_it": {
      b.rect(ix, iy, iw, ih, "#bfe3f2");
      b.rect(ix, iy + 9, iw, 5, "#3f7fd8");
      b.hline(ix, ix + iw - 1, iy + 9, "#8fc8f0");
      b.rect(ix + 2, iy + 7, 6, 2, "#e05a5a");
      b.hline(ix + 3, ix + 6, iy + 9, "#a83232");
      b.vline(ix + 5, iy + 1, iy + 6, "#6b4a32");
      b.rect(ix + 6, iy + 2, 3, 2, "#f4f2ee");
      b.set(ix + 1, iy + 2, "#f7d154");
      break;
    }
    default: {
      b.rect(ix, iy, iw, ih, "#1f2433");
      const cols = ["#ff79c6", "#8be9fd", "#f1fa8c", "#50fa7b", "#bd93f9"];
      for (let i = 0; i < 6; i++) b.hline(ix + 1 + i % 3, ix + 2 + i * 3 % 5 + 2, iy + 1 + i * 2, cols[i % cols.length]);
      break;
    }
  }
  b.outline();
  wallShadow(b, x - 1, y - 1, w + 2, h + 2);
  return { base: s };
}
function painting(seed) {
  const s = wallSheet(2);
  const b = s.buf;
  const fr = ramp("#c89b5c", 0.07);
  const x = 3;
  const y = -27;
  const w = 26;
  const h = 17;
  b.rect(x, y, w, h, fr.base);
  b.hline(x, x + w - 1, y, fr.hi);
  b.vline(x, y, y + h - 1, fr.lt);
  b.vline(x + w - 1, y, y + h - 1, fr.dk);
  b.hline(x, x + w - 1, y + h - 1, fr.dk);
  const ax = x + 2;
  const ay = y + 2;
  const aw = w - 4;
  const ah = h - 4;
  const r = rngOf(seed, 41);
  const warm = r() < 0.5;
  for (let i = 0; i < ah; i++) b.hline(ax, ax + aw - 1, ay + i, shade(warm ? "#f6c48a" : "#9fd3f0", -i * 0.012));
  b.ellipse(ax + 15, ay + 3, 2, 2, warm ? "#fff2c2" : "#fffbe6");
  const mt = warm ? "#7a5a8a" : "#5a7fa8";
  for (let i = 0; i < aw; i++) {
    const hh = Math.round(3 + 2.5 * Math.sin(i * 0.55 + seed) + 1.5 * Math.sin(i * 1.3));
    b.vline(ax + i, ay + ah - 4 - hh, ay + ah - 4, mt);
    b.set(ax + i, ay + ah - 4 - hh, shade(mt, 0.15));
  }
  b.rect(ax, ay + ah - 4, aw, 4, warm ? "#4f8a6a" : "#3f7fb0");
  b.hline(ax + 3, ax + 9, ay + ah - 3, "rgba(255,255,255,0.5)");
  b.outline();
  wallShadow(b, x - 1, y - 1, w + 2, h + 2);
  s.rects = { art: rectAt(s, ax, ay, aw, ah) };
  return { base: s };
}
function tv() {
  const s = wallSheet(2);
  const b = s.buf;
  const x = 1;
  const y = -27;
  const w = 30;
  const h = 18;
  b.rect(x, y, w, h, "#23262f");
  b.hline(x, x + w - 1, y, "#3a3f4b");
  b.hline(x, x + w - 1, y + h - 1, "#15171d");
  b.rect(x + 1, y + 1, w - 2, h - 3, "#151b26");
  b.line(x + 20, y + 1, x + 12, y + h - 3, "rgba(255,255,255,0.08)");
  b.line(x + 22, y + 1, x + 14, y + h - 3, "rgba(255,255,255,0.05)");
  b.set(x + w - 3, y + h - 2, "#e05a5a");
  b.outline();
  wallShadow(b, x - 1, y - 1, w + 2, h + 2);
  s.rects = { tv: rectAt(s, x + 1, y + 1, w - 2, h - 3) };
  return { base: s };
}
function lightSwitch(variant) {
  const s = wallSheet(1);
  const b = s.buf;
  const on = (variant ?? "on") === "on";
  b.rect(6, -19, 5, 7, "#f6f6f3");
  b.hline(6, 10, -19, "#ffffff");
  b.vline(10, -19, -13, "#d3d6dc");
  b.hline(6, 10, -13, "#c9cdd4");
  b.rect(7, -17, 3, 3, on ? "#e9ebee" : "#d5d8de");
  b.hline(7, 9, on ? -17 : -15, on ? "#ffffff" : "#b9bec7");
  b.hline(7, 9, on ? -15 : -17, on ? "#c3c8d0" : "#f4f5f7");
  b.set(8, -18, on ? "#7be08a" : "#9aa1ad");
  b.outline();
  return { base: s };
}
function elevator(state) {
  const s = wallSheet(2, 2);
  const b = s.buf;
  const st = Math.max(0, Math.min(4, Math.round(state)));
  const frame = ramp("#aeb6c2", 0.06);
  const door = ramp("#c9d0d9", 0.05);
  b.rect(0, -28, 32, 28, frame.base);
  b.hline(0, 31, -28, frame.hi);
  b.vline(0, -28, -1, frame.lt);
  b.vline(31, -28, -1, frame.dk);
  b.rect(10, -27, 12, 3, "#22262f");
  const lit = st > 0;
  b.set(13, -26, lit ? "#5fd07a" : "#3b4a3f");
  b.set(12, -25, lit ? "#5fd07a" : "#3b4a3f");
  b.set(14, -25, lit ? "#5fd07a" : "#3b4a3f");
  b.rect(16, -26, 4, 1, lit ? "#f2c14e" : "#4a4535");
  const ix = 3;
  const iy = -23;
  const iw = 26;
  const ih = 23;
  b.rect(ix, iy, iw, ih, "#f3e2bf");
  b.rect(ix, iy, iw, 3, "#fff3d6");
  b.rect(ix + 2, iy + 3, iw - 4, ih - 7, "#e4caa0");
  b.hline(ix + 2, ix + iw - 3, iy + 12, "#b9c0ca");
  b.rect(ix, iy + ih - 4, iw, 4, "#b89a72");
  b.hline(ix, ix + iw - 1, iy + ih - 4, "#a5865f");
  const leaf = 13;
  const open = st * 3;
  const drawLeaf = (x0, w) => {
    if (w <= 0) return;
    b.rect(x0, iy, w, ih, door.base);
    b.hline(x0, x0 + w - 1, iy, door.hi);
    b.vline(x0, iy, iy + ih - 1, door.lt);
    b.vline(x0 + w - 1, iy, iy + ih - 1, door.dk);
    for (let k = 2; k < w - 1; k += 4) b.vline(x0 + k, iy + 2, iy + ih - 3, "rgba(255,255,255,0.18)");
  };
  drawLeaf(ix, leaf - open);
  drawLeaf(ix + leaf + open, leaf - open);
  if (st === 0) b.vline(ix + leaf, iy, iy + ih - 1, door.dd);
  b.rect(29, -15, 2, 4, "#22262f");
  b.set(29, -14, lit ? "#f2c14e" : "#6b7282");
  b.set(29, -12, "#6b7282");
  b.outline();
  return { base: s };
}
function doorFrame() {
  const s = wallSheet(2, 3);
  const b = s.buf;
  const tr2 = ramp("#f2f1ed", 0.05);
  b.rect(-2, -27, 3, 27, tr2.base);
  b.vline(-2, -27, -1, tr2.hi);
  b.vline(0, -26, -1, tr2.dk);
  b.rect(31, -27, 3, 27, tr2.base);
  b.vline(31, -26, -1, tr2.dk);
  b.vline(33, -27, -1, tr2.dd);
  b.rect(-2, -30, 36, 3, tr2.lt);
  b.hline(-2, 33, -30, tr2.hi);
  b.hline(1, 30, -27, "rgba(30,34,52,0.35)");
  b.outline();
  return { base: s };
}
function sign() {
  const s = wallSheet(3);
  const b = s.buf;
  const x = 3;
  const y = -28;
  const w = 42;
  const h = 11;
  const fr = ramp("#3a4256", 0.07);
  b.rect(x, y, w, h, fr.base);
  b.hline(x, x + w - 1, y, fr.lt);
  b.hline(x, x + w - 1, y + h - 1, fr.dd);
  b.rect(x + 1, y + 1, w - 2, h - 2, "#f7f3e8");
  b.hline(x + 1, x + w - 2, y + 1, "#ffffff");
  b.hline(x + 1, x + w - 2, y + h - 2, "#e6e0cf");
  b.set(x + 2, y + 2, "#b9c0ca");
  b.set(x + w - 3, y + 2, "#b9c0ca");
  b.set(x + 2, y + h - 3, "#b9c0ca");
  b.set(x + w - 3, y + h - 3, "#b9c0ca");
  b.outline();
  wallShadow(b, x - 1, y - 1, w + 2, h + 2);
  s.rects = { sign: rectAt(s, x + 4, y + 2, w - 8, h - 4) };
  return { base: s };
}
function mirror() {
  const s = wallSheet(1);
  const b = s.buf;
  const x = 2;
  const y = -28;
  const w = 12;
  const h = 14;
  const fr = ramp("#c3cad4", 0.06);
  b.rect(x, y, w, h, fr.base);
  b.hline(x, x + w - 1, y, fr.hi);
  b.vline(x + w - 1, y, y + h - 1, fr.dk);
  b.rect(x + 1, y + 1, w - 2, h - 2, "#cfe6f2");
  glass(b, x + 1, y + 1, w - 2, h - 2, { alpha: 0.5 });
  b.line(x + 8, y + 1, x + 3, y + h - 2, "rgba(255,255,255,0.75)");
  b.outline();
  wallShadow(b, x - 1, y - 1, w + 2, h + 2);
  s.rects = { glass: rectAt(s, x + 1, y + 1, w - 2, h - 2) };
  return { base: s };
}
function shelfWall(seed) {
  const s = wallSheet(2);
  const b = s.buf;
  const r = rngOf(seed, 51);
  const w = M.oak;
  const plank = (y) => {
    b.rect(1, y, 30, 2, w.lt);
    b.hline(1, 30, y, w.hi);
    b.hline(1, 30, y + 1, w.dk);
    for (const x2 of [4, 26]) b.rect(x2, y + 2, 2, 2, "#5a6070");
  };
  plank(-19);
  plank(-9);
  let x = 3;
  const n = 3 + Math.floor(r() * 3);
  for (let i = 0; i < n; i++) {
    const bw = 1 + Math.floor(r() * 2);
    const bh = 5 + Math.floor(r() * 3);
    book(b, x, -19 - bh, bw, bh, pick(r, ACCENTS2));
    x += bw;
  }
  b.line(x, -20, x + 3, -25, pick(r, ACCENTS2));
  b.line(x + 1, -20, x + 4, -25, pick(r, ACCENTS2));
  pot(b, 21, -23, 5, 4, M.ceramic);
  foliage(b, 23.5, -25, 3, 2.2, M.leaf, seed + 2);
  b.line(22, -23, 20, -20, M.leaf.dk);
  b.line(25, -23, 27, -19, M.leaf.base);
  const v = seed % 3;
  if (v === 0) {
    b.rect(3, -14, 6, 5, "#e9e4d6");
    b.hline(3, 8, -14, "#f7f3e8");
    b.rect(4, -12, 4, 1, "#c9bfa6");
    b.rect(11, -13, 3, 2, "#f2c14e");
    b.set(10, -13, "#d9a42e");
    b.set(14, -13, "#d9a42e");
    b.set(12, -11, "#d9a42e");
    b.rect(11, -10, 3, 1, "#6b4a32");
    mug(b, 18, -13, "#3f7fd8");
    smallSucculent(b, 24, -12);
  } else if (v === 1) {
    for (let i = 0; i < 4; i++) book(b, 4 + i * 2, -16, 2, 7, pick(r, ACCENTS2));
    b.rect(14, -13, 7, 4, "#c99a5e");
    b.hline(14, 20, -13, "#dcb27a");
    b.rect(23, -15, 4, 6, "#3a3f4b");
    b.rect(24, -14, 2, 2, "#8fc8f0");
  } else {
    smallSucculent(b, 4, -12);
    b.rect(10, -15, 5, 6, "#f4f2ee");
    b.rect(11, -14, 3, 3, "#e47aa8");
    for (let i = 0; i < 3; i++) book(b, 18 + i * 2, -15 + i % 2, 2, 6 - i % 2, pick(r, ACCENTS2));
  }
  b.outline();
  return { base: s };
}

// client/src/art/furniture/index.ts
var SEED_VARIATIONS = {
  desk: 6,
  desk_back: 4,
  bookshelf: 4,
  binder_shelf: 4,
  meeting_table: 2,
  shelf_wall: 3,
  painting: 2,
  coffee_table: 2,
  plant_small: 3,
  plant_tall: 3
};
function normalizeFurniture(kind, variant, state, seed) {
  const def = FURNITURE[kind];
  const v = def.variants ? variant && def.variants.includes(variant) ? variant : def.variants[0] : void 0;
  const states = def.states ?? 1;
  const st = Math.max(0, Math.min(states - 1, Math.floor(state ?? 0)));
  const n = SEED_VARIATIONS[kind] ?? 1;
  const vseed = n > 1 ? (Math.floor(seed ?? 0) % n + n) % n : 0;
  return { variant: v, state: st, vseed };
}
function build(kind, variant, state, seed) {
  switch (kind) {
    case "desk":
      return desk(variant, seed);
    case "desk_back":
      return deskBack(variant, seed);
    case "office_chair":
      return officeChair(variant);
    case "office_chair_front":
      return officeChairFront(variant);
    case "bookshelf":
      return bookshelf(seed);
    case "filing_cabinet":
      return filingCabinet();
    case "printer":
      return printer();
    case "trash_bin":
      return trashBin();
    case "plant_small":
      return plantSmall(variant, seed);
    case "plant_tall":
      return plantTall(variant, seed);
    case "glass_partition":
      return glassPartition(variant);
    case "binder_shelf":
      return binderShelf(seed);
    case "meeting_table":
      return meetingTable(seed);
    case "stool":
      return stool();
    case "floor_lamp":
      return floorLamp();
    case "water_cooler":
      return waterCooler();
    case "whiteboard":
      return whiteboard();
    case "window":
      return windowItem();
    case "clock":
      return clock();
    case "poster":
      return poster(variant);
    case "painting":
      return painting(seed);
    case "tv":
      return tv();
    case "light_switch":
      return lightSwitch(variant);
    case "elevator":
      return elevator(state);
    case "door_frame":
      return doorFrame();
    case "sign":
      return sign();
    case "mirror":
      return mirror();
    case "shelf_wall":
      return shelfWall(seed);
    case "counter":
      return counter(variant);
    case "counter_sink":
      return counterSink();
    case "coffee_machine":
      return coffeeMachine(state);
    case "microwave":
      return microwave();
    case "fridge":
      return fridge();
    case "vending_machine":
      return vendingMachine();
    case "cafe_table":
      return cafeTable();
    case "cafe_chair":
      return cafeChair(variant);
    case "sofa":
      return sofa(variant);
    case "armchair":
      return armchair(variant);
    case "coffee_table":
      return coffeeTable(seed);
    case "pingpong_table":
      return pingpongTable();
    case "beanbag":
      return beanbag(variant);
    case "arcade":
      return arcade();
    case "toilet_stall":
      return toiletStall(state);
    case "sink":
      return sink();
    case "reception_desk":
      return receptionDesk(seed);
    case "bench":
      return bench();
  }
}
function renderFurniture(kind, variant, state, seed) {
  const n = normalizeFurniture(kind, variant, state, seed);
  const f = build(kind, n.variant, n.state, n.vseed);
  return { base: trim(f.base), front: f.front ? trim(f.front) : void 0 };
}

// client/src/art/icons.ts
var HOURGLASS_PAL = {
  t: "#e6b37a",
  // madeira (brilho)
  c: "#c48a52",
  // madeira
  C: "#8f5d36",
  // madeira (sombra)
  g: "#e4f3fc",
  // vidro
  w: "#ffffff",
  // reflexo
  G: "#a6c9e3",
  // vidro na sombra (direita)
  s: "#f5c451",
  // areia
  S: "#d6952a"
  // areia na sombra
};
var ICONS = {
  alert: {
    rows: [
      "....o....",
      "...oyo...",
      "...yky...",
      "..yykyy..",
      "..yykyy..",
      ".yyykyyy.",
      ".yyyyyyy.",
      "yyyykyyyy",
      "ddddddddd"
    ],
    pal: { o: "#fff2a8", y: "#f7c843", k: "#4a3510", d: "#d9a12a" }
  },
  question: {
    rows: [
      "..bbbbb..",
      ".bbwwwbb.",
      "bbwbbbwbb",
      "bbbbbbwbb",
      "bbbbbwbbb",
      "bbbbwbbbb",
      "bbbbbbbbb",
      ".bbbwbbb.",
      "..ddddd.."
    ],
    pal: { b: "#4f8fe6", w: "#ffffff", d: "#3466b8" }
  },
  zzz: {
    rows: [
      ".....zzzz",
      ".......z.",
      "......z..",
      "zzz..zzzz",
      "..z......",
      ".z.......",
      "zzz......"
    ],
    pal: { z: "#cfe3ff" }
  },
  check: {
    rows: [
      "..ggggg..",
      ".ggggggg.",
      "gggggggwg",
      "ggggggwwg",
      "gwggggwgg",
      "gwwggwwgg",
      "ggwwwwggg",
      ".ggwwggg.",
      "..ddddd.."
    ],
    pal: { g: "#45b866", w: "#ffffff", d: "#2f8a4a" }
  },
  heart: {
    rows: [
      ".rr...rr.",
      "rhrr.rrrr",
      "rhrrrrrrr",
      "rrrrrrrrr",
      ".rrrrrrd.",
      "..rrrrd..",
      "...rrd...",
      "....d...."
    ],
    pal: { r: "#ef5a6f", h: "#ffb3bf", d: "#c23a50" }
  },
  coffee: {
    rows: [
      "..s..s...",
      ".s..s....",
      "..s..s...",
      "wwwwwww..",
      "wccccchhh",
      "wrrrrrw.h",
      "wrrrrrwhh",
      "wwwwwww..",
      ".ddddd..."
    ],
    pal: { s: "#e6ecf5", w: "#f4f2ee", c: "#6b4226", r: "#e2604f", h: "#d6d2c8", d: "#b9b3a6" }
  },
  music: {
    rows: [
      "...nnnnnn",
      "...nhhhhn",
      "...n....n",
      "...n....n",
      "...n....n",
      ".nnn..nnn",
      "nnnn.nnnn",
      ".nn...nn."
    ],
    pal: { n: "#8d66cf", h: "#b89aea" }
  },
  idea: {
    rows: [
      "..yyyyy..",
      ".yhhyyyy.",
      "yhhyyyyyy",
      "yhyyyyyyy",
      "yyyyyyyyd",
      ".yyyyyyd.",
      "..yyyyd..",
      "..ggggg..",
      "...ggg..."
    ],
    pal: { y: "#ffd84d", h: "#fff4b8", d: "#e0b12e", g: "#9aa2ae" }
  },
  sweat: {
    rows: [
      "...b...",
      "...b...",
      "..bbb..",
      ".bwbbb.",
      ".bwbbb.",
      "bbbbbbb",
      ".bbbbd.",
      "..ddd.."
    ],
    pal: { b: "#6fc3f2", w: "#e6f6ff", d: "#3f9ad6" }
  },
  star: {
    rows: [
      "....y....",
      "...yhy...",
      "...yhy...",
      "yyyyhyyyy",
      ".yyyyyyy.",
      "..yyyyy..",
      "..yyyyy..",
      ".yyd.dyy.",
      ".yd...dy."
    ],
    pal: { y: "#ffcf3f", h: "#fff2a8", d: "#d99e1f" }
  },
  lightning: {
    rows: [
      "....yyy",
      "...yyy.",
      "..yyy..",
      ".yyyyyy",
      "...yyy.",
      "..yyy..",
      ".yyd...",
      ".yd....",
      "yd....."
    ],
    pal: { y: "#ffd84d", d: "#e0a62e" }
  },
  chat: {
    rows: [
      ".wwwwwwww.",
      "wwwwwwwwww",
      "wwkwwkwwkw",
      "wwwwwwwwww",
      ".wwwwwwww.",
      "..ww......",
      ".w........"
    ],
    pal: { w: "#ffffff", k: "#5b6b85" }
  },
  box: {
    rows: [
      ".hhhtthhh.",
      "hhhhtthhhh",
      "ccccttcccc",
      "cccctttccd",
      "ccccccccdd",
      "cccllllccd",
      "ccccccccdd",
      ".ddddddddd"
    ],
    pal: { h: "#e2b47a", c: "#c99a5e", t: "#f1dfb6", l: "#8b6a43", d: "#a87b45" }
  },
  hourglass: {
    // Em pé: quase toda a areia em cima, um fio caindo e um montinho embaixo.
    rows: [
      "tcccccccC",
      "CCCCCCCCC",
      ".wgggggG.",
      ".wsssssG.",
      "..wsssG..",
      "...gSG...",
      "..wgsgG..",
      ".wggsggG.",
      ".wgsssSG.",
      "tcccccccC",
      "CCCCCCCCC"
    ],
    pal: HOURGLASS_PAL
  },
  hourglass_flip: {
    // A mesma ampulheta deitada (meio giro): a areia escorre para o lado de baixo dos dois bulbos.
    // Alternada com 'hourglass' (mesma âncora no centro inferior) parece girar sobre a cabeça.
    rows: [
      "tc.......tc",
      "tcw.....Gtc",
      "tcwg...gGtc",
      "tcggg.ggGtc",
      "tcsssSggGtc",
      "tcsss.ggGtc",
      "tcSs...sStc",
      "tcS.....Stc",
      "tc.......tc"
    ],
    pal: { ...HOURGLASS_PAL, t: "#d9a46c", c: "#a8723f" }
  },
  cobweb: {
    // Teia de canto, triangular (o canto fica em cima à esquerda; espelhe para outros cantos):
    // fios das bordas, o raio diagonal e dois arcos de quarto de círculo; uma aranhinha de olhos
    // claros na borda de fora. Fios brancos com contorno translúcido só na silhueta (as células
    // ficam quase limpas), legível tanto no piso claro quanto no estofado escuro.
    rows: [
      "wwwwwwwwwwww",
      "wf...w....w.",
      "w.f..w....w.",
      "w..fw.....w.",
      "w..wf....w..",
      "www..f...w..",
      "w.....f.w...",
      "w......w....",
      "w.....w.l.l.",
      "w...ww.lkKkl",
      "wwww....eke.",
      "w......l...l"
    ],
    pal: { w: "#ffffff", f: "#d3dbe5", k: "#3a3346", K: "#6f6287", e: "#fff7d6", l: "#55496a" },
    outlineAlpha: 0.6,
    holeOutlineAlpha: 0.14
  },
  storm: {
    // Nuvem carregada com chuva e um raio amarelo (algo falhou).
    rows: [
      "...hHHh....",
      ".hhHHHHhhh.",
      "hhHhhhhhhcc",
      "cccccccccdd",
      ".dddddddddd",
      "......yo..b",
      ".b...yo...B",
      ".B..yyyyo..",
      "......yo...",
      ".b...yo....",
      ".B...o....."
    ],
    pal: { h: "#8d97ab", H: "#b3bccc", c: "#6b7489", d: "#4f566a", y: "#ffd84d", o: "#e3a530", b: "#9fd2f6", B: "#5a9fd8" }
  },
  wave: {
    rows: [
      "..s.s.s..",
      "..s.s.s.s",
      "..s.s.s.s",
      "s.sssssss",
      "sssssssss",
      ".sssssssd",
      "..ssssssd",
      "...ssssd."
    ],
    pal: { s: "#ffd2a8", d: "#e0a87a" }
  },
  coin: {
    // Moeda dourada de frente: aro claro em cima à esquerda, sombra embaixo à direita, um "C"
    // gravado no meio e um brilho.
    rows: [
      "..yyyy..",
      ".yhwyyy.",
      "yhyKKyyd",
      "yhKyyyyd",
      "yhKyyyyd",
      "yyyKKyyd",
      ".yyyyydd",
      "..dddd.."
    ],
    pal: { y: "#ffcf3f", h: "#fff2a8", w: "#ffffff", K: "#d4931c", d: "#c98a1c" }
  },
  sparkle: {
    // Brilho de 4 pontas: centro branco e braços finos e longos.
    rows: [
      "....y....",
      "....y....",
      "...yhy...",
      "..yhwhy..",
      "yyhwwwhyy",
      "..yhwhy..",
      "...yhy...",
      "....y....",
      "....y...."
    ],
    pal: { y: "#ffe07a", h: "#fff6c8", w: "#ffffff" }
  },
  trophy: {
    // Taça dourada com alças e pedestal de madeira.
    rows: [
      "yhhhyyyyd",
      "yhwhyyydy",
      "y.hhyyd.y",
      ".yhhyyd.y",
      "..hyyyd..",
      "...yyd...",
      "....y....",
      "..bbbbb..",
      ".BBBBBBB."
    ],
    pal: { y: "#ffcf3f", h: "#fff2a8", w: "#ffffff", d: "#d99e1f", b: "#a8723f", B: "#7a4f2a" }
  },
  hand_rock: {
    // Punho fechado de frente: três nós dos dedos em cima, vincos entre os dedos e o polegar
    // atravessado embaixo (tom mais quente).
    rows: [
      ".LL.LL.LL.",
      "LsskssksSS",
      "LsskssksSS",
      "LssssssssS",
      "LTTTTTsssS",
      ".TTTTTssS.",
      "..SSSSSS.."
    ],
    pal: { L: "#ffe0c4", s: "#f6c9a2", S: "#d99d72", k: "#c48660", T: "#ecb68b" }
  },
  hand_paper: {
    // Mão aberta: quatro dedos esticados e separados, polegar aberto para o lado.
    rows: [
      "..L.L....",
      ".LsLsL...",
      ".LsLsLs..",
      ".LsLsLs..",
      "LLsssss..",
      "sLssssss.",
      ".sssssSS.",
      "..ssssS..",
      "..SSSS..."
    ],
    pal: { L: "#ffe0c4", s: "#f6c9a2", S: "#d99d72" }
  },
  hand_scissors: {
    // Indicador e médio abertos em V; os outros dedos dobrados no punho.
    rows: [
      ".L...L...",
      ".Ls..Ls..",
      "..Ls.Ls..",
      "..LsLs...",
      ".LLsssk..",
      ".LsksksS.",
      ".sssssSS.",
      "..SSSSS.."
    ],
    pal: { L: "#ffe0c4", s: "#f6c9a2", S: "#d99d72", k: "#c48660" }
  }
};
var ICON_NAMES = Object.keys(ICONS);
function renderIcon(name) {
  const def = ICONS[name];
  const w = Math.max(...def.rows.map((r) => r.length));
  const h = def.rows.length;
  const b = new PixelBuf(w + 2, h + 2);
  b.stamp(def.rows, 1, 1, def.pal);
  const soft = def.outlineAlpha !== void 0 || def.holeOutlineAlpha !== void 0;
  const before = soft ? b.data.slice() : null;
  b.outline();
  if (before) {
    const outer = alpha255(def.outlineAlpha ?? 1);
    const hole = alpha255(def.holeOutlineAlpha ?? def.outlineAlpha ?? 1);
    const outside = reachableFromBorder(before, b.w, b.h);
    for (let p = 0; p < b.w * b.h; p++) {
      const i = p * 4 + 3;
      if (before[i] === 0 && b.data[i] > 0) b.data[i] = outside[p] ? outer : hole;
    }
  }
  return { buf: b, ax: Math.floor((w + 2) / 2), ay: h + 2 };
}
function alpha255(a) {
  return Math.round(Math.max(0, Math.min(1, a)) * 255);
}
function reachableFromBorder(data, w, h) {
  const seen = new Uint8Array(w * h);
  const stack = [];
  const push = (x, y) => {
    if (x < 0 || y < 0 || x >= w || y >= h) return;
    const p = y * w + x;
    if (seen[p] || data[p * 4 + 3] !== 0) return;
    seen[p] = 1;
    stack.push(p);
  };
  for (let x = 0; x < w; x++) {
    push(x, 0);
    push(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    push(0, y);
    push(w - 1, y);
  }
  while (stack.length) {
    const p = stack.pop();
    const x = p % w;
    const y = (p - x) / w;
    push(x + 1, y);
    push(x - 1, y);
    push(x, y + 1);
    push(x, y - 1);
  }
  return seen;
}

// client/src/art/surfaces/floor.ts
var CHUNK_TILES = 8;
var CHUNK_PX = CHUNK_TILES * TILE;
function h3(a, b, c = 0, seed = 0) {
  let h = Math.imul(a | 0, 2654435761) ^ Math.imul(b | 0, 2246822519) ^ Math.imul(c | 0, 3266489917) ^ Math.imul(seed | 0, 668265263);
  h ^= h >>> 15;
  h = Math.imul(h, 739982445);
  h ^= h >>> 12;
  h = Math.imul(h, 695872825);
  h ^= h >>> 15;
  return h >>> 0;
}
function rnd01(a, b, c = 0, seed = 0) {
  return h3(a, b, c, seed) / 4294967296;
}
function noise(x, y, cell, seed) {
  const gx = Math.floor(x / cell);
  const gy = Math.floor(y / cell);
  const fx = x / cell - gx;
  const fy = y / cell - gy;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  const a = rnd01(gx, gy, 0, seed);
  const b = rnd01(gx + 1, gy, 0, seed);
  const c = rnd01(gx, gy + 1, 0, seed);
  const d = rnd01(gx + 1, gy + 1, 0, seed);
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
}
function floorChunk(kind, cx, cy, o) {
  const b = new PixelBuf(CHUNK_PX, CHUNK_PX);
  const x0 = cx * CHUNK_PX;
  const y0 = cy * CHUNK_PX;
  switch (kind) {
    case "wood":
      paintWood(b, x0, y0, o.seed);
      break;
    case "concrete":
      paintConcrete(b, x0, y0, o.seed);
      break;
    case "marble":
      paintMarble(b, x0, y0, o.seed);
      break;
    case "sidewalk":
      paintSidewalk(b, x0, y0, o.seed);
      break;
    default:
      for (let ty = 0; ty < CHUNK_TILES; ty++) {
        for (let tx = 0; tx < CHUNK_TILES; tx++) {
          b.ox = tx * TILE;
          b.oy = ty * TILE;
          paintTile(b, kind, cx * CHUNK_TILES + tx, cy * CHUNK_TILES + ty, o);
        }
      }
      b.ox = 0;
      b.oy = 0;
  }
  return b;
}
function paintTile(b, kind, tx, ty, o) {
  const r = (i) => rnd01(tx, ty, i, o.seed);
  switch (kind) {
    case "carpet": {
      const c1 = o.tint ?? "#c9d1dc";
      const c2 = o.tint2 ?? shade(c1, -0.03);
      const odd = tx + ty & 1;
      const base = mix(c1, c2, odd ? 0.55 : 0.15);
      b.rect(0, 0, TILE, TILE, base);
      const weave = shade(base, -0.018);
      for (let a = 1; a < TILE - 1; a += 3) {
        for (let k = 1; k < TILE - 1; k++) {
          if ((k + a) % 4 === 0) continue;
          if (odd) b.set(k, a, weave);
          else b.set(a, k, weave);
        }
      }
      for (let i = 0; i < 3; i++) b.set(Math.floor(r(i) * 14) + 1, Math.floor(r(i + 9) * 14) + 1, shade(base, i % 2 ? 0.03 : -0.035));
      b.hline(0, TILE - 1, TILE - 1, shade(base, -0.06));
      b.vline(TILE - 1, 0, TILE - 1, shade(base, -0.06));
      b.hline(0, TILE - 2, 0, shade(base, 0.025));
      b.vline(0, 0, TILE - 2, shade(base, 0.025));
      break;
    }
    case "tile_check": {
      const a = "#f2ede4";
      const c = "#d2d8de";
      for (let qy = 0; qy < 2; qy++) {
        for (let qx = 0; qx < 2; qx++) {
          const col = (qx + qy + tx + ty) % 2 ? c : a;
          b.rect(qx * 8, qy * 8, 8, 8, col);
          b.hline(qx * 8, qx * 8 + 6, qy * 8, shade(col, 0.02));
          b.hline(qx * 8, qx * 8 + 7, qy * 8 + 7, shade(col, -0.045));
          b.vline(qx * 8 + 7, qy * 8, qy * 8 + 7, shade(col, -0.045));
          if (r(qx + qy * 2) < 0.3) b.set(qx * 8 + 2 + Math.floor(r(5) * 4), qy * 8 + 2 + Math.floor(r(6) * 4), shade(col, -0.02));
        }
      }
      break;
    }
    case "tile_white": {
      const col = "#eef2f5";
      const grout = "#d3dae1";
      b.rect(0, 0, TILE, TILE, col);
      for (let q = 0; q < 2; q++) {
        b.hline(0, TILE - 1, q * 8 + 7, grout);
        b.vline(q * 8 + 7, 0, TILE - 1, grout);
      }
      for (let qy = 0; qy < 2; qy++) for (let qx = 0; qx < 2; qx++) b.hline(qx * 8, qx * 8 + 2, qy * 8, "#fbfcfd");
      if (r(1) < 0.4) b.set(Math.floor(r(2) * 14), Math.floor(r(3) * 14), "#e4eaef");
      break;
    }
    case "grass": {
      const g = ramp("#6cab57", 0.045);
      const n = noise(tx * TILE, ty * TILE, 48, o.seed + 5);
      const base = mix(g.dk, g.lt, n);
      b.rect(0, 0, TILE, TILE, base);
      for (let i = 0; i < 12; i++) {
        const x = Math.floor(r(i) * TILE);
        const y = Math.floor(r(i + 20) * TILE);
        const c = r(i + 40) < 0.5 ? shade(base, 0.05) : shade(base, -0.05);
        b.set(x, y, c);
        if (r(i + 60) < 0.5) b.set(x, y - 1, shade(c, 0.03));
      }
      for (let i = 0; i < 2; i++) {
        const x = 2 + Math.floor(r(i + 80) * 12);
        const y = 3 + Math.floor(r(i + 90) * 11);
        b.set(x, y, g.dd);
        b.set(x - 1, y - 1, g.dk);
        b.set(x + 1, y - 1, g.dk);
        b.set(x, y - 2, g.lt);
      }
      if (r(99) < 0.12) {
        const fx = 3 + Math.floor(r(100) * 10);
        const fy = 3 + Math.floor(r(101) * 10);
        const fc = ["#ffffff", "#f7d154", "#f28fb0", "#b9a2f0"][Math.floor(r(102) * 4)];
        b.set(fx, fy, fc);
        b.set(fx + 1, fy, fc);
        b.set(fx, fy - 1, fc);
        b.set(fx + 1, fy + 1, "#f2c14e");
      }
      break;
    }
    case "street": {
      const n = noise(tx * TILE, ty * TILE, 64, o.seed + 9);
      const col = mix("#4b4f58", "#565a63", n);
      b.rect(0, 0, TILE, TILE, col);
      for (let i = 0; i < 14; i++) b.set(Math.floor(r(i) * TILE), Math.floor(r(i + 30) * TILE), r(i + 60) < 0.5 ? "#5f636c" : "#43464e");
      break;
    }
    default:
      b.rect(0, 0, TILE, TILE, "#dcdedf");
  }
}
function rgba(c) {
  return parseColor(c);
}
var WOOD_TONES = ["#c99668", "#c48f61", "#cf9f72", "#c6925f"];
var WOOD = WOOD_TONES.map(
  (t2) => [t2, shade(t2, 0.03), shade(t2, -0.075), shade(t2, -0.03), shade(t2, -0.1), shade(t2, 0.03), shade(t2, -0.12)].map(rgba)
);
function paintWood(b, x0, y0, seed) {
  for (let py = 0; py < CHUNK_PX; py++) {
    const wy = y0 + py;
    const row = Math.floor(wy / 4);
    const iy = wy - row * 4;
    const off = h3(row, 0, 1, seed) % 48;
    for (let px = 0; px < CHUNK_PX; px++) {
      const wx = x0 + px + off;
      const plank = Math.floor(wx / 48);
      const ix = wx - plank * 48;
      const ph = h3(row, plank, 2, seed);
      const t2 = WOOD[ph % WOOD.length];
      let k = 0;
      if (ix === 0) k = 4;
      else if (iy === 3) k = 2;
      else if (iy === 0) k = ix === 1 ? 5 : 1;
      else if (iy === 2 && ix === 10 + (ph >>> 12) % 20 && (ph >>> 20) % 5 === 0) k = 6;
      else if (iy === 1 + (ph >>> 5) % 2 && (ix + (ph >>> 8)) % 23 < 7) k = 3;
      else if (ix === 1) k = 5;
      b.put(px, py, t2[k]);
    }
  }
}
var LEVELS = 16;
var CONCRETE = Array.from({ length: LEVELS }, (_, i) => rgba(mix("#d6d9dc", "#e4e6e8", i / (LEVELS - 1))));
var CONCRETE_EDGE = CONCRETE.map((c) => rgba(shade(`rgb(${c[0]},${c[1]},${c[2]})`, 0.02)));
var CONCRETE_SEAM = rgba("#c8cdd2");
var CONCRETE_SPECK = [rgba("#cdd1d5"), rgba("#eceeef")];
function paintConcrete(b, x0, y0, seed) {
  for (let py = 0; py < CHUNK_PX; py++) {
    for (let px = 0; px < CHUNK_PX; px++) {
      const wx = x0 + px;
      const wy = y0 + py;
      const sx = wx & 31;
      const sy = wy & 31;
      if (sx === 31 || sy === 31) {
        b.put(px, py, CONCRETE_SEAM);
        continue;
      }
      const sp = h3(wx, wy, 3, seed) % 61;
      if (sp < 2) {
        b.put(px, py, CONCRETE_SPECK[sp]);
        continue;
      }
      const n = noise(wx, wy, 26, seed) * 0.6 + noise(wx, wy, 7, seed + 3) * 0.4;
      const lv = Math.min(LEVELS - 1, Math.floor(n * LEVELS));
      b.put(px, py, sx === 0 || sy === 0 ? CONCRETE_EDGE[lv] : CONCRETE[lv]);
    }
  }
}
var MARBLE = Array.from({ length: LEVELS }, (_, i) => rgba(mix("#ebe8e3", "#f5f3f0", i / (LEVELS - 1))));
var MARBLE_VEIN = [rgba("#e2e3e6"), rgba("#cfd2d7")];
var MARBLE_SEAM = rgba("#d6d3ce");
function paintMarble(b, x0, y0, seed) {
  for (let py = 0; py < CHUNK_PX; py++) {
    for (let px = 0; px < CHUNK_PX; px++) {
      const wx = x0 + px;
      const wy = y0 + py;
      if ((wx & 31) === 31 || (wy & 31) === 31) {
        b.put(px, py, MARBLE_SEAM);
        continue;
      }
      const slab = h3(wx >> 5, wy >> 5, 4, seed);
      const ax = slab % 1e3 / 1e3;
      const veined = (slab >>> 12) % 5 < 2;
      const v = veined ? Math.sin(wx * 0.08 + wy * (0.14 + ax * 0.1) + noise(wx, wy, 14, seed + 12) * 2.4 + ax * 6.28) : 0;
      if (v > 0.997) b.put(px, py, MARBLE_VEIN[1]);
      else if (v > 0.986) b.put(px, py, MARBLE_VEIN[0]);
      else b.put(px, py, MARBLE[Math.min(LEVELS - 1, Math.floor(noise(wx, wy, 20, seed + 11) * LEVELS))]);
    }
  }
}
var WALK_TONES = ["#d3cdc2", "#cfc8bc", "#d8d2c8"];
var WALK = WALK_TONES.map((t2) => [t2, "#b8b1a5", shade(t2, 0.03), shade(t2, -0.05)].map(rgba));
function paintSidewalk(b, x0, y0, seed) {
  for (let py = 0; py < CHUNK_PX; py++) {
    for (let px = 0; px < CHUNK_PX; px++) {
      const wx = x0 + px;
      const wy = y0 + py;
      const row = wy >> 3;
      const off = row & 1 ? 8 : 0;
      const ix = wx + off & 15;
      const iy = wy & 7;
      const t2 = WALK[h3(wx + off >> 4, row, 5, seed) % WALK.length];
      let k = 0;
      if (iy === 7 || ix === 15) k = 1;
      else if (iy === 0 || ix === 0) k = 2;
      else if (h3(wx, wy, 6, seed) % 41 === 0) k = 3;
      b.put(px, py, t2[k]);
    }
  }
}

// client/src/art/surfaces/walls.ts
function speckle(b, seed, n, colors) {
  const r = rngOf(seed, 91);
  for (let i = 0; i < n; i++) {
    b.set(Math.floor(r() * TILE), Math.floor(r() * TILE * 2), colors[Math.floor(r() * colors.length)]);
  }
}
var WALL_FACE_H = TILE * 2;
var WALL_CAP_H = 4;
var BASEBOARD_H = 3;
function capColor(style) {
  return mix(style.exterior ? "#4a4f5c" : "#3d4356", style.base, 0.1);
}
function wallFaceTile(style, variant, col) {
  const b = new PixelBuf(TILE, WALL_FACE_H);
  const base = style.base;
  const pattern = style.pattern ?? "plain";
  const trim2 = style.trim ?? shade(base, -0.16);
  const cap = capColor(style);
  const fy = WALL_CAP_H;
  const fh = WALL_FACE_H - WALL_CAP_H - BASEBOARD_H;
  const r = rngOf(variant * 31 + col, 43);
  for (let y = 0; y < fh; y++) b.hline(0, TILE - 1, fy + y, shade(base, 0.02 - y / fh * 0.035));
  switch (pattern) {
    case "stripes": {
      const s = shade(base, -0.035);
      for (let x = 0; x < TILE; x += 4) b.rect(x, fy, 2, fh, s);
      for (let x = 1; x < TILE; x += 4) b.vline(x, fy, fy + fh - 1, shade(base, -0.02));
      break;
    }
    case "tiles": {
      const grout = shade(base, -0.09);
      for (let y = fy; y < fy + fh; y++) {
        const ry = y - fy;
        if (ry % 6 === 5) b.hline(0, TILE - 1, y, grout);
      }
      for (let ry = 0; ry < fh; ry += 6) {
        const off = Math.floor(ry / 6) % 2 * 4;
        for (let x = off; x < TILE + 8; x += 8) b.vline((x + 7) % 16, fy + ry, Math.min(fy + fh - 1, fy + ry + 4), grout);
        b.hline(0, TILE - 1, fy + ry, shade(base, 0.035));
      }
      break;
    }
    case "wood_panel": {
      const w = ramp(mix("#b98a5e", base, 0.15), 0.04);
      const top = fy + Math.floor(fh * 0.45);
      b.rect(0, top, TILE, fy + fh - top, w.base);
      for (let x = 0; x < TILE; x += 4) {
        b.vline(x, top, fy + fh - 1, w.dk);
        b.vline(x + 1, top + 1, fy + fh - 1, w.lt);
      }
      b.hline(0, TILE - 1, top - 1, w.hi);
      b.hline(0, TILE - 1, top, w.lt);
      b.hline(0, TILE - 1, top + 1, w.dk);
      break;
    }
    case "brick": {
      const brick = ramp(base, 0.035);
      const mortar = mix(base, "#e9e4dc", 0.5);
      for (let row = 0; row * 4 < fh; row++) {
        const y = fy + row * 4;
        const off = row % 2 ? 4 : 0;
        for (let bx = -8; bx < TILE; bx += 8) {
          const x0 = bx + off;
          const tone = [brick.lt, brick.base, brick.base, brick.dk][Math.floor(r() * 4)];
          for (let x = Math.max(0, x0); x < Math.min(TILE, x0 + 7); x++) {
            for (let yy = y; yy < Math.min(fy + fh, y + 3); yy++) b.set(x, yy, yy === y ? shade(tone, 0.03) : tone);
          }
          if (x0 + 7 >= 0 && x0 + 7 < TILE) b.vline(x0 + 7, y, Math.min(fy + fh - 1, y + 2), mortar);
        }
        if (y + 3 < fy + fh) b.hline(0, TILE - 1, y + 3, mortar);
      }
      break;
    }
    case "glass": {
      b.clearRect(0, fy, TILE, fh);
      b.rect(0, fy, TILE, fh, "rgba(175,215,238,0.38)");
      b.vline(0, fy, fy + fh - 1, "rgba(195,202,212,0.95)");
      b.hline(0, TILE - 1, fy, "rgba(255,255,255,0.45)");
      for (let i = 0; i < fh; i++) {
        const x = col * 5 + 11 - i & 15;
        b.set(x, fy + i, "rgba(255,255,255,0.35)");
        b.set(x + 1 & 15, fy + i, "rgba(255,255,255,0.18)");
      }
      break;
    }
    case "marble": {
      const m = mix("#c9cdd3", base, 0.25);
      b.rect(0, fy, TILE, fh, m);
      for (let v = 0; v < 2; v++) {
        let x = r() * TILE;
        for (let y = 0; y < fh; y++) {
          b.set(Math.floor(x) & 15, fy + y, v ? "rgba(120,126,138,0.4)" : "rgba(250,250,252,0.55)");
          x += (r() - 0.35) * 1.4;
        }
      }
      for (let i = 0; i < 8; i++) b.set(Math.floor(r() * TILE), fy + Math.floor(r() * fh), r() < 0.5 ? "#d8dbe0" : "#b8bdc6");
      b.hline(0, TILE - 1, fy + Math.floor(fh / 2), "rgba(120,126,138,0.35)");
      if (col % 2 === 1) b.vline(TILE - 1, fy, fy + fh - 1, "rgba(120,126,138,0.35)");
      break;
    }
    case "plain":
      if (style.exterior) speckle(b, variant * 13 + col, 5, [shade(base, -0.03), shade(base, 0.03)]);
      break;
  }
  if (pattern !== "glass") b.hline(0, TILE - 1, fy, shade(base, -0.06));
  b.rect(0, 0, TILE, WALL_CAP_H, cap);
  b.hline(0, TILE - 1, 0, shade(cap, 0.08));
  b.hline(0, TILE - 1, WALL_CAP_H - 1, shade(cap, -0.06));
  const by = WALL_FACE_H - BASEBOARD_H;
  b.rect(0, by, TILE, BASEBOARD_H, trim2);
  b.hline(0, TILE - 1, by, shade(trim2, 0.08));
  b.hline(0, TILE - 1, WALL_FACE_H - 1, shade(trim2, -0.08));
  return b;
}
function southWallTile(style, col) {
  const b = new PixelBuf(TILE, TILE);
  const cap = capColor(style);
  const capH = 6;
  b.rect(0, 0, TILE, capH, cap);
  b.hline(0, TILE - 1, 0, shade(cap, 0.08));
  b.hline(0, TILE - 1, capH - 1, shade(cap, -0.05));
  const face = shade(style.base, -0.05);
  b.rect(0, capH, TILE, TILE - capH, face);
  b.hline(0, TILE - 1, capH, shade(face, -0.06));
  const trim2 = style.trim ?? shade(style.base, -0.16);
  b.rect(0, TILE - 2, TILE, 2, trim2);
  b.hline(0, TILE - 1, TILE - 2, shade(trim2, 0.06));
  if (style.pattern === "brick" || style.exterior) {
    for (let y = capH + 2; y < TILE - 2; y += 3) b.hline(0, TILE - 1, y, shade(face, -0.035));
  }
  if (col % 4 === 3) b.set(TILE - 1, capH + 1, shade(face, -0.03));
  return b;
}

// client/src/art/surfaces/rug.ts
function renderRug(w, h, color, seed) {
  const b = new PixelBuf(w, h);
  const m = ramp(color, 0.06);
  const fringe = "#efe6d2";
  const x0 = 1;
  const x1 = w - 2;
  for (let y = 2; y < h - 2; y += 2) {
    b.set(0, y, fringe);
    b.set(w - 1, y, fringe);
  }
  b.rect(x0, 0, x1 - x0 + 1, h, m.dk);
  b.rect(x0 + 1, 1, x1 - x0 - 1, h - 2, m.base);
  b.rect(x0 + 2, 2, x1 - x0 - 3, 1, m.hi);
  b.rect(x0 + 2, h - 3, x1 - x0 - 3, 1, m.hi);
  b.rect(x0 + 2, 2, 1, h - 4, m.hi);
  b.rect(x1 - 2, 2, 1, h - 4, m.hi);
  const fx = x0 + 3;
  const fy = 3;
  const fw = x1 - x0 - 5;
  const fh = h - 6;
  const kind = Math.abs(seed) % 3;
  for (let y = 0; y < fh; y++) {
    for (let x = 0; x < fw; x++) {
      let c = m.lt;
      if (kind === 0) {
        const d = (Math.abs((x + 3) % 8 - 4) + Math.abs((y + 3) % 8 - 4)) % 8;
        if (d === 4) c = m.base;
        else if (d === 0) c = m.hi;
      } else if (kind === 1) {
        if (y % 6 === 0) c = m.base;
        else if (y % 6 === 3) c = shade(m.lt, 0.03);
      } else if ((x * 7 + y * 13) % 11 === 0) c = m.base;
      b.set(fx + x, fy + y, c);
    }
  }
  for (const [cx, cy] of [[x0, 0], [x1, 0], [x0, h - 1], [x1, h - 1]]) b.clear(cx, cy);
  return b;
}

// client/src/art/theme.ts
var THEMES = [
  { carpet: "#c9d1dc", carpet2: "#bdc6d3", wall: { base: "#eef1f4", trim: "#9fb0c4", pattern: "plain" }, accent: "#3f7fd8", deskVariant: "white", chairVariant: "blue" },
  { carpet: "#dbcfba", carpet2: "#d0c2ab", wall: { base: "#f6f0e5", trim: "#b99f7a", pattern: "stripes" }, accent: "#ec8a3c", deskVariant: "wood", chairVariant: "black" },
  { carpet: "#c4cfbb", carpet2: "#b8c5af", wall: { base: "#f1f3ea", trim: "#93a487", pattern: "wood_panel" }, accent: "#4cae6a", deskVariant: "wood", chairVariant: "green" },
  { carpet: "#cdc8de", carpet2: "#c2bbd5", wall: { base: "#f3f1f8", trim: "#a59cc4", pattern: "plain" }, accent: "#8d66cf", deskVariant: "white", chairVariant: "gray" },
  { carpet: "#e4cdbe", carpet2: "#dbc1b0", wall: { base: "#f8f1eb", trim: "#c99a83", pattern: "plain" }, accent: "#e2604f", deskVariant: "wood", chairVariant: "red" },
  { carpet: "#bfd9d2", carpet2: "#b2cfc7", wall: { base: "#eef6f4", trim: "#7fb3a6", pattern: "stripes" }, accent: "#36b0b0", deskVariant: "white", chairVariant: "green" },
  { carpet: "#aab1bd", carpet2: "#9fa7b4", wall: { base: "#e8eaee", trim: "#6d7583", pattern: "brick" }, accent: "#f2c14e", deskVariant: "dark", chairVariant: "black" },
  { carpet: "#e0cad2", carpet2: "#d6bdc6", wall: { base: "#f9f2f4", trim: "#c08ea0", pattern: "stripes" }, accent: "#e47aa8", deskVariant: "white", chairVariant: "black" },
  { carpet: "#c0d2e7", carpet2: "#b3c7e0", wall: { base: "#eef4fa", trim: "#8aa6c8", pattern: "wood_panel" }, accent: "#5b8fe0", deskVariant: "wood", chairVariant: "blue" },
  { carpet: "#d1c5b8", carpet2: "#c5b8aa", wall: { base: "#f4efe8", trim: "#8a6a52", pattern: "wood_panel" }, accent: "#c9713f", deskVariant: "dark", chairVariant: "gray" }
];
var THEME_COUNT = THEMES.length;
function roomTheme(seed) {
  const n = THEMES.length;
  const t2 = THEMES[(Math.floor(seed) % n + n) % n];
  return { ...t2, wall: { ...t2.wall } };
}

// client/src/art/index.ts
function toCanvas(buf) {
  const c = document.createElement("canvas");
  c.width = Math.max(1, buf.w);
  c.height = Math.max(1, buf.h);
  const ctx = c.getContext("2d");
  if (ctx && buf.w > 0 && buf.h > 0) ctx.putImageData(new ImageData(buf.data, buf.w, buf.h), 0, 0);
  return c;
}
function toSprite(s) {
  return { canvas: toCanvas(s.buf), ax: s.ax, ay: s.ay, rects: s.rects };
}
var Cache = class {
  constructor(limit) {
    this.limit = limit;
  }
  limit;
  map = /* @__PURE__ */ new Map();
  get(key, make) {
    let v = this.map.get(key);
    if (v === void 0) {
      if (this.map.size >= this.limit) this.map.clear();
      v = make();
      this.map.set(key, v);
    }
    return v;
  }
};
var charCache = new Cache(3e4);
var furnCache = new Cache(4e3);
var tileCache = new Cache(2e3);
var floorCache = new Cache(1500);
var iconCache = new Cache(64);
var avatarCache = new Cache(2e3);
var rugCache = new Cache(512);
var appearanceKeys = /* @__PURE__ */ new WeakMap();
function keyOf(a) {
  let k = appearanceKeys.get(a);
  if (!k) {
    k = appearanceKey(a);
    appearanceKeys.set(a, k);
  }
  return k;
}
function appearanceFromSeed2(seed, opts = {}) {
  return appearanceFromSeed(seed, opts);
}
function poseFrameCount(pose) {
  return POSE_FRAMES[pose] ?? 1;
}
function poseFrameDuration(pose) {
  return POSE_DURATION[pose] ?? 500;
}
function characterSprite(req) {
  const n = poseFrameCount(req.pose);
  const frame = (Math.floor(req.frame) % n + n) % n;
  const seated = isSeated(req.pose, req.seated);
  const key = `${keyOf(req.appearance)}|${req.dir}|${req.pose}|${frame}|${req.held ?? "none"}|${seated ? 1 : 0}|${req.costume ?? "none"}`;
  return charCache.get(key, () => toSprite(renderCharacter({ ...req, frame, seated })));
}
function avatarCanvas(seed, opts = {}) {
  const scale = Math.max(1, Math.round(opts.scale ?? 3));
  const key = `${seed}|${opts.look ?? "-"}|${opts.sub ? 1 : 0}|${scale}|${partsKey(opts.parts)}`;
  return avatarCache.get(key, () => {
    const s = renderCharacter({ appearance: appearanceFromSeed(seed, opts), dir: "down", pose: "stand", frame: 0 });
    const crop = s.buf.crop(2, 2, CHAR_W - 4, 20);
    const out = new PixelBuf(crop.w * scale, crop.h * scale);
    for (let y = 0; y < out.h; y++) {
      for (let x = 0; x < out.w; x++) {
        const si = (Math.floor(y / scale) * crop.w + Math.floor(x / scale)) * 4;
        const di = (y * out.w + x) * 4;
        out.data[di] = crop.data[si];
        out.data[di + 1] = crop.data[si + 1];
        out.data[di + 2] = crop.data[si + 2];
        out.data[di + 3] = crop.data[si + 3];
      }
    }
    return toCanvas(out);
  });
}
function furnitureSprites(kind, variant, state, opts = {}) {
  const n = normalizeFurniture(kind, variant, state, opts.seed);
  const key = `${kind}|${n.variant ?? "-"}|${n.state}|${n.vseed}`;
  return furnCache.get(key, () => {
    const f = renderFurniture(kind, n.variant, n.state, n.vseed);
    return { base: toSprite(f.base), front: f.front ? toSprite(f.front) : void 0 };
  });
}
function iconSprite(name) {
  return iconCache.get(name, () => toSprite(renderIcon(name)));
}
function roomTheme2(seed) {
  return roomTheme(seed);
}
function tileHash(seed, tx, ty) {
  let h = Math.imul(tx | 0, 2654435761) ^ Math.imul(ty | 0, 2246822519) ^ Math.imul(seed | 0, 3266489917);
  h ^= h >>> 15;
  h = Math.imul(h, 739982445);
  h ^= h >>> 12;
  return h >>> 0;
}
function drawFloor(ctx, kind, x, y, w, h, opts) {
  const cx0 = Math.floor(x / CHUNK_PX);
  const cy0 = Math.floor(y / CHUNK_PX);
  const cx1 = Math.ceil((x + w) / CHUNK_PX);
  const cy1 = Math.ceil((y + h) / CHUNK_PX);
  for (let cy = cy0; cy < cy1; cy++) {
    for (let cx = cx0; cx < cx1; cx++) {
      const key = `f|${kind}|${opts.seed}|${opts.tint ?? ""}|${opts.tint2 ?? ""}|${cx}|${cy}`;
      const chunk = floorCache.get(key, () => toCanvas(floorChunk(kind, cx, cy, opts)));
      const px = cx * CHUNK_PX;
      const py = cy * CHUNK_PX;
      const sx = Math.max(0, x - px);
      const sy = Math.max(0, y - py);
      const ex = Math.min(CHUNK_PX, x + w - px);
      const ey = Math.min(CHUNK_PX, y + h - py);
      if (ex <= sx || ey <= sy) continue;
      ctx.drawImage(chunk, sx, sy, ex - sx, ey - sy, px + sx, py + sy, ex - sx, ey - sy);
    }
  }
}
function drawRug(ctx, x, y, w, h, color, seed) {
  const rw = Math.max(4, Math.round(w));
  const rh = Math.max(4, Math.round(h));
  const key = `${rw}|${rh}|${color}|${seed}`;
  const c = rugCache.get(key, () => toCanvas(renderRug(rw, rh, color, seed)));
  ctx.drawImage(c, Math.round(x), Math.round(y));
}
function styleKey(s) {
  return `${s.base}|${s.trim ?? ""}|${s.pattern ?? "plain"}|${s.exterior ? 1 : 0}`;
}
function solidSegments(x, w, doorways) {
  let segs = [[x, x + w]];
  for (const d of doorways ?? []) {
    const next = [];
    for (const [a, b] of segs) {
      const da = d.x;
      const db = d.x + d.w;
      if (db <= a || da >= b) {
        next.push([a, b]);
        continue;
      }
      if (da > a) next.push([a, da]);
      if (db < b) next.push([db, b]);
    }
    segs = next;
  }
  return segs;
}
function drawTiled(ctx, x0, x1, y, h, tileFor) {
  for (let tx = Math.floor(x0 / TILE); tx * TILE < x1; tx++) {
    const px = tx * TILE;
    const sx = Math.max(0, x0 - px);
    const ex = Math.min(TILE, x1 - px);
    if (ex <= sx) continue;
    ctx.drawImage(tileFor(tx), sx, 0, ex - sx, h, px + sx, y, ex - sx, h);
  }
}
function drawWallFace(ctx, x, y, w, style, opts = {}) {
  const sk = styleKey(style);
  const tileFor = (tx) => {
    const variant = tileHash(7, tx, 0) % 4;
    const col = tx & 1;
    return tileCache.get(`w|${sk}|${variant}|${col}`, () => toCanvas(wallFaceTile(style, variant, col)));
  };
  const segs = solidSegments(x, w, opts.doorways);
  const jamb = shade(style.base, -0.14);
  const jambLight = shade(style.base, 0.04);
  const cap = capColor(style);
  for (const [a, b] of segs) {
    drawTiled(ctx, a, b, y, WALL_FACE_H, tileFor);
    if (b < x + w) {
      ctx.fillStyle = jamb;
      ctx.fillRect(b - 2, y + WALL_CAP_H, 2, WALL_FACE_H - WALL_CAP_H);
      ctx.fillStyle = shade(cap, -0.08);
      ctx.fillRect(b - 1, y, 1, WALL_CAP_H);
    }
    if (a > x) {
      ctx.fillStyle = jambLight;
      ctx.fillRect(a, y + WALL_CAP_H, 1, WALL_FACE_H - WALL_CAP_H);
      ctx.fillStyle = jamb;
      ctx.fillRect(a + 1, y + WALL_CAP_H, 1, WALL_FACE_H - WALL_CAP_H);
      ctx.fillStyle = shade(cap, 0.06);
      ctx.fillRect(a, y, 1, WALL_CAP_H);
    }
  }
}
function drawWallTop(ctx, x, y, w, h, style) {
  const cap = capColor(style);
  ctx.fillStyle = cap;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = shade(cap, 0.08);
  ctx.fillRect(x, y, w, 1);
  if (w > 2) ctx.fillRect(x, y, 1, h);
  ctx.fillStyle = shade(cap, -0.06);
  if (h > 2) ctx.fillRect(x, y + h - 1, w, 1);
  if (w > 2) ctx.fillRect(x + w - 1, y, 1, h);
}
function drawSouthWall(ctx, x, y, w, style, opts = {}) {
  const sk = styleKey(style);
  const tileFor = (tx) => {
    const col = tx & 3;
    return tileCache.get(`s|${sk}|${col}`, () => toCanvas(southWallTile(style, col)));
  };
  const cap = capColor(style);
  for (const [a, b] of solidSegments(x, w, opts.doorways)) {
    drawTiled(ctx, a, b, y, TILE, tileFor);
    if (b < x + w) {
      ctx.fillStyle = shade(cap, -0.08);
      ctx.fillRect(b - 1, y, 1, TILE);
    }
    if (a > x) {
      ctx.fillStyle = shade(cap, 0.08);
      ctx.fillRect(a, y, 1, TILE);
    }
  }
}
export {
  TILE,
  appearanceFromSeed2 as appearanceFromSeed,
  avatarCanvas,
  characterSprite,
  drawClock,
  drawFloor,
  drawRug,
  drawScreen,
  drawSouthWall,
  drawWallFace,
  drawWallTop,
  drawWindowView,
  furnitureSprites,
  hash32,
  iconSprite,
  poseFrameCount,
  poseFrameDuration,
  roomTheme2 as roomTheme
};
