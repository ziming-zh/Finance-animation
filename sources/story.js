/* ---------- the story ---------- */
/* Acts group scenes on the rail. RAIL holds the short names shown above the stage. */
const ACTS = ["The question", "The price of immediacy", "Measuring it", "From one price to all prices", "Testing the leverage factor", "The answer"];
const RAIL = ["Question", "Immediacy", "Evidence", "Theory", "Test", "Answer"];
const PARTS = [];
const SCENES = [];
const scene = o => SCENES.push(o);
function chapter(n) { return ""; }

/* ---------- every number shown or said is computed, or recorded from the papers, here ---------- */
const r0 = v => String(Math.round(v));
const fx2 = v => v.toFixed(2), fx1 = v => v.toFixed(1), fx3 = v => v.toFixed(3);
const th = v => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
// the running example: one dealer, one stock at $100 (made up)
const P0 = 100, SALE = 10;                    // $ per share; $m sold
const PHI = 0.10, IG = 0.20;                  // price move in $ per $1m of imbalance: information (φ), inventory (1/γ)
const D_INFO = PHI * SALE, D_INV = IG * SALE, D_ALL = D_INFO + D_INV;   // 1, 2, 3
const P_SALE = P0 - D_ALL, P_NEXT = P0 - D_INFO;                         // 97, 99
const MARGIN = 0.5;                           // the paper's 50% margin (Reg T)
const GAIN = D_INV / P_SALE * 100, ROC = GAIN / MARGIN;                  // ≈2%, ≈4%
const IG2 = 2 * IG, D_INV2 = IG2 * SALE, D_ALL2 = D_INFO + D_INV2, P_SALE2 = P0 - D_ALL2;   // 0.4, 4, 5, 95
const GAIN2 = D_INV2 / P_SALE2 * 100, ROC2 = GAIN2 / MARGIN;           // ≈4%, ≈8%
const SQ2PI = Math.sqrt(2 * Math.PI), EABS = Math.sqrt(2 / Math.PI), KAPPA = 1 / EABS;   // 2.5, 0.80, 1.25
const cents = v => r0(v * 100);
// Nagel (2012): Table 1 panel B, Table 2, Table 3, and the text
const N_MEAN = [0.29, 0.17, 0.01, 0.02], N_SHARPE = [9.58, 4.91, 0.44, 0.26], N_WORST = [2.27, -1.28, -7.87, -52];
const B_VIX = [0.22, 0.18, 0.15, 0.16, 0.13, 0.10, 0.07, 0.05, 0.04], SE_VIX = [0.02, 0.02, 0.01, 0.02, 0.02, 0.02, 0.02, 0.02, 0.01];
const A_IND = -0.08, R2D = 0.07, R2M = 0.56, VIX_HI = 60;
const SQ250 = Math.sqrt(250);                 // one daily VIX unit ≈ 16 points
const IND_HI = A_IND + B_VIX[6] * VIX_HI / SQ250;   // industry reversals at VIX 60
const B_SR = [0.13, 0.13, 0.08], TENFOLD = 10;
// the dealer's balance sheet (made up)
const BS_A = 200, BS_E = 10, BS_D = BS_A - BS_E, HC = 0.05;
const LEV = BS_A / BS_E, LEVMAX = 1 / HC;                               // 20, 20
const SHOCK = 0.02, HC2 = 0.10;
const LOSS = BS_A * SHOCK, E2 = BS_E - LOSS, LEVMAX2 = 1 / HC2;          // 4, 6, 10
const A2 = E2 * LEVMAX2, SELL = BS_A - LOSS - A2, D2 = A2 - E2;          // 60, 136, 54
// two states and the stochastic discount factor M (made up)
const PN = 0.8, PS = 0.2, MN = 0.9, MS = 1.4, EM = PN * MN + PS * MS;    // E[M] = 1
const RS = -18, RN = -PS * MS * RS / (PN * MN), ER = PN * RN + PS * RS;  // 7, 2
// M = a − b·ln(leverage), through (20, 0.9) and (10, 1.4)
const Bm = (MS - MN) / Math.log(LEV / LEVMAX2), Am = MN + Bm * Math.log(LEV), LAM = Bm / EM;
const ELL = PN * Math.log(LEV) + PS * Math.log(LEVMAX2);
const COV = PN * Math.log(LEV) * RN + PS * Math.log(LEVMAX2) * RS - ELL * ER;
const ER_CHECK = LAM * COV;                                              // gives back 2
// Adrian, Etula & Muir (2014): Tables I, II, III, IV, V/VI, and the noise argument
const FF_A = 2075, FF_L = 1973, FF_E = FF_A - FF_L, FF_LEV = FF_A / FF_E;   // 102, ≈20
const CORR = [0.73, -0.37, -0.16, 0.18];
const FITS = [["CAPM", 0.10, 3.39], ["FF3", 0.16, 3.16], ["5 factors", 0.81, 0.66], ["leverage", 0.77, 0.12], ["leverage + market", 0.78, -0.19]];
const LAMS = [62.21, 55.8, 69.7, 52.9], NOISE = 6, LAM_TR = LAMS[0] / NOISE;
const N_PORT = [25, 10, 6], N_ALL = N_PORT[0] + N_PORT[1] + N_PORT[2];   // 41
// the leverage factor in the two states (the example, continued): f = Δ ln(leverage), measured from its mean
const LN2 = Math.log(LEV / LEVMAX2);                                     // 0.69: leverage halves
const FS = [0, -LN2], EF = PN * FS[0] + PS * FS[1];
const VARF = PN * (FS[0] - EF) ** 2 + PS * (FS[1] - EF) ** 2;            // 0.077
const MCHK = [1 - Bm * (FS[0] - EF), 1 - Bm * (FS[1] - EF)];             // M = 1 − b·f gives back 0.9 and 1.4
const SWING = RN - RS, BETA = SWING / 100 / LN2;                         // 25 points over 0.69: β ≈ 0.36
const LAMB = Bm / EM * VARF * 100, ER_BETA = BETA * LAMB;                // λ ≈ 5.5% a quarter; λ·β gives back 2
// AEM Table III (all 41 portfolios, % a year), Table IV (dropping the two problem portfolios), Tables V–VI (by group)
const MODELS = ["CAPM", "FF3", "FF3 + Mom", "5 factors", "leverage", "lev. + market"];
const INTER = [3.39, 3.16, 1.06, 0.66, 0.12, -0.19];
const MAPE = [[2.62, 1.81, 1.05, 1.01, 1.16, 1.11], [3.05, 3.75, 1.47, 1.48, 1.79, 1.85], [1.83, 1.59, 0.17, 0.17, 0.37, 0.26]];
const MAPE_TOT = [6.00, 5.41, 2.08, 1.66, 1.31, 1.36], CHI2 = [174.5, 167.5, 111.5, 110.2, 67.9, 68.9];
const AVG_ER = 6.45, T_LAM = 3.12;
const PDROP = [[0.0, 0.0, 0.0, 0.9], [0.0, 26.8, 18.1, 87.5]];          // χ² p-value, %: five factors, leverage
const BYSET = [["size–value", "FF3", 0.68, 0.74], ["size–momentum", "FF3 + Mom", 0.84, 0.51], ["Treasuries", "yield-curve level", 0.78, 0.85]];
// the total miss is the average miss over the 41 portfolios plus the intercept's: check the recorded table adds up
MAPE_TOT.forEach((t, j) => {
  const avg = (N_PORT[0] * MAPE[0][j] + N_PORT[1] * MAPE[1][j] + N_PORT[2] * MAPE[2][j]) / N_ALL;
  if (Math.abs(avg + Math.abs(INTER[j]) - t) > 0.02) throw new Error("the MAPE table does not add up for " + MODELS[j]);
});

/* ---------- drawing helpers for this story ---------- */
const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const nf = o => ({ ...o, fx: undefined, dur: undefined });
// a formula: _{sub} and ^{sup}
function fm(str, size) {
  const e = esc(str), d = (0.3 * size).toFixed(1), u = (0.4 * size).toFixed(1), z = Math.round(size * 0.66);
  return e.replace(/([_^])\{([^}]*)\}/g, (m, k, t) => k === "_" ?
    `<tspan dy="${d}" font-size="${z}">${t}</tspan><tspan dy="-${d}"> </tspan>` :
    `<tspan dy="-${u}" font-size="${z}">${t}</tspan><tspan dy="${u}"> </tspan>`);
}
const FX = (x, y, str, o = {}) => T(x, y, fm(str, o.size || 24), { raw: true, ...o });
// an element carried between scenes: drawn inside frame F = [x, y, w, h], placed in box [x, y, w] (null: where drawn)
const FRAME = F => `<rect x="${F[0]}" y="${F[1]}" width="${F[2]}" height="${F[3]}" fill="none" stroke="none"/>`;
function put(inner, F, box) {
  if (!box) return FRAME(F) + inner;
  const s = box[2] / F[2], h = F[3] * s;
  return `<g transform="translate(${(box[0] + box[2] / 2).toFixed(1)} ${(box[1] + h / 2).toFixed(1)}) scale(${s.toFixed(4)}) translate(${-(F[0] + F[2] / 2)} ${-(F[1] + F[3] / 2)})">${FRAME(F)}${inner}</g>`;
}
function carry(inner, F, from, to, o = {}) {
  const fb = from || [F[0], F[1], F[2]], tb = to || [F[0], F[1], F[2]];
  const fh = F[3] * fb[2] / F[2], tH = F[3] * tb[2] / F[2];
  const mx = (tb[0] + tb[2] / 2) - (fb[0] + fb[2] / 2), my = (tb[1] + tH / 2) - (fb[1] + fh / 2);
  return G(put(inner, F, from), { m: o.m ?? 0, mx: +mx.toFixed(1), my: +my.toFixed(1), ms: +(tb[2] / fb[2]).toFixed(4), md: o.md ?? 0.3, ...(o.g || {}) });
}

/* the price of one stock around the sale */
const CX0 = 150, CX1 = 770, CB = 525, DX = [260, 470, 690];
const py = p => 230 + (P0 - p) * 50;
function priceAxes(o = {}) {
  let s = L(CX0, CB, CX1, CB, { col: "line2", sw: 2, ...o });
  ["before", "sale day", "next day"].forEach((t, i) => { s += T(DX[i], CB + 27, t, { size: 17, a: "middle", col: "ink3", ...o }); });
  return s;
}
function pricePath(pLow, o = {}) {
  const a = o.pre || {}, b = o.drop || {}, c = o.up || {}, l = o.lab || {}, col = o.col || "ink", lab = !o.nolab;
  let s = L(CX0, py(P0), DX[0], py(P0), { col, sw: 3.5, ...a }) + circ(DX[0], py(P0), 6, { col, ...nf(a) });
  if (lab) s += T(DX[0], py(P0) - 18, "$" + P0, { f: "disp", size: 22, w: 700, a: "middle", ...nf(a) });
  s += P(`M${DX[0]} ${py(P0)}L${DX[1]} ${py(pLow)}`, { col, sw: 3.5, ...b }) + circ(DX[1], py(pLow), 6, { col, ...nf(b) });
  if (lab) s += T(DX[1], py(pLow) + 34, "$" + pLow, { f: "disp", size: 22, w: 700, a: "middle", ...nf(l) });
  s += P(`M${DX[1]} ${py(pLow)}L${DX[2]} ${py(P_NEXT)}L${CX1} ${py(P_NEXT)}`, { col, sw: 3.5, ...c }) + circ(DX[2], py(P_NEXT), 6, { col, ...nf(c) });
  if (lab) s += T(DX[2], py(P_NEXT) - 18, "$" + P_NEXT, { f: "disp", size: 22, w: 700, a: "middle", ...nf(c) });
  return s;
}
function payBracket(pLow, o = {}) {
  const x = DX[2] + 34;
  return P(`M${x - 8} ${py(pLow)}H${x}V${py(P_NEXT)}H${x - 8}`, { col: "orange", sw: 3, ...o }) +
    T(x + 14, (py(pLow) + py(P_NEXT)) / 2 - 2, "+$" + r0(P_NEXT - pLow), { f: "disp", size: 24, w: 800, col: "orange-ink", ...nf(o) }) +
    T(x + 14, (py(pLow) + py(P_NEXT)) / 2 + 22, "the dealer's pay", { size: 17, w: 700, col: "orange-ink", ...nf(o) });
}
/* the drop split into its two parts */
const SPX = 900, F_SPLIT = [880, 222, 300, 166];
function splitBar(o = {}) {
  const a = o.info || {}, b = o.inv || {};
  return B(SPX - 8, py(P0), 16, py(P_NEXT) - py(P0), "", { k: "solid-blue", r: 3, ...a }) +
    T(SPX + 24, 254, "information: −$" + D_INFO, { size: 21, w: 700, col: "blue-ink", ...a }) +
    T(SPX + 24, 276, "the seller may know bad news", { size: 16, col: "ink3", ...a }) +
    B(SPX - 8, py(P_NEXT), 16, py(P_SALE) - py(P_NEXT), "", { k: "solid-amber", r: 3, st: "", ...b }) +
    T(SPX + 24, 326, "inventory: −$" + D_INV, { size: 21, w: 700, col: "orange-ink", ...b }) +
    T(SPX + 24, 350, "pay for carrying the risk", { size: 16, col: "ink3", ...b });
}
const THUMB_SPLIT = [935, 52, 230];
/* the model's boxes */
const IMB = (o = {}) => B(520, 150, 300, 100, "order imbalance", { k: "tile", size: 23, sub: "x = y + z", ...o });
const DLR = (o = {}) => B(520, 360, 300, 100, "dealer buys", { k: "core", size: 23, sub: "γ × (expected value − price)", ...o });
const F_EQI = [630, 325, 190, 160], F_EQV = [850, 325, 190, 160];
const eqInfo = (o = {}) => B(640, 330, 170, 76, "φ · x", { k: "blue", size: 28, f: "disp", ...o }) +
  T(725, 432, "information", { size: 19, w: 700, a: "middle", col: "blue-ink", ...nf(o) }) +
  T(725, 470, "$" + fx2(PHI) + " × (−" + SALE + ") = −$" + D_INFO, { size: 17, a: "middle", col: "ink2", ...nf(o.v || o) });
const eqInv = (o = {}) => B(860, 330, 170, 76, "x ÷ γ", { k: "orange", size: 28, f: "disp", ...o }) +
  T(945, 432, "inventory", { size: 19, w: 700, a: "middle", col: "orange-ink", ...nf(o) }) +
  T(945, 470, "$" + fx2(IG) + " × (−" + SALE + ") = −$" + D_INV, { size: 17, a: "middle", col: "ink2", ...nf(o.v || o) });
