FACE.snore = { eye: ["dash", "dash"], brow: [0, -1], mouth: "o" };
FACE.stubborn = { eye: ["lid", "lid"], brow: [4, -3], mouth: "frown" };
FACE.squint = { eye: ["slit", "slit"], brow: [3, -2], mouth: "dash" };
FACE.smug = { eye: ["lid", "lid"], brow: [-2, 2], mouth: "smirk" };

// ---------------- Filipino Barrio & Folklore Cast (built on Pen / blob / face helpers above) ----------------
export const KAYUMANGGI = "#d89b6c";
export const MORENO = "#c48454";
export const FAIR_PH = "#f0c7a0";
const RATTAN = "#cfa15a";
const NIPA = "#b88a44";

export const OUTFITS = {
  juan: { shirt: "#f4efe2", pants: "#6e533b", skin: KAYUMANGGI, hair: "#1e1714", salakot: true, tsinelas: "#2f6fb8" },
  lolo: { shirt: "#efe6d0", pants: "#4d4a44", skin: MORENO, hair: "#e8e4dc", brows: "#e8e4dc", moustache: "#e8e4dc", barong: true, tsinelas: "#5a3b2a" },
  lola: { shirt: "#d97a8b", pants: "#6b3c5a", dress: "#8a4263", skin: KAYUMANGGI, hair: "#dcd8d0", pusod: true, tsinelas: "#7a3b4e" },
  kapitan: { shirt: "#f7f4eb", pants: "#2b303a", skin: FAIR_PH, hair: "#26211e", barong: true, stout: true, moustache: "#26211e", tsinelas: "#2b211c" },
  tindera: { shirt: "#e39b3b", pants: "#5d432c", dress: "#b54858", apron: "#f0e6cc", skin: KAYUMANGGI, hair: "#1e1714", pusod: true, tsinelas: "#c25a7a" },
  bata: { shirt: "#4f94c4", pants: "#3d5266", skin: KAYUMANGGI, hair: "#1a1412", kid: true, tsinelas: "#d24c3f" },
  tambay: { shirt: "#d24c3f", pants: "#4a5d73", skin: MORENO, cap: "#2f6fb8", moustache: "#231a16", tsinelas: "#2e8b57" },
  albularyo: { shirt: "#5b4a3a", pants: "#3b2f26", skin: MORENO, hair: "#dcd8d0", beard: "#dcd8d0", brows: "#dcd8d0", bandana: "#8f2228", tsinelas: "#5a3b2a" },
  kuya: { shirt: "#4d8a55", pants: "#3a4552", skin: KAYUMANGGI, hair: "#1e1714", tsinelas: "#2b211c" },
  ate: { shirt: "#e2a648", pants: "#5a4638", dress: "#53869c", skin: FAIR_PH, hair: "#1e1714", tsinelas: "#c25a7a" },
};

/** Salakot: classic Filipino conical woven hat with rattan rim and top finial */
const drawSalakot = (p, H, cx, hc, light, thick, ow, u) => {
  const brimY = hc - H.b * 0.48;
  const rx = H.a * 1.58, topY = hc - H.b * 1.48;
  const cone = [
    [cx - rx, brimY + 6 * u],
    [cx - rx * 0.62, brimY - 0.38 * H.b],
    [cx, topY],
    [cx + rx * 0.62, brimY - 0.38 * H.b],
    [cx + rx, brimY + 6 * u],
    [cx + rx * 0.4, brimY + 12 * u],
    [cx - rx * 0.4, brimY + 12 * u],
  ];
  p.shadedFill(cone, RATTAN, mul(RATTAN, [0.68, 0.64, 0.58]), light, rx, 0.35);
  p.clip(cone, () => {
    for (let i = -5; i <= 5; i++) {
      p.stroke([[cx, topY + 4 * u], [cx + i * rx * 0.19, brimY + 10 * u]], 1.4 * u, "#8f652c");
    }
    p.stroke([[cx - rx, brimY - 2 * u], [cx + rx, brimY - 2 * u]], 4 * u, "#8f652c");
  });
  p.inkRing(cone, ow * 0.9, thick);
  // brass/rattan finial spike
  p.poly([[cx - 5 * u, topY + 2 * u], [cx, topY - 18 * u], [cx + 5 * u, topY + 2 * u]], "#d9a845", 1.8 * u);
  // chin cord
  p.stroke([[cx - 0.85 * H.a, brimY + 6 * u], [cx, hc + H.b * 1.04], [cx + 0.85 * H.a, brimY + 6 * u]], 1.8 * u, "#6e4e2a");
};

