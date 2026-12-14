import React from 'react';
import {CharSpec} from './characters';
import {Emo, blinkAmount} from './emotion';
import {MouthP} from './mouth';
import {PropArt} from './props';
import {PropId} from '../types';
import {darken, hash, lighten} from '../engine/util';

export type CharProps = {
  spec: CharSpec;
  uid: string;
  t: number;
  mouth: MouthP;
  speaking: boolean;
  env: number;          // 0..1 speech energy
  emo: Emo;
  lookX: number;        // -1..1
  lookY: number;
  pose: 'stand' | 'sit' | 'walk';
  walk: number;         // walk phase (radians)
  gesture: number;
  hold?: PropId;
  holdHand: 'r' | 'l';
  squash: number;       // comic squash & stretch (-0.2..0.2)
  cry?: boolean;
  laugh?: boolean;
  shock?: boolean;
  worry?: boolean;
};

const rad = (d: number) => d;

/* ───────────────────────── arms ───────────────────────── */
type ArmP = {a1: number; a2: number; hand: 'relax' | 'open' | 'point' | 'fist' | 'hold'};

const armsFor = (p: CharProps): {r: ArmP; l: ArmP; lift: number} => {
  const {t, speaking, env, gesture} = p;
  const ph = hash(p.spec.id) * 6.28;
  const br = Math.sin(t * 1.55 + ph);
  const e = 0.55 + env * 0.9;
  let r: ArmP = {a1: 7 + br, a2: 14, hand: 'relax'};
  let l: ArmP = {a1: 7 - br, a2: 12, hand: 'relax'};
  let lift = 0;
  if (speaking) {
    const g = gesture % 6;
    const s5 = Math.sin(t * 5.2 + ph);
    if (g === 0) r = {a1: 38, a2: 142 + s5 * 17 * e, hand: 'open'};
    else if (g === 1) { r = {a1: 52 + Math.sin(t * 3) * 6, a2: 112 + s5 * 12 * e, hand: 'open'}; l = {a1: 50 + Math.sin(t * 3 + 1) * 6, a2: 108 + s5 * 10 * e, hand: 'open'}; }
    else if (g === 2) r = {a1: 78, a2: 96 + Math.sin(t * 6) * 5 * e, hand: 'point'};
    else if (g === 3) r = {a1: -4, a2: 218 + Math.sin(t * 4) * 5, hand: 'open'};
    else if (g === 4) { r = {a1: 58, a2: 132 + s5 * 8, hand: 'open'}; l = {a1: 58, a2: 132 - s5 * 8, hand: 'open'}; lift = 7; }
    else { r = {a1: 40, a2: 150 + s5 * 18 * e, hand: 'fist'}; l = {a1: 36, a2: 140 - s5 * 18 * e, hand: 'open'}; }
  }
  if (p.laugh) { r = {a1: -2, a2: 236, hand: 'open'}; l = {a1: 14, a2: 40, hand: 'relax'}; }
  if (p.cry) { r = {a1: 12 + Math.sin(t * 2.4) * 4, a2: 192 + Math.sin(t * 2.4) * 10, hand: 'fist'}; }
  if (p.shock) { r = {a1: 64, a2: 168, hand: 'open'}; l = {a1: 64, a2: 168, hand: 'open'}; lift = 8; }
  if (p.worry && !speaking) { r = {a1: -6, a2: 246, hand: 'fist'}; l = {a1: -6, a2: 246, hand: 'fist'}; }
  if (p.hold) {
    const h = p.holdHand === 'r' ? 'r' : 'l';
    const held: ArmP = {a1: 22, a2: 62, hand: 'hold'};
    if (p.hold === 'bag' || p.hold === 'suitcase') held.a2 = 10, held.a1 = 8;
    if (p.hold === 'notebook') { held.a1 = 24; held.a2 = 118; }
    if (p.hold === 'screwdriver' || p.hold === 'wrench') { held.a1 = 30; held.a2 = 140; }
    if (p.hold === 'tinbox') { held.a1 = 20; held.a2 = 100; }
    if (p.hold === 'receipt') { held.a1 = 24; held.a2 = 128; }
    if (p.hold === 'broom' || p.hold === 'pump') { held.a1 = 14; held.a2 = 40; }
    if (h === 'r') r = held; else l = held;
  }
  return {r, l, lift};
};

/* ───────────────────────── hands ───────────────────────── */
const Hand: React.FC<{k: ArmP['hand']; skin: string; shade: string; hold?: PropId; fid: string}> = ({k, skin, shade, hold}) => {
  const fingers = (n: number, spread: number, len: number) =>
    Array.from({length: n}).map((_, i) => {
      const a = (i - (n - 1) / 2) * spread;
      return <rect key={i} x={-4.5} y={0} width={9} height={len - (i === 0 || i === n - 1 ? 7 : 0)} rx={4.5} fill={skin} stroke={shade} strokeWidth={1} transform={`translate(${(i - (n - 1) / 2) * 9},34) rotate(${a})`} />;
    });
  return (
    <g>
      {k === 'open' && (<g>{fingers(4, 9, 34)}<ellipse cx={0} cy={24} rx={22} ry={26} fill={skin} stroke={shade} strokeWidth={1} /><ellipse cx={-22} cy={22} rx={7} ry={17} fill={skin} stroke={shade} strokeWidth={1} transform="rotate(25 -22 22)" /></g>)}
      {k === 'relax' && (<g><ellipse cx={0} cy={28} rx={19} ry={30} fill={skin} stroke={shade} strokeWidth={1} /><path d="M-10 52 q10 12 20 0" stroke={shade} strokeWidth={2} fill="none" opacity={0.5} /><ellipse cx={-17} cy={26} rx={6} ry={15} fill={skin} stroke={shade} strokeWidth={1} transform="rotate(14 -17 26)" /></g>)}
      {k === 'fist' && (<g><rect x={-20} y={6} width={40} height={42} rx={16} fill={skin} stroke={shade} strokeWidth={1} /><path d="M-14 30 h28 M-14 38 h28" stroke={shade} strokeWidth={1.6} opacity={0.5} /><ellipse cx={-14} cy={14} rx={7} ry={12} fill={skin} stroke={shade} strokeWidth={1} /></g>)}
      {k === 'point' && (<g><rect x={-19} y={6} width={38} height={36} rx={14} fill={skin} stroke={shade} strokeWidth={1} /><rect x={-5} y={30} width={11} height={44} rx={5.5} fill={skin} stroke={shade} strokeWidth={1} /></g>)}
      {k === 'hold' && (<g><rect x={-20} y={4} width={40} height={40} rx={16} fill={skin} stroke={shade} strokeWidth={1} /><path d="M-14 22 h28 M-14 30 h28" stroke={shade} strokeWidth={1.6} opacity={0.5} /></g>)}
      {hold && k === 'hold' && <g transform="translate(0,26)"><PropArt id={hold} held /></g>}
    </g>
  );
};