const RET_BOX = (o = {}) => B(800, 250, 360, 96, "next day: E[return] = −x ÷ γ", { k: "orange", size: 21, sub: "here: +$" + D_INV, ...o });
const F_RET = [800, 250, 360, 96];
const F_FORM = [230, 300, 740, 56];
const FORM = (o = {}) => FX(600, 334, "return per $ of capital  →  √(2π) · σ_{x} ÷ γ", { f: "disp", size: 32, w: 700, a: "middle", ...o });
/* yesterday's returns, the strategy and the dealers' hidden inventory */
const RY = [-3.0, 1.2, -0.8, 2.6, -1.6, 0.4, 2.8, -2.2, 1.0, -0.4];          // % vs. the market (sums to 0)
const HALF = RY.reduce((a, v) => a + Math.abs(v), 0) / 2;                  // ½Σ|r|: $1 long, $1 short
const W = RY.map(v => -v / HALF);
const INV = [2.4, -1.0, 0, -2.2, 1.4, -0.2, 0, 1.8, -0.8, 0.4].map(v => v / HALF);
const NEWS = [2, 6];
const sxs = i => 175 + i * 92;
const down = v => v < 0 ? { st: "transform-origin:50% 0%" } : {};
const F_REV = [300, 506, 600, 42], REV_HEAD = [60, 34, 380];
const REV = (o = {}) => T(600, 536, "reversal return  →  ρ × dealers' return", { f: "disp", size: 26, w: 700, a: "middle", ...o });
/* Nagel's Figure 1, redrawn by eye: [year, reversal % per day, VIX] (three-month averages, approximate) */
const FIG1 = [[1998.0, .35, 22], [1998.25, .52, 21], [1998.5, .62, 24], [1998.75, .66, 38], [1999.0, .55, 33], [1999.25, .45, 27], [1999.5, .38, 24], [1999.75, .25, 25],
  [2000.0, .20, 23], [2000.25, .45, 26], [2000.5, .58, 24], [2000.8, .71, 23], [2001.0, .62, 27], [2001.25, .45, 27], [2001.5, .35, 22], [2001.75, .38, 31], [2002.0, .30, 23],
  [2002.25, .33, 22], [2002.5, .44, 35], [2002.7, .47, 38], [2003.0, .35, 32], [2003.25, .30, 26], [2003.5, .24, 21], [2003.75, .20, 18], [2004.0, .19, 17], [2004.25, .17, 16],
  [2004.5, .16, 15], [2004.75, .15, 15], [2005.0, .15, 13], [2005.25, .14, 14], [2005.5, .12, 12], [2005.75, .12, 13], [2006.0, .11, 12], [2006.25, .10, 14], [2006.5, .09, 14],
  [2006.75, .08, 11], [2007.0, .07, 11], [2007.25, .08, 14], [2007.5, .12, 20], [2007.75, .20, 24], [2008.0, .28, 26], [2008.25, .27, 23], [2008.5, .35, 23], [2008.75, .82, 50],
  [2008.9, .87, 58], [2009.0, .72, 50], [2009.25, .45, 40], [2009.5, .34, 28], [2009.75, .30, 24], [2010.0, .25, 21], [2010.25, .30, 26], [2010.5, .22, 28]];
const xr = t => 120 + (t - 1998) / 12.5 * 960, yr = v => 470 - v * 340, yv = v => 470 - v / 75 * 340;
const F_CHART = [70, 100, 1075, 405];
function vixChart(o = {}) {
  const a = o.axes || {}, r = o.rev || {}, v = o.vix || {}, e = o.ev || {};
  let s = L(120, 470, 1080, 470, { col: "line2", sw: 2, ...a });
  [0.2, 0.4, 0.6, 0.8].forEach(t => { s += L(120, yr(t), 1080, yr(t), { col: "line", sw: 1, ...a }) + T(110, yr(t) + 5, t.toFixed(1) + "%", { size: 14, a: "end", col: "orange-ink", ...a }); });
  [15, 30, 45, 60].forEach(t => { s += T(1090, yv(t) + 5, String(t), { size: 14, col: "ink3", ...a }); });
  for (let y = 1998; y <= 2010; y += 2) s += T(xr(y), 494, String(y), { size: 15, a: "middle", col: "ink3", ...a });
  s += T(110, 118, "% a day", { size: 14, a: "end", col: "orange-ink", ...a }) + T(1090, 118, "VIX", { size: 14, col: "ink3", ...a });
  s += P("M" + FIG1.map(p => xr(p[0]).toFixed(1) + " " + yr(p[1]).toFixed(1)).join("L"), { col: "orange", sw: 3, ...r });
  s += P("M" + FIG1.map(p => xr(p[0]).toFixed(1) + " " + yv(p[2]).toFixed(1)).join("L"), { col: "ink3", sw: 2.5, dash: true, ...v });
  s += T(xr(1998.75), yr(0.66) - 14, "LTCM", { size: 16, w: 700, a: "middle", ...e });
  s += T(xr(2000.8), yr(0.71) - 14, "Nasdaq crash", { size: 16, w: 700, a: "middle", ...e });
  s += T(xr(2008.9), yr(0.87) - 14, "2008", { size: 16, w: 700, a: "middle", ...e });
  s += T(xr(2006.9), 463, "2007: below 0.2%", { size: 15, a: "middle", col: "orange-ink", ...e });
  return s;
}
const COEF = (o = {}) => B(140, 220, 300, 96, "b = " + fx2(B_VIX[0]), { k: "orange", size: 32, f: "disp", sub: "per unit: √250 ≈ " + r0(SQ250) + " VIX points", ss: 17, ...o });
const F_COEF = [140, 220, 300, 96];
/* the nine VIX coefficients */
const DCX = [220, 280, 340, 440, 500, 560, 660, 720, 780], yc = b => 470 - b * 1100, F_DOTS = [150, 170, 680, 345];
function dots(o = {}) {
  let s = L(190, 470, 820, 470, { col: "line2", sw: 2 });
  [0.1, 0.2].forEach(t => { s += L(190, yc(t), 820, yc(t), { col: "line", sw: 1 }) + T(180, yc(t) + 5, t.toFixed(1), { size: 14, a: "end", col: "ink3" }); });
  s += T(180, 475, "0", { size: 14, a: "end", col: "ink3" });
  B_VIX.forEach((b, i) => {
    const e = 1.96 * SE_VIX[i] * 1100;
    s += G(L(DCX[i], yc(b) - e, DCX[i], yc(b) + e, { col: "orange", sw: 2.5 }) + circ(DCX[i], yc(b), 8, { col: "orange" }), { ...o, d: (o.d || 0) + i * 0.12 });
  });
  [["trade prices", 280], ["quote midpoints", 500], ["industries", 720]].forEach(([t, x]) => { s += T(x, 500, t, { size: 16, a: "middle", col: "ink2" }); });
  return s;
}
const SR_B = (o = {}) => B(700, 420, 420, 84, "(B) the price of risk rises", { k: "green", size: 22, sub: "+" + fx2(B_SR[0]) + " Sharpe per VIX point", ...o });
const F_SRB = [700, 420, 420, 84];
/* a balance sheet: assets | debt + capital, bottom at y = 470 */
function bsheet(x0, A, D, E, k, o = {}, lab = {}) {
  const hA = A * k, hD = D * k, hE = E * k, top = 470 - hA;
  let s = B(x0, top, 120, hA, "", { k: "blue", r: 4, ...o });
  s += B(x0 + 136, 470 - hD, 120, hD, "", { k: "tile", r: 4, ...o }) + B(x0 + 136, top, 120, hE, "", { k: "solid-amber", r: 3, ...o });
  s += T(x0 + 60, top + Math.min(hA / 2, 60) + 6, lab.a || ["assets", "$" + A + "m"], { size: 18, w: 700, a: "middle", col: "blue-ink", lh: 1.2, ...nf(o) });
  if (hD > 50) s += T(x0 + 196, 470 - hD / 2 + 6, lab.d || ["debt", "$" + D + "m"], { size: 18, w: 700, a: "middle", col: "ink2", lh: 1.2, ...nf(o) });
  s += T(x0 + 264, top + Math.max(hE, 14) / 2 + 6, lab.e || "capital $" + E + "m", { size: 18, w: 700, col: "amber-ink", ...nf(o) });
  return s;
}
const SHEET1 = (o = {}) => bsheet(120, BS_A, BS_D, BS_E, 1.5, o);
const SPARE = (o = {}) => B(500, 400, 360, 100, "$1 of capital keeps $" + LEVMAX2 + " of assets", { k: "orange", size: 20, sub: "a dollar is worth more than a dollar", ...o });
const F_SPARE = [500, 400, 360, 100];
const F_SDF = [330, 512, 540, 42];
const SDF = (o = {}) => FX(600, 542, "E[R] = −Cov(M, R) ÷ E[M]", { f: "disp", size: 30, w: 700, a: "middle", ...o });
function mBars(o = {}) {
  let s = B(760, 520 - MN * 100, 80, MN * 100, "", { k: "tile", r: 4, ...o }) + B(900, 520 - MS * 100, 80, MS * 100, "", { k: "red", r: 4, ...o });
  s += T(800, 540, "normal " + MN, { size: 16, a: "middle", col: "ink2", ...nf(o) }) + T(940, 540, "squeeze " + MS, { size: 16, w: 700, a: "middle", col: "red", ...nf(o) });
  s += T(870, 368, "a dealer's M", { size: 18, w: 700, a: "middle", ...nf(o) });
  return s;
}
const F_MB = [720, 346, 300, 204];
/* M against dealer leverage */
const xl = Lv => 140 + (Math.log(Lv) - Math.log(5)) / (Math.log(40) - Math.log(5)) * 460, ym = m => 470 - (m - 0.4) / 1.4 * 320;
const LAMBOX = (o = {}) => B(660, 430, 500, 110, ["λ > 0: assets that lose when", "dealers delever pay more"], { k: "orange", size: 21, sub: "the factor to test: Δ ln(leverage)", ...o });
const F_LAMBOX = [660, 430, 500, 110];
/* schematic scatters */
function scatter(cx, cy, w, h, slope, seed, n, o = {}) {
  const r = rnd(seed); let s = "";
  for (let i = 0; i < n; i++) {
    const x = (r() + r() + r() - 1.5) * 1.15, y = slope * x + (r() + r() - 1) * 0.55;
    s += circ(cx + x * w / 4, cy - y * h / 4, 4.5, { col: o.col || "ink2", st: "fill-opacity:.55" });
  }
  return s;
}
function panel(x, y, w, h, title, o = {}) {
  return L(x, y + h / 2, x + w, y + h / 2, { col: "line2", sw: 1.5, ...o }) + L(x + w / 2, y, x + w / 2, y + h, { col: "line2", sw: 1.5, ...o }) +
    T(x + w / 2, y - 12, title, { size: 20, w: 700, a: "middle", ...o }) +
    T(x + w, y + h / 2 + 22, "asset growth →", { size: 14, a: "end", col: "ink3", ...o }) +
    T(x + w / 2 + 8, y + 14, "leverage growth ↑", { size: 14, col: "ink3", ...o });
}
const F_TABLE = [100, 455, 1000, 90];
function theoryTable(o = {}) {
  return T(120, 484, "funding constraint (Brunnermeier–Pedersen)", { size: 19, ...o }) + T(640, 484, "procyclical", { size: 19, col: "ink2", ...o }) + T(900, 484, "λ > 0", { f: "disp", size: 22, w: 700, col: "green-ink", ...o }) +
    T(120, 526, "equity capital (He–Krishnamurthy)", { size: 19, ...o }) + T(640, 526, "countercyclical", { size: 19, col: "ink2", ...o }) + T(900, 526, "λ < 0", { f: "disp", size: 22, w: 700, col: "red", ...o });
}
const F_LEVF = [540, 135, 600, 90];
const LEVF = (o = {}) => FX(560, 176, "LevFac_{t} = Δ ln(leverage_{t})", { f: "disp", size: 30, w: 700, ...o }) +
  T(560, 212, "quarterly · seasonal effects removed with past data only", { size: 17, col: "ink3", ...nf(o) });
/* the second pass */
const F_PASS2 = [560, 120, 590, 350];
function pass2(o = {}) {
  const r = rnd(41), X0 = 690, Y0 = 440, sx = 380, sy = 280; let s = "";
  s += L(X0, Y0, X0 + 420, Y0, { col: "line2", sw: 2, ...o }) + L(X0, Y0, X0, 160, { col: "line2", sw: 2, ...o });
  s += T(X0 + 420, Y0 + 24, "leverage beta →", { size: 15, a: "end", col: "ink3", ...o }) + T(X0 + 8, 168, "average return", { size: 15, col: "ink3", ...o });
  s += T(X0 + 210, 140, "2nd pass · across portfolios", { size: 18, w: 700, a: "middle", ...o });
  s += L(X0, Y0 - 12, X0 + 400, Y0 - 12 - 0.62 * 400, { col: "orange", sw: 3, ...o });
  for (let i = 0; i < 14; i++) {
    const b = 0.08 + i / 14 * 0.9, e = i === 6 ? 0.13 : (((i * 7) % 5) - 2) * 0.025, x = X0 + b * sx * 1.05, yl = Y0 - 12 - 0.62 * b * sx * 1.05, y = yl - e * sy;
    s += circ(x, y, 6, { col: i === 6 ? "red" : "ink2", ...o });
    if (i === 6) s += L(x, yl, x, y + 7, { col: "red", sw: 2.5, ...o }) + T(x - 12, y + 4, "pricing error", { size: 15, w: 700, a: "end", col: "red", ...o });
  }
  s += T(X0 + 330, Y0 - 250, "slope = λ", { size: 18, w: 700, col: "orange-ink", ...o });
  s += T(X0 - 8, Y0 - 8, "intercept ≈ 0?", { size: 15, a: "end", col: "ink2", ...o });
  return s;
}

/* realized vs. predicted average returns: a schematic after AEM Fig. 1 */
const F_RS = [790, 118, 372, 420];
function realized(anim) {
  const a = (k, d = 0, fx) => anim ? { s: k, d, fx } : {};
  const X0 = 800, Y0 = 470, sc = 19, px = v => X0 + (v + 4) * sc, pyy = v => Y0 - (v + 4) * sc;
  let s = L(X0, Y0, X0 + 18 * sc, Y0, { col: "line2", sw: 2, ...a(2) }) + L(X0, Y0, X0, Y0 - 18 * sc, { col: "line2", sw: 2, ...a(2) });
  s += L(px(-4), pyy(-4), px(13.5), pyy(13.5), { col: "line2", sw: 1.5, dash: true, ...a(2) });
  s += T(X0 + 18 * sc, Y0 + 22, "predicted, % a year", { size: 14, a: "end", col: "ink3", ...a(2) }) + T(X0 + 8, Y0 - 18 * sc + 12, "realized", { size: 14, col: "ink3", ...a(2) });
  const r = rnd(23); let pts = "";
  for (let i = 0; i < 39; i++) { const v = i < 6 ? 0.4 + i * 0.35 : -2 + (i - 6) / 33 * 14.5, e = (r() + r() - 1) * 1.1; pts += circ(px(v), pyy(v + e), 4.5, { col: i < 6 ? "blue" : "ink2", st: "fill-opacity:.65" }); }
  s += G(pts, a(2, 0.3));
  s += circ(px(5.5), pyy(10.6), 7, { col: "red", ...a(2, 1.4, "pop") }) + T(px(5.5) - 10, pyy(10.6) - 12, "Mom 10 (past winners)", { size: 14, w: 700, a: "middle", col: "red", ...a(2, 1.4) });
  s += circ(px(6.3), pyy(1.4), 7, { col: "red", ...a(2, 1.8, "pop") }) + T(px(6.3) + 12, pyy(1.4) + 5, "S1B1 (small growth)", { size: 14, w: 700, col: "red", ...a(2, 1.8) });
  s += T(976, 526, "schematic, after Adrian, Etula & Muir (2014), Fig. 1", { size: 12, a: "middle", col: "ink3", ...a(2) });
  return s;
}