/** Lola / Tindera hair bun (pusod) */
const drawPusod = (p, H, cx, hc, hairCol, ow, u) => {
  p.ell(cx, hc - H.b * 1.12, 0.34 * H.a, 0.28 * H.b, hairCol, ow * 0.8);
  p.stroke([[cx - 0.2 * H.a, hc - H.b * 1.12], [cx + 0.2 * H.a, hc - H.b * 1.12]], 2.4 * u, "#d9a845");
};

/** Front-facing Filipino character. opts: expr, blink, look, facing, seed, L/R arm poses, tilt, headTilt, bob, nosalakot, light, step */
export const pinoyFront = (p, key, opts = {}) => {
  const O = typeof key === "string" ? OUTFITS[key] : key;
  const {
    expr = "neutral", blink = 0, look = 0, facing = 0, seed = 3,
    L = "hang", R = "hang", tilt = 0, headTilt = 0,
    bob = 0, nosalakot = false, light = rad(-120), step = 0,
  } = opts;
  const lid = lidOf(blink), skin = O.skin ?? KAYUMANGGI;
  const headScale = O.kid ? 104 : 118;
  const H = headBlob(seed, headScale, facing), W = 2 * H.a, HH = 2 * H.b, u = W / 100;
  const torsoL = O.stout ? 1.12 : O.kid ? 0.96 : 1.08;
  const legsL = O.kid ? 1.15 : 1.38, sole = 975;
  const torsoBot = sole - legsL * HH - bob * HH, chin = torsoBot - torsoL * HH, hc = chin - H.b, hipY = torsoBot - 0.12 * HH;
  const thick = thickAngle(light), ow = 5 * u, cx = 300;
  const legCol = mix(O.pants || O.shirt, INK, 0.55), armCol = skin;
  const hasSalakot = !!O.salakot && !nosalakot;
  p.rot = null;

  // ---- legs + tsinelas ----
  const dress = !!O.dress;
  for (const side of [-1, 1]) {
    const up = Math.max(0, Math.sin(Math.PI * 2 * (step + (side > 0 ? 0.5 : 0)))) * 30 * (step ? 1 : 0);
    const hx = cx + side * 16 * u, fx = cx + side * 22 * u, fy = sole - 4 * u - up;
    p.stroke(curve([hx, hipY], [(hx + fx) / 2 + side * 2 * u, (hipY + fy) / 2], [fx, fy]), 5.8 * u, legCol);
    const strap = O.tsinelas || "#2f6fb8";
    // bare foot + tsinelas sole & strap
    p.stroke([[fx - side * 3 * u, fy], [fx + side * 13 * u, fy + 0.5 * u]], 7.2 * u + 3, INK);
    p.stroke([[fx - side * 3 * u, fy], [fx + side * 13 * u, fy + 0.5 * u]], 7.2 * u, strap);
    p.stroke([[fx + side * 1 * u, fy - 2 * u], [fx + side * 7 * u, fy + 1 * u]], 2.2 * u, "#ffffff");
  }

  // ---- upper body ----
  p.rot = tilt ? [rad(tilt), cx, hipY] : null;
  const T = {
    a: (0.4 * W) / 1.06 * (O.stout ? 1.14 : 1),
    b: 0.5 * (torsoBot - (chin - 0.25 * HH)),
    nTop: 2.2, nBot: 2.6, egg: O.stout ? 0.18 : 0.12, asym: 0.04 * facing, rot: 0, noise: 0.006, seed: seed + 7,
  };
  const tcx = cx + 3 * u * facing, tcy = torsoBot - T.b, tp = blobPts(tcx, tcy, T);
  const S = (side) => [tcx + side * 0.85 * T.a, chin + 0.12 * HH];
  const arm = (side, pose) => {
    const s = S(side), X = (k) => tcx + side * (T.a * 1.1 + k * u);
    switch (pose) {
      case "cane": return { pts: [s, [X(8), s[1] + 0.42 * HH], [X(12), s[1] + 0.24 * HH]], front: false, cane: true };
      case "fan": return { pts: [s, [X(14), s[1] + 0.18 * HH], [X(20), s[1] - 0.16 * HH]], front: true, fan: true };
      case "point": return { pts: [s, [X(28), s[1] - 0.02 * HH], [X(62), s[1] - 0.1 * HH]], front: false, finger: true };
      case "up": return { pts: [s, [X(14), s[1] - 0.3 * HH], [X(22), s[1] - 0.75 * HH]], front: false };
      case "wave": return { pts: [s, [X(16), s[1] - 0.2 * HH], [X(30 + 10 * Math.sin(opts.wv || 0)), s[1] - 0.62 * HH]], front: false };
      case "hip": return { pts: [s, [X(22), s[1] + 0.3 * HH], [tcx + side * T.a * 0.95, torsoBot - 0.3 * HH]], front: false };
      case "belly": return { pts: [s, [X(8), s[1] + 0.45 * HH], [tcx + side * 0.25 * T.a, torsoBot - 0.35 * HH]], front: true };
      case "temple": return { pts: [s, [X(26), s[1] + 0.05 * HH], [cx + side * (H.a + 16 * u), hc - 0.1 * HH]], front: false, swirl: true };
      case "lift": return { pts: [s, [X(20), s[1] - 0.25 * HH], [X(4), s[1] - 0.82 * HH]], front: false };
      case "cross": return { pts: [s, [X(2), s[1] + 0.38 * HH], [tcx - side * 0.45 * T.a, s[1] + 0.32 * HH]], front: true };
      case "reach": { const lf = (opts.lift || 0) * 0.62 * HH; return { pts: [s, [X(42), s[1] - 0.12 * HH - lf * 0.6], [X(82), s[1] - 0.5 * HH - lf]], front: false }; }
      case "cheek": return { pts: [s, [X(16), s[1] + 0.05 * HH], [cx + side * (H.a + 2 * u), hc + 0.25 * H.b]], front: false };
      case "thumb": return { pts: [s, [X(20), s[1] + 0.12 * HH], [X(44), s[1] - 0.12 * HH]], front: false, thumb: true };
      default: return { pts: [s, [X(4), s[1] + 0.48 * HH], [X(3), chin + 1.04 * HH]], front: false };
    }
  };
  const arms = [arm(-1, L), arm(1, R)];
  const drawArm = (a) => {
    p.stroke(curve(a.pts[0], a.pts[1], a.pts[2]), 5.2 * u, armCol);
    const [hx, hy] = a.pts[2];
    p.dot(hx, hy, 5.5 * u, skin);
    if (a.finger) {
      const dx = a.pts[2][0] - a.pts[1][0], dy = a.pts[2][1] - a.pts[1][1], l = Math.hypot(dx, dy);
      p.stroke([[hx, hy], [hx + dx / l * 14 * u, hy + dy / l * 14 * u]], 2.6 * u);
    }
    if (a.thumb) p.stroke([[hx, hy], [hx + Math.sign(hx - cx) * 6 * u, hy - 12 * u]], 2.6 * u);
    if (a.cane) {
      p.band([[hx, hy], [hx + 2 * u, sole - 2 * u]], "#8a5a34", 4 * u, 1.4 * u, "round");
      p.stroke([[hx - 8 * u, hy], [hx + 8 * u, hy]], 4.2 * u, "#6d4423");
    }
    if (a.fan) {
      const fp = [[hx, hy], [hx - 24 * u, hy - 26 * u], [hx, hy - 38 * u], [hx + 24 * u, hy - 26 * u]];
      p.poly(fp, NIPA, 2 * u);
      p.stroke([[hx, hy], [hx, hy - 34 * u]], 1.5 * u, "#7a5324");
    }
  };

  for (const a of arms) if (!a.front) drawArm(a);

  // skirt / saya or pants
  if (dress) {
    const D = { a: 0.5 * W * 0.98, b: 0.5 * ((sole - 0.35 * HH) - (chin - 0.2 * HH)), nTop: 2.0, nBot: 3.0, egg: 0.35, asym: 0, rot: 0, noise: 0.006, seed: seed + 9 };
    const dp = blobPts(cx, sole - 0.35 * HH - D.b, D);
    p.gradFill(dp, O.dress, mul(O.dress, SH_CLOTH), light); p.inkRing(dp, ow, thick);
  } else {
    const sk = [[tcx - 0.92 * T.a, torsoBot - 0.2 * HH], [tcx + 0.92 * T.a, torsoBot - 0.2 * HH], [tcx + 1.0 * T.a, torsoBot + 0.3 * HH], [tcx - 1.0 * T.a, torsoBot + 0.3 * HH]];
    p.gradFill(sk, O.pants, mul(O.pants, SH_CLOTH), light); p.poly(sk, null, ow * 0.8);
  }

  // shirt / barong / camisa de chino
  p.gradFill(tp, O.shirt, mul(O.shirt, SH_CLOTH), light);
  p.clip(tp, () => {
    if (O.barong) {
      // Barong Tagalog embroidered front panel + collar
      p.poly([[tcx - 0.28 * T.a, chin], [tcx + 0.28 * T.a, chin], [tcx + 0.25 * T.a, torsoBot - 0.25 * HH], [tcx - 0.25 * T.a, torsoBot - 0.25 * HH]], "#e6dec8", 1.2 * u);
      for (let i = 0; i < 4; i++) {
        const y = chin + (0.14 + i * 0.14) * HH;
        p.stroke([[tcx - 0.16 * T.a, y], [tcx + 0.16 * T.a, y]], 1.4 * u, "#b5a88a");
      }
    }
    if (O.apron) {
      p.poly([[tcx - 0.58 * T.a, torsoBot - 0.22 * HH], [tcx + 0.58 * T.a, torsoBot - 0.22 * HH], [tcx + 0.64 * T.a, torsoBot + 0.24 * HH], [tcx - 0.64 * T.a, torsoBot + 0.24 * HH]], O.apron, 1.6 * u);
    }
    p.stroke([[tcx - 0.2 * T.a, chin + 0.02 * HH], [tcx, chin + 0.16 * HH], [tcx + 0.2 * T.a, chin + 0.02 * HH]], 2 * u);
  });
  p.inkRing(tp, ow, thick);
  for (const a of arms) if (a.front) drawArm(a);

  // ---- head ----
  const [cpx, cpy] = rotAbout([cx, chin], rad(tilt), [cx, hipY]);
  const Ah = tilt + headTilt;
  p.rot = Ah ? [rad(Ah), cx, chin, cpx - cx, cpy - chin] : null;
  if (O.pusod) drawPusod(p, H, cx, hc, O.hair || "#1e1714", ow, u);
  const hp = blobPts(cx, hc, H);
  if (O.hair && !hasSalakot && !O.cap) {
    const hb = blobPts(cx, hc - 0.03 * HH, { ...H, a: H.a * 1.04, b: H.b * 1.05 });
    p.poly(hb, O.hair, 0);
  }
  p.shadedFill(hp, skin, mul(skin, SH_SKIN), light, H.a);
  p.inkRing(hp, ow, thick);

  if (hasSalakot) drawSalakot(p, H, cx, hc, light, thick, ow, u);
  else if (O.cap) hatOn(p, { hat: "cap", cap: O.cap, jacket: O.shirt }, hp, H, cx, hc, light, seed, facing, false);
  else if (O.hair) hatOn(p, { hat: "hair", hair: O.hair, jacket: O.shirt }, hp, H, cx, hc, light, seed, facing, false);

  if (O.bandana) {
    p.band([[cx - H.a * 1.01, hc - 0.35 * H.b], [cx + H.a * 1.01, hc - 0.35 * H.b]], O.bandana, 9 * u, 2 * u, "round");
  }
  if (O.beard) {
    const bd = blobPts(cx + 6 * u * facing, hc + 0.85 * H.b, { a: 0.62 * H.a, b: 0.75 * H.b, nTop: 2.4, nBot: 1.6, egg: -0.35, asym: 0, rot: 0, noise: 0.02, seed: seed + 4 });
    p.shadedFill(bd, O.beard, mul(O.beard, [0.86, 0.86, 0.92]), light, 0.6 * H.a, 0.3);
    p.inkRing(bd, ow * 0.8, thick);
  }
  faceFront(p, cx, hc, W, expr, facing, look, lid, hasSalakot, skin, O.beard ? O.beard : O.moustache, !!O.stout);
  if (O.brows) for (const s of [-1, 1]) p.ell(cx + 7 * u * facing + s * 14 * u, hc - 20 * u, 11 * u, 5 * u, O.brows, 2 * u);
  if (O.beard && (expr === "shock" || expr === "snore")) p.ell(cx + 8 * u * facing, hc + 22 * u, 6 * u, 7 * u, "#5a1e28", 2 * u);
  p.rot = null;

  if (arms.some((a) => a.swirl)) {
    const a = arms.find((x) => x.swirl), [hx, hy] = a.pts[2], ph = opts.swirl || 0, pts = [];
    for (let i = 0; i < 40; i++) { const t = i / 40 * Math.PI * 4 + ph, r = (4 + i * 0.7) * u; pts.push([hx + Math.cos(t) * r, hy - 40 * u + Math.sin(t) * r]); }
    p.stroke(pts, 3 * u, "#ffffff"); p.stroke(pts, 1.4 * u, INK);
  }
};