/* ───────────────────────── limbs ───────────────────────── */
const Arm: React.FC<{side: 1 | -1; a: ArmP; spec: CharSpec; uid: string; sw: number; hold?: PropId; handHeld: boolean}> = ({side, a, spec, uid, sw, hold, handHeld}) => {
  const sl = spec.top.sleeve;
  const clothUp = spec.top.c1;
  const upperCloth = true;
  const foreCloth = sl === 'long';
  const rolled = sl === 'rolled';
  const skinId = `sk-${uid}`;
  const sleeveColor = spec.top.style === 'vest' ? null : clothUp;
  const rotUp = -side * a.a1;
  const rotFore = -side * (a.a2 - a.a1);
  const saree = spec.top.style === 'saree';
  return (
    <g transform={`translate(${side * sw},-1148) rotate(${rotUp})`}>
      {/* upper arm */}
      <g transform="scale(1.3,1)"><path d="M-26 -8 Q-30 120 -21 262 L21 262 Q30 120 26 -8 Z" fill={`url(#${skinId})`} /></g>
      {upperCloth && sleeveColor && (
        <path transform="scale(1.3,1)" d={saree || sl === 'short' ? 'M-28 -12 Q-32 60 -27 138 L27 138 Q32 60 28 -12 Z' : 'M-28 -12 Q-31 130 -24 262 L24 262 Q31 130 28 -12 Z'} fill={sleeveColor} stroke={darken(sleeveColor, 0.2)} strokeWidth={1.2} />
      )}
      {/* forearm */}
      <g transform={`translate(0,258) rotate(${rotFore})`}>
        <g transform="scale(1.3,1)"><path d="M-21 0 Q-23 120 -14 236 L14 236 Q23 120 21 0 Z" fill={`url(#${skinId})`} /></g>
        {foreCloth && sleeveColor && <path transform="scale(1.3,1)" d="M-22 -2 Q-25 120 -17 228 L17 228 Q25 120 22 -2 Z" fill={sleeveColor} stroke={darken(sleeveColor, 0.2)} strokeWidth={1.2} />}
        {foreCloth && <rect x={-18} y={222} width={36} height={10} rx={4} fill={darken(sleeveColor ?? '#888', 0.12)} />}
        {rolled && <rect x={-24} y={-2} width={48} height={22} rx={8} fill={darken(clothUp, 0.1)} stroke={darken(clothUp, 0.3)} strokeWidth={1} />}
        {spec.acc.includes('bangles') && a.hand !== 'hold' && [0, 1, 2, 3].map((i) => <rect key={i} x={-16} y={216 - i * 5} width={32} height={3.2} rx={1.6} fill={i % 2 ? '#e6c25a' : '#c8465a'} />)}
        {spec.acc.includes('watch') && side === -1 && <rect x={-16} y={210} width={32} height={14} rx={4} fill="#2a2a30" stroke="#999" strokeWidth={1} />}
        <g transform="translate(0,234)">
          <Hand k={a.hand} skin={spec.skin[1]} shade={spec.skin[2]} hold={handHeld ? hold : undefined} fid={uid} />
        </g>
      </g>
    </g>
  );
};

/* ───────────────────────── mouth ───────────────────────── */
const Mouth: React.FC<{m: MouthP; emo: Emo; spec: CharSpec; uid: string; talk: boolean}> = ({m, emo, spec, uid, talk}) => {
  const mw = 25 * m.w * (spec.female ? 0.92 : 1) * (1 + (emo.smile > 1 ? 0.08 * (emo.smile - 1) : 0));
  const smile = emo.smile * 5.4;
  const cyL = -smile - emo.smirk * 3.5;
  const cyR = -smile + emo.smirk * 1.5;
  const extra = !talk ? emo.mouthOpen : emo.mouthOpen * 0.4;
  const o = Math.max(m.o * (spec.female ? 0.9 : 1), extra);
  const lipC = spec.lip;
  const lipD = darken(lipC, 0.25);
  const cav = `M ${-mw} ${cyL} Q ${-mw * 0.5} 0 0 0 Q ${mw * 0.5} 0 ${mw} ${cyR} Q ${mw * 0.62} ${o * 1.12 + cyR * 0.3} 0 ${o} Q ${-mw * 0.62} ${o * 1.12 + cyL * 0.3} ${-mw} ${cyL} Z`;
  const lowerBand = `M ${-mw * 0.96} ${cyL + 1.5} Q ${-mw * 0.62} ${o * 1.12 + cyL * 0.3} 0 ${o} Q ${mw * 0.62} ${o * 1.12 + cyR * 0.3} ${mw * 0.96} ${cyR + 1.5} Q ${mw * 0.5} ${o + 13} 0 ${o + 13.5} Q ${-mw * 0.5} ${o + 13} ${-mw * 0.96} ${cyL + 1.5} Z`;
  const upperBand = `M ${-mw} ${cyL} Q ${-mw * 0.5} 0 0 0 Q ${mw * 0.5} 0 ${mw} ${cyR} Q ${mw * 0.55} -9 ${mw * 0.12} -9.5 Q 0 -6.5 ${-mw * 0.12} -9.5 Q ${-mw * 0.55} -9 ${-mw} ${cyL} Z`;
  const clip = `mc-${uid}`;
  const open = o > 1.2;
  return (
    <g>
      <defs><clipPath id={clip}><path d={cav} /></clipPath></defs>
      {open && (
        <g>
          <path d={cav} fill="#35090f" />
          <g clipPath={`url(#${clip})`}>
            {m.teeth > 0.05 && <rect x={-mw * 0.8} y={-1} width={mw * 1.6} height={Math.min(8.5, o * 0.55) * m.teeth + 1.5} rx={2} fill="#f4efe3" />}
            {m.tongue > 0.05 && <ellipse cx={0} cy={o * 0.95} rx={mw * 0.55} ry={Math.max(2, o * 0.4) * m.tongue + 2} fill="#c4586a" />}
            {m.teeth > 0.7 && o > 8 && <rect x={-mw * 0.7} y={o - 5} width={mw * 1.4} height={5} rx={2} fill="#efe9dc" opacity={0.85} />}
          </g>
        </g>
      )}
      <path d={upperBand} fill={lipC} />
      <path d={lowerBand} fill={lighten(lipC, 0.08)} />
      <path d={`M ${-mw * 0.4} ${o + 7} Q 0 ${o + 10} ${mw * 0.4} ${o + 7}`} stroke={lighten(lipC, 0.35)} strokeWidth={1.6} fill="none" opacity={0.55} strokeLinecap="round" />
      {!open && <path d={`M ${-mw} ${cyL} Q ${-mw * 0.5} 1.5 0 1.5 Q ${mw * 0.5} 1.5 ${mw} ${cyR}`} stroke={lipD} strokeWidth={2.2} fill="none" strokeLinecap="round" />}
      {m.tuck > 0.5 && <path d={`M ${-mw * 0.5} ${o * 0.3} q ${mw * 0.5} 6 ${mw} 0`} fill="#f4efe3" opacity={0.9} />}
      <path d={`M ${-mw - 1} ${cyL - 1} q -3 2 -1 6 M ${mw + 1} ${cyR - 1} q 3 2 1 6`} stroke={darken(lipC, 0.3)} strokeWidth={1.4} fill="none" opacity={0.5} strokeLinecap="round" />
    </g>
  );
};