/* AEM's Figure 2, schematic: the standardized leverage factor, quarterly 1968–2009, with its largest plunges */
const HX = t => 110 + (t - 1968) / 42 * 640, HY = v => 290 - v * 42;
const PLUNGE = [[1974.5, -3.2], [1987.75, -3.6], [1994.75, -4.3], [2008.75, -4.6]];
function history(o = {}) {
  const r = rnd(11), pts = [];
  for (let q = 0; q < 168; q++) {
    const t = 1968 + q / 4, p = PLUNGE.find(p => Math.abs(p[0] - t) < 0.01);
    pts.push(HX(t).toFixed(1) + " " + HY(p ? p[1] : (r() + r() + r() - 1.5) * 1.5).toFixed(1));
  }
  let s = "";
  [2, 0, -2, -4].forEach(v => {
    s += L(110, HY(v), 750, HY(v), { col: v ? "line" : "line2", sw: v ? 1 : 1.5, ...o });
    s += T(100, HY(v) + 5, v > 0 ? "+" + v : v < 0 ? "−" + -v : "0", { size: 14, a: "end", col: "ink3", ...o });
  });
  for (let y = 1970; y <= 2010; y += 10) s += T(HX(y), 516, String(y), { size: 15, a: "middle", col: "ink3", ...o });
  s += P("M" + pts.join("L"), { col: "blue", sw: 2, ...o });
  return s;
}
const ring = (x, y, r, o = {}) => P(`M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`, { sw: 2.5, ...o });
/* the beta-pricing form the test estimates */
const F_BETAF = [380, 476, 440, 76];
const BETAF = (o = {}) => B(380, 476, 440, 76, fm("E[R^{e}] = λ · β", 30), { k: "orange", f: "disp", size: 30, raw: true, ...o });
/* the traded price of leverage risk */
const F_LAMTR = [745, 458, 370, 74];
const LAMTR = (o = {}) => T(930, 490, r0(LAMS[0]) + "% ÷ " + NOISE + " ≈ " + r0(LAM_TR) + "% a year", { f: "disp", size: 30, w: 800, a: "middle", col: "orange", ...o }) +
  T(930, 522, "for a portfolio that tracks the signal", { size: 16, a: "middle", col: "ink3", ...nf(o), d: (o.d || 0) + 0.6 });

/* Every scene keeps exactly this shape: the voice and Chinese build scripts find scenes by it.
     id: "x", act: N, title: "...",
     steps: [ one narration string per step ],
     svg() { ... }
   cont: true goes before id, on the same line: the scene opens on the last one's picture.            */

/* 0 · the question */
scene({
  id: "start", act: 0, title: "When dealers run short of capital, what happens to prices?",
  steps: [
    "Many trades in financial markets have a dealer on the other side: a firm that buys from sellers and sells to buyers, using its own balance sheet. This talk asks one question. When those dealers run short of capital, what happens to the prices of the assets they trade?"
  ],
  svg() {
    let s = "";
    s += T(80, 190, ["When dealers run short", "of capital, what happens", "to prices?"], { f: "disp", size: 60, w: 750, lh: 1.12, s: 0, d: 0.1, fx: "rise" });
    s += T(84, 420, "Nagel (2012) · Adrian, Etula & Muir (2014)", { f: "mono", size: 17, col: "ink3", ls: 1.2, s: 0, d: 0.4 });
    const btn = B(80, 470, 236, 58, "Play the story", { k: "solid-blue", r: 29, size: 20, a: "start", pad: 58 }) +
      `<path d="M104 487v24l20-12z" class="c-paper"/>`;
    s += G(btn, { s: 0, d: 0.6, act: "play", c: "cta" });
    return s;
  }
});

/* 1 · a trade with a dealer */
scene({
  id: "immediacy", act: 1, title: "Selling now means paying a dealer to wait",
  steps: [
    "Start with one trade. A fund has to sell 10 million dollars of a stock today, and few buyers want it today. So the fund sells to a dealer, who buys the shares and holds them until buyers come back.",
    "The dealer only buys at a discount: the price falls from 100 dollars to 97. The next day, as buyers return, part of the drop comes back, and the price recovers to 99.",
    "That recovery, 2 dollars here, is the dealer's pay for standing ready to buy. It is the price of immediacy: what a seller pays to trade right now. In the crisis of 2007 to 2009, this price rose sharply in many markets. Traders said liquidity had evaporated."
  ],
  svg() {
    let s = "";
    s += B(70, 70, 240, 86, "fund", { k: "card", size: 24, sub: "has to sell $" + SALE + "m today", s: 0, fx: "pop" });
    s += AR(312, 113, 446, 113, { s: 0, d: 0.5, sw: 2.5 });
    s += T(379, 98, "$" + SALE + "m of stock", { size: 16, a: "middle", col: "ink3", s: 0, d: 0.5 });
    s += B(450, 70, 240, 86, "dealer", { k: "core", size: 24, sub: "buys and holds", s: 0, d: 0.7, fx: "pop" });
    s += AR(692, 113, 826, 113, { s: 1, d: 1.8, sw: 2.5 });
    s += B(830, 70, 240, 86, "buyers", { k: "card", size: 24, sub: "return the next day", s: 1, d: 1.9, fx: "pop" });
    s += priceAxes({ s: 0, d: 1 });
    s += pricePath(P_SALE, { pre: { s: 0, d: 1.1 }, drop: { s: 1, fx: "draw", dur: 0.9 }, lab: { s: 1, d: 0.8 }, up: { s: 1, d: 1.6, fx: "draw", dur: 0.9 } });
    s += T(392, 300, "−$" + D_ALL, { f: "disp", size: 22, w: 700, col: "red", s: 1, d: 0.6 });
    s += payBracket(P_SALE, { s: 2, d: 0.2 });
    s += B(860, 382, 290, 86, "price of immediacy", { k: "orange", size: 23, sub: "what trading now costs", s: 2, d: 1, fx: "pop" });
    s += T(1005, 506, "2007–09: rose sharply", { size: 19, w: 700, a: "middle", col: "red", s: 2, d: 2.2 });
    return s;
  }
});

/* 2 · two reasons for the drop */
scene({
  cont: true, id: "two-causes", act: 1, title: "A price can fall for two reasons",
  steps: [
    "Why did the price fall 3 dollars? There are two possible reasons. First, the dealer can't tell why the fund is selling, and the fund might know bad news. So the dealer marks down what it thinks the stock is worth: here, by 1 dollar.",
    "Second, even with no news at all, holding 10 million dollars of one stock is risky, and the dealer wants to be paid for carrying that risk. That's the inventory part: here, 2 dollars.",
    "The part that came back the next day is exactly the inventory part. In a crisis, both parts may grow. Nagel's paper, Evaporating Liquidity, measures how much the inventory part grew, and how predictably."
  ],
  svg() {
    let s = priceAxes() + pricePath(P_SALE);
    s += L(DX[0] + 12, py(P0), SPX - 14, py(P0), { col: "line2", dash: true, s: 0, d: 0.3 });
    s += L(DX[1] + 12, py(P_SALE), SPX - 14, py(P_SALE), { col: "line2", dash: true, s: 0, d: 0.3 });
    s += splitBar({ info: { s: 0, d: 0.7 }, inv: { s: 1 } });
    s += payBracket(P_SALE);
    s += B(SPX - 18, py(P_NEXT) - 8, 36, py(P_SALE) - py(P_NEXT) + 16, "", { k: "ring-amber", r: 8, s: 2, d: 0.6, fx: "pop" });
    s += T(SPX - 14, 430, ["Nagel (2012): how much", "did this part rise?"], { size: 20, w: 700, col: "orange-ink", lh: 1.25, s: 2, d: 1 });
    return s;
  }
});

/* 3 · the model's traders */
scene({
  cont: true, id: "dealer", act: 1, title: "The dealer buys γ shares per dollar of expected gain",
  steps: [
    "To separate the two parts, the paper builds a small model of this market. Each day, two kinds of traders send orders. Liquidity traders buy or sell for their own reasons, like a fund meeting withdrawals. Informed traders see part of tomorrow's news a day early, and trade on it.",
    "Add up their orders and you get the order imbalance, x. In our example, x is minus 10 million dollars: on net, the public sold.",
    "On the other side stands the dealer. It buys only when the price is below what it expects the stock to be worth, and it buys in proportion to that gap: γ shares per dollar of expected gain.",
    "Why in proportion? For an investor with constant absolute risk aversion, facing normally distributed returns, the best position is the expected gain divided by risk aversion times variance. So γ is one over risk aversion times variance: the dealer's capacity to bear risk. It shrinks when the stock gets riskier, or when the dealer has less capital or tighter risk limits."
  ],
  svg() {
    let s = carry(splitBar(), F_SPLIT, null, THUMB_SPLIT, { md: 0.2 });
    s += B(70, 90, 340, 92, "liquidity traders", { k: "card", size: 23, sub: "trade for their own reasons: z", s: 0, d: 0.9, fx: "pop" });
    s += B(70, 220, 340, 92, "informed traders", { k: "blue", size: 23, sub: "see news a day early: y", s: 0, d: 1.6, fx: "pop" });
    s += AR(412, 136, 516, 186, { s: 1 }) + AR(412, 266, 516, 216, { s: 1, d: 0.1 });
    s += IMB({ s: 1, d: 0.4, fx: "pop" });
    s += T(670, 288, "here: x = −$" + SALE + "m", { f: "disp", size: 21, w: 700, a: "middle", col: "red", s: 1, d: 1.1 });
    s += AR(670, 302, 670, 356, { s: 2 });
    s += DLR({ s: 2, d: 0.3, fx: "pop" });
    s += B(858, 300, 316, 140, ["γ = 1 ÷", "(risk aversion × variance)"], { k: "orange", size: 21, sub: "capacity to bear risk", s: 3, fx: "pop" });
    s += T(1016, 480, "smaller when risk ↑ or capital ↓", { size: 17, a: "middle", col: "ink2", s: 3, d: 0.9 });
    return s;
  }
});

/* 4 · market clearing */
scene({
  cont: true, id: "impact", act: 1, title: "Market clearing splits the drop into φ and 1/γ",
  steps: [
    "Now put the dealer on the other side of the imbalance. The market clears only if the dealer absorbs all of it, so the dealer buys minus x. When the public sells, the dealer ends the day holding that inventory.",
    "What does the dealer think the stock is worth? It knows the flow mixes informed and uninformed orders, so it reads the flow like a regression: its estimate of tomorrow's news moves by φ for each dollar of imbalance. φ is the covariance of the news with the flow, divided by the flow's variance, so it's larger when more of the flow is informed.",
    "Set the dealer's demand equal to minus x and solve for the price. The price drop splits into two terms: φ times x for information, and x over γ for inventory.",
    "In the example, φ is 10 cents and one over γ is 20 cents, for each million dollars of imbalance. So the 10 million dollar sale moves the price 1 dollar for information and 2 dollars for inventory: the split we started with."
  ],
  svg() {
    let s = put(splitBar(), F_SPLIT, THUMB_SPLIT);
    s += G(IMB(), { m: 0, mx: -450, my: -30, md: 0.3 });
    s += G(DLR(), { m: 0, mx: -450, my: -30, md: 0.3 });
    s += AR(220, 224, 220, 326, { s: 0, d: 1.2 });
    s += T(236, 268, ["market clears:", "dealer buys −x"], { size: 18, w: 700, lh: 1.25, s: 0, d: 1.3 });
    s += FX(450, 150, "dealer's estimate of the news = φ · x", { size: 22, s: 1 });
    s += FX(450, 196, "φ = Cov(news, x) ÷ Var(x)", { size: 22, s: 1, d: 0.6 });
    s += FX(472, 234, "= βσ_{δ}^{2} ÷ (β^{2}σ_{δ}^{2} + σ_{z}^{2})", { size: 20, col: "ink2", s: 1, d: 0.9 });
    s += T(450, 270, "larger when more of the flow is informed", { size: 17, col: "ink3", s: 1, d: 1.4 });
    s += B(430, 330, 160, 76, "P − v", { k: "tile", size: 28, f: "disp", s: 2, fx: "pop" });
    s += T(615, 380, "=", { f: "disp", size: 32, w: 700, a: "middle", s: 2, d: 0.2 });
    s += T(835, 380, "+", { f: "disp", size: 32, w: 700, a: "middle", s: 2, d: 0.5 });
    s += eqInfo({ s: 2, d: 0.3, fx: "pop", v: { s: 3 } }) + eqInv({ s: 2, d: 0.6, fx: "pop", v: { s: 3, d: 0.4 } });
    s += B(THUMB_SPLIT[0] - 10, THUMB_SPLIT[1] - 8, THUMB_SPLIT[2] + 20, F_SPLIT[3] * THUMB_SPLIT[2] / F_SPLIT[2] + 16, "", { k: "ring-amber", r: 10, s: 3, d: 1.2, fx: "pop" });
    return s;
  }
});

/* 5 · only the inventory part comes back */
scene({
  cont: true, id: "rebound", act: 1, title: "Only the inventory part comes back",
  steps: [
    "Now follow the price to the next day. The 1 dollar for information was the dealer's best guess about real news. On average that news arrives, and the stock really is worth 1 dollar less, so that part of the drop stays.",
    "The 2 dollars for inventory are different. Once the dealer has sold the shares on, it no longer needs to be paid to hold them, so that discount disappears and the price rebounds. In the model, the only predictable part of the next day's return is minus x over γ: here, plus 2 dollars.",
    "So prices pushed down by selling tend to come back up, and prices pushed up by buying tend to come back down: returns are negatively autocorrelated. That expected rebound is the dealer's pay. A dealer with unlimited capacity, γ infinitely large, would need no rebound at all."
  ],
  svg() {
    let s = carry(eqInfo(), F_EQI, null, [826, 36, 146], { md: 0.1 }) + carry(eqInv(), F_EQV, null, [996, 36, 146], { md: 0.1 });
    s += priceAxes({ s: 0, d: 0.6 }) + pricePath(P_SALE, { pre: { s: 0, d: 0.7 }, drop: { s: 0, d: 0.7 }, lab: { s: 0, d: 0.7 }, up: { s: 0, d: 0.7 } });
    s += L(DX[1] + 10, py(P_NEXT), CX1, py(P_NEXT), { col: "blue", sw: 2.5, dash: true, s: 0, d: 1.6 });
    s += L(DX[0], py(P_NEXT), DX[1] - 10, py(P_NEXT), { col: "blue", sw: 2.5, dash: true, s: 0, d: 1.6 });
    s += T(CX0 + 6, py(P_NEXT) - 10, "value: −$" + D_INFO + " stays", { size: 17, w: 700, col: "blue-ink", s: 0, d: 1.8 });
    s += AR(DX[2] + 34, py(P_SALE) - 4, DX[2] + 34, py(P_NEXT) + 6, { col: "orange", sw: 3.5, s: 1, d: 0.3 });
    s += T(DX[2] + 46, (py(P_SALE) + py(P_NEXT)) / 2 + 8, "+$" + D_INV, { f: "disp", size: 24, w: 800, col: "orange-ink", s: 1, d: 0.8 });
    s += RET_BOX({ s: 1, d: 1.2, fx: "pop" });
    s += T(980, 392, "returns: negatively autocorrelated", { size: 17, w: 700, a: "middle", col: "ink2", s: 2 });
    s += B(800, 416, 360, 76, "γ → ∞: no rebound", { k: "tile", size: 22, s: 2, d: 0.8, fx: "pop" });
    return s;
  }
});

