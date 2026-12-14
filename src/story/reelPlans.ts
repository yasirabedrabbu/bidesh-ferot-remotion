import {ActorSpec, CharId, ShotSpec} from '../types';

const A = (id: CharId, x: number, o: Partial<ActorSpec> = {}): ActorSpec => ({id, x, ...o});

/** Reel plans — `from` is the line index inside the reel (script order, [pause] lines skipped). */
export const REEL_PLANS: Record<string, ShotSpec[]> = {
  Reel1: [
    {from: 0, bg: 'courtyard', time: 'day', amb: 'village', actors: [A('rafiq', 960, {s: 0.55, hold: 'bag', mood: 'worry'}), A('chacha', 560, {s: 0.5, mood: 'excited'}), A('extra2', 1360, {s: 0.5, mood: 'excited'})],
      emo: {0: 'excited'}, cam: {x: [640, 1240]}, zoomP: 1.05, fx: [{type: 'dust', k: 0.6}], sfx: [{name: 'pop', line: 0, vol: 0.4}]},
    {from: 1, bg: 'courtyard', time: 'day', amb: 'village', trans: 'cut', actors: [A('extra2', 1340, {s: 0.52, mood: 'excited'}), A('chacha', 640, {s: 0.52, mood: 'happy'})],
      cards: [{text: 'দুল', kind: 'tag', x: 1160, y: 300, line: 1, delay: 0.2}, {text: 'কম্বল', kind: 'tag', x: 760, y: 300, line: 1, delay: 1.6}], cam: {x: [1300, 700]}, zoomP: 1.1},
    {from: 2, bg: 'courtyard', time: 'day', amb: 'village', trans: 'zoom', actors: [A('rafiq', 960, {s: 0.6, mood: 'neutral', look: 'cam', hold: 'screwdriver'})],
      cards: [{text: 'স্ক্রু ড্রাইভার', kind: 'big', x: 960, y: 230, line: 2, delay: 0.7, size: 60}], fx: [{type: 'stars', x: 1010, y: 700, line: 2, delay: 0.7}], sfx: [{name: 'thud', line: 2, delay: 0.6}, {name: 'sting', line: 2, delay: 0.7, vol: 0.3}], zoomP: 1.25},
    {from: 3, bg: 'courtyard', time: 'day', amb: 'village', trans: 'cut', actors: [A('chacha', 780, {s: 0.55}), A('rafiq', 1240, {s: 0.5, hold: 'screwdriver', mood: 'worry'})], emo: {3: ['sarcastic', 'worry']}, zoomP: 1.35},
    {from: 4, bg: 'courtyard', time: 'dusk', amb: 'wind', trans: 'fade', actors: [A('rafiq', 960, {s: 0.6, hold: 'screwdriver', mood: 'mystery', look: 'cam'})],
      emo: {4: 'mystery'}, fx: [{type: 'glow', x: 1010, y: 700, r: 260, k: 0.8}, {type: 'fireflies', k: 0.8}], zoomP: 1.4, focusY: 640},
    {from: 5, bg: 'shop', time: 'day', amb: 'village', trans: 'whip', actors: [A('rafiq', 960, {s: 0.58, mood: 'happy', look: 'cam'}), A('chacha', 560, {s: 0.5, mood: 'happy'})], props: [{id: 'sign', x: 960, y: 270, s: 0.9, anim: 'none'}], emo: {5: 'happy'}, zoomP: 1.12, cam: {x: [900, 780]}},
  ],
  Reel2: [
    {from: 0, bg: 'courtyard', time: 'night', amb: 'crickets', actors: [A('rafiq', 960, {s: 0.58, pose: 'sit', mood: 'sad', look: 'down'})],
      props: [{id: 'stool', x: 960, y: 960, s: 1.45, anim: 'none'}, {id: 'lamp', x: 1330, y: 960, s: 1.3, anim: 'none'}],
      emo: {0: 'sad', 1: ['sad', 'warm']}, fx: [{type: 'fireflies', k: 1}], zoomP: 1.35, focusY: 560, cards: [{text: '৮ মাসের বেতন', kind: 'tag', x: 960, y: 250, line: 0, delay: 0.5}]},
    {from: 2, bg: 'courtyard', time: 'night', amb: 'crickets', trans: 'cut', actors: [A('rafiq', 700, {s: 0.55, pose: 'sit', mood: 'sad'}), A('shiuli', 1280, {s: 0.55})],
      props: [{id: 'stool', x: 700, y: 960, s: 1.45, anim: 'none'}, {id: 'lamp', x: 1000, y: 960, s: 1.1, anim: 'none'}], emo: {2: ['warm', 'sad']}, fx: [{type: 'fireflies', k: 0.8}], zoomP: 1.3},
    {from: 3, bg: 'shop', time: 'dawn', amb: 'birds', trans: 'fade', actors: [A('rafiq', 960, {s: 0.6, mood: 'proud', hold: 'wrench', look: 'cam'})], emo: {3: 'proud'}, fx: [{type: 'rays', k: 1}, {type: 'stars', x: 960, y: 560, line: 3, delay: 0.8}], zoomP: 1.3, props: [{id: 'sign', x: 960, y: 270, s: 0.9, anim: 'none'}]},
    {from: 4, bg: 'shop', time: 'day', amb: 'village', trans: 'whip', actors: [A('rafiq', 800, {s: 0.55, mood: 'happy'}), A('shiuli', 1200, {s: 0.52, mood: 'happy'})], emo: {4: 'happy'}, zoomP: 1.05, cam: {x: [800, 1150]}, props: [{id: 'sign', x: 960, y: 270, s: 0.9, anim: 'none'}], fx: [{type: 'hearts', x: 1000, y: 520, line: 4, delay: 0.5, k: 1}]},
  ],
  Reel3: [
    {from: 0, bg: 'field', time: 'dusk', amb: 'wind', actors: [A('rafiq', 960, {s: 0.6, mood: 'shock', look: 'cam'})], emo: {0: 'shock'},
      cards: [{text: 'জমি বেচার আগে খাড়াও!', kind: 'big', x: 960, y: 250, line: 0, delay: 0.1, color: '#ff5a4d', size: 54, until: 1}],
      fx: [{type: 'impact', x: 960, y: 560, line: 0, delay: 0.05, color: '#ffe27a'}, {type: 'flash', line: 0}], sfx: [{name: 'boom', line: 0, vol: 0.5}], zoomP: 1.3, focusY: 620},
    {from: 1, bg: 'shop', time: 'day', amb: 'hum', trans: 'whip', actors: [A('rafiq', 960, {s: 0.6, hold: 'screwdriver', mood: 'serious', look: 'cam'})], emo: {1: 'serious'},
      cards: [{text: '১', kind: 'big', x: 960, y: 220, line: 1, delay: 0.1, size: 90}, {text: 'হাতের কাম শিখো', kind: 'tag', x: 960, y: 360, line: 1, delay: 0.8}], zoomP: 1.3, props: [{id: 'sign', x: 960, y: 270, s: 0.9, anim: 'none'}]},
    {from: 2, bg: 'agency', time: 'day', amb: 'hum', trans: 'whip', actors: [A('rafiq', 760, {s: 0.55, mood: 'serious'}), A('extra', 1260, {s: 0.55, mood: 'happy', flip: true})],
      props: [{id: 'brochure', x: 1010, y: 830, s: 0.7, front: true, line: 2, delay: 0.3, rot: -4}], cards: [{text: '২', kind: 'big', x: 960, y: 200, line: 2, delay: 0.1, size: 90}, {text: 'সরকার অনুমোদিত এজেন্সি?', kind: 'tag', x: 960, y: 360, line: 2, delay: 0.9}], zoomP: 1.05, cam: {x: [760, 1200]}},
    {from: 3, bg: 'agency', time: 'day', amb: 'hum', trans: 'cut', actors: [A('rafiq', 900, {s: 0.58, hold: 'receipt', mood: 'serious', look: 'down'})],
      cards: [{text: '৩', kind: 'big', x: 960, y: 200, line: 3, delay: 0.1, size: 90}, {text: 'চুক্তিপত্র না বুঝে টাকা নয়', kind: 'tag', x: 960, y: 360, line: 3, delay: 0.9}], zoomP: 1.3, focusY: 620, sfx: [{name: 'page', line: 3, delay: 0.3}]},
    {from: 4, bg: 'lane', time: 'day', amb: 'birds', trans: 'whip', actors: [A('rafiq', 700, {s: 0.55, mood: 'happy', look: 'right'}), A('sumon', 1250, {s: 0.55, mood: 'excited', hold: 'bag'})], emo: {4: 'happy'},
      cards: [{text: 'সেভ করো • শেয়ার করো', kind: 'big', x: 960, y: 230, line: 4, delay: 0.5, size: 46, color: '#6fe0a4'}], zoomP: 1.0, cam: {x: [700, 1250]}, fx: [{type: 'confetti', x: 960, y: 500, line: 4, delay: 0.5, dur: 2.5, k: 0.5}]},
  ],
  Reel4: [
    {from: 0, bg: 'room', time: 'night', amb: 'crickets', actors: [A('ma', 960, {s: 0.58, hold: 'tinbox', mood: 'warm'})], emo: {0: 'sad'},
      props: [{id: 'lamp', x: 1400, y: 960, s: 1.3, anim: 'none'}], zoomP: 1.3, focusY: 600, cards: [{text: '৪ বছরের টাকা', kind: 'price', x: 960, y: 230, line: 0, delay: 1.0, size: 54}]},
    {from: 1, bg: 'room', time: 'night', amb: 'crickets', trans: 'cut', actors: [A('ma', 960, {s: 0.6, mood: 'warm', look: 'down'})],
      props: [{id: 'tinbox', x: 960, y: 1000, s: 1.2, v: 'open', front: true, line: 1, delay: 0.2}, {id: 'lamp', x: 1400, y: 960, s: 1.3, anim: 'none'}], cards: [{text: '৳০ খরচ', kind: 'big', x: 960, y: 220, line: 1, delay: 1.0, size: 60, color: '#6fe0a4'}], zoomP: 1.25, focusY: 640, emo: {1: 'warm'}},
    {from: 2, bg: 'room', time: 'night', amb: 'crickets', trans: 'cut', actors: [A('rafiq', 700, {s: 0.55}), A('ma', 1260, {s: 0.55})], props: [{id: 'lamp', x: 980, y: 960, s: 1.2, anim: 'none'}], emo: {2: ['cry', 'warm']}, zoomP: 1.5},
    {from: 3, bg: 'room', time: 'night', amb: 'crickets', trans: 'cut', actors: [A('rafiq', 700, {s: 0.55, mood: 'cry'}), A('ma', 1260, {s: 0.55})], props: [{id: 'lamp', x: 980, y: 960, s: 1.2, anim: 'none'}], emo: {3: ['warm', 'cry']}, zoomP: 1.5},
    {from: 4, bg: 'courtyard', time: 'dawn', amb: 'birds', trans: 'fade', actors: [A('rafiq', 840, {s: 0.55, mood: 'happy'}), A('ma', 1120, {s: 0.52, mood: 'happy'})], emo: {4: 'happy'}, zoomP: 1.0, fx: [{type: 'rays', k: 0.9}, {type: 'hearts', x: 980, y: 540, line: 4, delay: 0.5, k: 1}]},
  ],
};