/* ───────────────────────── eyes + brows ───────────────────────── */
const Eye: React.FC<{side: 1 | -1; spec: CharSpec; emo: Emo; blink: number; lx: number; ly: number; uid: string}> = ({side, spec, emo, blink, lx, ly, uid}) => {
  const rx = 17.5 * (spec.female ? 1.04 : 1);
  const ry = 9.6 * emo.open * (spec.female ? 1.08 : 1);
  const clip = `ec-${uid}-${side}`;
  const lid = Math.min(1, blink + (1 - Math.min(1, emo.open)) * 0.35);
  const lidY = -ry + 2 * ry * lid;
  const shape = `M ${-rx} 0 Q 0 ${-ry * 2.05} ${rx} 0 Q 0 ${ry * 1.55} ${-rx} 0 Z`;
  return (
    <g transform={`translate(${side * 34},-13)`}>
      <defs><clipPath id={clip}><path d={shape} /></clipPath></defs>
      {/* eye socket shadow */}
      <ellipse cx={0} cy={-3} rx={rx + 7} ry={ry + 9} fill={spec.skin[2]} opacity={0.28} />
      <path d={shape} fill="#efe8da" />
      <g clipPath={`url(#${clip})`}>
        <g transform={`translate(${lx * 6},${ly * 3})`}>
          <circle r={8.6} fill={spec.eye} />
          <circle r={8.6} fill="none" stroke="#0c0704" strokeWidth={1.6} />
          <circle r={4.2} fill="#070403" />
          <circle cx={-3} cy={-3.4} r={2.2} fill="#fff" opacity={0.9} />
          <circle cx={3} cy={3} r={1.1} fill="#fff" opacity={0.5} />
        </g>
        <rect x={-rx - 2} y={-ry * 2.2} width={rx * 2 + 4} height={Math.max(0, lidY + ry * 2.2)} fill={spec.skin[1]} />
        <path d={`M ${-rx} ${lidY} H ${rx}`} stroke={spec.skin[2]} strokeWidth={2} />
      </g>
      <path d={`M ${-rx - 1} 1 Q 0 ${-ry * 2.15 + lidY * 0.2 + (lid > 0 ? lid * ry * 1.9 : 0)} ${rx + 1} 1`} stroke="#120a06" strokeWidth={spec.female ? 3.6 : 3} fill="none" strokeLinecap="round" />
      {spec.female && <path d={`M ${side * (rx - 1)} -1 q ${side * 8} -3 ${side * 11} -8`} stroke="#120a06" strokeWidth={2.4} fill="none" strokeLinecap="round" />}
      <path d={`M ${-rx + 2} ${-ry * 2.5} Q 0 ${-ry * 3.1} ${rx - 2} ${-ry * 2.5}`} stroke={spec.skin[2]} strokeWidth={1.6} fill="none" opacity={0.55} />
      <path d={`M ${-rx + 3} ${ry * 1.6} Q 0 ${ry * 2.1} ${rx - 3} ${ry * 1.6}`} stroke={spec.skin[2]} strokeWidth={1.4} fill="none" opacity={spec.age ? 0.55 : 0.25} />
    </g>
  );
};

const Brow: React.FC<{side: 1 | -1; spec: CharSpec; emo: Emo}> = ({side, spec, emo}) => {
  const th = 7.2 * spec.brow * (spec.female ? 0.72 : 1);
  const lift = emo.lift + (side === -1 ? emo.asym : 0);
  const tilt = emo.tilt * (side === 1 ? 1 : 1);
  const w = 21;
  const rot = side * tilt * -0.62; // inner brow raise
  return (
    <g transform={`translate(${side * 34},${-44 - lift}) rotate(${rot})`}>
      <path d={`M ${-w} 4 Q ${-w * 0.2} ${-th * 1.2} ${w} ${side === 1 ? 2 : 2} L ${w} ${2 + th * 0.55} Q ${-w * 0.15} ${-th * 0.5 + th * 0.45} ${-w} ${4 + th}  Z`} fill={spec.id === 'chacha' || spec.id === 'ma' ? '#d9d4c8' : spec.id === 'member' || spec.id === 'extra' ? '#6d6a64' : '#1a120c'} opacity={0.96} transform={`scale(${side},1)`} />
    </g>
  );
};