/* 6 · return per dollar of capital */
scene({
  cont: true, id: "per-dollar", act: 1, title: "The dealer earns the price of liquidity times the demand for it",
  steps: [
    "How much is that rebound per dollar of the dealer's capital? The paper assumes a 50% margin, the US rule for buying stock on credit: the dealer puts up half of the 10 million dollar position and borrows the rest. An expected gain of about 2% on the position is then about 4% on capital.",
    "Now take many stocks, each with its own imbalance. A bigger imbalance earns a bigger rebound on a bigger position, so the expected gain grows with x squared, while the capital grows only with the size of x. Averaging over normally distributed imbalances gives the dealer's return per dollar of capital: the square root of two pi, about 2.5, times σx over γ.",
    "Read that as a price times a quantity. One over γ is the price of liquidity: how far the price must move, per dollar of imbalance, to make the dealer hold it. σx, the typical size of the imbalances, is the demand for liquidity.",
    "A crisis raises both. Say the dealer's capacity halves, so one over γ doubles to 40 cents per million. The same sale now drops the price 5 dollars, the dealer expects 4 back, and it earns about 8% on its capital. Meanwhile more investors are forced to sell, so σx rises too."
  ],
  svg() {
    let s = carry(RET_BOX(), F_RET, null, [60, 36, 300], { md: 0.1 });
    s += T(120, 182, "position: $" + SALE + "m of stock", { size: 19, w: 700, s: 0, d: 0.6 });
    s += B(120, 196, 250, 60, "capital $" + r0(SALE * MARGIN) + "m", { k: "solid-amber", r: 6, size: 19, s: 0, d: 0.8, fx: "grow-x" });
    s += B(370, 196, 250, 60, "borrowed $" + r0(SALE * (1 - MARGIN)) + "m", { k: "tile", r: 6, size: 19, s: 0, d: 1.1, fx: "grow-x" });
    s += AR(636, 226, 716, 226, { s: 0, d: 1.5 });
    s += B(724, 180, 420, 92, "gain ≈ " + r0(GAIN) + "% of the position", { k: "orange", size: 21, sub: "on the capital: ≈ " + r0(ROC) + "%", s: 0, d: 1.7, x: 3, fx: "pop" });
    s += B(724, 180, 420, 92, "crisis: gain ≈ " + r0(GAIN2) + "% of the position", { k: "red", size: 21, sub: "on the capital: ≈ " + r0(ROC2) + "%", s: 3, d: 0.6, fx: "pop" });
    s += FORM({ s: 1, fx: "rise" });
    s += T(600, 372, "gain grows with x², capital with |x|; for a normal x, E|x| ≈ " + fx2(EABS) + " σx", { size: 17, a: "middle", col: "ink3", s: 1, d: 0.8 });
    s += B(190, 420, 380, 96, "price of liquidity: 1 ÷ γ", { k: "orange", size: 22, sub: "price move per $ of imbalance", s: 2, fx: "pop" });
    s += B(630, 420, 380, 96, "demand for liquidity: σx", { k: "card", size: 22, sub: "typical size of imbalances", s: 2, d: 0.6, fx: "pop" });
    s += T(380, 408, "crisis: ×2 → $" + fx2(IG2) + " per $1m", { size: 17, w: 700, a: "middle", col: "red", s: 3 });
    s += T(820, 408, "crisis: ↑", { size: 17, w: 700, a: "middle", col: "red", s: 3, d: 1.6 });
    return s;
  }
});

/* 7 · the reversal strategy */
scene({
  cont: true, id: "proxy", act: 1, title: "Buying yesterday's losers copies the dealers' book",
  steps: [
    "That return would measure the price of liquidity directly, but nobody outside can see dealers' inventories. What anyone can see is yesterday's return. A stock that fell more than the market yesterday was most likely sold by the public, so dealers are probably holding it.",
    "So take a strategy that buys yesterday's losers and sells yesterday's winners, each in proportion to how far it moved against the market, scaled to one dollar long and one dollar short. It holds roughly what the dealers hold. This is a short-term reversal strategy.",
    "It is only a noisy copy. Some stocks moved on news, with no order imbalance behind them, and those don't rebound. So the strategy earns the dealers' return scaled down by ρ, the correlation between yesterday's return and the dealers' inventory. As long as ρ is roughly stable, the strategy's return rises and falls with the dealers'."
  ],
  svg() {
    let s = carry(FORM(), F_FORM, null, [300, 30, 600], { md: 0.1 });
    s += T(130, 138, "yesterday: each stock's return minus the market's", { size: 18, w: 700, col: "ink2", s: 0, d: 0.5 });
    s += L(130, 226, 1080, 226, { col: "line2", sw: 1.5, s: 0, d: 0.5 });
    RY.forEach((v, i) => {
      const h = Math.abs(v) * 18;
      s += B(sxs(i) - 22, v > 0 ? 226 - h : 226, 44, h, "", { k: v < 0 ? "red" : "tile", r: 3, s: 0, d: 0.7 + i * 0.06, fx: "grow-y", ...down(-v) });
      s += T(sxs(i), v > 0 ? 226 - h - 8 : 226 + h + 18, (v > 0 ? "+" : "−") + Math.abs(v).toFixed(1) + "%", { size: 14, a: "middle", col: "ink3", s: 0, d: 1.1 });
    });
    s += T(130, 326, "dealers' inventory: not visible", { size: 18, w: 700, col: "ink3", s: 0, d: 1.4, x: 1 });
    s += T(130, 326, "reversal strategy: buy losers, sell winners", { size: 18, w: 700, col: "orange-ink", s: 1 });
    s += L(130, 410, 1080, 410, { col: "line2", sw: 1.5, s: 0, d: 1.4 });
    RY.forEach((v, i) => { s += B(sxs(i) - 22, 358, 44, 104, "?", { k: "ghost", r: 4, size: 22, s: 0, d: 1.5 + i * 0.04, x: 1 }); });
    W.forEach((w, i) => { const h = Math.abs(w) * 150; s += B(sxs(i) - 22, w > 0 ? 410 - h : 410, 44, h, "", { k: w > 0 ? "solid-amber" : "orange", r: 3, s: 1, d: 0.3 + i * 0.06, fx: "grow-y", ...down(w) }); });
    s += T(600, 492, "in total: $1 long, $1 short", { size: 17, a: "middle", col: "ink3", s: 1, d: 1.2 });
    INV.forEach((v, i) => { const h = Math.max(Math.abs(v) * 150, 2); s += B(sxs(i) - 27, v >= 0 ? 410 - h : 410, 54, h, "", { k: "ghost", r: 3, s: 2, d: 0.2 + i * 0.05 }); });
    NEWS.forEach((i, j) => { s += XX(sxs(i) - 8, 292, 14, "red", { s: 2, d: 1.2 + j * 0.2 }) + T(sxs(i) + 4, 297, "news", { size: 14, w: 700, col: "red", s: 2, d: 1.3 + j * 0.2 }); });
    s += T(1080, 326, "dashed outline: dealers' inventory", { size: 16, w: 700, a: "end", col: "ink2", s: 2, d: 0.2 });
    s += REV({ s: 2, d: 1.8, fx: "rise" });
    return s;
  }
});

/* 8 · what it paid */
scene({
  cont: true, id: "average", act: 2, title: "Supplying liquidity paid 0.29% a day, without crash losses",
  steps: [
    "Nagel runs this strategy on US stocks every day from 1998 to 2010. On average it earned 0.29% a day, an annualized Sharpe ratio of 9.58, against 0.26 for the stock market. These returns are before trading costs: they measure what liquidity providers were paid, not what an outsider paying the spread could earn.",
    "Nor is it pay for crash risk. The returns are positively skewed, and even the strategy's worst three months gained 2.27%, while the market's worst three months lost 52%.",
    "Two variants sharpen the reading. Trade prices bounce between the bid and the ask, and that bounce alone looks like a reversal. Using quote midpoints instead, on Nasdaq stocks, still gives 0.17% a day. And reversals across whole industries earn about zero: the imbalances dealers absorb are mostly in single stocks."
  ],
  svg() {
    let s = carry(REV(), F_REV, null, REV_HEAD, { md: 0.1 });
    s += T(100, 132, "average return, % a day", { size: 18, w: 700, col: "ink2", s: 0, d: 0.4 });
    s += L(100, 420, 640, 420, { col: "line2", sw: 2, s: 0, d: 0.4 });
    const cols = [["stocks:", "trade prices"], ["Nasdaq:", "quote midpoints"], ["industry", "portfolios"], ["stock", "market"]], st = [0, 2, 2, 0];
    cols.forEach((c, i) => {
      const x = 150 + i * 130, h = N_MEAN[i] * 600, o = { s: st[i], d: st[i] ? 0.6 + i * 0.4 : 0.6 + i * 0.1 };
      s += B(x - 45, 420 - h, 90, h, "", { k: i === 3 ? "tile" : "orange", r: 4, ...o, fx: "grow-y" });
      s += T(x, 410 - h, fx2(N_MEAN[i]) + "%", { size: 18, w: 700, a: "middle", ...o });
      s += T(x, 442, c, { size: 15, a: "middle", col: "ink2", lh: 1.2, ...o });
      s += T(x, 498, "Sharpe " + fx2(N_SHARPE[i]), { size: 15, w: 700, a: "middle", col: i === 3 ? "ink3" : "orange-ink", ...o });
    });
    s += T(720, 132, "worst three months", { size: 18, w: 700, col: "ink2", s: 1 });
    s += L(720, 222, 1120, 222, { col: "line2", sw: 2, s: 1 });
    s += B(770, 222 - N_WORST[0] * 5, 90, N_WORST[0] * 5, "", { k: "orange", r: 3, s: 1, d: 0.3, fx: "grow-y" });
    s += T(815, 196, "strategy +" + fx2(N_WORST[0]) + "%", { size: 18, w: 700, a: "middle", col: "orange-ink", s: 1, d: 0.4 });
    s += B(940, 222, 90, -N_WORST[3] * 5.4, "", { k: "red", r: 3, s: 1, d: 0.8, fx: "grow-y", st: "transform-origin:50% 0%" });
    s += T(985, 196, "market −" + r0(-N_WORST[3]) + "%", { size: 18, w: 700, a: "middle", col: "red", s: 1, d: 0.9 });
    s += T(100, 546, "Nagel (2012), Table 1 · 1998–2010 · before trading costs", { size: 14, col: "ink3", s: 0, d: 0.8 });
    return s;
  }
});

/* 9 · over time, with the VIX */
scene({
  cont: true, id: "vix", act: 2, title: "The price of liquidity rises and falls with the VIX",
  steps: [
    "That average hides how much the return moves over time. Here it is, averaged over three months at a time. It spikes in 1998, when the hedge fund LTCM collapsed, and in 2000 and 2001, after the Nasdaq crash. In 2008 it rose above its 1998 peak. Just before the crisis, in 2007, it was below 0.2% a day.",
    "The dotted line is the VIX: the volatility of the S&P 500 over the next 30 days implied by option prices, in annualized percent. Traders call it the fear gauge. The two lines move together, most of all after 2007.",
    "So when markets are in turmoil, the price of liquidity rises. But moving together is not yet a forecast. Could you have seen the high returns coming?"
  ],
  svg() {
    let s = put(REV(), F_REV, REV_HEAD);
    s += vixChart({ axes: { s: 0, d: 0.2 }, rev: { s: 0, d: 0.5, fx: "draw", dur: 3 }, vix: { s: 1, d: 0.3 }, ev: { s: 0, d: 2.6 } });
    s += T(120, 530, "redrawn from Nagel (2012), Fig. 1 · three-month averages · approximate", { size: 14, col: "ink3", s: 0, d: 0.4 });
    s += T(1080, 76, "a forecast?", { f: "disp", size: 24, w: 750, a: "end", col: "orange-ink", s: 2, d: 0.8 });
    return s;
  }
});

/* 10 · the forecasting regression */
scene({
  cont: true, id: "predict", act: 2, title: "The VIX five days earlier predicts the return",
  steps: [
    "To find out, regress each day's reversal return on the VIX from five days earlier. Why five? Each day's strategy averages five copies, built on the returns of each of the last five days. Taking the VIX on day t minus 5, no later than the oldest of those returns, makes this a genuine forecast.",
    "Two controls remove effects unrelated to dealers' capacity. Before April 2001, US stock prices moved in steps of a sixteenth of a dollar, which widened spreads and inflated reversals, so a dummy marks that period. The past four weeks' market return is included, because reversals are stronger after the market falls. And the standard errors allow for errors correlated across days.",
    "The VIX is divided by the square root of 250 to put it in daily units, so one unit is about 16 VIX points. The coefficient is 0.22: 16 more VIX points predict 0.22% a day more, close to the whole 0.29% average."
  ],
  svg() {
    let s = put(REV(), F_REV, REV_HEAD) + carry(vixChart(), F_CHART, null, [826, 30, 334], { md: 0.1 });
    const tx = k => 150 + k * 100;
    s += L(130, 250, 680, 250, { col: "line2", sw: 2, s: 0, d: 0.4, x: 2 });
    ["t−5", "t−4", "t−3", "t−2", "t−1", "t"].forEach((t, k) => { s += T(tx(k), 236, t, { size: 17, w: 700, a: "middle", col: k === 5 ? "ink" : "ink2", s: 0, d: 0.5, x: 2 }); });
    s += circ(tx(0), 250, 9, { col: "blue", s: 0, d: 0.9, x: 2, fx: "pop" });
    s += T(tx(0) - 20, 206, "VIX taken here", { size: 16, w: 700, col: "blue-ink", s: 0, d: 1, x: 2 });
    for (let j = 1; j <= 5; j++) {
      const y = 270 + (j - 1) * 24;
      s += circ(tx(5 - j), y + 7, 5, { col: "orange", s: 0, d: 1.3 + j * 0.15, x: 2 });
      s += B(tx(5 - j), y, tx(5) - tx(5 - j), 14, "", { k: "orange", r: 4, s: 0, d: 1.3 + j * 0.15, x: 2, fx: "grow-x" });
    }
    s += T(150, 410, "day t's strategy: the average of five, each built on one day's returns", { size: 16, col: "ink3", s: 0, d: 2.3, x: 2 });
    s += FX(140, 470, "L^{R}_{t} = a + b · VIX_{t−5} ÷ √250 + controls", { f: "disp", size: 26, w: 700, s: 0, d: 2.6 });
    s += B(730, 220, 430, 66, "pre-April 2001 dummy", { k: "tile", size: 19, sub: "prices moved in sixteenths of a dollar", s: 1, fx: "pop" });
    s += B(730, 298, 430, 66, "past four weeks' market return", { k: "tile", size: 19, sub: "reversals are stronger after falls", s: 1, d: 0.8, fx: "pop" });
    s += B(730, 376, 430, 66, "Newey–West standard errors", { k: "tile", size: 19, sub: "errors correlated across days", s: 1, d: 1.6, fx: "pop" });
    s += COEF({ s: 2, fx: "pop" });
    s += B(140, 340, B_VIX[0] * 1000, 34, "", { k: "orange", r: 4, s: 2, d: 0.8, fx: "grow-x" });
    s += T(150 + B_VIX[0] * 1000, 363, "+" + r0(SQ250) + " VIX points: +" + fx2(B_VIX[0]) + "% a day", { size: 17, w: 700, col: "orange-ink", s: 2, d: 1 });
    s += B(140, 388, N_MEAN[0] * 1000, 34, "", { k: "tile", r: 4, s: 2, d: 1.4, fx: "grow-x" });
    s += T(150 + N_MEAN[0] * 1000, 411, "average: " + fx2(N_MEAN[0]) + "% a day", { size: 17, w: 700, col: "ink2", s: 2, d: 1.6 });
    return s;
  }
});

