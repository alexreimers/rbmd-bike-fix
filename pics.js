// Line drawings for each guide step, as inline SVG strings.
// Bright strokes on transparent so they show on the additive lens.
// Colours: w = part, y = what to look at / turn, g = target / good, r = wrong, b = label.
const C = { w: "#fff", y: "#ffd23f", g: "#5dff9a", r: "#ff6b6b", b: "#9fd8ff", d: "#8a8a8a" };

// ---------- primitives ----------
const DEFS = `<defs>${Object.entries(C).map(([k, v]) =>
  `<marker id="m${k}" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${v}"/></marker>`).join("")}</defs>`;
const svg = b => `<svg class="pic" viewBox="0 0 400 200" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">${DEFS}${b}</svg>`;
const ln = (x1, y1, x2, y2, c = "w", w = 4, ex = "") => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${C[c]}" stroke-width="${w}" ${ex}/>`;
const dash = (x1, y1, x2, y2, c = "g") => ln(x1, y1, x2, y2, c, 2, 'stroke-dasharray="5 6"');
const ar = (x1, y1, x2, y2, c = "y", w = 4) => ln(x1, y1, x2, y2, c, w, `marker-end="url(#m${c})"`);
const ar2 = (x1, y1, x2, y2, c = "y", w = 4) => ln(x1, y1, x2, y2, c, w, `marker-end="url(#m${c})" marker-start="url(#m${c})"`);
const tx = (x, y, s, c = "b", sz = 18, a = "middle") => `<text x="${x}" y="${y}" fill="${C[c]}" font-size="${sz}" font-weight="700" text-anchor="${a}" stroke="none" font-family="system-ui,sans-serif">${s}</text>`;
const ci = (x, y, r, c = "w", w = 4) => `<circle cx="${x}" cy="${y}" r="${r}" stroke="${C[c]}" stroke-width="${w}"/>`;
const rc = (x, y, w, h, c = "w", sw = 4, rx = 4) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" stroke="${C[c]}" stroke-width="${sw}"/>`;
const pt = (x, y, r, a) => [(x + r * Math.cos(a * Math.PI / 180)).toFixed(1), (y + r * Math.sin(a * Math.PI / 180)).toFixed(1)];
// 3/4-turn arrow around (x,y): clockwise or counter-clockwise as seen.
const rot = (x, y, r, cw = true, c = "y") => {
  const [s, e] = cw ? [150, 30] : [30, 150], [sx, sy] = pt(x, y, r, s), [ex, ey] = pt(x, y, r, e);
  return `<path d="M${sx} ${sy}A${r} ${r} 0 1 ${cw ? 1 : 0} ${ex} ${ey}" stroke="${C[c]}" stroke-width="4" marker-end="url(#m${c})"/>`;
};
const ok = (x, y) => `<path d="M${x - 12} ${y}l8 9l16 -18" stroke="${C.g}" stroke-width="5"/>`;
const no = (x, y) => ln(x - 10, y - 10, x + 10, y + 10, "r", 5) + ln(x + 10, y - 10, x - 10, y + 10, "r", 5);

// ---------- parts ----------
// Screw head with its letter and a turn arrow.
const screw = (x, y, l, cw = true) => ci(x, y, 18) + ln(x - 10, y, x + 10, y, "w", 3) + ln(x, y - 10, x, y + 10, "w", 3) + rot(x, y, 32, cw) + tx(x, y + 62, l, "y", 22);
// Hex bolt head with a turn arrow.
const bolt = (x, y, cw = true, r = 30) => `<path d="M${x - 9} ${y - 15}h18l9 15l-9 15h-18l-9 -15z" stroke="${C.w}" stroke-width="3"/>` + rot(x, y, r, cw);