/* ───────────────────────── head ───────────────────────── */
const Head: React.FC<{p: CharProps; blink: number}> = ({p, blink}) => {
  const {spec, emo, uid, t} = p;
  const rx = spec.faceW;
  const ry = 96;
  const j = spec.jaw;
  const yaw = p.lookX * 0.9;
  const skinG = `hg-${uid}`;
  const face = `M ${-rx} -8 C ${-rx} -66 ${-rx * 0.72} ${-ry} 0 ${-ry} C ${rx * 0.72} ${-ry} ${rx} -66 ${rx} -8 C ${rx} 34 ${rx * j + 8} 74 ${rx * j * 0.5} ${ry * 0.9} Q 0 ${ry + 10} ${-rx * j * 0.5} ${ry * 0.9} C ${-rx * j - 8} 74 ${-rx} 34 ${-rx} -8 Z`;
  const hairC = spec.hair;
  const hairD = darken(hairC, 0.35);
  const sk = spec.skin;
  const nose = spec.nose;
  const talk = p.speaking;
  const kind = spec.hairStyle;
  const sareeC = spec.top.c1, sareeT = spec.top.c2;
  const fh = (
    <>
      {/* forehead / cheek shading */}
      <ellipse cx={-rx * 0.28} cy={-58} rx={rx * 0.5} ry={26} fill={sk[0]} opacity={0.5} />
      <ellipse cx={rx * 0.62} cy={26} rx={rx * 0.34} ry={46} fill={sk[2]} opacity={0.22} />
      <ellipse cx={-rx * 0.62} cy={30} rx={rx * 0.28} ry={34} fill={sk[0]} opacity={0.2} />
      <ellipse cx={-rx * 0.5} cy={34} rx={20} ry={13} fill="#d4534a" opacity={emo.cheek} />
      <ellipse cx={rx * 0.5} cy={34} rx={20} ry={13} fill="#d4534a" opacity={emo.cheek} />
      <path d={`M ${-rx * 0.7} 70 Q 0 ${ry + 4} ${rx * 0.7} 70 L ${rx * 0.5} ${ry * 0.92} Q 0 ${ry + 12} ${-rx * 0.5} ${ry * 0.92} Z`} fill={sk[2]} opacity={0.18} />
    </>
  );
  return (
    <g>
      <defs>
        <linearGradient id={skinG} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={sk[0]} /><stop offset="0.55" stopColor={sk[1]} /><stop offset="1" stopColor={sk[2]} />
        </linearGradient>
        <pattern id={`stub-${uid}`} width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="0.9" fill="#1a1410" /><circle cx="4.5" cy="4.2" r="0.8" fill="#1a1410" />
        </pattern>
        <clipPath id={`fc-${uid}`}><path d={face} /></clipPath>
      </defs>

      {/* hair / cloth behind head */}
      {kind === 'short' && <path d={`M ${-rx - 6} -6 C ${-rx - 10} -96 ${-rx * 0.5} ${-ry - 24} 0 ${-ry - 22} C ${rx * 0.5} ${-ry - 24} ${rx + 10} -96 ${rx + 6} -6 Q ${rx} -46 0 -52 Q ${-rx} -46 ${-rx - 6} -6 Z`} fill={hairC} />}
      {kind === 'slick' && <path d={`M ${-rx - 6} -4 C ${-rx - 12} -100 ${-rx * 0.4} ${-ry - 34} ${rx * 0.2} ${-ry - 30} C ${rx * 0.7} ${-ry - 28} ${rx + 12} -96 ${rx + 6} -4 Q ${rx} -52 0 -58 Q ${-rx} -50 ${-rx - 6} -4 Z`} fill={hairC} />}
      {kind === 'saree' && <path d={`M ${-rx - 4} 40 C ${-rx - 16} -60 ${-rx * 0.6} ${-ry - 14} 0 ${-ry - 14} C ${rx * 0.6} ${-ry - 14} ${rx + 16} -60 ${rx + 4} 40 Z`} fill={hairC} />}

      {/* ears */}
      {kind !== 'saree' && [-1, 1].map((s) => (
        <g key={s} transform={`translate(${s * (rx - 2)},4)`}>
          <ellipse cx={s * 6} cy={0} rx={11} ry={20} fill={sk[1]} />
          <ellipse cx={s * 6} cy={2} rx={5.5} ry={12} fill={sk[2]} opacity={0.5} />
        </g>
      ))}

      {/* face */}
      <path d={face} fill={`url(#${skinG})`} />
      <g clipPath={`url(#fc-${uid})`}>
        {fh}
        {spec.facial === 'stubble' && <path d={`M ${-rx} 6 Q ${-rx * 0.5} 22 -26 40 Q 0 44 26 40 Q ${rx * 0.5} 22 ${rx} 6 L ${rx} ${ry + 20} L ${-rx} ${ry + 20} Z`} fill={`url(#stub-${uid})`} opacity={0.5} />}
        {spec.facial === 'greyBeard' && <path d={`M ${-rx} -2 Q ${-rx * 0.6} 20 -30 34 Q 0 30 30 34 Q ${rx * 0.6} 20 ${rx} -2 L ${rx} ${ry + 20} L ${-rx} ${ry + 20} Z`} fill="#6b6762" opacity={0.85} />}
        {spec.facial === 'greyBeard' && <path d={`M ${-rx} -2 Q ${-rx * 0.6} 20 -30 34 Q 0 30 30 34 Q ${rx * 0.6} 20 ${rx} -2 L ${rx} ${ry + 20} L ${-rx} ${ry + 20} Z`} fill={`url(#stub-${uid})`} opacity={0.6} />}
        {spec.facial === 'moustacheThick' && <ellipse cx={0} cy={ry} rx={rx} ry={20} fill={sk[2]} opacity={0.12} />}
      </g>

      {/* aging */}
      {spec.age >= 1 && (
        <g stroke={sk[2]} strokeWidth={2} fill="none" opacity={spec.age === 2 ? 0.5 : 0.34} strokeLinecap="round">
          <path d={`M -34 ${-62 - emo.lift * 0.4} Q 0 ${-67 - emo.lift * 0.4} 34 ${-62 - emo.lift * 0.4}`} />
          <path d={`M -28 ${-72 - emo.lift * 0.4} Q 0 ${-77 - emo.lift * 0.4} 28 ${-72 - emo.lift * 0.4}`} />
          <path d="M -60 -12 q -6 2 -10 8 M -60 -4 q -6 4 -9 12 M 60 -12 q 6 2 10 8 M 60 -4 q 6 4 9 12" />
          <path d="M -26 6 Q -34 34 -30 56 M 26 6 Q 34 34 30 56" />
        </g>
      )}
      {spec.age === 2 && <g stroke={sk[2]} strokeWidth={2} fill="none" opacity={0.3}><path d="M -44 22 Q -50 40 -40 58 M 44 22 Q 50 40 40 58" /><path d="M -22 -50 q -3 6 0 12 M 22 -50 q 3 6 0 12" /></g>}

      {/* features – shift with yaw for a 3D feel */}
      <g transform={`translate(${yaw * 7},0)`}>
        <Eye side={-1} spec={spec} emo={emo} blink={blink} lx={p.lookX} ly={p.lookY} uid={uid} />
        <Eye side={1} spec={spec} emo={emo} blink={blink} lx={p.lookX} ly={p.lookY} uid={uid} />
        <Brow side={-1} spec={spec} emo={emo} />
        <Brow side={1} spec={spec} emo={emo} />
        {/* nose */}
        <g transform={`translate(${yaw * 3},0) scale(${nose})`}>
          <path d="M 5 -22 Q 11 6 15 22" stroke={sk[2]} strokeWidth={4} fill="none" opacity={0.3} strokeLinecap="round" />
          <path d="M -6 -22 Q -9 4 -12 20" stroke={sk[0]} strokeWidth={3} fill="none" opacity={0.45} strokeLinecap="round" />
          <ellipse cx={0} cy={24} rx={15.5} ry={11.5} fill={sk[1]} />
          <ellipse cx={-3} cy={20} rx={7} ry={5} fill={sk[0]} opacity={0.7} />
          <path d="M -16 28 Q -20 20 -12 17 M 16 28 Q 20 20 12 17" stroke={sk[2]} strokeWidth={2} fill="none" opacity={0.6} />
          <ellipse cx={-7} cy={31} rx={3.8} ry={2.6} fill="#2b1409" opacity={0.85} />
          <ellipse cx={7} cy={31} rx={3.8} ry={2.6} fill="#2b1409" opacity={0.85} />
        </g>
        {/* philtrum */}
        <path d="M -4 38 Q 0 46 4 38" stroke={sk[2]} strokeWidth={1.6} fill="none" opacity={0.3} />
        {/* mouth */}
        <g transform="translate(0,57)">
          <Mouth m={p.mouth} emo={emo} spec={spec} uid={uid} talk={talk} />
        </g>
        {/* facial hair on top */}
        {spec.facial === 'moustache' && <path d="M -30 48 Q -14 40 0 44 Q 14 40 30 48 Q 14 54 0 50 Q -14 54 -30 48 Z" fill="#150f0b" opacity={0.95} />}
        {spec.facial === 'moustacheThick' && <path d="M -46 54 Q -26 36 0 44 Q 26 36 46 54 Q 40 62 24 52 Q 0 50 -24 52 Q -40 62 -46 54 Z" fill="#6b6762" />}
        {spec.facial === 'greyBeard' && <path d="M -34 50 Q -16 40 0 44 Q 16 40 34 50 Q 16 56 0 52 Q -16 56 -34 50 Z" fill="#3c3935" />}
        {spec.facial === 'whiteBeard' && (
          <g>
            <path d={`M ${-rx + 4} 0 C ${-rx - 6} 40 ${-rx + 12} 100 -18 ${ry + 78} Q 0 ${ry + 96} 18 ${ry + 78} C ${rx - 12} 100 ${rx + 6} 40 ${rx - 4} 0 C ${rx - 14} 40 ${rx * 0.55} 58 30 54 L 22 70 Q 0 78 -22 70 L -30 54 C ${-rx * 0.55} 58 ${-rx + 14} 40 ${-rx + 4} 0 Z`} fill="#ece8de" stroke="#cfc9ba" strokeWidth={1.4} />
            <path d={`M -28 52 Q -12 40 0 45 Q 12 40 28 52 Q 12 58 0 54 Q -12 58 -28 52 Z`} fill="#f4f1e8" stroke="#cfc9ba" strokeWidth={1} />
            <path d={`M -20 96 q 4 30 -2 56 M 0 98 q 3 36 0 62 M 20 96 q -4 30 2 56`} stroke="#d1cbbd" strokeWidth={2} fill="none" opacity={0.7} />
          </g>
        )}
      </g>

      {/* hair front / headwear */}
      {kind === 'short' && (
        <g>
          <path d={`M ${-rx - 4} -12 C ${-rx - 6} -82 ${-rx * 0.4} ${-ry - 12} 6 ${-ry - 10} C ${rx * 0.6} ${-ry - 10} ${rx + 6} -78 ${rx + 3} -12 C ${rx - 6} -40 ${rx * 0.4} -62 ${rx * 0.1} -70 C ${-rx * 0.3} -60 ${-rx * 0.6} -52 ${-rx - 4} -12 Z`} fill={hairC} />
          <path d={`M ${-rx * 0.5} -${ry - 6} Q 0 -${ry + 4} ${rx * 0.5} -${ry - 8}`} stroke={lighten(hairC, 0.3)} strokeWidth={3} fill="none" opacity={0.5} />
        </g>
      )}
      {kind === 'slick' && (
        <g>
          <path d={`M ${-rx - 4} -10 C ${-rx - 8} -86 ${-rx * 0.4} ${-ry - 22} ${rx * 0.2} ${-ry - 20} C ${rx * 0.8} ${-ry - 18} ${rx + 8} -80 ${rx + 3} -10 C ${rx - 4} -44 ${rx * 0.3} -64 -${rx * 0.2} -72 C ${-rx * 0.5} -62 ${-rx * 0.8} -48 ${-rx - 4} -10 Z`} fill={hairC} />
          <path d={`M ${-rx * 0.6} ${-ry + 4} Q ${rx * 0.1} ${-ry - 16} ${rx * 0.7} ${-ry + 2}`} stroke={lighten(hairC, 0.45)} strokeWidth={4} fill="none" opacity={0.55} />
          <path d={`M ${-rx * 0.2} -70 Q ${rx * 0.2} -88 ${rx * 0.5} -78`} stroke={hairD} strokeWidth={2} fill="none" />
        </g>
      )}
      {kind === 'bald' && (
        <g>
          <ellipse cx={-rx * 0.2} cy={-ry * 0.8} rx={rx * 0.45} ry={14} fill="#fff" opacity={0.16} />
          <path d={`M ${-rx + 2} -20 Q ${-rx - 8} -4 ${-rx + 4} 14 Q ${-rx + 12} -4 ${-rx + 8} -22 Z M ${rx - 2} -20 Q ${rx + 8} -4 ${rx - 4} 14 Q ${rx - 12} -4 ${rx - 8} -22 Z`} fill={hairC} />
        </g>
      )}
      {kind === 'topi' && (
        <g>
          <path d={`M ${-rx + 2} -18 Q ${-rx - 6} 0 ${-rx + 6} 20 Q ${-rx + 12} 0 ${-rx + 10} -20 Z M ${rx - 2} -18 Q ${rx + 6} 0 ${rx - 6} 20 Q ${rx - 12} 0 ${rx - 10} -20 Z`} fill="#eeeae0" />
          <path d={`M ${-rx - 2} -46 C ${-rx} -${ry + 36} ${rx} -${ry + 36} ${rx + 2} -46 Q 0 -34 ${-rx - 2} -46 Z`} fill="#f6f3ea" stroke="#cfc9b6" strokeWidth={2} />
          <path d={`M ${-rx - 2} -46 Q 0 -34 ${rx + 2} -46 L ${rx + 2} -58 Q 0 -46 ${-rx - 2} -58 Z`} fill="#e7e2d4" stroke="#cfc9b6" strokeWidth={1.4} />
          {[-0.6, -0.3, 0, 0.3, 0.6].map((k) => <path key={k} d={`M ${rx * k} -64 L ${rx * k * 0.9} ${-ry - 26}`} stroke="#d7d1bf" strokeWidth={1.6} />)}
          {[-70, -86, -102, -118].map((y) => <path key={y} d={`M ${-rx * 0.8} ${y + 40} Q 0 ${y + 30} ${rx * 0.8} ${y + 40}`} stroke="#d7d1bf" strokeWidth={1.4} fill="none" />)}
        </g>
      )}
      {kind === 'beanie' && (
        <g>
          <path d={`M ${-rx - 6} -34 C ${-rx - 6} -${ry + 34} ${rx + 6} -${ry + 34} ${rx + 6} -34 Q 0 -26 ${-rx - 6} -34 Z`} fill="#26324a" stroke="#161d2c" strokeWidth={1.5} />
          <path d={`M ${-rx - 8} -34 Q 0 -24 ${rx + 8} -34 L ${rx + 8} -52 Q 0 -42 ${-rx - 8} -52 Z`} fill="#33415f" stroke="#161d2c" strokeWidth={1.4} />
          {[-0.7, -0.35, 0, 0.35, 0.7].map((k) => <path key={k} d={`M ${rx * k} -46 L ${rx * k * 0.85} -${ry + 24}`} stroke="#1c2538" strokeWidth={1.4} />)}
          <path d={`M ${-rx + 2} -30 q 6 -16 14 -4 M ${rx - 2} -30 q -6 -16 -14 -4`} stroke={hairC} strokeWidth={5} fill="none" />
        </g>
      )}
      {kind === 'saree' && (
        <g>
          <path d={`M ${-rx - 26} 150 C ${-rx - 34} 30 ${-rx - 26} -${ry + 6} 0 -${ry + 30} C ${rx + 26} -${ry + 6} ${rx + 34} 30 ${rx + 26} 150 L ${rx + 6} 120 C ${rx + 8} 40 ${rx + 2} -50 0 -76 C ${-rx - 2} -50 ${-rx - 8} 40 ${-rx - 6} 120 Z`} fill={sareeC} stroke={darken(sareeC, 0.25)} strokeWidth={1.5} />
          <path d={`M ${-rx - 6} 120 C ${-rx - 8} 40 ${-rx - 2} -50 0 -76 C ${rx + 2} -50 ${rx + 8} 40 ${rx + 6} 120`} stroke={sareeT} strokeWidth={8} fill="none" />
          <path d={`M ${-rx - 6} 120 C ${-rx - 8} 40 ${-rx - 2} -50 0 -76 C ${rx + 2} -50 ${rx + 8} 40 ${rx + 6} 120`} stroke={spec.top.c3} strokeWidth={2} fill="none" strokeDasharray="6 5" />
          <path d={`M ${-rx * 0.5} -58 Q 0 -86 ${rx * 0.5} -58 Q 0 -70 ${-rx * 0.5} -58 Z`} fill={hairC} />
        </g>
      )}

      {/* accessories */}
      {spec.acc.includes('glasses') && (
        <g stroke="#1b1612" strokeWidth={4} fill="#cfe8ff" fillOpacity={0.12}>
          <circle cx={-34 + yaw * 7} cy={-13} r={25} /><circle cx={34 + yaw * 7} cy={-13} r={25} />
          <path d={`M ${-9 + yaw * 7} -16 Q ${yaw * 7} -22 ${9 + yaw * 7} -16`} fill="none" />
          <path d={`M ${-59 + yaw * 7} -14 L ${-rx - 6} -8 M ${59 + yaw * 7} -14 L ${rx + 6} -8`} fill="none" />
          <path d={`M ${-48 + yaw * 7} -26 l 8 -4`} stroke="#fff" strokeWidth={3} opacity={0.7} fill="none" />
        </g>
      )}
      {spec.acc.includes('sunglassesHead') && (
        <g transform={`translate(0,${-ry - 2}) rotate(-8)`}>
          <ellipse cx={-22} cy={0} rx={20} ry={11} fill="#151515" stroke="#c9a34a" strokeWidth={2.4} />
          <ellipse cx={22} cy={0} rx={20} ry={11} fill="#151515" stroke="#c9a34a" strokeWidth={2.4} />
          <path d="M -3 -1 q 3 -3 6 0" stroke="#c9a34a" strokeWidth={2.4} fill="none" />
          <path d="M -30 -5 l 8 -3" stroke="#fff" strokeWidth={2.4} opacity={0.5} />
        </g>
      )}
      {p.emo.sweat > 0.25 && [0, 1].map((i) => {
        const k = ((t * 1.4 + i * 0.5) % 1);
        return <path key={i} d="M 0 0 q 5 9 0 14 q -5 -5 0 -14 Z" fill="#bfe4ff" opacity={(1 - k) * 0.9} transform={`translate(${rx * 0.85 + i * 10},${-60 + k * 26})`} />;
      })}
      {p.emo.tears > 0.4 && [-1, 1].map((s) => {
        const k = (t * 0.9 + (s === 1 ? 0.4 : 0)) % 1;
        return (
          <g key={s}>
            <path d={`M ${s * 36} -4 Q ${s * 40} 20 ${s * 36} 46`} stroke="#bfe4ff" strokeWidth={4} fill="none" opacity={0.35} strokeLinecap="round" />
            <path d="M 0 0 q 6 11 0 17 q -6 -6 0 -17 Z" fill="#cdeaff" opacity={0.9 * (1 - k)} transform={`translate(${s * 36},${6 + k * 64})`} />
          </g>
        );
      })}
    </g>
  );
};