/* 11 · it holds everywhere */
scene({
  cont: true, id: "robust", act: 2, title: "The forecast holds in all nine versions",
  steps: [
    "That coefficient is positive in all nine versions of the test: with and without controls, daily and monthly, on trade prices, quote midpoints and industry portfolios.",
    "Day by day, the VIX alone explains 7% of the variance of the return. Averaged by month, the regression with its controls explains 56%: averaging cancels the daily noise, while the predictable part moves slowly with the VIX.",
    "Even industry reversals, worth about zero in normal times, earn about 0.19% a day when the VIX is at 60."
  ],
  svg() {
    let s = put(REV(), F_REV, REV_HEAD) + carry(COEF(), F_COEF, null, [60, 84, 220], { md: 0.1 });
    s += G(dots({ s: 0, d: 0.6, fx: "pop" }), {});
    s += T(500, 172, "VIX coefficient, ±2 standard errors", { size: 17, w: 700, a: "middle", col: "ink2", s: 0, d: 0.4 });
    s += T(965, 172, "share of variance explained", { size: 17, w: 700, a: "middle", col: "ink2", s: 1 });
    s += L(880, 470, 1090, 470, { col: "line2", sw: 2, s: 1 });
    [[R2D, ["daily", "VIX only"]], [R2M, ["monthly", "+ controls"]]].forEach(([v, t], i) => {
      const x = 900 + i * 110, h = v * 450;
      s += B(x, 470 - h, 80, h, "", { k: "orange", r: 4, s: 1, d: 0.3 + i * 0.9, fx: "grow-y" });
      s += T(x + 40, 460 - h, r0(v * 100) + "%", { size: 19, w: 700, a: "middle", s: 1, d: 0.4 + i * 0.9 });
      s += T(x + 40, 494, t, { size: 15, a: "middle", col: "ink2", lh: 1.25, s: 1, d: 0.3 + i * 0.9 });
    });
    s += B(590, 222, 280, 70, "industries, VIX " + VIX_HI, { k: "orange", size: 19, sub: "≈ " + fx2(IND_HI) + "% a day", s: 2, fx: "pop" });
    s += AR(690, 294, 664, yc(B_VIX[6]) - 52, { col: "orange", s: 2, d: 0.6 });
    return s;
  }
});

/* 12 · the Sharpe ratio */
scene({
  cont: true, id: "sharpe", act: 2, title: "The return per unit of risk rises too",
  steps: [
    "But higher returns alone don't show dealers pulling back. When the VIX is high, holding inventory is riskier, and even dealers whose willingness to bear risk hasn't changed would ask for more. Then the return per unit of risk, the Sharpe ratio, would stay the same.",
    "If instead dealers become less willing to bear risk, because funding gets tight or risk limits bind, they ask for more per unit of risk, and the Sharpe ratio rises. So write the expected return as volatility times the Sharpe ratio, and let both depend on the VIX.",
    "Estimate them in two steps. First, predict each day's volatility from the absolute size of its return, scaled up by about 1.25, because for a normal variable the average absolute value is about 0.8 of the standard deviation. Then divide each return by its predicted volatility, and regress that on the VIX.",
    "The Sharpe ratio rises with the VIX in all three versions: each VIX point adds about 0.13 to the annualized Sharpe ratio. Dealers asked for more per unit of risk, not just for more risk."
  ],
  svg() {
    let s = put(REV(), F_REV, REV_HEAD) + carry(dots(), F_DOTS, null, [70, 84, 250], { md: 0.1 });
    const pan = (x, title, sr2, st, k) => {
      let p = T(x + 220, 250, title, { size: 21, w: 750, a: "middle", s: st, x: 2 });
      p += L(x, 440, x + 440, 440, { col: "line2", sw: 2, s: st, x: 2 });
      [[80, 160, "volatility"], [100, sr2, "Sharpe ratio"]].forEach(([h1, h2, t], g) => {
        const gx = x + 30 + g * 220;
        p += B(gx, 440 - h1, 70, h1, "", { k: "tile", r: 4, s: st, d: 0.3 + g * 0.5, x: 2, fx: "grow-y" });
        p += B(gx + 84, 440 - h2, 70, h2, "", { k: g ? k : "orange", r: 4, s: st, d: 0.5 + g * 0.5, x: 2, fx: "grow-y" });
        p += T(gx + 35, 460, "calm", { size: 14, a: "middle", col: "ink3", s: st, x: 2 }) + T(gx + 119, 460, "turmoil", { size: 14, a: "middle", col: "ink3", s: st, x: 2 });
        p += T(gx + 77, 486, t, { size: 17, w: 700, a: "middle", col: "ink2", s: st, x: 2 });
      });
      return p;
    };
    s += pan(120, "(A) only the risk rises", 100, 0, "tile") + pan(640, "(B) the price of risk rises", 170, 1, "green");
    s += FX(780, 136, "E[L^{R} | VIX] = σ_{t} × θ_{t}", { f: "disp", size: 30, w: 700, a: "middle", s: 1, d: 1 });
    s += T(780, 170, "volatility × Sharpe ratio", { size: 17, a: "middle", col: "ink3", s: 1, d: 1.2 });
    s += B(120, 236, 470, 110, "1 · volatility", { k: "tile", size: 22, sub: ["regress " + fx2(KAPPA) + " × |return| on the VIX", "for a normal x: E|x| ≈ " + fx2(EABS) + " σ"], s: 2, fx: "pop" });
    s += B(630, 236, 470, 110, "2 · Sharpe ratio", { k: "tile", size: 22, sub: "regress return ÷ volatility on the VIX", s: 2, d: 0.7, fx: "pop" });
    [["trade", B_SR[0]], ["midquote", B_SR[1]], ["industry", B_SR[2]]].forEach(([t, v], i) => {
      const x = 170 + i * 150, h = v * 600;
      s += B(x, 510 - h, 90, h, "", { k: "green", r: 4, s: 3, d: 0.2 + i * 0.25, fx: "grow-y" });
      s += T(x + 45, 500 - h, "+" + fx2(v), { size: 18, w: 700, a: "middle", s: 3, d: 0.3 + i * 0.25 });
      s += T(x + 45, 532, t, { size: 15, a: "middle", col: "ink2", s: 3, d: 0.2 + i * 0.25 });
    });
    s += T(125, 384, "Sharpe ratio per VIX point", { size: 17, w: 700, col: "ink2", s: 3 });
    s += SR_B({ s: 3, d: 1, fx: "pop" });
    return s;
  }
});

/* 13 · Nagel's answer */
scene({
  cont: true, id: "nagel-answer", act: 2, title: "Liquidity evaporates when its suppliers pull back",
  steps: [
    "That is Nagel's answer. In 2007 to 2009, the expected return to supplying liquidity rose almost tenfold from its 2006 level, in step with the VIX. Liquidity evaporated partly because its suppliers withdrew: they asked a higher price for each unit of risk they carried.",
    "In our example, that's the crisis case: the dealer's capacity halves, and the same 10 million dollar sale moves the price 5 dollars instead of 3.",
    "Why would dealers withdraw? They fund their inventory with borrowed money, and when volatility jumps, lenders ask for more collateral and risk limits tighten. The paper points to exactly these funding and risk constraints. To see how they work, open the dealer's balance sheet."
  ],
  svg() {
    let s = carry(SR_B(), F_SRB, null, [60, 36, 300], { md: 0.1, g: { x: 2 } });
    s += T(990, 140, "expected reversal return", { size: 18, w: 700, a: "middle", col: "ink2", s: 0, d: 0.4, x: 2 });
    s += L(850, 470, 1130, 470, { col: "line2", sw: 2, s: 0, d: 0.4, x: 2 });
    s += B(870, 470 - 28, 100, 28, "", { k: "tile", r: 4, s: 0, d: 0.6, x: 2, fx: "grow-y" });
    s += B(1010, 470 - 28 * TENFOLD, 100, 28 * TENFOLD, "", { k: "orange", r: 4, s: 0, d: 1, x: 2, fx: "grow-y" });
    s += T(920, 496, "2006", { size: 16, a: "middle", col: "ink2", s: 0, d: 0.6, x: 2 }) + T(1060, 496, "2008", { size: 16, a: "middle", col: "ink2", s: 0, d: 1, x: 2 });
    s += T(1060, 175, "0", { f: "disp", size: 34, w: 800, a: "middle", col: "orange", s: 0, d: 1.6, x: 2, count: TENFOLD, fmt: "≈ {}×" });
    s += priceAxes({ s: 1, x: 2 }) + pricePath(P_SALE, { col: "line2", nolab: true, pre: { s: 1, x: 2 }, drop: { s: 1, x: 2 }, up: { s: 1, x: 2 } });
    s += pricePath(P_SALE2, { col: "red", pre: { s: 1, d: 0.3, x: 2 }, drop: { s: 1, d: 0.5, fx: "draw", x: 2 }, lab: { s: 1, d: 1.2, x: 2 }, up: { s: 1, d: 1.4, fx: "draw", x: 2 } });
    s += T(560, py(P_SALE) + 6, "normal: $" + P_SALE, { size: 16, col: "ink3", s: 1, d: 0.3, x: 2 });
    s += payBracket(P_SALE2, { s: 1, d: 2, x: 2 });
    s += SHEET1({ s: 2, d: 0.4, fx: "grow-y" });
    s += B(560, 250, 420, 140, ["funding and risk", "constraints"], { k: "amber", size: 24, sub: "lenders want more collateral", s: 2, d: 1.4, fx: "pop" });
    return s;
  }
});

/* 14 · the balance sheet */
scene({
  cont: true, id: "balance-sheet", act: 3, title: "Haircuts cap a dealer's leverage, and rise with volatility",
  steps: [
    "Here is the dealer's balance sheet. It holds 200 million dollars of assets with 10 million of its own capital, and borrows the rest, mostly through repo: loans secured by the assets themselves. Its leverage, assets over capital, is 20.",
    "A repo lender doesn't lend the full value of the collateral. It keeps a margin, called a haircut: here, 5%. So each dollar of capital can carry at most 20 dollars of assets: the haircut caps leverage. The 50% margin earlier was the rule for stock bought on credit; dealers' repo haircuts are usually far smaller.",
    "Now volatility jumps. Asset prices fall 2%, which takes 4 million off the dealer's capital, and lenders double the haircut to 10%. With 6 million of capital and leverage capped at 10, the dealer can hold only 60 million of assets. It must sell 136 million, into a falling market.",
    "At that moment, a spare dollar of capital would let the dealer keep 10 dollars of assets it is otherwise forced to dump. To this dealer, a dollar is worth more than a dollar."
  ],
  svg() {
    let s = SHEET1();
    s += T(250, 140, "leverage = " + BS_A + " ÷ " + BS_E + " = " + LEV, { f: "disp", size: 24, w: 750, a: "middle", s: 0, d: 0.6 });
    s += B(510, 160, 330, 84, "haircut " + r0(HC * 100) + "%", { k: "amber", size: 22, sub: "max leverage 1 ÷ " + r0(HC * 100) + "% = " + LEVMAX, s: 1, fx: "pop" });
    s += B(510, 270, 330, 96, "prices −" + r0(SHOCK * 100) + "%, haircut " + r0(HC2 * 100) + "%", { k: "red", size: 21, sub: ["capital $" + E2 + "m, max leverage " + LEVMAX2, "assets allowed: $" + A2 + "m"], s: 2, fx: "pop" });
    s += bsheet(880, A2, D2, E2, 1.5, { s: 2, d: 1.2, fx: "grow-y" }, { a: ["$" + A2 + "m"], d: [""], e: "$" + E2 + "m" });
    s += T(1010, 300, "must sell $" + SELL + "m", { f: "disp", size: 26, w: 750, a: "middle", col: "red", s: 2, d: 1.8 });
    s += T(1010, 340, "leverage ≤ " + LEVMAX2, { size: 18, w: 700, a: "middle", col: "ink2", s: 2, d: 2 });
    s += SPARE({ s: 3, fx: "pop" });
    return s;
  }
});

/* 15 · the stochastic discount factor */
scene({
  cont: true, id: "sdf", act: 3, title: "A price weighs each payoff by what a dollar is worth then",
  steps: [
    "That raises a bigger question. Dealers trade nearly every kind of asset. If their constraints set the price of immediacy, do they also set the average returns of everything they hold? The second paper, by Adrian, Etula and Muir, tests that, using one tool from asset pricing.",
    "The tool is the stochastic discount factor, M: what a dollar is worth, in each state of the world, to the investor who sets prices. Take two states. A normal quarter, with probability 0.8, where a dollar is worth 0.9. And a squeeze, with probability 0.2, where a dollar is worth 1.4. Those average to 1, so cash earns zero.",
    "An asset's price is its payoff in each state, weighted by M. Take a stock that loses 18% in the squeeze, when dealers are dumping it. For its weighted payoff to equal its price, it has to earn 7% in normal quarters. So on average it earns 2% a quarter more than cash: pay for losing when dollars are scarce.",
    "In general, with cash earning zero, the expected return is minus the covariance of M with the return, divided by the average of M. Assets that lose when M is high must pay a premium. Assets that pay off then, like insurance, can earn less."
  ],
  svg() {
    let s = carry(SPARE(), F_SPARE, null, [920, 112, 250], { md: 0.1 });
    s += B(120, 250, 220, 86, "dealers", { k: "core", size: 26, s: 0, d: 0.6, x: 1, fx: "pop" });
    ["stocks", "corporate bonds", "Treasuries", "…"].forEach((t, i) => {
      s += AR(342, 293, 520, 180 + i * 76, { s: 0, d: 0.9 + i * 0.12, x: 1 });
      s += B(526, 152 + i * 76, 220, 56, t, { k: "tile", size: 19, s: 0, d: 1 + i * 0.12, x: 1, fx: "pop" });
    });
    s += T(780, 300, "average returns?", { f: "disp", size: 28, w: 750, col: "orange-ink", s: 0, d: 1.8, x: 1 });
    s += T(120, 470, "Adrian, Etula & Muir (2014)", { f: "mono", size: 17, col: "ink3", s: 0, d: 2.2, x: 1 });
    const C1 = 520, C2 = 790;
    s += B(C1 - 120, 150, 240, 56, "normal quarter", { k: "tile", size: 20, s: 1, fx: "pop" }) + B(C2 - 120, 150, 240, 56, "squeeze", { k: "red", size: 20, s: 1, d: 0.2, fx: "pop" });
    [["probability", 252, fx1(PN), fx1(PS)], ["value of $1: M", 312, fx1(MN), fx1(MS)]].forEach(([t, y, a, b], i) => {
      s += T(110, y, t, { size: 19, w: 700, col: "ink2", s: 1, d: 0.5 + i * 0.8 });
      s += T(C1, y, a, { f: "disp", size: 26, w: 750, a: "middle", s: 1, d: 0.6 + i * 0.8 }) + T(C2, y, b, { f: "disp", size: 26, w: 750, a: "middle", col: i ? "red" : "ink", s: 1, d: 0.7 + i * 0.8 });
    });
    s += T(655, 358, "average M = " + fx1(PN) + " × " + fx1(MN) + " + " + fx1(PS) + " × " + fx1(MS) + " = " + fx1(EM) + ": cash earns 0", { size: 17, a: "middle", col: "ink3", s: 1, d: 2.2 });
    s += T(110, 412, "stock's return", { size: 19, w: 700, col: "ink2", s: 2 });
    s += T(C2, 412, "−" + r0(-RS) + "%", { f: "disp", size: 28, w: 800, a: "middle", col: "red", s: 2, d: 0.3 });
    s += T(C1, 412, "+" + r0(RN) + "%", { f: "disp", size: 28, w: 800, a: "middle", col: "green-ink", s: 2, d: 1.4 });
    s += T(655, 452, fx1(PN) + " × " + fx1(MN) + " × " + r0(RN) + "% + " + fx1(PS) + " × " + fx1(MS) + " × (−" + r0(-RS) + "%) = 0", { size: 18, a: "middle", col: "ink2", s: 2, d: 1 });
    s += T(655, 488, "average return: " + fx1(PN) + " × " + r0(RN) + "% + " + fx1(PS) + " × (−" + r0(-RS) + "%) = " + r0(ER) + "%", { size: 19, w: 700, a: "middle", col: "orange-ink", s: 2, d: 2 });
    s += SDF({ s: 3, fx: "rise" });
    return s;
  }
});