/** Alias for convenience */
export const charFront = pinoyFront;

/** Loose salakot prop card */
export const salakotCard = (p) => {
  const H = headBlob(3, 118, 0), u = 2 * H.a / 100, hc = 560, light = rad(-120), thick = thickAngle(light), ow = 5 * u;
  drawSalakot(p, H, 300, hc, light, thick, ow, u);
};

/** ZZZ for sleeping characters */
export const fxZ = (p, t) => {
  const g = p.g; g.save(); g.font = "900 120px Arial Black, Arial"; g.lineJoin = "round";
  for (let i = 0; i < 3; i++) {
    const k = (t + i / 3) % 1, x = 220 + i * 70 + Math.sin(k * 6) * 20, y = 700 - k * 500, s = 0.5 + k * 0.7;
    g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha = Math.min(1, (1 - k) * 2.5);
    g.lineWidth = 16; g.strokeStyle = INK; g.strokeText("Z", 0, 0); g.fillStyle = "#ffffff"; g.fillText("Z", 0, 0); g.restore();
  }
  g.restore();
};

/** Falling tropical leaf */
export const fxLeaf = (p, col = "#4d8a32") => {
  p.poly([[300, 380], [420, 470], [300, 620], [180, 470]], col, 14);
  p.stroke([[300, 400], [300, 600]], 8);
};

/** Dust cloud puff (k 0..1 growth) */
export const fxDust = (p, k, col = "#e8dcc4") => {
  const g = p.g; g.save(); g.globalAlpha = Math.max(0, 1 - k * k);
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, r = 90 + 150 * k; p.ell(300 + Math.cos(a) * r, 520 + Math.sin(a) * r * 0.6, 120 + 60 * k, 100 + 50 * k, col, 12); }
  p.ell(300, 520, 170 + 110 * k, 140 + 80 * k, col, 0);
  g.restore();
};

/** Sweat drop / water splash */
export const fxDrip = (p) => p.ell(300, 500, 40, 64, "#9fd4ff", 10);

/** Guava / Bayabas fruit prop card */
export const fxGuava = (p, ripe = true) => {
  const col = ripe ? "#b8d44f" : "#6ca33b";
  p.ell(300, 520, 95, 105, col, 14);
  p.poly([[300, 415], [345, 365], [315, 425]], "#3e7828", 10);
  p.ell(275, 490, 20, 32, "#e8f4a6", 0);
};

export const headCenter = (seed = 3) => { const H = headBlob(seed, 118, 0), HH = 2 * H.b; return 975 - 1.38 * HH - 1.08 * HH - H.b; };
