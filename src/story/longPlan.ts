import {ActorSpec, CharId, SectionPlan} from '../types';

const A = (id: CharId, x: number, o: Partial<ActorSpec> = {}): ActorSpec => ({id, x, ...o});

/**
 * Scene plan for the long video. `from` = first line of the shot, counted inside its
 * section of bidesh-ferot-voiceover.md (YouTube variant). Shots end where the next one starts,
 * so every duration comes from the real audio timing.
 */
export const LONG_PLAN: SectionPlan[] = [
  /* 1 ── Hook: Dhaka airport, flashback, rainy night */
  {sec: 1, shots: [
    {from: 0, bg: 'airport', time: 'day', amb: 'airport', actors: [A('rafiq', 1080, {s: 0.58, hold: 'bag', mood: 'sad', look: 'down'})],
      fx: [{type: 'dust', k: 0.8}, {type: 'rays', k: 0.5}],
      cards: [{text: '৳৩২০', kind: 'price', x: 560, y: 360, line: 0, delay: 0.7, tilt: -4, sub: 'পকেটে মোট'}],
      cam: {x: [820, 1060], z: [1.0, 1.1]}, emo: {0: 'sad', 1: 'worry'}, sfx: [{name: 'sting', line: 0, delay: 0.3, vol: 0.3}]},
    {from: 2, bg: 'airport', time: 'sepia', amb: 'airport', trans: 'dip',
      actors: [A('rafiq', 700, {s: 0.58, hold: 'bag', mood: 'happy'}), A('ma', 1130, {s: 0.46, mood: 'warm'}), A('chacha', 1330, {s: 0.46, mood: 'happy'}), A('shiuli', 1520, {s: 0.46, mood: 'warm'})],
      fx: [{type: 'dust', k: 0.6, color: '#ffe2b0'}, {type: 'glow', x: 700, y: 520, r: 360, k: 0.5}], cam: {x: [900, 780], z: [1.02, 1.12]}, sfx: [{name: 'bell', line: 2, delay: 0.2, vol: 0.3}]},
    {from: 3, bg: 'dhakaNight', time: 'night', amb: 'rain', trans: 'fade',
      actors: [A('rafiq', 560, {s: 0.6, hold: 'bag', mood: 'sad', look: 'down', pose: 'walk', walkTo: 1260})],
      fx: [{type: 'rain', k: 1}, {type: 'flash', line: 3, delay: 1.8, color: '#cfe0ff'}], cam: {x: [700, 1180], z: [1.05, 1.12]}, sfx: [{name: 'boom', line: 3, delay: 1.8, vol: 0.25}]},
  ]},

  /* 2 ── Intro CTA: Chacha pops in */
  {sec: 2, shots: [
    {from: 0, bg: 'courtyard', time: 'day', amb: 'village', trans: 'zoom',
      actors: [A('chacha', 880, {s: 0.62, enter: 'pop', enterAt: 0.05}), A('rafiq', 1500, {s: 0.5, hold: 'bag', mood: 'sad', look: 'speaker', enter: 'slideR', enterAt: 0.3})],
      fx: [{type: 'impact', x: 880, y: 560, line: 0, delay: 0.05, color: '#fff'}, {type: 'stars', x: 880, y: 300, line: 1, k: 1}],
      emo: {0: 'comic', 1: ['excited', 'happy']}, cam: {x: [880, 1000], z: [1.05, 1.16]}, sfx: [{name: 'pop', line: 0, vol: 0.5}]},
  ]},

  /* 3 ── বিদায়ের দিন */
  {sec: 3, shots: [
    {from: 0, bg: 'courtyard', time: 'dawn', amb: 'birds',
      actors: [A('rafiq', 860, {s: 0.55, mood: 'sad', hold: 'bag'}), A('ma', 1230, {s: 0.5, mood: 'sad'})],
      cards: [{text: 'চার বছর আগে', kind: 'tag', x: 960, y: 250, line: 0, delay: 0.2, tilt: -3}], cam: {x: [900, 1020], z: [1.0, 1.1]}},
    {from: 1, bg: 'agency', time: 'day', amb: 'hum', trans: 'wipe',
      actors: [A('rafiq', 800, {s: 0.55, mood: 'excited'}), A('extra', 1260, {s: 0.55, mood: 'happy', flip: true})],
      props: [{id: 'brochure', x: 1010, y: 830, s: 0.7, front: true, line: 1, delay: 0.3, rot: -4}, {id: 'moneyBundle', x: 1220, y: 850, s: 0.8, front: true, line: 1, delay: 2.4}],
      cards: [{text: '৩,০০,০০০ ৳', kind: 'price', x: 520, y: 300, line: 1, delay: 1.2, tilt: -3, sub: 'দালালের দাবি'}, {text: '৮০,০০০ ৳/মাস', kind: 'price', x: 1400, y: 330, line: 1, delay: 3.4, tilt: 3, color: '#3fbf7f'}],
      sfx: [{name: 'cash', line: 1, delay: 2.4}], cam: {x: [1000, 920], z: [1.0, 1.1]}},
    {from: 2, bg: 'courtyard', time: 'day', amb: 'village', trans: 'wipe',
      actors: [A('chacha', 440, {s: 0.5}), A('ma', 780, {s: 0.5}), A('rafiq', 1150, {s: 0.52, hold: 'bag'}), A('shiuli', 1500, {s: 0.5})],
      emo: {2: ['warm', 'sad'], 3: ['proud', 'warm'], 4: ['comic', 'happy'], 5: ['warm', 'sad']},
      cards: [{text: 'দক্ষিণের জমি — বাবার শেষ স্মৃতি', kind: 'tag', x: 960, y: 200, line: 2, delay: 0.3, until: 3}], cam: {z: [1.0, 1.1]}},
    {from: 6, bg: 'courtyard', time: 'day', amb: 'village', trans: 'whip',
      actors: [A('rafiq', 760, {s: 0.55, hold: 'bag', mood: 'happy', pose: 'walk', walkTo: 1560}), A('ma', 320, {s: 0.42, mood: 'sad'}), A('shiuli', 460, {s: 0.42, mood: 'sad'}), A('chacha', 160, {s: 0.42, mood: 'happy'})],
      cam: {x: [800, 1250], z: [1.0, 1.08]}, fx: [{type: 'dust', k: 0.6}]},
  ]},

  /* 4 ── মরুভূমির আসল ছবি */
  {sec: 4, shots: [
    {from: 0, bg: 'dubai', time: 'noon', amb: 'wind', trans: 'whip',
      actors: [A('rafiq', 900, {s: 0.55, hold: 'bag', mood: 'shock'})], fx: [{type: 'haze', k: 1}, {type: 'dust', k: 0.7}], cam: {x: [760, 1100], z: [1.0, 1.12]}, sfx: [{name: 'sting', line: 0, vol: 0.3}]},
    {from: 1, bg: 'workersRoom', time: 'day', amb: 'hum', trans: 'fade',
      actors: [A('rafiq', 1000, {s: 0.55, mood: 'worry', look: 'down'})],
      cards: [{text: '১২ জন, একটাই ঘর', kind: 'big', x: 960, y: 260, line: 1, delay: 1.0, color: '#ffd34d', size: 56}],
      fx: [{type: 'haze', k: 0.6}, {type: 'rays', k: 0.6}], cam: {x: [1100, 860], z: [1.0, 1.1]}},
    {from: 2, bg: 'rooftop', time: 'noon', amb: 'wind', trans: 'whip',
      actors: [A('rafiq', 900, {s: 0.55, hold: 'wrench', mood: 'worry', look: 'right'})],
      props: [{id: 'ac', x: 1380, y: 960, s: 1.15, v: 'broken', anim: 'none'}], fx: [{type: 'haze', k: 1}], cam: {x: [900, 1150], z: [1.0, 1.12]}},
    {from: 3, bg: 'rooftop', time: 'noon', amb: 'wind', trans: 'cut',
      actors: [A('rafiq', 760, {s: 0.55, hold: 'wrench', mood: 'worry'}), A('karim', 1280, {s: 0.58, enter: 'pop', enterAt: 0.3})],
      props: [{id: 'ac', x: 1700, y: 960, s: 0.95, v: 'broken', anim: 'none'}],
      emo: {3: 'serious', 4: ['serious', 'worry']}, fx: [{type: 'haze', k: 0.8}], cam: {z: [1.0, 1.12]}},
    {from: 5, bg: 'workersRoom', time: 'night', amb: 'hum', trans: 'dip',
      actors: [A('rafiq', 860, {s: 0.55, pose: 'sit', hold: 'phone', mood: 'serious', look: 'down'})],
      props: [{id: 'notebook', x: 1180, y: 840, s: 0.6, v: 'open', front: true, line: 6, delay: 0.4}],
      fx: [{type: 'glow', x: 940, y: 620, r: 360, color: '#bfe0ff', k: 0.7}], cam: {x: [900, 1040], z: [1.05, 1.2]}, sfx: [{name: 'page', line: 6, delay: 0.4}]},
  ]},

  /* 5 ── উঠান */
  {sec: 5, shots: [
    {from: 0, bg: 'courtyard', time: 'day', amb: 'village', trans: 'whip',
      actors: [A('rafiq', 1700, {s: 0.55, hold: 'bag', mood: 'happy', pose: 'walk', walkTo: 1000}), A('ma', 450, {s: 0.48, mood: 'happy'}), A('shiuli', 640, {s: 0.48, mood: 'happy'}), A('extra2', 280, {s: 0.46, mood: 'happy'})],
      cards: [{text: 'দুল • চকলেট • কম্বল', kind: 'tag', x: 960, y: 220, line: 0, delay: 3.4, tilt: 2}], cam: {x: [1200, 900], z: [1.0, 1.08]}, fx: [{type: 'dust', k: 0.5}]},
    {from: 1, bg: 'courtyard', time: 'day', amb: 'village', trans: 'cut',
      actors: [A('chacha', 700, {s: 0.55}), A('rafiq', 1180, {s: 0.55, hold: 'bag', mood: 'worry'}), A('ma', 380, {s: 0.46, mood: 'warm'}), A('shiuli', 1560, {s: 0.5, mood: 'worry'})],
      emo: {1: ['comic', 'worry']}, cam: {z: [1.0, 1.1]}},
    {from: 2, bg: 'courtyard', time: 'day', amb: 'village', trans: 'cut',
      actors: [A('rafiq', 900, {s: 0.55, mood: 'worry', look: 'down'}), A('chacha', 1300, {s: 0.5, mood: 'shock'}), A('ma', 520, {s: 0.46, mood: 'worry'})],
      props: [{id: 'shirts', x: 1060, y: 990, s: 0.9, front: true, line: 2, delay: 1.0}, {id: 'screwdriver', x: 1160, y: 990, s: 1.0, front: true, line: 2, delay: 3.0, rot: 20, anim: 'fall'}],
      fx: [{type: 'stars', x: 1160, y: 850, line: 2, delay: 3.4, dur: 1.6}], cam: {x: [900, 1120], y: [540, 640], z: [1.0, 1.25]}},
    {from: 3, bg: 'courtyard', time: 'day', amb: 'village', trans: 'cut',
      actors: [A('chacha', 760, {s: 0.55}), A('rafiq', 1150, {s: 0.55, mood: 'worry', look: 'down'}), A('extra', 440, {s: 0.46, mood: 'laugh'}), A('extra2', 1540, {s: 0.46, mood: 'laugh'})],
      emo: {3: ['comic', 'neutral'], 4: ['shock', 'neutral']}, fx: [{type: 'impact', x: 760, y: 520, line: 4, delay: 0.1}], cam: {z: [1.0, 1.1]}},
    {from: 5, bg: 'courtyard', time: 'day', amb: 'wind', trans: 'fade',
      actors: [A('rafiq', 960, {s: 0.55, mood: 'sad', look: 'down'}), A('extra', 480, {s: 0.46, mood: 'laugh', pose: 'walk', walkTo: -200}), A('extra2', 1500, {s: 0.46, mood: 'laugh', pose: 'walk', walkTo: 2200}), A('ma', 300, {s: 0.44, mood: 'sad', pose: 'walk', walkTo: -300})],
      fx: [{type: 'leaves', k: 0.8}], cam: {z: [1.0, 1.14]}},
  ]},

  /* 6 ── চায়ের দোকান + শিউলির বাপের বাড়ি */
  {sec: 6, shots: [
    {from: 0, bg: 'teaStall', time: 'dusk', amb: 'crowd', trans: 'whip',
      actors: [A('chacha', 640, {s: 0.52, mood: undefined}), A('extra', 1000, {s: 0.52, mood: 'shock'}), A('member', 1400, {s: 0.55, hold: 'chai', mood: 'excited'})],
      emo: {0: ['comic', 'neutral'], 1: ['shock', 'neutral'], 2: ['excited', 'shock'], 3: ['comic', 'shock'], 4: 'sarcastic'},
      props: [{id: 'chai', x: 880, y: 700, s: 1.1, anim: 'none', line: 0}],
      fx: [{type: 'steam', x: 850, y: 640, k: 0.8}, {type: 'dust', k: 0.5}], cards: [{text: 'ডাকাত রফিক!', kind: 'big', x: 960, y: 220, line: 4, delay: 0.6, color: '#ff5a4d', size: 60}],
      cam: {x: [900, 1020], z: [1.0, 1.08]}},
    {from: 5, bg: 'veranda', time: 'dusk', amb: 'crickets', trans: 'fade',
      actors: [A('shiuli', 1220, {s: 0.55, mood: 'worry', look: 'left'}), A('extra', 640, {s: 0.52, mood: 'serious'})],
      emo: {6: ['serious', 'sad'], 7: ['proud', 'worry']}, cam: {x: [1000, 940], z: [1.0, 1.12]}},
  ]},

  /* 7 ── বন্ধু সুমন */
  {sec: 7, shots: [
    {from: 0, bg: 'lane', time: 'day', amb: 'birds', trans: 'whip', scroll: 30,
      actors: [A('sumon', 560, {s: 0.56, mood: 'excited', pose: 'walk', walkTo: 1100}), A('rafiq', 1500, {s: 0.55, mood: 'worry', look: 'left'})],
      fx: [{type: 'stars', x: 700, y: 520, line: 0, delay: 1.4, k: 1}], cards: [{text: 'মুখে মধু 🍯'.replace(' 🍯', ''), kind: 'tag', x: 700, y: 300, line: 0, delay: 1.6, tilt: -3}], cam: {x: [800, 1100], z: [1.0, 1.1]}},
    {from: 1, bg: 'lane', time: 'day', amb: 'village', trans: 'cut',
      actors: [A('sumon', 720, {s: 0.56}), A('rafiq', 1250, {s: 0.55, mood: undefined})],
      emo: {1: ['excited', 'serious'], 2: ['sad', 'excited'], 3: ['excited', 'sad'], 4: ['sarcastic', 'shock']},
      props: [{id: 'moneyBundle', x: 960, y: 960, s: 0.9, front: true, line: 1, delay: 1.2, until: 2}, {id: 'coin', x: 1250, y: 880, s: 1.2, front: true, line: 4, delay: 0.2}],
      cards: [{text: '৫০,০০০ → ১,০০,০০০', kind: 'price', x: 960, y: 230, line: 1, delay: 1.0, until: 2, size: 56}, {text: '৳২০০', kind: 'price', x: 1250, y: 300, line: 4, delay: 0.1, size: 60, color: '#e5322d'}], cam: {z: [1.0, 1.1]}},
    {from: 5, bg: 'lane', time: 'dusk', amb: 'crickets', trans: 'fade', scroll: 0,
      actors: [A('rafiq', 700, {s: 0.55, mood: 'sad', look: 'right'}), A('sumon', 1400, {s: 0.5, mood: 'neutral', pose: 'walk', walkTo: 2150})],
      props: [{id: 'phone', x: 1240, y: 900, s: 1.3, v: 'off', line: 5, delay: 1.5}], fx: [{type: 'dust', k: 0.4}], sfx: [{name: 'click', line: 5, delay: 1.5}, {name: 'sting', line: 5, delay: 1.6, vol: 0.3}], cam: {x: [900, 1100], z: [1.0, 1.12]}},
  ]},

  /* 8 ── রাতের উঠান */
  {sec: 8, shots: [
    {from: 0, bg: 'courtyard', time: 'night', amb: 'crickets', trans: 'dip',
      actors: [A('rafiq', 900, {s: 0.55, pose: 'sit', mood: 'sad', look: 'down'})],
      props: [{id: 'stool', x: 900, y: 960, s: 1.45, anim: 'none'}, {id: 'lamp', x: 1350, y: 960, s: 1.3, anim: 'none'}],
      fx: [{type: 'fireflies', k: 1}], cards: [{text: 'বাপের বেচা জমি', kind: 'tag', x: 560, y: 240, line: 0, delay: 1.8, tilt: -2}], cam: {x: [1000, 920], z: [1.0, 1.14]}},
    {from: 1, bg: 'courtyard', time: 'night', amb: 'crickets', trans: 'cut',
      actors: [A('rafiq', 760, {s: 0.55, pose: 'sit', mood: undefined}), A('shiuli', 1300, {s: 0.52})],
      props: [{id: 'stool', x: 760, y: 960, s: 1.45, anim: 'none'}, {id: 'lamp', x: 1030, y: 960, s: 1.1, anim: 'none'}],
      emo: {1: ['sad', 'warm'], 2: ['worry', 'shock'], 3: ['angry', 'worry'], 4: ['warm', 'sad'], 5: ['sad', 'warm'], 6: ['happy', 'neutral']}, fx: [{type: 'fireflies', k: 0.8}], cam: {z: [1.0, 1.12]}},
    {from: 7, bg: 'courtyard', time: 'night', amb: 'crickets', trans: 'cut',
      actors: [A('rafiq', 900, {s: 0.55, pose: 'sit', hold: 'notebook', mood: 'serious', look: 'down'})],
      props: [{id: 'stool', x: 900, y: 960, s: 1.45, anim: 'none'}, {id: 'lamp', x: 1300, y: 960, s: 1.3, anim: 'none'}],
      fx: [{type: 'fireflies', k: 1}], sfx: [{name: 'page', line: 7, delay: 1.2}], cam: {x: [1000, 920], z: [1.05, 1.25]}},
  ]},

  /* 9 ── ফেরিওয়ালা */
  {sec: 9, shots: [
    {from: 0, bg: 'lane', time: 'day', amb: 'birds', trans: 'whip', scroll: 140,
      actors: [A('rafiq', 700, {s: 0.55, mood: 'happy', pose: 'walk', walkTo: 1200})],
      props: [{id: 'bicycle', x: 560, y: 970, s: 0.9, anim: 'none', ride: [560, 1060]}], cam: {z: [1.0, 1.1]}, sfx: [{name: 'bicycle', line: 0, delay: 0.5, vol: 0.4}]},
    {from: 1, bg: 'courtyard', time: 'day', amb: 'village', trans: 'cut',
      actors: [A('rafiq', 700, {s: 0.55, mood: undefined}), A('chacha', 1350, {s: 0.55})],
      props: [{id: 'bicycle', x: 480, y: 970, s: 0.8, v: 'still', anim: 'none'}], emo: {1: ['shout', 'neutral'], 2: ['comic', 'happy']}, cam: {z: [1.0, 1.1]}},
    {from: 3, bg: 'lane', time: 'day', amb: 'birds', trans: 'whip', scroll: 90,
      actors: [A('rafiq', 460, {s: 0.55, mood: 'worry', pose: 'walk', walkTo: 1500})],
      props: [{id: 'dog', x: -200, y: 975, s: 0.7, flip: true, anim: 'none', line: 3, delay: 2.6, ride: [-200, 1250]}],
      cards: [{text: '১ম দিন: ৳০', kind: 'tag', x: 560, y: 220, line: 3, delay: 0.3}, {text: '২য় দিন: কুত্তা!', kind: 'tag', x: 1100, y: 220, line: 3, delay: 2.6, tilt: 3, color: '#e5322d'}],
      sfx: [{name: 'bark', line: 3, delay: 2.7, vol: 0.5}, {name: 'bark', line: 3, delay: 3.2, vol: 0.5}], cam: {x: [800, 1100], z: [1.0, 1.1]}},
    {from: 4, bg: 'courtyard', time: 'day', amb: 'village', trans: 'fade',
      actors: [A('rafiq', 760, {s: 0.55, hold: 'screwdriver', mood: 'happy'}), A('extra2', 1320, {s: 0.52, hold: 'eggs', mood: 'happy'})],
      props: [{id: 'fan', x: 1030, y: 975, s: 0.9, v: 'on', anim: 'none'}], cards: [{text: '২টা ডিম', kind: 'price', x: 1320, y: 260, line: 4, delay: 3.4, size: 56}], cam: {z: [1.0, 1.12]}},
    {from: 5, bg: 'courtyard', time: 'day', amb: 'village', trans: 'cut',
      actors: [A('rafiq', 800, {s: 0.55, hold: 'eggs', mood: 'excited'}), A('shiuli', 1300, {s: 0.52, mood: 'happy'})],
      emo: {5: ['excited', 'happy']}, fx: [{type: 'confetti', x: 960, y: 500, line: 5, delay: 0.6, dur: 2.2, k: 0.7}], cam: {z: [1.0, 1.1]}},
  ]},

  /* 10 ── মেম্বারের ফ্রিজ */
  {sec: 10, shots: [
    {from: 0, bg: 'veranda', bgVariant: 'member', time: 'day', amb: 'crowd', trans: 'whip',
      actors: [A('rafiq', 640, {s: 0.52, hold: 'wrench', mood: 'serious'}), A('member', 1300, {s: 0.58}), A('extra', 260, {s: 0.44, mood: 'excited'}), A('extra2', 1750, {s: 0.44, mood: 'excited'}), A('chacha', 1560, {s: 0.46, mood: 'excited'})],
      props: [{id: 'fridge', x: 960, y: 960, s: 0.95, anim: 'none', until: 3}], emo: {1: ['sarcastic', 'worry']}, cam: {z: [1.0, 1.08]}},
    {from: 2, bg: 'veranda', bgVariant: 'member', time: 'day', amb: 'hum', trans: 'cut',
      actors: [A('rafiq', 640, {s: 0.52, hold: 'wrench', mood: 'worry'}), A('member', 1300, {s: 0.58, mood: 'shock'}), A('extra', 260, {s: 0.44, mood: 'shock'}), A('extra2', 1750, {s: 0.44, mood: 'shock'}), A('chacha', 1560, {s: 0.46, mood: 'shock'})],
      props: [{id: 'fridge', x: 960, y: 960, s: 0.95, anim: 'none', until: 3}, {id: 'fridge', x: 960, y: 960, s: 0.95, v: 'burnt', anim: 'none', line: 3}],
      fx: [{type: 'sparks', x: 960, y: 530, line: 2, delay: 1.0, dur: 1.2}, {type: 'flash', x: 0, y: 0, line: 3}, {type: 'smoke', x: 960, y: 540, line: 3, k: 1.3}, {type: 'impact', x: 960, y: 500, line: 3, delay: 0.05, color: '#ffb84a'}],
      sfx: [{name: 'zap', line: 2, delay: 1.0}, {name: 'boom', line: 3, delay: 0.0, vol: 0.8}], cam: {x: [960, 960], y: [540, 600], z: [1.05, 1.3]}},
    {from: 4, bg: 'veranda', bgVariant: 'member', time: 'day', amb: 'crowd', trans: 'cut',
      actors: [A('rafiq', 640, {s: 0.52, hold: 'wrench', mood: 'worry'}), A('member', 1300, {s: 0.58}), A('extra', 260, {s: 0.44, mood: 'laugh'}), A('extra2', 1750, {s: 0.44, mood: 'laugh'}), A('chacha', 1560, {s: 0.46})],
      props: [{id: 'fridge', x: 960, y: 960, s: 0.95, v: 'burnt', anim: 'none'}], fx: [{type: 'smoke', x: 960, y: 540, k: 1.0}],
      emo: {4: ['angry', 'worry'], 5: ['comic', 'laugh']}, cam: {z: [1.0, 1.1]}},
    {from: 6, bg: 'room', time: 'night', amb: 'crickets', trans: 'dip',
      actors: [A('rafiq', 900, {s: 0.55, pose: 'sit', hold: 'notebook', mood: 'serious', look: 'down'})],
      props: [{id: 'stool', x: 900, y: 960, s: 1.45, anim: 'none'}], cards: [{text: 'ভুলটা কোথায়?', kind: 'tag', x: 1300, y: 260, line: 6, delay: 0.8}], cam: {x: [980, 900], z: [1.05, 1.22]}, sfx: [{name: 'page', line: 6, delay: 1.4}, {name: 'page', line: 6, delay: 3.0}]},
    {from: 7, bg: 'rooftop', time: 'dusk', amb: 'wind', trans: 'fade',
      actors: [A('karim', 1050, {s: 0.62, hold: 'phone'}), A('rafiq', 450, {s: 0.4, mood: 'worry', hide: true})],
      emo: {7: ['serious', 'worry']}, cards: [{text: 'ফোনে করিম ভাই', kind: 'tag', x: 960, y: 200, line: 7, delay: 0.2}], cam: {z: [1.05, 1.18]}, sfx: [{name: 'click', line: 7, delay: 0.0}]},
    {from: 8, bg: 'veranda', bgVariant: 'member', time: 'dawn', amb: 'birds', trans: 'fade',
      actors: [A('rafiq', 700, {s: 0.55, mood: 'serious', pose: 'walk', walkTo: 1000}), A('member', 1450, {s: 0.58, mood: 'neutral'})],
      props: [{id: 'fridge', x: 1220, y: 960, s: 0.9, v: 'burnt', anim: 'none'}], fx: [{type: 'rays', k: 0.7}], cam: {z: [1.0, 1.1]}},
    {from: 9, bg: 'veranda', bgVariant: 'member', time: 'day', amb: 'village', trans: 'cut',
      actors: [A('rafiq', 760, {s: 0.55, hold: 'wrench'}), A('member', 1360, {s: 0.58})],
      props: [{id: 'fridge', x: 1060, y: 960, s: 0.9, anim: 'none'}], fx: [{type: 'stars', x: 1060, y: 560, line: 10, delay: 0.2, dur: 2, color: '#8dffb0'}],
      emo: {9: ['warm', 'neutral'], 10: 'happy', 11: ['proud', 'warm']}, cam: {z: [1.0, 1.12]}, sfx: [{name: 'ding', line: 10, delay: 0.3}]},
  ]},

  /* 11 ── সাফল্য: তিন নিয়ম */
  {sec: 11, shots: [
    {from: 0, bg: 'shop', time: 'day', amb: 'village', trans: 'whip',
      actors: [A('rafiq', 960, {s: 0.55, hold: 'wrench', mood: 'proud'}), A('extra', 480, {s: 0.46, mood: 'happy'}), A('extra2', 1480, {s: 0.46, mood: 'happy', hold: 'eggs'})],
      props: [{id: 'sign', x: 960, y: 270, s: 0.9, anim: 'pop', line: 0, delay: 0.3}], cam: {z: [1.0, 1.1]}},
    {from: 1, bg: 'shop', time: 'day', amb: 'hum', trans: 'cut',
      actors: [A('rafiq', 1250, {s: 0.55, mood: 'proud', hold: 'notebook'})],
      cards: [{text: '১. যা পারি না, তা কমু না', kind: 'big', x: 640, y: 300, line: 1, delay: 1.4, size: 48, until: 2}, {text: '২. কথা দিলে, সময়মতো হাজির', kind: 'big', x: 640, y: 300, line: 2, delay: 0.2, size: 48, until: 3}, {text: '৩. রোজ রাতে ১ ঘণ্টা শেখা', kind: 'big', x: 640, y: 300, line: 3, delay: 0.2, size: 48}], cam: {x: [1100, 1000], z: [1.0, 1.1]}},
    {from: 4, bg: 'shop', time: 'day', amb: 'village', trans: 'cut',
      actors: [A('rafiq', 1000, {s: 0.55, mood: 'proud'}), A('extra', 520, {s: 0.4, mood: 'happy'}), A('extra', 680, {s: 0.4, mood: 'happy', flip: true}), A('extra2', 1360, {s: 0.4, mood: 'happy'}), A('sumon', 1520, {s: 0.4, mood: 'happy'})],
      props: [{id: 'sign', x: 960, y: 270, s: 0.9, anim: 'none'}], cards: [{text: '৫ জন শিখছে', kind: 'price', x: 960, y: 200, line: 4, delay: 2.2, size: 56, color: '#3fbf7f'}], fx: [{type: 'confetti', x: 960, y: 500, line: 4, delay: 2.2, dur: 2, k: 0.5}], cam: {z: [1.0, 1.1]}},
    {from: 5, bg: 'shop', time: 'day', amb: 'village', trans: 'cut',
      actors: [A('rafiq', 800, {s: 0.55, mood: 'proud'}), A('member', 1400, {s: 0.58, mood: 'happy'})],
      props: [{id: 'fan', x: 1100, y: 975, s: 1.0, v: 'on', anim: 'none'}], cam: {z: [1.0, 1.12]}},
  ]},

  /* 12 ── দরজায় কে? */
  {sec: 12, shots: [
    {from: 0, bg: 'shop', time: 'day', amb: 'village', trans: 'whip',
      actors: [A('sumon', 700, {s: 0.55, mood: undefined}), A('rafiq', 1250, {s: 0.55})],
      props: [{id: 'broom', x: 1500, y: 980, s: 0.9, line: 2, delay: 2.4}], fx: [{type: 'dust', k: 0.5}],
      emo: {0: 'neutral', 1: ['sad', 'neutral'], 2: ['serious', 'shock']}, cam: {z: [1.0, 1.1]}},
    {from: 3, bg: 'shop', time: 'day', amb: 'village', trans: 'cut',
      actors: [A('chacha', 640, {s: 0.55}), A('rafiq', 1260, {s: 0.55, mood: 'serious'}), A('sumon', 1700, {s: 0.44, mood: 'worry', hold: 'broom'})],
      emo: {3: 'sad', 4: ['sad', 'serious'], 5: ['serious', 'sad'], 6: ['serious', 'sad'], 7: ['worry', 'warm'], 8: ['proud', 'warm']}, cam: {z: [1.0, 1.12]}},
  ]},

  /* 13 ── মায়ের কৌটা */
  {sec: 13, shots: [
    {from: 0, bg: 'room', time: 'night', amb: 'crickets', trans: 'dip',
      actors: [A('ma', 900, {s: 0.55, hold: 'tinbox', mood: 'warm'}), A('rafiq', 1380, {s: 0.55, mood: 'neutral'})],
      props: [{id: 'lamp', x: 1700, y: 960, s: 1.2, anim: 'none'}], cam: {x: [1000, 1040], z: [1.0, 1.12]}, sfx: [{name: 'click', line: 0, delay: 1.6}]},
    {from: 1, bg: 'room', time: 'night', amb: 'crickets', trans: 'cut',
      actors: [A('ma', 820, {s: 0.55, hold: 'tinbox'}), A('rafiq', 1300, {s: 0.55})],
      props: [{id: 'lamp', x: 1060, y: 960, s: 1.2, anim: 'none'}], emo: {1: ['warm', 'sad'], 2: ['sad', 'warm'], 3: ['warm', 'sad'], 4: ['cry', 'warm'], 5: ['warm', 'cry']}, cam: {x: [1000, 1060], z: [1.05, 1.22]}},
    {from: 6, bg: 'room', time: 'night', amb: 'crickets', trans: 'cut',
      actors: [A('rafiq', 1000, {s: 0.55, hold: 'receipt', mood: 'warm', look: 'down'}), A('ma', 1480, {s: 0.5, mood: 'proud'})],
      props: [{id: 'lamp', x: 380, y: 960, s: 1.2, anim: 'none'}], fx: [{type: 'glow', x: 1000, y: 560, r: 340, k: 0.6}, {type: 'stars', x: 1000, y: 620, line: 6, delay: 2.6, dur: 3, color: '#fff3b0'}],
      cards: [{text: 'দক্ষিণের জমির বায়না রশিদ', kind: 'tag', x: 960, y: 190, line: 6, delay: 1.2}], cam: {x: [1000, 1000], z: [1.05, 1.3]}, sfx: [{name: 'tada', line: 6, delay: 2.6, vol: 0.3}]},
  ]},

  /* 14 ── Message */
  {sec: 14, shots: [
    {from: 0, bg: 'field', time: 'dawn', amb: 'birds', trans: 'whip',
      actors: [A('rafiq', 960, {s: 0.5, mood: 'warm'}), A('ma', 640, {s: 0.44, mood: 'warm'}), A('shiuli', 1280, {s: 0.44, mood: 'warm'}), A('chacha', 380, {s: 0.4, mood: 'happy'}), A('karim', 1540, {s: 0.4, mood: 'happy'}), A('sumon', 220, {s: 0.36, mood: 'happy'}), A('member', 1700, {s: 0.4, mood: 'happy'})],
      fx: [{type: 'rays', k: 0.9}, {type: 'leaves', k: 0.5}], cam: {x: [960, 960], z: [1.12, 1.0]}},
    {from: 1, bg: 'field', time: 'dusk', amb: 'wind', trans: 'fade',
      actors: [A('rafiq', 960, {s: 0.55, mood: 'sad', look: 'down'})],
      cards: [{text: 'চাকরি', kind: 'big', x: 480, y: 300, line: 1, delay: 0.6, color: '#ffd34d', size: 54}, {text: 'টাকা', kind: 'big', x: 960, y: 220, line: 1, delay: 2.0, color: '#ffd34d', size: 54}, {text: 'মানুষ', kind: 'big', x: 1440, y: 300, line: 1, delay: 3.0, color: '#ffd34d', size: 54}],
      fx: [{type: 'coins', x: 960, y: 500, line: 1, delay: 2.0, dur: 1.6, k: 0.6}, {type: 'leaves', k: 0.6}], cam: {z: [1.0, 1.12]}},
    {from: 2, bg: 'field', time: 'dawn', amb: 'birds', trans: 'fade',
      actors: [A('rafiq', 960, {s: 0.6, mood: 'proud', hold: 'screwdriver'})],
      cards: [{text: 'দক্ষতা', kind: 'big', x: 960, y: 230, line: 2, delay: 1.2, size: 60}], fx: [{type: 'rays', k: 1}, {type: 'stars', x: 960, y: 520, line: 2, delay: 1.4, k: 1}], cam: {z: [1.0, 1.15]}},
    {from: 3, bg: 'field', time: 'day', amb: 'birds', trans: 'cut',
      actors: [A('rafiq', 960, {s: 0.58, mood: 'warm', gesture: 4})],
      props: [{id: 'coin', x: 1250, y: 900, s: 1.3, line: 3, delay: 2.0}], cards: [{text: 'পকেট খালি ≠ হার', kind: 'big', x: 960, y: 230, line: 3, delay: 1.4, size: 52}], cam: {z: [1.0, 1.12]}},
    {from: 4, bg: 'shop', time: 'dawn', amb: 'birds', trans: 'whip',
      actors: [A('rafiq', 800, {s: 0.55, mood: 'proud', hold: 'notebook'})],
      props: [{id: 'clock', x: 1300, y: 960, s: 1.5, anim: 'pop', line: 4, delay: 0.4}], cards: [{text: '১ ঘণ্টা × ৬ মাস', kind: 'price', x: 960, y: 220, line: 4, delay: 2.6, size: 56, color: '#3fbf7f'}], fx: [{type: 'rays', k: 0.6}], cam: {z: [1.0, 1.14]}},
  ]},

  /* 15 ── End CTA */
  {sec: 15, shots: [
    {from: 0, bg: 'shop', time: 'dusk', amb: 'village', trans: 'fade',
      actors: [A('chacha', 900, {s: 0.62}), A('rafiq', 1500, {s: 0.5, mood: 'happy'})],
      emo: {0: ['comic', 'happy']}, fx: [{type: 'stars', x: 900, y: 300, line: 0, delay: 2.6, k: 0.8}], cam: {z: [1.05, 1.16]}},
  ]},

  /* 16 ── Punch */
  {sec: 16, shots: [
    {from: 0, bg: 'shop', time: 'dusk', amb: 'village', trans: 'cut',
      actors: [A('chacha', 700, {s: 0.58}), A('rafiq', 1250, {s: 0.55, mood: 'proud'})],
      props: [{id: 'blanket', x: 700, y: 560, s: 1.0, line: 0, delay: 2.8, front: true, anim: 'fall'}],
      emo: {0: ['comic', 'happy'], 1: ['shout', 'comic']}, fx: [{type: 'impact', x: 1250, y: 520, line: 1, delay: 0.05, color: '#ffe27a'}, {type: 'confetti', x: 960, y: 500, line: 1, delay: 0.3, dur: 2, k: 0.8}], sfx: [{name: 'tada', line: 1, delay: 0.2, vol: 0.4}], cam: {z: [1.0, 1.1]}},
  ]},
];