/* 16 · whose M */
scene({
  cont: true, id: "whose-m", act: 3, title: "Dealers' M is high when funding is tight",
  steps: [
    "But whose M? The textbook answer is a household's: the value of an extra dollar of consumption. That requires every household to trade in every market, at no cost, re-optimizing all the time. Real households don't, and the household version fits average returns poorly.",
    "Dealers come much closer to that ideal investor. They trade in nearly every asset class, at low cost, every day, with models they update continuously. So their M is a better candidate for the one that sets prices.",
    "And a dealer's M is high exactly when funding is tight, even if the dealer cares only about expected profit. That's the balance sheet we just saw: when the haircut binds, an extra dollar keeps assets the dealer would otherwise have to dump. This argument comes from a model by Brunnermeier and Pedersen."
  ],
  svg() {
    let s = carry(SDF(), F_SDF, null, [330, 30, 540], { md: 0.1 });
    s += B(110, 120, 460, 70, "households", { k: "card", size: 26, s: 0, d: 0.5, fx: "pop" });
    ["trade in every market", "no trading costs", "re-optimize all the time"].forEach((t, i) => {
      s += XX(140, 232 + i * 46, 16, "red", { s: 0, d: 0.9 + i * 0.3 }) + T(166, 238 + i * 46, t, { size: 20, s: 0, d: 0.9 + i * 0.3 });
    });
    s += T(340, 384, "fits average returns poorly", { size: 18, w: 700, a: "middle", col: "red", s: 0, d: 2 });
    s += B(640, 120, 460, 70, "dealers", { k: "core", size: 26, s: 1, fx: "pop" });
    ["nearly every asset class", "low cost, every day", "models updated continuously"].forEach((t, i) => {
      s += CK(670, 232 + i * 46, 18, "green", { s: 1, d: 0.5 + i * 0.3, fx: "draw" }) + T(696, 238 + i * 46, t, { size: 20, s: 1, d: 0.5 + i * 0.3 });
    });
    s += mBars({ s: 2, d: 0.4, fx: "grow-y" });
    s += T(740, 470, ["haircut binds:", "$1 keeps $" + LEVMAX2 + " of assets"], { size: 17, w: 700, a: "end", col: "orange-ink", lh: 1.25, s: 2, d: 1.4 });
    return s;
  }
});

/* 17 · leverage as the measure of M */
scene({
  cont: true, id: "leverage-sdf", act: 3, title: "Low dealer leverage marks a high value of a dollar",
  steps: [
    "A dealer's M can't be observed directly, but its trace can. When funding tightens, dealers are forced to cut leverage, as ours did, from 20 to 10. So low leverage marks a high M.",
    "The paper assumes the simplest such link: M equals a minus b times the log of leverage. Our two states fit it, with leverage 20 where M is 0.9, and leverage 10 where M is 1.4.",
    "Put that into the pricing rule. The constant a drops out of the covariance, and the two minus signs cancel. The expected return becomes λ times the covariance of the return with log leverage, where λ is b over the average of M, so λ is positive. For our stock, this gives back the same 2%.",
    "So the prediction: assets that do badly when dealers delever are risky, and must pay more on average; the price of leverage risk, λ, is positive. And since today's leverage is already known, covarying with next quarter's leverage is the same as covarying with its change. So the factor to test is the change in log leverage."
  ],
  svg() {
    let s = put(SDF(), F_SDF, [330, 30, 540]) + carry(mBars(), F_MB, null, [990, 96, 170], { md: 0.1 });
    s += L(140, 470, 600, 470, { col: "line2", sw: 2, s: 0, d: 0.3 }) + L(140, 470, 140, 140, { col: "line2", sw: 2, s: 0, d: 0.3 });
    [5, 10, 20, 40].forEach(v => { s += T(xl(v), 494, v + "×", { size: 15, a: "middle", col: "ink3", s: 0, d: 0.3 }); });
    s += T(370, 522, "dealer leverage (log scale)", { size: 16, a: "middle", col: "ink3", s: 0, d: 0.3 });
    [0.5, 1.0, 1.5].forEach(v => { s += T(130, ym(v) + 5, fx1(v), { size: 14, a: "end", col: "ink3", s: 0, d: 0.3 }); });
    s += T(150, 150, "M", { f: "disp", size: 22, w: 750, s: 0, d: 0.3 });
    s += circ(xl(LEV), ym(MN), 10, { col: "ink", s: 0, d: 0.7, fx: "pop" }) + T(xl(LEV) + 16, ym(MN) + 26, "normal: " + LEV + "×, M " + fx1(MN), { size: 16, w: 700, s: 0, d: 0.8 });
    s += circ(xl(LEVMAX2), ym(MS), 10, { col: "red", s: 0, d: 1.4, fx: "pop" }) + T(xl(LEVMAX2) + 16, ym(MS) - 14, "squeeze: " + LEVMAX2 + "×, M " + fx1(MS), { size: 16, w: 700, col: "red", s: 0, d: 1.5 });
    s += ARC([xl(LEV) - 8, ym(MN) - 16, xl(LEV) - 40, ym(MN) - 90, xl(LEVMAX2) + 50, ym(MS) + 40, xl(LEVMAX2) + 12, ym(MS) + 12], { col: "red", sw: 2, s: 0, d: 1.1 });
    const L0 = 6, L1 = 40;
    s += L(xl(L0), ym(Am - Bm * Math.log(L0)), xl(L1), ym(Am - Bm * Math.log(L1)), { col: "orange", sw: 3, s: 1, fx: "draw", dur: 1.2 });
    s += FX(170, 124, "M = a − b · ln(leverage)", { f: "disp", size: 26, w: 750, col: "orange-ink", s: 1, d: 0.6 });
    s += FX(660, 240, "E[R] = −Cov(a − b · ln Lev, R) ÷ E[M]", { size: 21, s: 2 });
    s += FX(700, 284, "= (b ÷ E[M]) · Cov(ln Lev, R)", { size: 21, s: 2, d: 0.8 });
    s += FX(700, 328, "= λ · Cov(ln Lev, R),   λ = b ÷ E[M] > 0", { size: 21, w: 700, s: 2, d: 1.6 });
    s += T(660, 376, "our stock: λ · Cov = " + r0(ER_CHECK) + "%, as before", { size: 18, w: 700, col: "orange-ink", s: 2, d: 2.4 });
    s += LAMBOX({ s: 3, fx: "pop" });
    return s;
  }
});

/* 18 · procyclical leverage */
scene({
  cont: true, id: "procyclical", act: 3, title: "Dealer leverage rises in booms and falls in busts",
  steps: [
    "That prediction rests on one fact: dealers' leverage has to fall in bad times. That's not how leverage usually behaves. When a household's assets lose value, its debt stays the same, its equity shrinks, and its leverage rises.",
    "Dealers manage their balance sheets actively. Their leverage is capped by haircuts and risk limits that loosen when markets are calm and tighten when volatility jumps. So when asset values rise, dealers borrow and buy more, and their leverage rises; in a bust, they sell. Across quarters, dealers' leverage grows when their assets grow: it is procyclical.",
    "That makes the sign of λ a test between theories. If dealers are limited by funding, as in Brunnermeier and Pedersen, leverage is procyclical and λ is positive. If they are limited by their equity capital, as in He and Krishnamurthy, bad times bring high leverage, and λ would be negative."
  ],
  svg() {
    let s = carry(LAMBOX(), F_LAMBOX, null, [380, 26, 440], { md: 0.1 });
    s += G(panel(140, 186, 380, 220, "households") + scatter(330, 296, 380, 220, -1.0, 7, 46), { s: 0, d: 0.5, fx: "pop" });
    s += T(330, 428, "assets ↓ ⇒ leverage ↑", { size: 17, w: 700, a: "middle", col: "ink2", s: 0, d: 1.2 });
    s += G(panel(680, 186, 380, 220, "broker-dealers") + scatter(870, 296, 380, 220, 0.85, 11, 46, { col: "blue" }), { s: 1, fx: "pop" });
    s += T(870, 428, "assets ↑ ⇒ leverage ↑: procyclical", { size: 17, w: 700, a: "middle", col: "blue-ink", s: 1, d: 0.8 });
    s += T(600, 450, "schematic, after Adrian, Etula & Muir (2014), Fig. 3", { size: 13, a: "middle", col: "ink3", s: 0, d: 0.6 });
    s += G(theoryTable(), { s: 2, fx: "rise" });
    return s;
  }
});

/* 19 · measuring leverage */
scene({
  cont: true, id: "measure", act: 4, title: "The factor is the surprise in broker-dealer leverage",
  steps: [
    "To test it, the paper measures the leverage of the whole US broker-dealer sector from the Federal Reserve's Flow of Funds, every quarter from 1968 to 2009. It starts in 1968 because before then the sector's equity was tiny or even negative, which makes leverage meaningless. At the end of 2010, for example, the sector held 2,075 billion dollars of financial assets against 1,973 billion of liabilities: 102 billion of equity, and leverage of about 20.",
    "Leverage moves slowly, so its level mostly reflects the past. What should be priced is the surprise: the factor is the quarterly change in log leverage, with seasonal effects removed using only data available at the time.",
    "The factor behaves like bad news for dealers. It falls when their assets shrink, with a correlation of 0.73. It falls when market volatility rises, a correlation of minus 0.37, and when credit spreads widen, minus 0.16. And it rises with financial stocks, 0.18."
  ],
  svg() {
    let s = carry(theoryTable(), F_TABLE, null, [220, 24, 760], { md: 0.1 });
    const k = 330 / FF_A;
    s += T(250, 124, "US broker-dealers, end of 2010", { size: 17, w: 700, a: "middle", col: "ink2", s: 0, d: 0.4 });
    s += bsheet(120, FF_A, FF_L, FF_E, k, { s: 0, d: 0.6, fx: "grow-y" }, { a: ["assets", "$" + th(FF_A) + "bn"], d: ["liabilities", "$" + th(FF_L) + "bn"], e: "equity $" + FF_E + "bn" });
    s += T(250, 508, "leverage = " + th(FF_A) + " ÷ " + FF_E + " ≈ " + r0(FF_LEV), { f: "disp", size: 22, w: 750, a: "middle", s: 0, d: 1.6 });
    s += T(120, 540, "Flow of Funds, via Adrian, Etula & Muir (2014), Table I", { size: 13, col: "ink3", s: 0, d: 1.6 });
    s += LEVF({ s: 1, fx: "rise" });
    const names = ["dealer asset growth", "market volatility", "credit spread (Baa − Aaa)", "financial stocks' return"];
    s += L(900, 260, 900, 500, { col: "line2", sw: 2, s: 2 });
    CORR.forEach((c, i) => {
      const y = 280 + i * 56, w = Math.abs(c) * 250;
      s += T(560, y + 22, names[i], { size: 17, s: 2, d: 0.2 + i * 0.3 });
      s += B(c > 0 ? 900 : 900 - w, y, w, 32, "", { k: c > 0 ? "blue" : "red", r: 4, s: 2, d: 0.3 + i * 0.3, fx: "grow-x", st: c > 0 ? "" : "transform-origin:100% 50%" });
      s += T(c > 0 ? 908 + w : 892 - w, y + 23, (c > 0 ? "+" : "−") + fx2(Math.abs(c)), { size: 17, w: 700, a: c > 0 ? "start" : "end", s: 2, d: 0.5 + i * 0.3 });
    });
    s += T(900, 254, "correlation with the factor", { size: 15, a: "middle", col: "ink3", s: 2 });
    return s;
  }
});

/* 20 · the factor over four decades */
scene({
  cont: true, id: "history", act: 4, title: "Dealer leverage plunges in every crisis",
  steps: [
    "The correlations say the factor falls in bad times. Its history shows when. The factor plunges in the oil crisis of the mid-1970s, in the 1987 crash, and after Lehman's failure in 2008. Each time, dealers were forced to shrink their balance sheets.",
    "That is the margin spiral our dealer went through. Losses and higher haircuts force sales. Sales push prices down. Lower prices bring more losses and still higher haircuts, and the dealers sell again.",
    "Not every plunge lines up with a crisis. The paper flags large drops it can't explain, like one at the end of 1994. The factor is a noisy measure of what it's meant to capture, and that will matter for the size of its price of risk."
  ],
  svg() {
    let s = carry(LEVF(), F_LEVF, null, [60, 26, 380], { md: 0.1 });
    s += T(110, 156, "the leverage factor, standardized, 1968–2009", { size: 17, w: 700, col: "ink2", s: 0, d: 0.3 });
    s += G(history(), { s: 0, d: 0.4, fx: "rise" });
    s += T(HX(PLUNGE[0][0]) + 10, HY(PLUNGE[0][1]) + 6, "oil crisis", { size: 16, w: 700, col: "red", s: 0, d: 1.0 });
    s += T(HX(PLUNGE[1][0]) - 10, HY(PLUNGE[1][1]) + 6, "1987 crash", { size: 16, w: 700, a: "end", col: "red", s: 0, d: 1.4 });
    s += T(HX(PLUNGE[3][0]) - 10, HY(PLUNGE[3][1]) + 6, "after Lehman, 2008", { size: 16, w: 700, a: "end", col: "red", s: 0, d: 1.8 });
    s += T(430, 546, "schematic, after Adrian, Etula & Muir (2014), Fig. 2", { size: 13, a: "middle", col: "ink3", s: 0, d: 0.6 });
    s += T(980, 146, "the margin spiral", { size: 19, w: 700, a: "middle", s: 1 });
    [["losses, higher haircuts", "red"], ["forced sales", "amber"], ["prices fall", "red"]].forEach(([t, k], i) => {
      s += B(830, 168 + i * 118, 300, 62, t, { k, size: 20, s: 1, d: 0.3 + i * 0.6, fx: "pop" });
      if (i < 2) s += AR(980, 232 + i * 118, 980, 284 + i * 118, { s: 1, d: 0.6 + i * 0.6 });
    });
    s += ARC([828, 435, 782, 400, 782, 236, 826, 200], { col: "red", sw: 2.5, s: 1, d: 2 });
    s += ring(HX(PLUNGE[2][0]), HY(PLUNGE[2][1]), 13, { col: "ink2", s: 2, fx: "draw" });
    s += T(HX(PLUNGE[2][0]) - 18, HY(PLUNGE[2][1]) + 6, "1994: no crisis?", { size: 16, w: 700, a: "end", col: "ink2", s: 2, d: 0.3 });
    s += B(800, 486, 360, 66, "the factor is noisy", { k: "tile", size: 20, sub: "this will matter for the price of risk", s: 2, d: 0.8, fx: "pop" });
    return s;
  }
});