// Rear cassette seen from behind: cog 0 = biggest (inboard, left), 7 = smallest.
const CX = i => 50 + i * 24;
const cogs = (o = {}) => {
  let s = "";
  for (let i = 0; i < 8; i++) { const h = 130 - i * 11; s += rc(CX(i) - 6, 95 - h / 2, 12, h, o.hl?.includes(i) ? "y" : "w", 3, 4); }
  if (o.j != null) s += dash(CX(o.j), 100, CX(o.j), 168) + ci(CX(o.j), 181, 11, "g");
  if (o.a) s += ar(CX(o.a[0]), 14, CX(o.a[1]), 14);
  if (o.both) s += ar2(CX(0), 14, CX(7), 14);
  return s;
};
// Barrel adjuster seen side-on with which way to turn it.
const barrel = (x, y, out) => {
  let s = rc(x - 30, y - 16, 60, 32);
  for (let i = -15; i <= 15; i += 10) s += ln(x + i, y - 16, x + i, y + 16, "w", 2);
  s += ln(x + 30, y, x + 70, y, "w", 2) + ln(x - 30, y, x - 60, y, "w", 2);
  s += `<path d="M${out ? x + 28 : x - 28} ${y - 26}Q${x} ${y - 48} ${out ? x - 28 : x + 28} ${y - 26}" stroke="${C.y}" stroke-width="4" marker-end="url(#my)"/>`;
  return s + tx(x, y + 44, out ? "turn out" : "turn in", "y", 18) + tx(x, y + 66, "barrel adjuster", "b", 15);
};
// Cable clamp bolt on the derailleur.
const clamp = (tight, nm) => rc(110, 70, 180, 70, "w", 4, 14) + ln(40, 118, 360, 118, "b", 3) + bolt(200, 105, tight, 34) + tx(330, 108, "cable", "b", 16) +
  tx(200, 185, tight ? "tighten" + (nm ? ", " + nm : "") : "loosen", "y", 20);
// Simple bike for "test it" steps.
const bike = () => ci(110, 135, 48) + ci(290, 135, 48) +
  `<path d="M110 135L195 135L170 70L110 135M170 70L272 70L195 135M272 70L290 135M272 70L262 48h24M160 62h22" stroke="${C.w}" stroke-width="4"/>` + ok(200, 24);
// Front end, side view. o.rock, o.cap (preload), o.bolts (stem pinch bolts cw/ccw)
const front = (o = {}) => {
  let s = rc(176, 70, 40, 80) + ln(186, 150, 168, 196) + ln(206, 150, 188, 196) + rc(184, 30, 24, 40, "w", 3, 2) +
    rc(200, 40, 110, 26, "w", 4, 8) + ci(320, 53, 13) + ln(172, 28, 220, 28, o.cap != null ? "y" : "w", 6);
  if (o.rock) s += ar2(120, 186, 240, 186, "y") + tx(330, 192, "rock it", "y", 18) + tx(80, 60, "brake on", "b", 18);
  if (o.cap != null) s += rot(196, 28, 22, o.cap) + tx(90, 34, o.nm || "", "y", 20);
  if (o.bolts != null) s += ci(240, 53, 6, "y", 3) + ci(275, 53, 6, "y", 3) + rot(258, 53, 40, o.bolts) + tx(165, 135, o.nm || (o.bolts ? "tighten" : "loosen"), "y", 20, "end");
  return s;
};
// Front chainrings seen from behind, with the derailleur cage around one ring.
const rings = (o = {}) => {
  let s = rc(165, 55, 12, 100, o.cage === 0 ? "y" : "w", 3) + rc(205, 35, 12, 140, o.cage === 1 ? "y" : "w", 3) + tx(171, 192, "small", "b", 15) + tx(211, 196, "big", "b", 15);
  if (o.cage != null) { const x = o.cage ? 211 : 171; s += ln(x - 18, 20, x - 18, 70, "g", 4) + ln(x + 18, 20, x + 18, 70, "g", 4) + ln(x - 18, 20, x + 18, 20, "g", 3); }
  if (o.a) s += ar(130, 110, 250, 110);
  return s;
};
// Cassette on the freehub, side view.
const hub = (o = {}) => {
  let s = rc(60, 85, 260, 30, "d", 3, 4) + tx(390, 170, "freehub", "b", 15, "end");
  const n = o.n ?? 0;
  for (let i = 0; i < n; i++) { const h = 150 - i * 12; s += rc(80 + i * 22, 100 - h / 2, 10, h, "w", 3, 3); }
  if (o.spacer) s += rc(66, 50, 6, 100, "y", 3, 2) + tx(80, 42, "1.85 mm spacer", "y", 16, "start");
  if (o.slide) s += ar(370, 100, 80 + n * 22 + 14, 100);
  if (o.ring) s += rc(80 + n * 22, 78, 12, 44, "y", 3, 3) + rot(86 + n * 22, 100, 40, true) + tx(360, 40, o.ring, "y", 20, "end");
  return s;
};
// Freehub end view with splines; the wide one highlighted.
const splines = (o = {}) => {
  let s = ci(200, 100, 70, "w", 4) + ci(200, 100, 26, "d", 3);
  for (let a = 0; a < 360; a += 40) { const wide = a === 0, [x1, y1] = pt(200, 100, 70, a - 90), [x2, y2] = pt(200, 100, 52, a - 90); s += ln(x1, y1, x2, y2, wide && o.wide ? "y" : "w", wide && o.wide ? 12 : 5); }
  if (o.wide) s += ar(320, 24, 214, 26) + tx(330, 66, "wide", "y", 18) + tx(330, 88, "spline", "y", 18);
  if (o.grease) s += tx(300, 108, "thin grease", "g", 18, "start") + ci(268, 72, 4, "g", 3) + ci(276, 126, 4, "g", 3) + ci(136, 130, 4, "g", 3);
  return s;
};
// Head tube cross-section to show the steerer gap.
const gap = () => rc(120, 70, 50, 90) + rc(230, 70, 50, 90) + ln(180, 200, 180, 92) + ln(220, 200, 220, 92) + ln(180, 92, 220, 92) +
  ln(120, 66, 280, 66, "w", 6) + ar2(300, 68, 300, 90, "y", 3) + tx(312, 86, "2-3 mm", "y", 20, "start") + tx(232, 190, "steerer", "b", 15, "start") + tx(80, 120, "stem", "b", 15) + tx(200, 50, "top cap", "b", 15);