/* ───────────────────────── body ───────────────────────── */
const Legs: React.FC<{p: CharProps; uid: string}> = ({p, uid}) => {
  const {spec, walk, pose} = p;
  const b = spec.bottom;
  const walking = pose === 'walk';
  const sw = walking ? Math.sin(walk) * 22 : 0;
  const sh = spec.shoes;
  const trouser = b.style === 'trousers' || b.style === 'jeans';
  const hw = 92 * spec.build;
  const Leg: React.FC<{side: 1 | -1; ang: number}> = ({side, ang}) => (
    <g transform={`translate(${side * hw * 0.55},-780) rotate(${ang})`}>
      {trouser ? (
        <>
          <path d={`M ${-hw * 0.62} 0 L ${hw * 0.62} 0 L ${hw * 0.5} 380 L ${hw * 0.4} 770 L ${-hw * 0.4} 770 L ${-hw * 0.5} 380 Z`} fill={b.c1} />
          <path d={`M ${hw * 0.1} 0 L ${hw * 0.62} 0 L ${hw * 0.4} 770 L ${hw * 0.15} 770 Z`} fill={b.c2} opacity={0.35} />
          <path d={`M ${-hw * 0.42} 760 h ${hw * 0.84}`} stroke={b.c2} strokeWidth={6} />
          {b.style === 'jeans' && <path d={`M ${-hw * 0.5} 380 q ${hw * 0.5} 14 ${hw} 0`} stroke={b.c2} strokeWidth={3} fill="none" opacity={0.6} />}
        </>
      ) : (
        <path d={`M ${-hw * 0.34} 560 L ${hw * 0.34} 560 L ${hw * 0.3} 770 L ${-hw * 0.3} 770 Z`} fill={spec.skin[1]} />
      )}
      <path d={`M ${-hw * 0.45} 760 Q ${-hw * 0.6} 790 ${-hw * 0.5 + side * -4} 800 L ${hw * 0.9} 800 Q ${hw * 0.85} 770 ${hw * 0.42} 760 Z`} fill={sh} stroke={darken(sh, 0.3)} strokeWidth={2} transform={`translate(${side * 8},0)`} />
      {spec.bottom.style === 'lungi' && <rect x={-hw * 0.46} y={766} width={hw * 0.92} height={8} fill={spec.skin[1]} />}
    </g>
  );
  return (
    <g>
      <Leg side={-1} ang={-sw} />
      <Leg side={1} ang={sw} />
    </g>
  );
};

