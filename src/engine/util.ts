import {Easing, interpolate} from 'remotion';

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
export const eo = Easing.bezier(0.16, 1, 0.3, 1);
export const eio = Easing.bezier(0.65, 0, 0.35, 1);
export const ein = Easing.bezier(0.5, 0, 0.75, 0);
export const easeOutBack = Easing.bezier(0.34, 1.56, 0.64, 1);

/** clamped, eased 0..1 progress between t0 and t1 */
export const prog = (t: number, t0: number, t1: number, e: (x: number) => number = eio) =>
  interpolate(t, [t0, t1], [0, 1], {easing: e, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

export const hash = (s: string): number => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return ((h >>> 0) % 100000) / 100000;
};
export const hashN = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export const hexToRgb = (h: string): [number, number, number] => {
  const m = h.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
  if (m) return [+m[1], +m[2], +m[3]];
  const x = h.replace('#', '');
  const f = x.length === 3 ? x.split('').map((c) => c + c).join('') : x;
  return [parseInt(f.slice(0, 2), 16), parseInt(f.slice(2, 4), 16), parseInt(f.slice(4, 6), 16)];
};
export const rgb = (r: number, g: number, b: number) =>
  `rgb(${Math.round(clamp(r, 0, 255))},${Math.round(clamp(g, 0, 255))},${Math.round(clamp(b, 0, 255))})`;
export const mixHex = (a: string, b: string, k: number) => {
  const A = hexToRgb(a), B = hexToRgb(b);
  return rgb(mix(A[0], B[0], k), mix(A[1], B[1], k), mix(A[2], B[2], k));
};
export const lighten = (h: string, k: number) => mixHex(h, '#ffffff', k);
export const darken = (h: string, k: number) => mixHex(h, '#000000', k);
