// "Si Juan at ang Bayabas" — 35s (1050 frames @ 30fps) starter Filipino story example.
import { camFromKeys, easeOut, idle, blinkAt, walk } from './motion.js';

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const q = (v, s = 0.02) => Math.round(v / s) * s;

export const FPS = 30, TOTAL = 1050, DECK = 0;
export const SHOTS = [
  { id: 'hook', a: 0, b: 149, light: 'day' },
  { id: 'guava', a: 150, b: 299, light: 'day' },
  { id: 'lie', a: 300, b: 449, light: 'day' },
  { id: 'mock', a: 450, b: 599, light: 'golden' },
  { id: 'wait', a: 600, b: 749, light: 'golden' },
  { id: 'drop', a: 750, b: 899, light: 'golden' },
  { id: 'twist', a: 900, b: 1049, light: 'drama' },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];

export const LIGHTS = {
  day:    { sun: [0.65, 1.0, 0.55], sky: '#7ec8f2', fog: '#b9e3fa', amb: 0.72, key: 1.05, sat: 1.12, gain: 1.02 },
  golden: { sun: [0.85, 0.45, 0.35], sky: '#f2b872', fog: '#f5cfa0', amb: 0.65, key: 1.15, sat: 1.18, gain: 1.0 },
  drama:  { sun: [0.4, 0.7, 0.6], sky: '#6b7fa8', fog: '#8fa3c4', amb: 0.58, key: 0.95, sat: 0.95, gain: 0.96 },
};
export const lightFor = (S, f) => {
  const L = LIGHTS[S.light] || LIGHTS.day;
  return { ...L, flash: S.id === 'wait' && f < S.a + 6 ? 1 - (f - S.a) / 6 : 0 };
};

const CAM_KEYS = [
  { f: 0,    pos: [0, 1.45, 3.6],  look: [0, 1.25, 0],  fov: 40, roll: 0 },
  { f: 149,  pos: [0.25, 1.48, 3.2], look: [0, 1.25, 0], fov: 38, roll: 0 },
  { f: 150,  pos: [1.1, 2.5, 4.2],  look: [0, 2.2, -0.4], fov: 42, roll: 0 },
  { f: 299,  pos: [0.6, 2.4, 3.6],  look: [0, 2.2, -0.4], fov: 38, roll: 0 },
  { f: 300,  pos: [-0.8, 1.2, 4.4], look: [0, 0.9, 0],  fov: 42, roll: -2 },
  { f: 449,  pos: [0.4, 1.15, 3.8], look: [0, 0.9, 0],  fov: 40, roll: 0 },
  { f: 450,  pos: [1.8, 1.45, 4.2], look: [0.6, 1.2, 0], fov: 40, roll: 0 },
  { f: 599,  pos: [1.2, 1.42, 3.5], look: [0.4, 1.2, 0], fov: 38, roll: 0 },
  { f: 600,  pos: [0, 1.3, 3.4],   look: [0, 1.0, 0],  fov: 38, roll: 0 },
  { f: 749,  pos: [0, 1.25, 2.7],  look: [0, 1.05, 0], fov: 35, roll: 0 },
  { f: 750,  pos: [0.15, 1.35, 3.1], look: [0, 1.15, 0], fov: 38, roll: 3 },
  { f: 899,  pos: [0, 1.22, 2.4],  look: [0, 1.18, 0], fov: 34, roll: 0 },
  { f: 900,  pos: [0, 1.28, 2.3],  look: [0, 1.22, 0], fov: 34, roll: -4 },
  { f: 1049, pos: [0, 1.32, 2.9],  look: [0, 1.2, 0],  fov: 38, roll: 2 },
];

export const camAt = (f) => camFromKeys(CAM_KEYS, f, { kicks: [{ f: 820, amp: 0.14 }] });

export const dofAt = (f) => {
  if (f >= 600) return { focus: 2.6, cInf: 10, maxBlur: 12 };
  return { focus: 4.0, cInf: 3, maxBlur: 6 };
};

export const worldAt = (f) => ({
  guavaDrop: f < 780 ? 0 : easeOut(clamp((f - 780) / 40)),
});

const C = (T, who, o, pos, extra = {}) => ({
  key: who + JSON.stringify(o),
  draw: (p) => T.pinoyFront(p, who, o),
  x: pos[0], y: pos[1], z: pos[2], ...extra,
});

export const actorsAt = (f, T) => {
  const b = blinkAt(f, 3), b2 = blinkAt(f, 11);
  const id1 = idle(f, 1), id2 = idle(f, 7);
  const out = [];

  if (f < 300) {
    out.push(C(T, 'juan', {
      expr: f < 150 ? 'whistle' : 'smile',
      blink: b, L: 'hip', R: f < 150 ? 'hang' : 'point',
      tilt: q(id1.tilt, 0.2), bob: q(id1.bob, 0.005),
    }, [0, 0, 0]));
  } else if (f < 750) {
    const sleeping = f >= 600;
    out.push(C(T, 'juan', {
      expr: sleeping ? 'snore' : 'smug',
      blink: sleeping ? 1 : b,
      L: 'belly', R: 'belly',
      tilt: sleeping ? 18 : 12,
      headTilt: q(Math.sin(f * 0.08) * 3, 0.5),
    }, [-0.2, -0.35, 0]));
    if (f >= 450 && f < 600) {
      const w = walk(f - 450, 150, 2.2, 0.8);
      out.push(C(T, 'tambay', {
        expr: 'laugh', blink: b2, facing: -1,
        L: 'point', R: 'hip', step: q(w.step, 0.05),
        bob: q(id2.bob, 0.005),
      }, [1.4 - w.dist * 0.3, 0, 0.2]));
    }
  } else if (f < 900) {
    const hit = f >= 820;
    out.push(C(T, 'juan', {
      expr: hit ? 'shock' : 'snore',
      blink: hit ? 0 : 1,
      L: hit ? 'up' : 'belly', R: hit ? 'up' : 'belly',
      tilt: hit ? 4 : 16,
      bob: hit ? 0.04 : 0,
    }, [-0.1, hit ? 0 : -0.3, 0]));
  } else {
    const grimace = f >= 950;
    out.push(C(T, 'juan', {
      expr: grimace ? 'pained' : 'relief',
      blink: b,
      L: grimace ? 'cheek' : 'thumb', R: grimace ? 'temple' : 'hip',
      tilt: grimace ? -5 : 2,
      swirl: grimace ? q(f * 0.15, 0.1) : 0,
    }, [0, 0, 0]));
  }
  return out;
};

export const fxAt = (f, T) => {
  const out = [];
  if (f >= 600 && f < 815) {
    out.push({ key: 'z' + Math.floor(f / 3), draw: (p) => T.fxZ(p, (f % 45) / 45), x: -0.1, y: 1.55, z: 0.15, scale: 0.7 });
  }
  if (f >= 150 && f < 300) {
    out.push({ key: 'guava1', draw: (p) => T.fxGuava(p, true), x: 0.15, y: 2.35, z: -0.2, scale: 0.45 });
  }
  if (f >= 750 && f < 825) {
    const t = clamp((f - 750) / 70);
    const y = 2.4 - t * t * 1.35;
    out.push({ key: 'guavaDrop', draw: (p) => T.fxGuava(p, true), x: -0.05, y, z: 0.12, scale: 0.36 });
  }
  if (f >= 820 && f < 845) {
    const k = (f - 820) / 25;
    out.push({ key: 'dust' + Math.floor(k * 8), draw: (p) => T.fxDust(p, k), x: -0.1, y: 0.1, z: 0.25, scale: 0.9 });
  }
  return out;
};