const Skirt: React.FC<{p: CharProps}> = ({p}) => {
  const {spec, walk, pose, t} = p;
  const b = spec.bottom;
  const sway = (pose === 'walk' ? Math.sin(walk) * 9 : 0) + Math.sin(t * 1.1) * 1.5;
  const w = 150 * spec.build;
  if (b.style === 'lungi') {
    const id = `lg-${p.uid}`;
    return (
      <g>
        <defs>
          <pattern id={id} width="34" height="34" patternUnits="userSpaceOnUse">
            <rect width="34" height="34" fill={b.c1} /><path d="M0 0H34M0 0V34" stroke={b.c2} strokeWidth="4" opacity={0.85} /><path d="M17 0V34M0 17H34" stroke={b.c2} strokeWidth="1.6" opacity={0.6} />
          </pattern>
        </defs>
        <path d={`M ${-w * 0.82} -830 L ${w * 0.82} -830 L ${w * 0.9 + sway} -70 Q 0 -50 ${-w * 0.9 + sway} -70 Z`} fill={`url(#${id})`} stroke={darken(b.c1, 0.35)} strokeWidth={1.6} />
        <path d={`M ${-w * 0.82} -830 Q 0 -800 ${w * 0.82} -830`} stroke={darken(b.c1, 0.4)} strokeWidth={6} fill="none" />
        <path d={`M ${w * 0.1} -820 L ${w * 0.3 + sway * 0.4} -80 M ${-w * 0.3} -820 L ${-w * 0.45 + sway * 0.4} -80`} stroke={darken(b.c1, 0.4)} strokeWidth={2} opacity={0.4} />
        <ellipse cx={-30} cy={-14} rx={46} ry={14} fill={spec.skin[1]} />
        <ellipse cx={30} cy={-14} rx={46} ry={14} fill={spec.skin[1]} />
        <path d={`M ${-70} -10 h 80 M ${-10} -10 h 80`} stroke={p.spec.shoes} strokeWidth={9} strokeLinecap="round" />
      </g>
    );
  }
  // saree skirt
  return (
    <g>
      <path d={`M ${-w * 0.78} -840 L ${w * 0.78} -840 L ${w * 0.96 + sway} -44 Q 0 -24 ${-w * 0.96 + sway} -44 Z`} fill={b.c1} stroke={darken(b.c1, 0.25)} strokeWidth={1.6} />
      <path d={`M ${-w * 0.96 + sway} -44 Q 0 -24 ${w * 0.96 + sway} -44 L ${w * 0.95 + sway} -78 Q 0 -58 ${-w * 0.95 + sway} -78 Z`} fill={b.c2} />
      {[-0.5, -0.2, 0.1, 0.4].map((k) => <path key={k} d={`M ${w * k * 0.7} -830 Q ${w * k * 0.9 + sway * 0.4} -450 ${w * k + sway} -70`} stroke={darken(b.c1, 0.3)} strokeWidth={2.4} fill="none" opacity={0.4} />)}
      <ellipse cx={-30 + sway * 0.4} cy={-16} rx={40} ry={11} fill={p.spec.skin[1]} />
      <ellipse cx={34 + sway * 0.4} cy={-16} rx={40} ry={11} fill={p.spec.skin[1]} />
    </g>
  );
};

