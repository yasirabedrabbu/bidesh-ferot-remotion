import {Easing} from 'remotion';
import {loadFont} from '@remotion/google-fonts/NotoSansBengali';

// Proper Bangla font (Noto Sans Bengali). The Latin subset covers "Subscribe / Like / Follow".
// Set REMOTION_OFFLINE=1 to skip the web-font download (sandboxes without internet). CI has internet.
export const bengali: {fontFamily: string} =
  (globalThis as unknown as {process?: {env: Record<string, string>}}).process?.env.REMOTION_OFFLINE === '1'
    ? {fontFamily: 'Noto Sans Bengali'}
    : loadFont('normal', {weights: ['600', '800'], subsets: ['bengali', 'latin']});

export const theme = {
  fps: 60,
  font: `${bengali.fontFamily}, 'Noto Sans Bengali', 'Kalpurush', 'SolaimanLipi', sans-serif`,
  colors: {
    ink: '#14110f',
    paper: '#fff7e6',
    gold: '#ffc83d',
    red: '#e5322d',
    green: '#1f9d63',
    blue: '#2f6fed',
    chip: 'rgba(14,12,18,0.62)',
  },
  ease: {
    out: Easing.bezier(0.16, 1, 0.3, 1),
    inOut: Easing.bezier(0.65, 0, 0.35, 1),
    in: Easing.bezier(0.5, 0, 0.75, 0),
  },
  spring: {
    smooth: {damping: 200},
    snappy: {damping: 20, stiffness: 200},
    bouncy: {damping: 9, stiffness: 150},
  },
};

export const SPEAKER_NAME: Record<string, string> = {
  rafiq: 'রফিক',
  chacha: 'মজিদ চাচা',
  shiuli: 'শিউলি',
  ma: 'মা',
  sumon: 'সুমন',
  member: 'মেম্বার সাব',
  karim: 'করিম ভাই',
  extra: 'পাড়ার লোক',
};
export const SPEAKER_COLOR: Record<string, string> = {
  rafiq: '#6fb6ff',
  chacha: '#ffd34d',
  shiuli: '#7be0a3',
  ma: '#f3a6c8',
  sumon: '#ff9b5e',
  member: '#c9a2ff',
  karim: '#ff7b6b',
  extra: '#cfd6dd',
};