/* 21 · from the SDF to betas */
scene({
  cont: true, id: "beta", act: 4, title: "The test prices each unit of exposure: λ times β",
  steps: [
    "To test the theory, it has to become a regression. The paper writes M as one minus b times the leverage factor, f, measured as a surprise that averages zero. In our two states, a b of 0.72 gives back M of 0.9 and 1.4.",
    "Now take an excess return: buy the asset with borrowed cash. That costs nothing today, so its payoffs, weighted by M, must average zero, as our stock's did. Multiply out, and the expected excess return is b times the covariance of the return with the factor.",
    "Write that covariance as β times the factor's variance. β is the slope of the asset's return on the factor: its exposure to deleveraging. Then the expected return is λ times β, where λ, b times the factor's variance, is the premium for one unit of β. It's the earlier λ, scaled by that variance, so it keeps its sign.",
    "Our stock: when leverage halves, log leverage falls 0.69, and the stock's return falls 25 points, from 7% to minus 18%. So its β is about 0.36. Here λ is 5.5% a quarter, and 0.36 times 5.5% gives back the 2% premium. This λ, the premium per unit of β, is what the test estimates."
  ],
  svg() {
    let s = put(LEVF(), F_LEVF, [60, 26, 380]);
    s += FX(100, 160, "M = 1 − b · f", { f: "disp", size: 32, w: 750, s: 0 });
    s += T(100, 194, "f: the leverage factor, a surprise with mean 0", { size: 17, col: "ink3", s: 0, d: 0.3 });
    const CN = 900, CS = 1060, row = (t, y, a, b, o) => T(660, y, t, { size: 18, w: 700, col: "ink2", ...o }) +
      T(CN, y, a, { f: "disp", size: 22, w: 750, a: "middle", ...o }) + T(CS, y, b, { f: "disp", size: 22, w: 750, a: "middle", col: "red", ...o });
    s += T(CN, 140, "normal", { size: 18, w: 700, a: "middle", s: 0, d: 0.6 }) + T(CS, 140, "squeeze", { size: 18, w: 700, a: "middle", col: "red", s: 0, d: 0.6 });
    s += row("leverage", 180, LEV + "×", LEVMAX2 + "×", { s: 0, d: 0.8 });
    s += row("f", 218, "+" + fx2(FS[0] - EF), "−" + fx2(EF - FS[1]), { s: 0, d: 1.2 });
    s += row("M = 1 − " + fx2(Bm) + " f", 256, fx1(MCHK[0]), fx1(MCHK[1]), { s: 0, d: 1.8 });
    s += T(100, 262, "an excess return costs nothing today:", { size: 18, w: 700, col: "ink2", s: 1 });
    s += FX(100, 300, "0 = E[M · R^{e}] = E[R^{e}] − b · E[f · R^{e}]", { size: 22, s: 1, d: 0.5 });
    s += FX(100, 342, "⇒  E[R^{e}] = b · Cov(f, R^{e})", { size: 24, w: 700, s: 1, d: 1.3 });
    s += row("stock's return", 294, "+" + r0(RN) + "%", "−" + r0(-RS) + "%", { s: 1, d: 0.3 });
    s += T(860, 334, fx1(PN) + " × " + fx1(MN) + " × " + r0(RN) + "% + " + fx1(PS) + " × " + fx1(MS) + " × (−" + r0(-RS) + "%) = 0", { size: 16, a: "middle", col: "ink2", s: 1, d: 0.9 });
    s += FX(100, 400, "Cov(f, R^{e}) = β · Var(f)", { size: 22, s: 2 });
    s += T(100, 436, "β: the slope of the return on f, its exposure", { size: 17, col: "ink2", s: 2, d: 0.5 });
    s += T(100, 462, "λ = b · Var(f): the premium per unit of β", { size: 17, col: "orange-ink", s: 2, d: 1 });
    s += BETAF({ s: 2, d: 1.5, fx: "pop" });
    s += T(660, 384, "β = " + fx2(SWING / 100) + " ÷ " + fx2(LN2) + " ≈ " + fx2(BETA), { f: "disp", size: 22, w: 750, s: 3, d: 0.2 });
    s += T(660, 418, "λ = " + fx2(Bm) + " × " + fx3(VARF) + " ≈ " + fx1(LAMB) + "% a quarter", { f: "disp", size: 22, w: 750, s: 3, d: 1.2 });
    s += T(660, 454, "λ · β = " + fx2(BETA) + " × " + fx1(LAMB) + "% ≈ " + r0(ER_BETA) + "%", { f: "disp", size: 22, w: 800, col: "orange-ink", s: 3, d: 2.2 });
    return s;
  }
});

/* 20 · the two-pass test */
scene({
  cont: true, id: "two-pass", act: 4, title: "Two passes: each portfolio's beta, then the price of risk",
  steps: [
    "Does exposure to this factor explain average returns? Take 41 portfolios: 25 sorted on size and book-to-market, 10 on past returns, called momentum, and 6 Treasury bonds sorted by maturity. First pass: for each portfolio, regress its quarterly returns on the factor. The slope is its β, how much it loses when dealers delever.",
    "Second pass: across the 41 portfolios, regress average returns on their betas. The slope is λ, the price of leverage risk. The intercept should be near zero, since a portfolio with no exposure should earn no premium. What each portfolio earns beyond the line is its pricing error.",
    "Why not just the classic 25 size and value portfolios? Their returns move with about 3 common factors, so almost any variable correlated with those can fit them. Adding momentum and bonds, using a single factor, and letting theory fix the sign make the test much harder to pass by luck."
  ],
  svg() {
    let s = carry(BETAF(), F_BETAF, null, [60, 26, 380], { md: 0.1 });
    [["25 size × book-to-market", 470], ["10 momentum", 760], ["6 Treasuries", 960]].forEach(([t, x], i) => {
      s += B(x, 34, [270, 180, 180][i], 50, t, { k: "tile", size: 17, s: 0, d: 0.4 + i * 0.25, fx: "pop" });
    });
    const r = rnd(5), X0 = 110, Y0 = 300, w = 400;
    s += G(L(X0, Y0, X0 + w, Y0, { col: "line2", sw: 2 }) + L(X0 + w / 2, 160, X0 + w / 2, 440, { col: "line2", sw: 2 }) +
      T(X0 + w, Y0 + 22, "leverage factor →", { size: 15, a: "end", col: "ink3" }) + T(X0 + w / 2 + 8, 172, "portfolio return", { size: 15, col: "ink3" }) +
      T(X0 + w / 2, 140, "1st pass · over time, one portfolio", { size: 18, w: 700, a: "middle" }), { s: 0, d: 1.2 });
    let pts = "";
    for (let i = 0; i < 26; i++) { const x = (r() + r() + r() - 1.5) * 1.3, y = 0.6 * x + (r() + r() - 1) * 0.7; pts += circ(X0 + w / 2 + x * 90, Y0 - y * 90, 5, { col: "ink2", st: "fill-opacity:.6" }); }
    s += G(pts, { s: 0, d: 1.4 });
    s += L(X0 + 30, Y0 + 0.6 * 170 * 90 / 90, X0 + w - 30, Y0 - 0.6 * 170 * 90 / 90, { col: "blue", sw: 3, s: 0, d: 2, fx: "draw" });
    s += T(X0 + w - 20, 200, "slope = β", { size: 18, w: 700, a: "end", col: "blue-ink", s: 0, d: 2.4 });
    s += G(pass2(), { s: 1, fx: "pop" });
    [["25 portfolios ≈ 3 factors", "easy to fit"], ["+ momentum, + bonds", "harder to fit"], ["one factor, sign set by theory", "less room for luck"]].forEach(([t, sub], i) => {
      s += B(80 + i * 360, 474, 340, 72, t, { k: i ? "green" : "red", size: 18, sub, s: 2, d: i * 0.5, fx: "pop" });
    });
    return s;
  }
});

/* 21 · the fit */
scene({
  cont: true, id: "result", act: 4, title: "One leverage factor prices 41 portfolios about as well as five",
  steps: [
    "Here are the second-pass fits. The CAPM, with the market as its only factor, explains 10% of the differences in average returns across these portfolios. The Fama–French three factors, which add a small-minus-big and a value-minus-growth portfolio, explain 16%. Both leave intercepts above 3% a year.",
    "The leverage factor alone explains 77%, with an intercept of 0.12%, about zero. A five-factor benchmark, which adds momentum and the level of the yield curve to those three, reaches 81% with four more factors. Adding the market return to leverage adds nothing.",
    "Plotted, realized against predicted average returns line up along the diagonal, including momentum and bonds, where three factors miss badly. Two portfolios stand out: past winners, and the smallest growth stocks, which every model struggles with."
  ],
  svg() {
    let s = carry(pass2(), F_PASS2, null, [940, 24, 220], { md: 0.1, g: { x: 2 } });
    s += T(100, 140, "share of average-return differences explained (adj. R²)", { size: 17, w: 700, col: "ink2", s: 0, d: 0.3 });
    s += L(100, 450, 740, 450, { col: "line2", sw: 2, s: 0, d: 0.3 });
    FITS.forEach(([t, r2, a0], i) => {
      const x = 150 + i * 125, h = r2 * 290, st = i < 2 ? 0 : 1, o = { s: st, d: (st ? 0.3 : 0.5) + (i % 3) * 0.4 };
      s += B(x - 42, 450 - h, 84, h, "", { k: i === 3 ? "orange" : "tile", r: 4, ...o, fx: "grow-y" });
      s += T(x, 440 - h, fx2(r2), { size: 19, w: 700, a: "middle", ...o });
      s += T(x, 472, t, { size: 15, w: 700, a: "middle", col: i === 3 ? "orange-ink" : "ink2", ...o });
      s += T(x, 496, "intercept " + fx2(a0) + "%", { size: 13, a: "middle", col: Math.abs(a0) > 3 ? "red" : "ink3", ...o });
    });
    s += realized(true);
    return s;
  }
});

/* 24 · the misses, group by group */
scene({
  cont: true, id: "scorecard", act: 4, title: "The leverage factor misses by the least",
  steps: [
    "R-squared sums up the fit in one number. The paper also asks how far off each model is: the mean absolute pricing error, the average distance between a portfolio's actual return and the model's prediction. For scale, the returns to be explained average 6.45% a year.",
    "Momentum and bonds separate the models. On momentum portfolios, the three factors miss by 3.75% a year on average, the leverage factor by 1.79%. On bonds, 1.59% against 0.37%. Counting the intercept, which every portfolio misses by, the leverage factor's total of 1.31% is the lowest of the six models, below the five-factor model's 1.66%.",
    "A second test adds up the squared misses, weighting each by how precisely it's measured, to ask whether all 41 are zero. Lower is better: leverage scores 67.9, against 110.2 for five factors and 167.5 for three. And its price of risk is significant, with a t-statistic of 3.12, after Shanken's correction for betas that are estimated, not known.",
    "Still, that test rejects every model, leverage included. The misses concentrate in the two portfolios that stood out: past winners and small growth stocks. Drop either one, and the leverage model's p-value rises to 27% or 18%, so it is no longer rejected; the five-factor model's stays at zero."
  ],
  svg() {
    let s = carry(realized(false), F_RS, null, [990, 24, 170], { md: 0.1 });
    const CX = j => 395 + j * 95, lev = j => j === 4;
    s += B(CX(4) - 47, 124, 94, 296, "", { k: "orange", r: 10, st: "fill-opacity:.35", s: 1, d: 0.2, fx: "pop" });
    s += T(90, 104, "average excess return to explain: " + fx2(AVG_ER) + "% a year", { size: 17, w: 700, col: "ink2", s: 0, d: 0.3 });
    MODELS.forEach((m, j) => { s += T(CX(j), 150, m, { size: 15, w: 700, a: "middle", col: lev(j) ? "orange-ink" : "ink2", s: 0, d: 0.5 }); });
    s += T(90, 150, "mean absolute error", { size: 15, col: "ink3", s: 0, d: 0.5 });
    [["size–value", 196, 0], ["momentum", 240, 1], ["bonds", 284, 1]].forEach(([t, y, st], g) => {
      s += T(90, y, t, { size: 18, w: 700, s: st, d: 0.6 + g * 0.5 });
      MAPE[g].forEach((v, j) => { s += T(CX(j), y, fx2(v), { size: 18, w: lev(j) ? 750 : 400, a: "middle", col: g && j === 1 ? "red" : lev(j) ? "orange-ink" : "ink", s: st, d: 0.7 + g * 0.5 }); });
    });
    s += L(90, 310, 920, 310, { col: "line2", sw: 1.5, s: 1, d: 1.6 });
    s += T(90, 344, "total, with intercept", { size: 18, w: 700, s: 1, d: 1.8 });
    MAPE_TOT.forEach((v, j) => { s += T(CX(j), 344, fx2(v), { size: 18, w: 750, a: "middle", col: lev(j) ? "orange-ink" : "ink", s: 1, d: 1.9 }); });
    s += T(90, 396, "χ² of the misses", { size: 18, w: 700, s: 2 });
    CHI2.forEach((v, j) => { s += T(CX(j), 396, fx1(v), { size: 18, w: lev(j) ? 750 : 400, a: "middle", col: lev(j) ? "orange-ink" : "ink", s: 2, d: 0.4 }); });
    s += T(90, 432, "λ: Shanken t = " + fx2(T_LAM) + ", significant", { size: 17, w: 700, col: "orange-ink", s: 2, d: 1.6 });
    s += B(960, 250, 210, 100, "MAPE", { k: "tile", size: 20, sub: ["average of", "|actual − predicted|"], s: 0, d: 1.2, fx: "pop" });
    s += B(960, 380, 210, 100, "χ²", { k: "tile", size: 20, sub: ["squared misses,", "weighted by precision"], s: 2, d: 1, fx: "pop" });
    s += T(90, 478, "χ² p-value, %", { size: 16, w: 700, col: "ink2", s: 3 });
    ["all 41", "drop S1B1", "drop Mom 10", "drop both"].forEach((t, k) => { s += T(400 + k * 140, 478, t, { size: 15, w: 700, a: "middle", col: "ink3", s: 3 }); });
    [["5 factors", 0], ["leverage", 1]].forEach(([t, r], i) => {
      s += T(90, 510 + i * 32, t, { size: 17, w: 700, col: r ? "orange-ink" : "ink", s: 3, d: 0.4 + i * 0.4 });
      PDROP[r].forEach((v, k) => { s += T(400 + k * 140, 510 + i * 32, fx1(v), { size: 17, w: 700, a: "middle", col: v >= 5 ? "green-ink" : "red", s: 3, d: 0.5 + i * 0.4 + k * 0.3 }); });
    });
    s += T(990, 528, "below 5%: rejected", { size: 15, col: "ink3", s: 3, d: 0.4 });
    return s;
  }
});