const Torso: React.FC<{p: CharProps}> = ({p}) => {
  const {spec, uid} = p;
  const t = spec.top;
  const sw = (spec.female ? 122 : 146) * spec.build;
  const cw = (spec.female ? 114 : 136) * spec.build;
  const ww = (spec.female ? 92 : 124) * spec.build;
  const hw = (spec.female ? 120 : 130) * spec.build;
  const cloth = `cl-${uid}`;
  const gid = `ck-${uid}`;
  const body = `M ${-sw} -1168 Q ${-sw - 6} -1120 ${-cw} -1050 L ${-ww} -930 Q ${-hw} -860 ${-hw} -790 L ${hw} -790 Q ${hw} -860 ${ww} -930 L ${cw} -1050 Q ${sw + 6} -1120 ${sw} -1168 Q 0 -1198 ${-sw} -1168 Z`;
  const long = t.style === 'panjabi';
  const longBody = `M ${-sw} -1168 Q ${-sw - 6} -1120 ${-cw} -1050 L ${-ww} -930 Q ${-hw - 14} -760 ${-hw - 34} -470 L ${hw + 34} -470 Q ${hw + 14} -760 ${ww} -930 L ${cw} -1050 Q ${sw + 6} -1120 ${sw} -1168 Q 0 -1198 ${-sw} -1168 Z`;
  const bodyPath = long ? longBody : body;
  const base = t.style === 'saree' ? t.c3 : t.c1;
  const sk = spec.skin;
  return (
    <g>
      <defs>
        <linearGradient id={cloth} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={lighten(base, 0.12)} /><stop offset="0.5" stopColor={base} /><stop offset="1" stopColor={darken(base, 0.28)} />
        </linearGradient>
        <pattern id={gid} width="26" height="26" patternUnits="userSpaceOnUse">
          <rect width="26" height="26" fill="none" /><path d="M0 0H26M0 0V26" stroke={t.c2} strokeWidth="5" opacity={0.7} /><path d="M13 0V26M0 13H26" stroke={t.c2} strokeWidth="1.6" opacity={0.5} />
        </pattern>
      </defs>
      {/* neck */}
      <path d={`M -34 -1230 L 34 -1230 L 40 -1180 Q 0 -1156 -40 -1180 Z`} fill={sk[1]} />
      <path d={`M -34 -1230 L 34 -1230 L 36 -1200 Q 0 -1176 -36 -1200 Z`} fill={sk[2]} opacity={0.45} />
      {/* torso */}
      <path d={bodyPath} fill={`url(#${cloth})`} stroke={darken(base, 0.35)} strokeWidth={1.8} />
      {t.style === 'checkShirt' && <path d={bodyPath} fill={`url(#${gid})`} opacity={0.9} />}
      {t.style === 'checkShirt' && (<g><path d="M 0 -1180 V -790" stroke={darken(t.c1, 0.4)} strokeWidth={2.4} />{[-1120, -1040, -960, -880].map((y) => <circle key={y} cx={4} cy={y} r={3.4} fill="#f4efe4" />)}<path d={`M -30 -1196 L 0 -1150 L -4 -1180 Z M 30 -1196 L 0 -1150 L 4 -1180 Z`} fill={t.c3} stroke={darken(t.c3, 0.3)} strokeWidth={1.4} /><rect x={-70} y={-1040} width={44} height={46} rx={4} fill="none" stroke={darken(t.c1, 0.4)} strokeWidth={2} /></g>)}
      {t.style === 'panjabi' && (<g><path d="M 0 -1190 V -1040" stroke={darken(t.c1, 0.35)} strokeWidth={2.4} />{[-1150, -1110, -1070].map((y) => <circle key={y} cx={5} cy={y} r={3.4} fill={t.c2} />)}<path d={`M -24 -1200 Q 0 -1170 24 -1200`} stroke={darken(t.c1, 0.3)} strokeWidth={5} fill="none" /><path d={`M ${-hw - 24} -470 L ${-hw - 20} -620 M ${hw + 24} -470 L ${hw + 20} -620`} stroke={darken(t.c1, 0.3)} strokeWidth={2} opacity={0.5} /></g>)}
      {t.style === 'panjabi' && spec.id === 'member' && (<g><path d={`M ${-sw + 4} -1160 L ${-cw + 4} -1000 L ${-ww} -930 L ${-ww - 6} -830 L -8 -830 L -10 -1150 Z M ${sw - 4} -1160 L ${cw - 4} -1000 L ${ww} -930 L ${ww + 6} -830 L 8 -830 L 10 -1150 Z`} fill={t.c2} stroke="#111" strokeWidth={1.5} /><path d="M 0 -1150 V -830" stroke="#111" strokeWidth={2} />{[-1090, -1040, -990, -940].map((y) => <circle key={y} cx={-2} cy={y} r={4} fill="#b78b3b" />)}</g>)}
      {t.style === 'coverall' && (<g><path d="M 0 -1190 V -790" stroke="#a8481b" strokeWidth={3} /><path d={`M -30 -1198 L 0 -1150 L -6 -1184 Z M 30 -1198 L 0 -1150 L 6 -1184 Z`} fill={t.c3} /><rect x={-84} y={-1010} width={48} height={52} rx={4} fill="none" stroke={t.c3} strokeWidth={3} /><rect x={-ww - hw} y={-920} width={(ww + hw) * 2} height={14} fill={t.c2} opacity={0.9} transform="translate(0,0)" /><rect x={-ww - hw} y={-1010} width={(ww + hw) * 2} height={10} fill={t.c2} opacity={0.0} /></g>)}
      {t.style === 'fancyShirt' && (<g><path d={`M -34 -1198 L 0 -1120 L 34 -1198 L 16 -1204 L 0 -1170 L -16 -1204 Z`} fill={t.c3} /><path d={`M 0 -1120 V -790`} stroke={t.c3} strokeWidth={2.4} />{Array.from({length: 22}).map((_, i) => <circle key={i} cx={((i * 37) % 160) - 80} cy={-1100 + ((i * 53) % 280)} r={7} fill={t.c2} opacity={0.5} />)}</g>)}
      {t.style === 'vest' && (<g><path d={`M ${-sw + 18} -1168 L ${-sw + 18} -1000 M ${sw - 18} -1168 L ${sw - 18} -1000`} stroke="none" /><path d={`M -34 -1190 Q 0 -1110 34 -1190 L 34 -1160 Q 0 -1070 -34 -1160 Z`} fill={sk[1]} /><path d={`M ${-sw} -1168 Q 0 -1100 ${sw} -1168 L ${sw - 12} -1120 Q 0 -1050 ${-sw + 12} -1120 Z`} fill={t.c2} opacity={0.0} /></g>)}
      {t.style === 'saree' && (<g>
        {/* blouse sleeves hint + pallu */}
        <path d={`M ${-sw} -1168 Q ${-sw - 6} -1120 ${-cw} -1050 L ${cw} -1050 Q ${sw + 6} -1120 ${sw} -1168 Q 0 -1198 ${-sw} -1168 Z`} fill={t.c3} stroke={darken(t.c3, 0.3)} strokeWidth={1.4} />
        <path d={`M ${-sw + 4} -1168 L ${sw + 30} -1010 L ${sw + 8} -820 L ${sw - 34} -820 L ${sw - 20} -1000 Z`} fill={t.c1} stroke={darken(t.c1, 0.3)} strokeWidth={1.6} />
        <path d={`M ${-sw + 4} -1168 L ${sw + 30} -1010`} stroke={t.c2} strokeWidth={10} />
        <path d={`M ${-cw} -1050 L ${-ww} -930 Q ${-hw} -860 ${-hw} -790 L ${hw} -790 Q ${hw} -860 ${ww} -930 L ${sw - 30} -1000 Z`} fill={t.c1} stroke={darken(t.c1, 0.3)} strokeWidth={1.4} />
        {[-0.3, 0, 0.3].map((k) => <path key={k} d={`M ${hw * k} -940 q ${k * 20} 60 ${k * 30} 150`} stroke={darken(t.c1, 0.3)} strokeWidth={2.2} fill="none" opacity={0.5} />)}
        <path d={`M ${-ww} -930 Q 0 -910 ${ww} -930`} stroke={t.c2} strokeWidth={8} fill="none" opacity={0.9} />
      </g>)}
      {spec.acc.includes('chain') && <path d={`M -26 -1190 Q 0 -1100 26 -1190`} stroke="#e5be4a" strokeWidth={5} fill="none" />}
      {spec.acc.includes('gamcha') && (<g><path d={`M ${-sw + 6} -1176 Q 0 -1120 ${sw - 6} -1176 L ${sw - 6} -1146 Q 0 -1090 ${-sw + 6} -1146 Z`} fill="#c9403a" stroke="#7e1f1a" strokeWidth={1.5} /><path d={`M ${-sw + 10} -1160 Q 0 -1106 ${sw - 10} -1160`} stroke="#f1ead8" strokeWidth={3} fill="none" strokeDasharray="8 6" /></g>)}
      {spec.acc.includes('shawl') && (<g><path d={`M ${-sw - 8} -1176 Q ${-sw - 14} -1020 ${-sw + 6} -900 L ${-sw + 60} -920 Q ${-sw + 40} -1030 ${-sw + 50} -1160 Z`} fill="#7c2f3a" stroke="#4d1a22" strokeWidth={1.5} /><path d={`M ${-sw - 6} -1150 L ${-sw + 50} -1150`} stroke="#d4a64a" strokeWidth={3} /></g>)}
    </g>
  );
};

