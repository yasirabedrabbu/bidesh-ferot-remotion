import {MouthCue} from '../data';
import {hash, mix} from '../engine/util';

/** Rhubarb shapes A-H, X → drawing parameters */
export type MouthP = {w: number; o: number; teeth: number; tongue: number; tuck: number};
export const SHAPES: Record<string, MouthP> = {
  X: {w: 1.0, o: 0, teeth: 0, tongue: 0, tuck: 0},
  A: {w: 0.95, o: 0, teeth: 0, tongue: 0, tuck: 0},     // P B M – lips pressed
  B: {w: 1.12, o: 4, teeth: 1, tongue: 0, tuck: 0},     // K S T – teeth together
  C: {w: 1.05, o: 15, teeth: 0.7, tongue: 0.4, tuck: 0},// EH – open
  D: {w: 1.12, o: 27, teeth: 0.6, tongue: 0.7, tuck: 0},// AA – wide open
  E: {w: 0.7, o: 17, teeth: 0.3, tongue: 0.4, tuck: 0}, // AO/ER – rounded
  F: {w: 0.5, o: 10, teeth: 0, tongue: 0, tuck: 0},     // UW – puckered
  G: {w: 1.05, o: 5, teeth: 1, tongue: 0, tuck: 1},     // F V – teeth on lower lip
  H: {w: 1.0, o: 14, teeth: 0.8, tongue: 1, tuck: 0},   // L – tongue up
};
export const OPEN_ENV: Record<string, number> = {X: 0, A: 0, B: 0.25, C: 0.6, D: 1, E: 0.75, F: 0.45, G: 0.3, H: 0.55};

export const shapeAt = (cues: MouthCue[], t: number): {cur: string; prev: string; since: number} => {
  if (!cues.length) {
    // no Rhubarb data yet → believable pseudo-speech so the project still previews
    const i = Math.floor(t * 9);
    const set = ['D', 'C', 'B', 'E', 'A', 'D', 'F', 'C', 'H', 'B'];
    return {cur: set[Math.floor(hash('p' + i) * set.length)], prev: set[Math.floor(hash('p' + (i - 1)) * set.length)], since: (t * 9) % 1 / 9};
  }
  let lo = 0, hi = cues.length - 1, idx = -1;
  while (lo <= hi) {
    const m = (lo + hi) >> 1;
    if (cues[m].start <= t) { idx = m; lo = m + 1; } else hi = m - 1;
  }
  if (idx < 0) return {cur: 'X', prev: 'X', since: 0};
  const c = cues[idx];
  if (t >= c.end && idx === cues.length - 1) return {cur: 'X', prev: c.value, since: t - c.end};
  return {cur: c.value, prev: idx > 0 ? cues[idx - 1].value : 'X', since: t - c.start};
};

export const mouthParams = (cur: string, prev: string, since: number): MouthP => {
  const k = Math.min(1, since / 0.055);
  const e = k * k * (3 - 2 * k);
  const a = SHAPES[prev] ?? SHAPES.X, b = SHAPES[cur] ?? SHAPES.X;
  return {
    w: mix(a.w, b.w, e), o: mix(a.o, b.o, e), teeth: mix(a.teeth, b.teeth, e),
    tongue: mix(a.tongue, b.tongue, e), tuck: mix(a.tuck, b.tuck, e),
  };
};