// Handlebars from above.
const bars = (o = {}) => {
  let s = ln(80, 70, 320, 70) + ln(200, 70, 200, 115) + ln(200, 130, 200, 196, "w", 10);
  if (o.turn) s += `<path d="M110 40Q200 0 290 40" stroke="${C.y}" stroke-width="4" marker-end="url(#my)" marker-start="url(#my)"/>` + tx(200, 105, "smooth?", "y", 18, "end");
  if (o.align) s += dash(200, 20, 200, 198) + tx(214, 170, "stem in line with tire", "g", 16, "start");
  return s;
};

// ---------- one drawing per step ----------
const PICS = {
  // rear derailleur
  rdSetup: svg(ci(300, 100, 75, "y") + ci(80, 100, 22, "y") + ln(80, 78, 300, 25, "w", 3) + ln(80, 122, 300, 175, "w", 3) + tx(300, 106, "big ring", "b", 18) + tx(80, 150, "small cog", "b", 16)),
  rdHanger: svg((() => { let s = ""; for (const [x, tilt] of [[110, 0], [290, 1]]) { for (let i = 0; i < 4; i++) s += rc(x - 30 + i * 14, 30 + i * 6, 8, 70 - i * 12, "w", 3, 2); s += ln(x + 4, 90, tilt ? x - 20 : x + 4, 170, tilt ? "r" : "g", 6) + ci(tilt ? x - 20 : x + 4, 178, 8, tilt ? "r" : "g"); s += tilt ? no(x + 50, 180) : ok(x + 50, 180); } return s; })()),
  rdSlack: svg(clamp(false)),
  rdH: svg(cogs({ j: 7, hl: [7] }) + screw(345, 70, "H screw")),
  rdClamp: svg(clamp(true, "5-7 Nm")),
  rdL: svg(cogs({ j: 0, hl: [0] }) + screw(345, 70, "L screw") + ar(250, 181, 70, 181, "b", 3)),
  rdIndex1: svg(cogs({ a: [7, 6], hl: [6] }) + barrel(320, 70, true)),
  rdIndex2: svg(cogs({ a: [7, 5], hl: [5] }) + no(CX(5), 186) + barrel(320, 70, false)),
  rdAll: svg(cogs({ both: true }) + tx(330, 105, "all gears", "y", 20) + tx(330, 130, "both ways", "y", 20)),
  rdB: svg(ci(180, 62, 52) + ci(180, 172, 16, "g") + ln(180, 188, 196, 200) + ar2(260, 117, 260, 154, "y", 3) + tx(274, 142, "5-6 mm", "y", 22, "start") + dash(180, 114, 260, 114, "b") + dash(180, 156, 260, 156, "b") + tx(80, 60, "big cog", "b", 16) + tx(110, 176, "jockey", "g", 16)),
  rdTest: svg(bike()),
  // front derailleur
  fdHeight: svg(`<path d="M60 200A150 150 0 0 1 340 200" stroke="${C.w}" stroke-width="4" stroke-dasharray="3 7"/><path d="M110 112A175 175 0 0 1 290 112" stroke="${C.g}" stroke-width="8"/>` + ar2(200, 50, 200, 26, "y", 3) + tx(214, 42, "1-3 mm", "y", 22, "start") + tx(200, 150, "big ring", "b", 18) + tx(80, 90, "cage", "g", 18)),
  fdAngle: svg(ln(50, 120, 350, 120) + ln(50, 140, 350, 140) + ln(120, 92, 290, 92, "g", 8) + dash(120, 92, 120, 120, "b") + dash(290, 92, 290, 120, "b") + tx(205, 70, "parallel to rings", "g", 20) + tx(200, 180, "seen from above", "b", 16)),
  fdLow: svg(rings({ cage: 0 }) + screw(330, 70, "L screw")),
  fdCable: svg(clamp(true, "5-6 Nm")),
  fdUp: svg(rings({ a: 1 }) + barrel(320, 75, true)),
  fdHigh: svg(rings({ cage: 1 }) + screw(330, 70, "H screw")),
  fdTest: svg(bike()),
  // headset
  hsPlay: svg(front({ rock: true })),
  hsBind: svg(bars({ turn: true })),
  hsLoosen: svg(front({ bolts: false })),
  hsGap: svg(gap()),
  hsPreload: svg(front({ cap: true, nm: "1-2 Nm" })),
  hsRecheck: svg(front({ rock: true })),
  hsAlign: svg(bars({ align: true })),
  hsTighten: svg(front({ bolts: true, nm: "5-6 Nm" })),
  hsFinal: svg(front({ rock: true }) + ok(360, 120)),
  // cassette
  csWheel: svg(ci(160, 100, 85) + ci(160, 100, 14) + ln(160, 100, 270, 40, "y", 6) + `<path d="M285 70Q300 100 285 130" stroke="${C.y}" stroke-width="4" marker-end="url(#my)"/>` + tx(320, 160, "open axle", "y", 18)),
  csLock: svg(ci(200, 100, 70) + ci(200, 100, 22, "y") + ln(200, 100, 360, 40, "y", 8) + ln(140, 60, 40, 120, "b", 6) + ar(340, 64, 318, 20) + ar(72, 172, 60, 132, "b") + tx(390, 192, "tool: counter-clockwise", "y", 16, "end") + tx(30, 100, "whip", "b", 16, "start")),
  csClean: svg(splines({ grease: true })),
  csSpacer: svg(hub({ spacer: true })),
  csSpline: svg(splines({ wide: true })),
  csSlide: svg(hub({ n: 5, slide: true }) + tx(80, 192, "biggest first", "y", 16, "start")),
  csRing: svg(hub({ n: 8, ring: "hand tight, clockwise" })),
  csTorque: svg(hub({ n: 8, ring: "40 Nm" })),
  csRefit: svg(ci(160, 100, 85) + ci(160, 100, 14) + ln(160, 100, 250, 100, "g", 6) + `<path d="M285 40Q300 70 280 95" stroke="${C.y}" stroke-width="4" marker-end="url(#my)"/>` + tx(320, 160, "close axle", "y", 18)),
  csShift: svg(cogs({ both: true }) + tx(330, 105, "all gears", "y", 20) + tx(330, 130, "quiet?", "y", 20))
};