/* 22 · the size of λ */
scene({
  cont: true, id: "lambda", act: 4, title: "The 62% price of risk is inflated by noise",
  steps: [
    "The price of leverage risk itself, the slope of the second pass, comes out at 62% a year, and it's similar on each group of assets: 56% on size and value, 70% on size and momentum, 53% on Treasuries. A 62% risk premium looks absurd, until you remember that the factor is not a traded return, and it's noisy.",
    "Think of the factor as a true signal plus noise that's unrelated to any return. The noise doesn't change covariances, so the fit stays the same. But it inflates the factor's variance, so every beta shrinks, and λ, the return per unit of beta, grows by the same ratio: about 6.",
    "Undo that, and a portfolio that tracks the signal would earn about 10% a year, in line with familiar factors. The same noise explains why each portfolio's fit on the factor over time is weak, even though the betas line up with average returns."
  ],
  svg() {
    let s = put(realized(false), F_RS, [990, 24, 170]);
    s += T(100, 140, "price of leverage risk λ, % a year", { size: 17, w: 700, col: "ink2", s: 0, d: 0.3 });
    s += L(100, 450, 640, 450, { col: "line2", sw: 2, s: 0, d: 0.3 });
    [["all 41", LAMS[0]], ["size–value", LAMS[1]], ["size–momentum", LAMS[2]], ["Treasuries", LAMS[3]]].forEach(([t, v], i) => {
      const x = 160 + i * 130, h = v * 4;
      s += B(x - 45, 450 - h, 90, h, "", { k: i ? "tile" : "orange", r: 4, s: 0, d: 0.5 + i * 0.4, fx: "grow-y" });
      s += T(x, 440 - h, r0(v) + "%", { size: 19, w: 700, a: "middle", s: 0, d: 0.6 + i * 0.4 });
      s += T(x, 474, t, { size: 15, a: "middle", col: "ink2", s: 0, d: 0.5 + i * 0.4 });
    });
    s += B(720, 236, 420, 64, "factor = signal + noise", { k: "tile", size: 23, s: 1, fx: "pop" });
    s += T(740, 336, "covariances with returns: unchanged", { size: 18, s: 1, d: 0.8 });
    s += FX(740, 376, "Var(factor) ≈ " + NOISE + " × Var(signal)", { size: 20, w: 700, s: 1, d: 1.4 });
    s += FX(740, 420, "β ÷ " + NOISE + "   ⇒   λ × " + NOISE, { f: "disp", size: 26, w: 750, col: "orange-ink", s: 1, d: 2 });
    s += LAMTR({ s: 2, fx: "pop" });
    return s;
  }
});

/* 26 · Adrian, Etula and Muir's answer */
scene({
  cont: true, id: "aem-answer", act: 4, title: "One leverage factor prices stocks and bonds",
  steps: [
    "That is Adrian, Etula and Muir's answer. Dealers' leverage measures what a dollar is worth to them. When funding tightens, dealers are forced to delever, and that is exactly when a dollar is worth most to them.",
    "As a single factor, dealer leverage beats the Fama–French factors on size and value portfolios, explaining 74% against 68%, and beats the level of the yield curve on Treasuries, 85% against 78%. On size and momentum it explains less than four factors do, 51% against 84%, but it is not rejected, and the four-factor model is. On all 41 together, it matches models with four or five factors, with a price of risk that is significant and about the same on every group.",
    "So the evidence favors theories in which dealers' leverage moves with their funding constraints. And it gives average returns an economic explanation: an asset pays more on average when it loses value just as dealers are forced to sell."
  ],
  svg() {
    let s = carry(LAMTR(), F_LAMTR, null, [960, 24, 200], { md: 0.1 });
    [["funding tightens", "red"], ["dealers are forced to delever", "amber"], ["a dollar is worth most to them", "orange"]].forEach(([t, k], i) => {
      s += B(70 + i * 370, 100, 320, 70, t, { k, size: 19, s: 0, d: 0.4 + i * 0.6, fx: "pop" });
      if (i < 2) s += AR(394 + i * 370, 135, 436 + i * 370, 135, { s: 0, d: 0.8 + i * 0.6 });
    });
    s += T(600, 206, "low leverage ⇔ high M: leverage measures dealers' M", { size: 18, w: 700, a: "middle", col: "ink2", s: 0, d: 2 });
    s += T(100, 250, "adj. R² by group: leverage alone (blue) vs. the benchmark (grey)", { size: 16, w: 700, col: "ink2", s: 1 });
    s += L(100, 500, 700, 500, { col: "line2", sw: 2, s: 1 });
    BYSET.forEach(([g, bench, rb, rl], i) => {
      const x = 200 + i * 200, o = { s: 1, d: 0.3 + i * 0.8 };
      [[rb, "tile", x - 66], [rl, "blue", x + 6]].forEach(([v, k, bx], j) => {
        s += B(bx, 500 - v * 260, 60, v * 260, "", { k, r: 4, ...o, d: o.d + j * 0.2, fx: "grow-y" });
        s += T(bx + 30, 490 - v * 260, fx2(v), { size: 17, w: 700, a: "middle", col: j ? "blue-ink" : "ink2", ...o, d: o.d + j * 0.2 });
      });
      s += T(x, 524, g, { size: 16, w: 700, a: "middle", ...o }) + T(x, 545, "vs. " + bench, { size: 13, a: "middle", col: "ink3", ...o });
    });
    s += B(760, 250, 400, 120, "all 41: as good as 4–5 factors", { k: "blue", size: 20, sub: ["adj. R² " + fx2(FITS[3][1]) + " vs. " + fx2(FITS[2][1]) + " for five factors", "λ significant, similar on every group"], s: 1, d: 2.8, fx: "pop" });
    s += B(760, 400, 400, 130, "funding-constraint theories fit", { k: "orange", size: 20, sub: ["average returns: pay for losing", "just as dealers must sell"], s: 2, fx: "pop" });
    return s;
  }
});

/* 23 · the answer */
scene({
  id: "takeaways", act: 5, title: "Short of capital, dealers raise the price of immediacy and of leverage risk",
  steps: [
    "Back to the question: when dealers run short of capital, what happens to prices? Over days, trading right now costs more. Dealers ask more per unit of risk to carry inventory, so the return to supplying liquidity, and its Sharpe ratio, rise with the VIX.",
    "Over decades, assets that lose when dealers delever pay a premium on average: shocks to dealer leverage price size, value, momentum and Treasury portfolios with a single factor. That result is still debated: a later study that measures dealers' capital at market values instead of book values finds the opposite sign.",
    "Both come from one mechanism: tight funding forces dealers to shrink their balance sheets. And both papers measure what no one can see through the trace it leaves: dealers' inventories through yesterday's returns, and the value of a dollar to dealers through their leverage."
  ],
  svg() {
    let s = "";
    [
      ["Short of capital, dealers charge more for immediacy.", "Reversal returns and their Sharpe ratios rise with the VIX.", "orange"],
      ["Assets that lose when dealers delever pay a premium.", "One leverage factor prices stocks and bonds; its sign is debated.", "blue"],
      ["One mechanism: tight funding shrinks balance sheets.", "Seen through traces: yesterday's returns, dealer leverage.", "amber"]
    ].forEach(([t, sub, col], i) => {
      const y = 70 + i * 160;
      s += G(B(80, y, 1040, 135, "", { k: "card", r: 16 }) + circ(130, y + 67, 24, { col }), { s: i, fx: "rise" });
      s += T(190, y + 60, t, { f: "disp", size: 28, w: 750, s: i, d: 0.15, fx: "rise" });
      s += T(190, y + 98, sub, { size: 20, col: "ink2", s: i, d: 0.3 });
    });
    return s;
  }
});

/* ---------- the narration's numbers must match the computed ones ---------- */
const SAYS = {
  immediacy: [[SALE], [P0, P_SALE, P_NEXT], [D_INV, 2007, 2009]],
  "two-causes": [[D_ALL, D_INFO], [SALE, D_INV], []],
  dealer: [[], [SALE], [], []],
  impact: [[], [], [], [cents(PHI), cents(IG), SALE, D_INFO, D_INV]],
  rebound: [[D_INFO, D_INFO], [D_INV, D_INV], []],
  "per-dollar": [[r0(MARGIN * 100), SALE, r0(GAIN), r0(ROC)], [fx1(SQ2PI)], [], [cents(IG2), D_ALL2, D_INV2, r0(ROC2)]],
  proxy: [[], [], []],
  average: [[1998, 2010, fx2(N_MEAN[0]), fx2(N_SHARPE[0]), fx2(N_SHARPE[3])], [fx2(N_WORST[0]), r0(-N_WORST[3])], [fx2(N_MEAN[1])]],
  vix: [[1998, 2000, 2001, 2008, 1998, 2007, "0.2"], [500, 30, 2007], []],
  predict: [[5], [2001], [250, r0(SQ250), fx2(B_VIX[0]), r0(SQ250), fx2(B_VIX[0]), fx2(N_MEAN[0])]],
  robust: [[], [r0(R2D * 100), r0(R2M * 100)], [fx2(IND_HI), VIX_HI]],
  sharpe: [[], [], [fx2(KAPPA), fx1(EABS)], [fx2(B_SR[0])]],
  "nagel-answer": [[2007, 2009, 2006], [SALE, D_ALL2, D_ALL], []],
  "balance-sheet": [[BS_A, BS_E, LEV], [r0(HC * 100), LEVMAX, r0(MARGIN * 100)], [r0(SHOCK * 100), LOSS, r0(HC2 * 100), E2, LEVMAX2, A2, SELL], [LEVMAX2]],
  sdf: [[], [fx1(PN), fx1(MN), fx1(PS), fx1(MS), r0(EM)], [r0(-RS), r0(RN), r0(ER)], []],
  "whose-m": [[], [], []],
  "leverage-sdf": [[LEV, LEVMAX2], [LEV, fx1(MN), LEVMAX2, fx1(MS)], [r0(ER_CHECK)], []],
  procyclical: [[], [], []],
  measure: [[1968, 2009, 1968, 2010, th(FF_A), th(FF_L), FF_E, r0(FF_LEV)], [], CORR.map(c => fx2(Math.abs(c)))],
  history: [[1970, 1987, 2008], [], [1994]],
  beta: [[fx2(Bm), fx1(MCHK[0]), fx1(MCHK[1])], [], [], [fx2(LN2), r0(SWING), r0(RN), r0(-RS), fx2(BETA), fx1(LAMB), fx2(BETA), fx1(LAMB), r0(ER_BETA)]],
  "two-pass": [[N_ALL, ...N_PORT], [N_ALL], [N_PORT[0], 3]],
  result: [[r0(FITS[0][1] * 100), r0(FITS[1][1] * 100), 3], [r0(FITS[3][1] * 100), fx2(FITS[3][2]), r0(FITS[2][1] * 100)], []],
  scorecard: [[fx2(AVG_ER)], [fx2(MAPE[1][1]), fx2(MAPE[1][4]), fx2(MAPE[2][1]), fx2(MAPE[2][4]), fx2(MAPE_TOT[4]), fx2(MAPE_TOT[3])],
    [N_ALL, fx1(CHI2[4]), fx1(CHI2[3]), fx1(CHI2[1]), fx2(T_LAM)], [r0(PDROP[1][1]), r0(PDROP[1][2])]],
  lambda: [[r0(LAMS[0]), r0(LAMS[1]), r0(LAMS[2]), r0(LAMS[3]), r0(LAMS[0])], [NOISE], [r0(LAM_TR)]],
  "aem-answer": [[], [r0(BYSET[0][3] * 100), r0(BYSET[0][2] * 100), r0(BYSET[2][3] * 100), r0(BYSET[2][2] * 100), r0(BYSET[1][3] * 100), r0(BYSET[1][2] * 100), N_ALL], []],
  takeaways: [[], [], []]
};
/* The Chinese narration writes amounts in Chinese units ($10m = 1000万, $200m = 2亿, $2,075bn = 2.075万亿);
   scenes whose numbers it says differently list them here, computed from the same values. */
const wan = m => r0(m * 100), yi = m => String(m / 100), wanyi = bn => String(bn / 1000), qianyi = bn => String(bn * 10);
const SAYS_ZH = {
  ...SAYS,
  immediacy: [[wan(SALE)], [P0, P_SALE, P_NEXT], [D_INV, 2007, 2009]],
  "two-causes": [[D_ALL, D_INFO], [wan(SALE), D_INV], []],
  dealer: [[], [wan(SALE)], [], []],
  impact: [[], [], [], [cents(PHI), cents(IG), wan(SALE), D_INFO, D_INV]],
  "per-dollar": [[r0(MARGIN * 100), wan(SALE), r0(GAIN), r0(ROC)], [fx1(SQ2PI)], [], [cents(IG2), D_ALL2, D_INV2, r0(ROC2)]],
  predict: [[5], [2001, 4], SAYS.predict[2]],
  "nagel-answer": [[2007, 2009, 2006], [wan(SALE), D_ALL2, D_ALL], []],
  "balance-sheet": [[yi(BS_A), wan(BS_E), LEV], [r0(HC * 100), LEVMAX, r0(MARGIN * 100)], [r0(SHOCK * 100), wan(LOSS), r0(HC2 * 100), wan(E2), LEVMAX2, wan(A2), yi(SELL)], [LEVMAX2]],
  measure: [[1968, 2009, 1968, 2010, wanyi(FF_A), wanyi(FF_L), qianyi(FF_E), r0(FF_LEV)], [], SAYS.measure[2]]
};
(function checkNumbers() {
  const zh = /[一-鿿]/.test(SCENES[1].steps[0]);
  const tok = t => (t.match(/\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?/g) || []).sort().join(" ");
  for (const sc of SCENES) {
    if (sc.id === "start") continue;
    const want = (zh && SAYS_ZH[sc.id]) || SAYS[sc.id];
    if (!want || want.length !== sc.steps.length) throw new Error("numbers: no list for every step of " + sc.id);
    sc.steps.forEach((t, k) => {
      const got = tok(t), exp = want[k].map(String).sort().join(" ");
      if (got !== exp) throw new Error("numbers in " + sc.id + " step " + k + ": the narration says [" + got + "], the story computes [" + exp + "]");
    });
  }
})();
