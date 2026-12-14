import {Emotion} from '../types';
import {hash, mix} from '../engine/util';

export type Emo = {
  lift: number;      // brows up (px)
  tilt: number;      // inner brow up (deg) – sad/worry; negative = angry
  asym: number;      // left brow extra lift (sarcasm)
  open: number;      // eye openness
  smile: number;     // mouth corners (−1 frown … 1.5 big smile)
  smirk: number;     // one-sided smile
  mouthOpen: number; // extra jaw open when not talking (shock / laugh)
  cheek: number;     // blush alpha
  headTilt: number;  // deg
  headDown: number;  // px
  tears: number;     // 0..1
  shake: number;     // laughing shoulder shake amplitude
  sweat: number;
};

const E = (p: Partial<Emo>): Emo => ({
  lift: 0, tilt: 0, asym: 0, open: 1, smile: 0.1, smirk: 0, mouthOpen: 0, cheek: 0,
  headTilt: 0, headDown: 0, tears: 0, shake: 0, sweat: 0, ...p,
});

export const EMO: Record<Emotion, Emo> = {
  neutral: E({}),
  happy: E({lift: 3, open: 0.92, smile: 1, cheek: 0.12}),
  excited: E({lift: 9, open: 1.12, smile: 1.25, mouthOpen: 3, cheek: 0.15, headTilt: 2}),
  sad: E({lift: 2, tilt: 15, open: 0.82, smile: -1, headDown: 7, headTilt: -3}),
  angry: E({lift: -5, tilt: -17, open: 0.9, smile: -0.7}),
  shock: E({lift: 15, tilt: 3, open: 1.32, smile: 0, mouthOpen: 14, sweat: 0.4}),
  sarcastic: E({lift: 3, tilt: -6, asym: 9, open: 0.78, smile: 0.2, smirk: 1, headTilt: 4}),
  worry: E({lift: 5, tilt: 19, open: 1.05, smile: -0.45, sweat: 0.3}),
  warm: E({lift: 2, tilt: 8, open: 0.88, smile: 0.75, cheek: 0.28, headTilt: -2}),
  proud: E({lift: 5, open: 0.96, smile: 0.85, headDown: -4}),
  serious: E({lift: -3, tilt: -4, open: 0.95, smile: -0.1}),
  shout: E({lift: 10, tilt: -7, open: 1.15, smile: -0.2, mouthOpen: 5}),
  cry: E({lift: 3, tilt: 21, open: 0.6, smile: -1.3, tears: 1, headDown: 8, cheek: 0.2}),
  laugh: E({lift: 7, open: 0.32, smile: 1.5, mouthOpen: 16, cheek: 0.25, shake: 1, headTilt: -5}),
  mystery: E({lift: -1, tilt: -9, open: 0.7, smile: 0.35, headTilt: 3}),
  comic: E({lift: 17, tilt: 4, open: 1.34, smile: 0.25, mouthOpen: 9, sweat: 0.6, cheek: 0.1}),
};

export const blendEmo = (a: Emo, b: Emo, k: number): Emo => {
  const o = {} as Emo;
  (Object.keys(a) as (keyof Emo)[]).forEach((key) => { o[key] = mix(a[key], b[key], k); });
  return o;
};

/** script tag → emotion */
export const TAG_EMO: Record<string, Emotion> = {
  excited: 'excited', playful: 'happy', deadpan: 'neutral', sarcastic: 'sarcastic',
  mysterious: 'mystery', cheerful: 'happy', sad: 'sad', softly: 'warm', warmly: 'warm',
  inspiring: 'proud', shouting: 'shout', serious: 'serious', emotional: 'sad', crying: 'cry',
};

/** gaze + blink helpers (deterministic) */
export const blinkAmount = (t: number, id: string, open: number) => {
  const period = 3.1 + hash(id) * 2.2;
  const ph = (t + hash(id + 'b') * period) % period;
  const d = 0.17;
  let b = 0;
  if (ph < d) b = Math.sin((ph / d) * Math.PI);
  const ph2 = (t * 1.0 + hash(id + 'c') * 9.7) % 7.3; // occasional double blink
  if (ph2 > 0.3 && ph2 < 0.3 + d) b = Math.max(b, Math.sin(((ph2 - 0.3) / d) * Math.PI));
  return Math.min(1, b + (open < 0.5 ? 0.35 : 0));
};