const SitLower: React.FC<{p: CharProps}> = ({p}) => {
  const {spec} = p;
  const b = spec.bottom;
  const w = 150 * spec.build;
  const col = b.c1;
  const skirt = b.style === 'lungi' || b.style === 'sareeSkirt';
  return (
    <g>
      <rect x={-6} y={-770} width={330} height={96} rx={44} fill={col} stroke={darken(col, 0.3)} strokeWidth={1.6} />
      <rect x={262} y={-720} width={92} height={330} rx={34} fill={skirt ? spec.skin[1] : col} stroke={darken(col, 0.3)} strokeWidth={1.6} />
      {skirt && <path d={`M ${-w * 0.8} -842 L ${w * 0.8} -842 L 340 -770 L 340 -600 L 270 -520 L ${-w * 0.9} -440 Z`} fill={col} stroke={darken(col, 0.3)} strokeWidth={1.6} />}
      {skirt && <path d={`M ${-w * 0.9} -470 L 300 -560 L 340 -600`} stroke={b.c2} strokeWidth={14} fill="none" />}
      <path d={`M 258 -396 Q 250 -366 270 -360 L 410 -360 Q 400 -388 350 -396 Z`} fill={spec.shoes} stroke={darken(spec.shoes, 0.3)} strokeWidth={2} />
    </g>
  );
};

/* ───────────────────────── composite ───────────────────────── */
export const Character: React.FC<CharProps> = (p) => {
  const {spec, t, emo, uid} = p;
  const ph = hash(spec.id) * 6.28;
  const breath = Math.sin(t * 1.55 + ph);
  const sit = p.pose === 'sit';
  const walking = p.pose === 'walk';
  const bob = walking ? Math.abs(Math.sin(p.walk)) * -12 : 0;
  const shake = emo.shake ? Math.sin(t * 22) * 4 * emo.shake : 0;
  const arms = armsFor(p);
  const talkBob = p.speaking ? Math.sin(t * 7 + ph) * 3 * p.env : 0;
  const roll = Math.sin(t * 0.7 + ph) * 1.1 + (p.speaking ? Math.sin(t * 4.3 + ph * 2) * 1.8 * (0.3 + p.env) : 0) + emo.headTilt + (p.laugh ? Math.sin(t * 11) * 2 : 0);
  const headY = -breath * 1.6 + talkBob + emo.headDown + shake * 0.4 + (arms.lift ? -arms.lift * 0.4 : 0);
  const blink = blinkAmount(t, spec.id + uid, emo.open);
  const s = spec.height;
  const sw = (spec.female ? 122 : 146) * spec.build;
  const skinId = `sk-${uid}`;
  const sk = spec.skin;
  const rLook = p.lookX;
  const sitDrop = sit ? 380 : 0;
  const skirt = spec.bottom.style === 'lungi' || spec.bottom.style === 'sareeSkirt';
  return (
    <g transform={`scale(${s},${s * (1 + p.squash)}) translate(0,${bob})`}>
      <defs>
        <linearGradient id={skinId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={sk[0]} /><stop offset="0.5" stopColor={sk[1]} /><stop offset="1" stopColor={sk[2]} />
        </linearGradient>
      </defs>
      <ellipse cx={0} cy={6} rx={170 * spec.build} ry={26} fill="#000" opacity={0.22} />
      <g transform={`translate(0,${sitDrop})`}>
        {/* legs */}
        {sit && <SitLower p={p} />}
        {!sit && !skirt && <Legs p={p} uid={uid} />}
        {!sit && skirt && (
          <>
            <Legs p={{...p, spec: {...spec, bottom: {...spec.bottom, style: 'lungi'}}}} uid={uid} />
            <Skirt p={p} />
          </>
        )}
        <g transform={`translate(${shake * 0.5},${breath * -1.2})`}>
          {/* back arm (left on screen) */}
          <Arm side={-1} a={arms.l} spec={spec} uid={uid} sw={sw - 6} hold={p.hold} handHeld={!!p.hold && p.holdHand === 'l'} />
          <g transform={`translate(0,${-1000}) scale(1,${1 + breath * 0.006}) translate(0,${1000})`}>
            <Torso p={p} />
          </g>
          <Arm side={1} a={arms.r} spec={spec} uid={uid} sw={sw - 6} hold={p.hold} handHeld={!!p.hold && p.holdHand === 'r'} />
          {/* head */}
          <g transform={`translate(${shake * 0.3},${-1210 + headY}) rotate(${roll}) translate(0,-115) scale(1.16)`}>
            <Head p={p} blink={blink} />
          </g>
        </g>
      </g>
    </g>
  );
};
