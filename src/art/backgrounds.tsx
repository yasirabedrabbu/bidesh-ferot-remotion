import React, {useId} from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layer, useLook} from '../engine/camera';
import {BgId} from '../types';
import {hashN, lighten, darken} from '../engine/util';
import {theme} from '../theme';

const X0 = -440;
const WW = 2800;
const useUid = () => useId().replace(/:/g, '');
const useT = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return f / fps;
};

/* ───────────── primitives ───────────── */
const Sky: React.FC<{h?: number}> = ({h = 800}) => {
  const L = useLook();
  const id = useUid();
  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={L.sky[0]} /><stop offset="1" stopColor={L.sky[1]} />
        </linearGradient>
      </defs>
      <rect x={X0} y={-80} width={WW} height={h + 80} fill={`url(#${id})`} />
      {L.night && Array.from({length: 90}).map((_, i) => (
        <circle key={i} cx={X0 + hashN(i) * WW} cy={-40 + hashN(i + 99) * h * 0.7} r={0.8 + hashN(i + 5) * 1.8} fill="#fff" opacity={0.35 + hashN(i + 7) * 0.6} />
      ))}
    </g>
  );
};

const Sun: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 70}) => {
  const L = useLook();
  if (L.night) {
    return (
      <g>
        <circle cx={x} cy={y} r={r * 2.2} fill="#cfe0ff" opacity={0.08} />
        <circle cx={x} cy={y} r={r * 0.62} fill="#f2f5ff" />
        <circle cx={x - r * 0.18} cy={y - r * 0.1} r={r * 0.52} fill="#0f1c3b" opacity={0.0} />
      </g>
    );
  }
  return (
    <g>
      <circle cx={x} cy={y} r={r * 3} fill="#fff1b8" opacity={0.18} />
      <circle cx={x} cy={y} r={r * 1.7} fill="#fff1b8" opacity={0.3} />
      <circle cx={x} cy={y} r={r} fill="#fff6d4" />
    </g>
  );
};

const Cloud: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 0.85}) => {
  const L = useLook();
  const col = L.night ? '#2c3c63' : L.dusk ? '#ffd7b8' : '#ffffff';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <ellipse cx={0} cy={0} rx={110} ry={34} fill={col} />
      <ellipse cx={-60} cy={-18} rx={60} ry={36} fill={col} />
      <ellipse cx={40} cy={-26} rx={70} ry={42} fill={col} />
      <ellipse cx={90} cy={-4} rx={56} ry={26} fill={col} />
    </g>
  );
};

const Ridge: React.FC<{y: number; amp: number; color: string; seed?: number; fill?: number}> = ({y, amp, color, seed = 1, fill = 1200}) => {
  const L = useLook();
  let d = `M ${X0} ${y + fill}`;
  for (let x = X0; x <= X0 + WW + 40; x += 40) d += ` L ${x} ${y + Math.sin(x * 0.004 + seed) * amp + Math.sin(x * 0.011 + seed * 2) * amp * 0.4}`;
  d += ` L ${X0 + WW} ${y + fill} Z`;
  return <path d={d} fill={L.c(color)} />;
};

const Palm: React.FC<{x: number; y: number; s?: number; lean?: number}> = ({x, y, s = 1, lean = 20}) => {
  const L = useLook();
  const t = useT();
  const sway = Math.sin(t * 0.9 + x) * 3;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d={`M -10 0 Q ${lean} -260 ${lean + 6} -520`} stroke={L.c('#6d5238')} strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d={`M -10 0 Q ${lean} -260 ${lean + 6} -520`} stroke={L.c('#8c6c4a')} strokeWidth={8} fill="none" strokeDasharray="10 14" opacity={0.6} />
      <g transform={`translate(${lean + 6},-520) rotate(${sway})`}>
        {[-150, -110, -70, -30, 20, 60, 100, 140].map((a, i) => (
          <path key={i} d={`M 0 0 Q ${Math.sin((a * Math.PI) / 180) * 150} ${-60 + Math.abs(a) * 0.4} ${Math.sin((a * Math.PI) / 180) * 230} ${40 + Math.abs(a) * 0.5}`} stroke={L.c(i % 2 ? '#2f6b34' : '#3b8140')} strokeWidth={14} fill="none" strokeLinecap="round" />
        ))}
        <circle cx={-8} cy={14} r={11} fill={L.c('#5a3d22')} /><circle cx={10} cy={18} r={11} fill={L.c('#5a3d22')} />
      </g>
    </g>
  );
};

const Banana: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => {
  const L = useLook();
  const t = useT();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M -6 0 Q -2 -120 0 -200" stroke={L.c('#7bb25a')} strokeWidth={18} fill="none" />
      {[-70, -40, -10, 25, 60].map((a, i) => (
        <path key={i} d={`M 0 -190 Q ${a * 2.4} ${-250 + Math.abs(a)} ${a * 3.6 + Math.sin(t * 1.4 + i) * 6} ${-150 + Math.abs(a) * 1.4}`} stroke={L.c(i % 2 ? '#3f8a3a' : '#58a645')} strokeWidth={34} fill="none" strokeLinecap="round" />
      ))}
    </g>
  );
};

const Bush: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#3d7a3a'}) => {
  const L = useLook();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={-30} rx={90} ry={44} fill={L.c(c)} />
      <ellipse cx={-50} cy={-40} rx={50} ry={34} fill={L.c(lighten(c, 0.1))} />
      <ellipse cx={46} cy={-44} rx={52} ry={38} fill={L.c(darken(c, 0.12))} />
    </g>
  );
};

const Tree: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#2f6c36'}) => {
  const L = useLook();
  const t = useT();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M -14 0 Q -8 -90 -4 -180 L 12 -180 Q 14 -90 22 0 Z" fill={L.c('#5c4330')} />
      <g transform={`rotate(${Math.sin(t * 0.8 + x) * 0.8} 0 -180)`}>
        <circle cx={0} cy={-250} r={110} fill={L.c(c)} />
        <circle cx={-80} cy={-210} r={70} fill={L.c(darken(c, 0.1))} />
        <circle cx={84} cy={-214} r={72} fill={L.c(lighten(c, 0.08))} />
        <circle cx={10} cy={-310} r={64} fill={L.c(lighten(c, 0.12))} />
      </g>
    </g>
  );
};

const Hut: React.FC<{x: number; y: number; w?: number; h?: number; wall?: string; roof?: string; door?: boolean; lit?: boolean}> = ({x, y, w = 420, h = 230, wall = '#b88b5e', roof = '#8d949b', door = true, lit}) => {
  const L = useLook();
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x={0} y={-h} width={w} height={h} fill={L.c(wall)} />
      <rect x={0} y={-h} width={w} height={h} fill="url(#none)" />
      <path d={`M 0 ${-h * 0.6} H ${w}`} stroke={L.c(darken(wall, 0.15))} strokeWidth={3} opacity={0.5} />
      <path d={`M ${-36} ${-h + 6} L ${w * 0.5} ${-h - 120} L ${w + 36} ${-h + 6} Z`} fill={L.c(roof)} stroke={L.c(darken(roof, 0.3))} strokeWidth={3} />
      {Array.from({length: 11}).map((_, i) => <path key={i} d={`M ${-36 + i * ((w + 72) / 10)} ${-h + 6} L ${w * 0.5 + (i - 5) * 6} ${-h - 118}`} stroke={L.c(darken(roof, 0.22))} strokeWidth={2} opacity={0.7} />)}
      {door && <rect x={w * 0.62} y={-h * 0.7} width={w * 0.2} height={h * 0.7} fill={L.c('#5a3f2a')} />}
      {door && lit && <rect x={w * 0.62 + 6} y={-h * 0.7 + 6} width={w * 0.2 - 12} height={h * 0.7 - 6} fill="#ffcf6a" opacity={0.85} />}
      <rect x={w * 0.14} y={-h * 0.72} width={w * 0.2} height={h * 0.3} fill={lit ? '#ffcf6a' : L.c('#3a2a1c')} />
      <path d={`M ${w * 0.14} ${-h * 0.57} H ${w * 0.34} M ${w * 0.24} ${-h * 0.72} V ${-h * 0.42}`} stroke={L.c('#2a1d12')} strokeWidth={3} />
    </g>
  );
};

const Bldg: React.FC<{x: number; y: number; w: number; h: number; c: string; seed?: number; win?: string}> = ({x, y, w, h, c, seed = 1, win = '#9fc6de'}) => {
  const L = useLook();
  const cols = Math.max(2, Math.floor(w / 46));
  const rows = Math.max(2, Math.floor(h / 58));
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x={0} y={-h} width={w} height={h} fill={L.c(c)} />
      <rect x={w * 0.82} y={-h} width={w * 0.18} height={h} fill="#000" opacity={0.12} />
      {Array.from({length: rows}).map((_, r) => Array.from({length: cols}).map((__, q) => {
        const on = hashN(seed * 100 + r * 17 + q * 3) > 0.45;
        return <rect key={`${r}-${q}`} x={10 + q * ((w - 20) / cols)} y={-h + 14 + r * ((h - 28) / rows)} width={((w - 20) / cols) - 10} height={((h - 28) / rows) - 14} fill={L.night ? (on ? '#ffd88a' : '#1a2540') : L.c(win)} opacity={L.night ? (on ? 0.95 : 0.8) : 0.75} />;
      }))}
    </g>
  );
};

const Glow: React.FC<{x: number; y: number; r: number; color?: string; o?: number}> = ({x, y, r, color = '#ffc86a', o = 0.5}) => {
  const id = useUid();
  const t = useT();
  const fl = 1 + Math.sin(t * 13 + x) * 0.03;
  return (
    <g style={{mixBlendMode: 'screen'}}>
      <defs><radialGradient id={id}><stop offset="0" stopColor={color} stopOpacity={o} /><stop offset="1" stopColor={color} stopOpacity={0} /></radialGradient></defs>
      <circle cx={x} cy={y} r={r * fl} fill={`url(#${id})`} />
    </g>
  );
};

const Ground: React.FC<{y: number; c1: string; c2: string; h?: number}> = ({y, c1, c2, h = 600}) => {
  const L = useLook();
  const id = useUid();
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={L.c(c1)} /><stop offset="1" stopColor={L.c(c2)} /></linearGradient></defs>
      <rect x={X0} y={y} width={WW} height={h} fill={`url(#${id})`} />
    </g>
  );
};

const Fence: React.FC<{x0: number; x1: number; y: number; h?: number}> = ({x0, x1, y, h = 110}) => {
  const L = useLook();
  const n = Math.floor((x1 - x0) / 26);
  return (
    <g>
      {Array.from({length: n}).map((_, i) => <rect key={i} x={x0 + i * 26} y={y - h + hashN(i) * 14} width={11} height={h} rx={3} fill={L.c('#a58250')} />)}
      <rect x={x0} y={y - h * 0.7} width={x1 - x0} height={7} fill={L.c('#7d6139')} /><rect x={x0} y={y - h * 0.3} width={x1 - x0} height={7} fill={L.c('#7d6139')} />
    </g>
  );
};

const Grass: React.FC<{x0: number; x1: number; y: number; n?: number; c?: string}> = ({x0, x1, y, n = 70, c = '#4c8b3d'}) => {
  const L = useLook();
  const t = useT();
  return (
    <g>
      {Array.from({length: n}).map((_, i) => {
        const x = x0 + (x1 - x0) * hashN(i * 3.1);
        const h = 30 + hashN(i + 11) * 60;
        return <path key={i} d={`M ${x} ${y} Q ${x + Math.sin(t * 1.6 + i) * 6} ${y - h * 0.6} ${x + 8 + Math.sin(t * 1.6 + i) * 10} ${y - h}`} stroke={L.c(i % 3 ? c : darken(c, 0.2))} strokeWidth={4} fill="none" strokeLinecap="round" />;
      })}
    </g>
  );
};

/* ───────────── backgrounds ───────────── */
const Airport: React.FC<{layer: 'back' | 'front'}> = ({layer}) => {
  const L = useLook();
  const t = useT();
  const crowd = Array.from({length: 14}).map((_, i) => i);
  if (layer === 'front') {
    return (
      <Layer d={1.25}>
        <g opacity={0.9}>
          <rect x={1760} y={820} width={16} height={260} fill={L.c('#394049')} />
          <rect x={1760} y={820} width={200} height={14} fill={L.c('#394049')} />
          <rect x={-300} y={900} width={16} height={260} fill={L.c('#394049')} />
        </g>
      </Layer>
    );
  }
  return (
    <>
      <Layer d={0.4}>
        <Sky h={720} />
        <Ridge y={650} amp={10} color="#8fa7b5" seed={2} />
        <g transform={`translate(${((t * 40) % 2400) - 300},0)`}>
          <path d="M 0 560 l 200 -12 l 60 -36 l 22 4 l -30 36 l 34 0 l 6 14 z" fill={L.c('#f2f4f6')} />
        </g>
        <rect x={X0} y={660} width={WW} height={90} fill={L.c('#7b8b95')} />
        <path d={`M ${X0} 700 H ${X0 + WW}`} stroke="#fff" strokeWidth={4} strokeDasharray="60 40" opacity={0.7} />
      </Layer>
      <Layer d={0.7}>
        {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-300 + i * 440} y={-60} width={16} height={810} fill={L.c('#aab4bb')} />)}
        <rect x={X0} y={-60} width={WW} height={40} fill={L.c('#aab4bb')} />
        <rect x={X0} y={740} width={WW} height={20} fill={L.c('#68737c')} />
      </Layer>
      <Layer d={0.9}>
        <rect x={X0} y={-60} width={WW} height={110} fill={L.c('#3d4a55')} />
        {Array.from({length: 12}).map((_, i) => <rect key={i} x={-200 + i * 220} y={36} width={130} height={14} rx={6} fill="#fffbe0" opacity={L.night ? 1 : 0.9} />)}
        <rect x={620} y={110} width={680} height={110} rx={14} fill={L.c('#0f4f7d')} stroke="#fff" strokeWidth={4} />
        <text x={960} y={186} fontSize={64} fontFamily={theme.font} fontWeight={800} fill="#fff" textAnchor="middle">আগমন • ARRIVALS</text>
        {[0, 1, 2].map((i) => <rect key={i} x={140 + i * 40} y={300} width={22} height={420} fill={L.c('#d6dbe0')} />)}
        <rect x={X0} y={600} width={WW} height={140} fill={L.c('#d9dfe3')} opacity={0.0} />
        <path d={`M ${X0} 640 H ${X0 + WW}`} stroke={L.c('#4a5560')} strokeWidth={12} />
        <path d={`M ${X0} 700 H ${X0 + WW}`} stroke={L.c('#4a5560')} strokeWidth={8} />
        {crowd.map((i) => {
          const x = 90 + i * 118 + hashN(i) * 40;
          const sway = Math.sin(t * 1.3 + i) * 2;
          const col = ['#3c4f6a', '#6a3c3c', '#3c6a50', '#6a5a3c', '#524068'][i % 5];
          return (
            <g key={i} transform={`translate(${x},${700 + (i % 2) * 8})`}>
              <circle cx={sway} cy={-148} r={22} fill={L.c('#a67a56')} />
              <path d={`M ${-26 + sway} -126 Q ${sway} -146 ${26 + sway} -126 L 30 0 L -30 0 Z`} fill={L.c(col)} />
              {i % 3 === 0 && <g><rect x={x > 900 ? -30 : -10} y={-210} width={62} height={44} fill="#f6f2e6" stroke="#888" strokeWidth={1.5} transform={`rotate(${sway})`} /><path d="M -2 -196 h 40 M -2 -184 h 28" stroke="#777" strokeWidth={3} transform={`rotate(${sway})`} /></g>}
            </g>
          );
        })}
      </Layer>
      <Layer d={1}>
        <rect x={X0} y={744} width={WW} height={400} fill={L.c('#b9bfc4')} />
        {Array.from({length: 14}).map((_, i) => <path key={i} d={`M ${X0 + i * 230} 744 L ${X0 - 400 + i * 360} 1140`} stroke={L.c('#9aa1a7')} strokeWidth={3} opacity={0.7} />)}
        {[800, 880, 980, 1100].map((y) => <path key={y} d={`M ${X0} ${y} H ${X0 + WW}`} stroke={L.c('#9aa1a7')} strokeWidth={2} opacity={0.6} />)}
        <ellipse cx={960} cy={980} rx={760} ry={60} fill="#fff" opacity={0.12} />
      </Layer>
    </>
  );
};

const DhakaNight: React.FC<{layer: 'back' | 'front'}> = ({layer}) => {
  const L = useLook();
  const t = useT();
  if (layer === 'front') return null;
  const rick = ((t * 90) % 2600) - 400;
  return (
    <>
      <Layer d={0.3}>
        <Sky h={800} />
        <Sun x={1500} y={170} r={52} />
        <Cloud x={420} y={190} s={1.4} o={0.4} /><Cloud x={1160} y={110} s={1.1} o={0.3} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <Bldg key={i} x={-380 + i * 340} y={760} w={220 + hashN(i) * 80} h={300 + hashN(i + 3) * 330} c="#4a5568" seed={i + 1} />)}
      </Layer>
      <Layer d={0.6}>
        {[0, 1, 2, 3, 4, 5].map((i) => <Bldg key={i} x={-300 + i * 470} y={800} w={280 + hashN(i + 8) * 100} h={380 + hashN(i + 13) * 260} c="#566073" seed={i + 20} />)}
        <path d={`M ${X0} 300 Q 500 360 960 300 T ${X0 + WW} 320`} stroke="#111" strokeWidth={3} fill="none" opacity={0.7} />
        <path d={`M ${X0} 340 Q 700 400 1200 330 T ${X0 + WW} 360`} stroke="#111" strokeWidth={2} fill="none" opacity={0.6} />
      </Layer>
      <Layer d={0.9}>
        <rect x={X0} y={800} width={WW} height={40} fill={L.c('#3a3d44')} />
        {[200, 780, 1360, 1940].map((x) => (
          <g key={x}>
            <rect x={x} y={420} width={10} height={380} fill={L.c('#222831')} />
            <path d={`M ${x + 5} 424 q 40 -10 70 14`} stroke={L.c('#222831')} strokeWidth={8} fill="none" />
            <circle cx={x + 76} cy={440} r={14} fill="#fff2b8" />
            <Glow x={x + 76} y={440} r={210} color="#ffe39a" o={0.55} />
          </g>
        ))}
      </Layer>
      <Layer d={1}>
        <Ground y={820} c1="#2b2e34" c2="#16181c" h={400} />
        {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={100 + i * 440} cy={900 + (i % 2) * 70} rx={150} ry={12} fill="#ffe39a" opacity={0.16} />)}
        <path d={`M ${X0} 930 H ${X0 + WW}`} stroke="#d5d5c2" strokeWidth={6} strokeDasharray="90 80" opacity={0.5} />
        <g transform={`translate(${rick},850)`}>
          <circle cx={-60} cy={0} r={46} fill="none" stroke="#111" strokeWidth={8} /><circle cx={80} cy={0} r={46} fill="none" stroke="#111" strokeWidth={8} />
          <path d="M -60 0 L 0 -90 H 130 L 80 0 M 0 -90 L -30 -150 H 90 L 120 -90" stroke="#1a1a1a" strokeWidth={9} fill="none" />
          <path d="M -30 -150 Q 30 -220 120 -150 Z" fill="#c0392b" opacity={0.9} />
          <circle cx={-80} cy={-40} r={8} fill="#fff6c4" />
          <Glow x={-90} y={-40} r={140} color="#fff2b0" o={0.6} />
        </g>
      </Layer>
    </>
  );
};

const Courtyard: React.FC<{layer: 'back' | 'front'; v?: string}> = ({layer}) => {
  const L = useLook();
  const t = useT();
  const lit = L.night || L.dusk;
  if (layer === 'front') {
    return (
      <>
        <Layer d={1.3}>
          <Banana x={-120} y={1180} s={1.3} />
          <Banana x={2080} y={1190} s={1.4} />
          <Grass x0={-300} x1={2300} y={1090} n={80} />
        </Layer>
      </>
    );
  }
  return (
    <>
      <Layer d={0.25}>
        <Sky h={720} />
        <Sun x={1450} y={190} r={64} />
        <Cloud x={380} y={170} s={1.3} /><Cloud x={1000} y={110} s={0.9} /><Cloud x={1700} y={230} s={1.2} />
        <Ridge y={600} amp={20} color="#5b8a5a" seed={3} />
      </Layer>
      <Layer d={0.5}>
        <Ridge y={650} amp={26} color="#3e7a43" seed={7} />
        {[100, 360, 640, 1500, 1780].map((x, i) => <Tree key={x} x={x} y={720} s={0.7 + (i % 3) * 0.12} c="#2e6a35" />)}
        <Palm x={1240} y={730} s={0.8} lean={26} />
        <Palm x={200} y={730} s={0.72} lean={-30} />
      </Layer>
      <Layer d={0.8}>
        <Ground y={740} c1="#6ea04a" c2="#5b8a3e" h={120} />
        <Hut x={80} y={820} w={520} h={250} wall="#b98c5e" roof="#8e9aa3" lit={lit} />
        <Hut x={1350} y={810} w={420} h={220} wall="#c49a68" roof="#9aa5ac" lit={lit} />
        <Banana x={700} y={820} s={0.9} /><Banana x={1240} y={820} s={0.8} />
        <Fence x0={620} x1={1320} y={830} />
        {lit && <Glow x={430} y={720} r={220} color="#ffb84a" o={0.5} />}
        {lit && <Glow x={1600} y={700} r={180} color="#ffb84a" o={0.4} />}
      </Layer>
      <Layer d={1}>
        <Ground y={820} c1="#b79463" c2="#8e6d44" h={420} />
        <ellipse cx={960} cy={940} rx={820} ry={110} fill={L.c('#caa874')} opacity={0.6} />
        {Array.from({length: 40}).map((_, i) => <ellipse key={i} cx={X0 + hashN(i) * WW} cy={840 + hashN(i + 9) * 240} rx={8 + hashN(i + 4) * 18} ry={3 + hashN(i + 6) * 4} fill={L.c('#7d5f3a')} opacity={0.35} />)}
        {/* hay + hen */}
        <path d="M 1500 850 q 40 -120 100 -120 q 60 0 100 120 z" fill={L.c('#d7b45a')} stroke={L.c('#9c7a28')} strokeWidth={3} />
        <g transform={`translate(${1060 + Math.sin(t * 0.5) * 30},900)`}>
          <ellipse cx={0} cy={-26} rx={32} ry={24} fill={L.c('#a05a2a')} />
          <circle cx={26 + 0} cy={-52} r={13} fill={L.c('#a05a2a')} />
          <path d="M 38 -52 l 12 4 l -12 4 z" fill={L.c('#e8a62a')} />
          <circle cx={30} cy={-56} r={9} fill="none" /><path d="M 22 -66 q 4 -10 8 0" fill="#d33" />
          <path d={`M -4 -4 v 18 M 8 -4 v 18`} stroke={L.c('#e8a62a')} strokeWidth={3} />
        </g>
      </Layer>
    </>
  );
};

const Agency: React.FC<{layer: 'back' | 'front'}> = ({layer}) => {
  const L = useLook();
  const t = useT();
  if (layer === 'front') {
    return (
      <Layer d={1.15}>
        <rect x={-300} y={820} width={2700} height={400} fill={L.c('#6b4a2c')} />
        <rect x={-300} y={820} width={2700} height={18} fill={L.c('#8a643c')} />
        <rect x={420} y={780} width={260} height={50} fill="#f2eee2" transform="rotate(-4 550 800)" stroke="#aaa" strokeWidth={2} />
        <rect x={1350} y={792} width={190} height={34} fill="#e8e1c9" transform="rotate(5 1450 800)" stroke="#aaa" strokeWidth={2} />
        <rect x={1160} y={730} width={16} height={92} rx={5} fill="#1b3d8f" transform="rotate(26 1168 780)" />
      </Layer>
    );
  }
  return (
    <>
      <Layer d={0.6}>
        <rect x={X0} y={-60} width={WW} height={900} fill={L.c('#cdd9d2')} />
        <rect x={X0} y={620} width={WW} height={220} fill={L.c('#b5c3bb')} />
        <rect x={160} y={120} width={560} height={380} rx={8} fill="#0d2748" stroke={L.c('#5b4631')} strokeWidth={14} />
        <rect x={180} y={140} width={520} height={250} fill="#ffb347" />
        <path d="M 180 390 L 260 270 L 310 330 L 380 160 L 396 330 L 470 270 L 560 390 Z" fill="#1b2d4a" />
        <text x={440} y={448} fontSize={44} fontFamily={theme.font} fontWeight={800} fill="#ffd34d" textAnchor="middle">দুবাই — স্বপ্নের শহর</text>
        <rect x={1180} y={100} width={600} height={120} rx={10} fill={L.c('#1d5a3c')} stroke={L.c('#0f3322')} strokeWidth={6} />
        <text x={1480} y={178} fontSize={48} fontFamily={theme.font} fontWeight={800} fill="#fff6c2" textAnchor="middle">বিদেশ ম্যানপাওয়ার সার্ভিস</text>
        <rect x={1260} y={280} width={420} height={330} rx={6} fill="#6e5a46" />
        {[0, 1, 2].map((i) => <rect key={i} x={1276} y={298 + i * 100} width={388} height={84} fill="#8d775f" />)}
      </Layer>
      <Layer d={0.85}>
        <g transform={`translate(960,10)`}>
          <rect x={-6} y={0} width={12} height={90} fill={L.c('#555')} />
          <g transform={`translate(0,100) rotate(${t * 380})`}>{[0, 120, 240].map((a) => <ellipse key={a} cx={0} cy={-70} rx={22} ry={70} fill={L.c('#7a5a3a')} transform={`rotate(${a})`} opacity={0.9} />)}</g>
        </g>
        <rect x={700} y={-20} width={520} height={14} fill="#fff9d6" opacity={0.9} />
        <Glow x={960} y={120} r={560} color="#fff3c4" o={0.22} />
      </Layer>
    </>
  );
};

const Dubai: React.FC<{layer: 'back' | 'front'}> = ({layer}) => {
  const L = useLook();
  const t = useT();
  if (layer === 'front') {
    return (
      <Layer d={1.2}>
        <Palm x={-90} y={1160} s={1.2} lean={30} />
        <Palm x={2040} y={1180} s={1.3} lean={-24} />
      </Layer>
    );
  }
  return (
    <>
      <Layer d={0.2}>
        <Sky h={760} />
        <Sun x={1380} y={200} r={86} />
        <rect x={X0} y={0} width={WW} height={800} fill="#ffd9a0" opacity={0.18} />
        <Ridge y={690} amp={28} color="#d5b27a" seed={4} />
      </Layer>
      <Layer d={0.45}>
        {/* Burj-like spire */}
        <g transform="translate(980,760)" opacity={L.night ? 1 : 0.95}>
          <path d="M -70 0 L -50 -300 L -34 -300 L -30 -520 L -18 -520 L -14 -700 L -6 -700 L -2 -930 L 2 -930 L 6 -700 L 14 -700 L 18 -520 L 30 -520 L 34 -300 L 50 -300 L 70 0 Z" fill={L.c('#7f98ad')} stroke={L.c('#566d82')} strokeWidth={3} />
          <path d="M 0 -930 L 0 0" stroke="#fff" strokeWidth={4} opacity={0.5} />
        </g>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <Bldg key={i} x={-300 + i * 340} y={760} w={160 + hashN(i) * 90} h={160 + hashN(i + 5) * 330} c="#8da3b3" seed={i + 40} win="#c8dde8" />)}
        {[300, 1500].map((x) => (
          <g key={x} transform={`translate(${x},760)`}>
            <path d="M 0 0 V -460 H 250 M 0 -460 L 120 -520 M 250 -460 V -420" stroke={L.c('#d9a02d')} strokeWidth={8} fill="none" />
            <path d="M 0 -300 L 40 -460 M 0 -140 L 40 -300" stroke={L.c('#d9a02d')} strokeWidth={4} />
          </g>
        ))}
      </Layer>
      <Layer d={0.75}>
        <Ground y={760} c1="#e0bd85" c2="#c9a063" h={120} />
        {[0, 1, 2, 3, 4].map((i) => <Bldg key={i} x={-200 + i * 520} y={820} w={260 + hashN(i + 30) * 80} h={220 + hashN(i + 31) * 240} c="#a7bac8" seed={i + 70} win="#dff0f8" />)}
      </Layer>
      <Layer d={1}>
        <Ground y={820} c1="#d6b078" c2="#b88e55" h={400} />
        <path d={`M ${X0} 900 Q 700 870 1500 920 T ${X0 + WW} 900 L ${X0 + WW} 1000 L ${X0} 1000 Z`} fill={L.c('#40444a')} />
        <path d={`M ${X0} 950 H ${X0 + WW}`} stroke="#e8e0c0" strokeWidth={5} strokeDasharray="80 70" opacity={0.7} />
        {/* heat shimmer band */}
        {[0, 1, 2].map((i) => <rect key={i} x={X0} y={770 + i * 36 + Math.sin(t * 3 + i) * 4} width={WW} height={10} fill="#fff" opacity={0.08} />)}
      </Layer>
    </>
  );
};

const WorkersRoom: React.FC<{layer: 'back' | 'front'}> = ({layer}) => {
  const L = useLook();
  const t = useT();
  if (layer === 'front') {
    return (
      <Layer d={1.15}>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <g key={i} transform={`translate(${60 + i * 300},1070)`}><path d="M 0 0 q 6 -22 30 -22 q 24 0 30 22 z" fill="#2b2b2b" /><path d="M 70 0 q 6 -18 26 -18 q 20 0 26 18 z" fill="#8a4a2a" /></g>)}
        <g><rect x={-280} y={640} width={4} height={440} fill="#333" /><path d="M -280 650 H 2300" stroke="#c9c5b8" strokeWidth={4} /></g>
        {[200, 560, 980, 1400, 1760].map((x, i) => <path key={x} d={`M ${x} 652 l 8 90 l 46 0 l 8 -90 z`} fill={['#e9e3cf', '#7ba3c9', '#c96f5b', '#8bb78c', '#e0b44a'][i]} opacity={0.88} transform={`rotate(${Math.sin(t * 1.2 + i) * 1.5} ${x} 652)`} />)}
      </Layer>
    );
  }
  return (
    <>
      <Layer d={0.6}>
        <rect x={X0} y={-60} width={WW} height={900} fill={L.c('#a39b8a')} />
        <rect x={X0} y={600} width={WW} height={300} fill={L.c('#8d8574')} />
        {/* window with harsh sun beam */}
        <rect x={1380} y={90} width={300} height={260} fill="#fff4c8" stroke={L.c('#5f584a')} strokeWidth={14} />
        <path d="M 1380 350 L 700 820 L 1000 880 L 1680 350 Z" fill="#fff4c8" opacity={0.24} />
        <path d="M 1530 90 V 350 M 1380 220 H 1680" stroke={L.c('#5f584a')} strokeWidth={8} />
        {/* bunks */}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const x = -150 + i * 330;
          return (
            <g key={i} transform={`translate(${x},880)`}>
              <rect x={0} y={-460} width={12} height={460} fill={L.c('#3d3d3d')} /><rect x={248} y={-460} width={12} height={460} fill={L.c('#3d3d3d')} />
              {[-170, -400].map((y, k) => (
                <g key={k}>
                  <rect x={0} y={y} width={260} height={22} fill={L.c('#59534a')} />
                  <rect x={6} y={y - 30} width={248} height={32} rx={10} fill={L.c(['#6b8fb3', '#b3796b', '#8bb37b', '#b3a56b'][(i + k) % 4])} />
                  <ellipse cx={214} cy={y - 42} rx={26} ry={14} fill={L.c('#e8e3d4')} />
                  <circle cx={226} cy={y - 62} r={16} fill={L.c('#8a5b3a')} opacity={(i + k) % 3 === 0 ? 0 : 0.95} />
                  <path d={`M 40 ${y - 30} q 60 -34 150 -6 l -6 26 l -140 4 z`} fill={L.c('#d7d0bd')} opacity={(i + k) % 3 === 0 ? 0 : 0.9} />
                </g>
              ))}
            </g>
          );
        })}
      </Layer>
      <Layer d={0.9}>
        <g transform="translate(700,-20)"><rect x={-4} y={0} width={8} height={120} fill="#444" /><g transform={`translate(0,130) rotate(${t * 300})`}>{[0, 120, 240].map((a) => <ellipse key={a} cx={0} cy={-80} rx={22} ry={80} fill="#6a6254" transform={`rotate(${a})`} opacity={0.85} />)}</g></g>
        <circle cx={1200} cy={90} r={22} fill="#ffe08a" /><Glow x={1200} y={100} r={460} color="#ffd36a" o={0.32} />
        <Ground y={870} c1="#6b6558" c2="#4a463d" h={400} />
      </Layer>
    </>
  );
};

const Rooftop: React.FC<{layer: 'back' | 'front'}> = ({layer}) => {
  const L = useLook();
  const t = useT();
  if (layer === 'front') {
    return (
      <Layer d={1.2}>
        <rect x={-300} y={1040} width={2700} height={120} fill={L.c('#8c9298')} />
        <rect x={-300} y={1030} width={2700} height={14} fill={L.c('#b6bcc2')} />
      </Layer>
    );
  }
  return (
    <>
      <Layer d={0.25}>
        <Sky h={720} />
        <Sun x={1500} y={190} r={92} />
        <Ridge y={690} amp={14} color="#d9b886" seed={9} />
      </Layer>
      <Layer d={0.5}>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <Bldg key={i} x={-300 + i * 320} y={780} w={170 + hashN(i + 12) * 100} h={230 + hashN(i + 15) * 380} c="#9fb2c1" seed={i + 90} win="#d5e8f3" />)}
        <g transform="translate(900,780)"><path d="M -48 0 L -34 -520 L -6 -840 L 0 -940 L 6 -840 L 34 -520 L 48 0 Z" fill={L.c('#8197aa')} /></g>
      </Layer>
      <Layer d={0.85}>
        <rect x={X0} y={780} width={WW} height={330} fill={L.c('#b4b9bd')} />
        <rect x={X0} y={770} width={WW} height={26} fill={L.c('#cfd3d6')} />
        <path d="M 220 700 H 460 V 780" stroke={L.c('#7b8288')} strokeWidth={14} fill="none" />
        <rect x={1500} y={560} width={200} height={230} rx={24} fill={L.c('#b8c2c9')} stroke={L.c('#6d767d')} strokeWidth={6} />
        <path d="M 1500 640 H 1700 M 1500 720 H 1700" stroke={L.c('#6d767d')} strokeWidth={4} />
        {[0, 1, 2].map((i) => <rect key={i} x={X0 + 400 + i * 40} y={690 - i * 18} width={12} height={40} fill="#fff" opacity={0.0} />)}
        {[0, 1, 2, 3].map((i) => <rect key={i} x={-300} y={800 + i * 30 + Math.sin(t * 2 + i) * 2} width={WW} height={7} fill="#fff" opacity={0.07} />)}
      </Layer>
    </>
  );
};

const TeaStall: React.FC<{layer: 'back' | 'front'}> = ({layer}) => {
  const L = useLook();
  const t = useT();
  if (layer === 'front') {
    return (
      <Layer d={1.25}>
        <Grass x0={-300} x1={2300} y={1100} n={60} c="#4a7f38" />
        <Tree x={-60} y={1240} s={1.6} c="#244f2d" />
      </Layer>
    );
  }
  return (
    <>
      <Layer d={0.25}>
        <Sky h={720} />
        <Sun x={420} y={430} r={80} />
        <Cloud x={900} y={160} s={1.2} /><Cloud x={1500} y={260} s={1} />
        <Ridge y={620} amp={16} color="#4b6f55" seed={5} />
      </Layer>
      <Layer d={0.55}>
        {[0, 1, 2, 3].map((i) => <Tree key={i} x={120 + i * 520} y={740} s={0.75 + hashN(i) * 0.2} c="#2d5f36" />)}
        <Hut x={1380} y={770} w={360} h={200} wall="#bf9569" roof="#8d98a0" lit />
      </Layer>
      <Layer d={0.85}>
        <Ground y={760} c1="#9c8559" c2="#7d6841" h={400} />
        {/* stall */}
        <g transform="translate(380,830)">
          <rect x={0} y={-330} width={14} height={330} fill={L.c('#6d4f2c')} /><rect x={610} y={-330} width={14} height={330} fill={L.c('#6d4f2c')} />
          <path d="M -50 -320 L 312 -420 L 674 -320 Z" fill={L.c('#7f8a93')} stroke={L.c('#4d565d')} strokeWidth={4} />
          {Array.from({length: 11}).map((_, i) => <path key={i} d={`M ${-50 + i * 72} -320 L ${312 + (i - 5) * 8} -418`} stroke={L.c('#5f6a72')} strokeWidth={2} />)}
          <rect x={0} y={-150} width={624} height={150} fill={L.c('#8b6a43')} stroke={L.c('#5a4228')} strokeWidth={4} />
          <rect x={-10} y={-170} width={644} height={24} fill={L.c('#a98255')} />
          {[40, 120, 200].map((x) => <g key={x}><rect x={x} y={-250} width={56} height={80} rx={10} fill="#cfe4ee" opacity={0.6} stroke="#6b7c85" strokeWidth={3} /><rect x={x + 4} y={-228} width={48} height={52} fill={L.c('#d9a65a')} /></g>)}
          {[0, 1, 2].map((i) => <path key={i} d={`M ${440 + i * 36} -330 q 6 40 0 70 q -16 -10 -14 -40 z`} fill={L.c('#e6c235')} />)}
          <g transform="translate(470,-170)">
            <rect x={0} y={-60} width={110} height={60} rx={10} fill={L.c('#3a2e26')} />
            <path d="M 14 -60 q 40 -50 82 0 z" fill={L.c('#9aa3ab')} stroke={L.c('#5a636a')} strokeWidth={3} />
            <path d="M 96 -52 q 40 -10 40 -34" stroke={L.c('#9aa3ab')} strokeWidth={8} fill="none" />
            <ellipse cx={55} cy={-26} rx={30} ry={8} fill="#ff7a28" opacity={0.8 + Math.sin(t * 12) * 0.1} />
          </g>
          <rect x={240} y={-120} width={120} height={46} rx={6} fill="#f4efe0" /><text x={300} y={-86} fontSize={34} fontFamily={theme.font} fontWeight={800} fill="#a03b2a" textAnchor="middle">চা-নাস্তা</text>
          <g><circle cx={150} cy={-352} r={12} fill="#ffe08a" /></g>
          <Glow x={150} y={-352} r={260} color="#ffd27a" o={L.night || L.dusk ? 0.55 : 0.1} />
        </g>
      </Layer>
      <Layer d={1}>
        <Ground y={900} c1="#9f8a5e" c2="#7a653f" h={300} />
        <rect x={420} y={960} width={560} height={24} rx={6} fill={L.c('#8a6a3d')} /><rect x={450} y={984} width={14} height={60} fill={L.c('#5d4527')} /><rect x={930} y={984} width={14} height={60} fill={L.c('#5d4527')} />
      </Layer>
    </>
  );
};

const Veranda: React.FC<{layer: 'back' | 'front'; v?: string}> = ({layer, v}) => {
  const L = useLook();
  const member = v === 'member';
  if (layer === 'front') {
    return (
      <Layer d={1.2}>
        <Grass x0={-300} x1={2300} y={1100} n={50} />
        {member && <Bush x={1780} y={1110} s={1.5} c="#2f6a3a" />}
      </Layer>
    );
  }
  const wall = member ? '#e3d6b4' : '#d9c7a3';
  return (
    <>
      <Layer d={0.25}>
        <Sky h={700} />
        <Sun x={1500} y={440} r={74} />
        <Cloud x={600} y={150} s={1.3} />
        <Ridge y={640} amp={14} color="#4d7050" seed={6} />
      </Layer>
      <Layer d={0.55}>
        {[0, 1, 2].map((i) => <Tree key={i} x={160 + i * 800} y={750} s={0.85} c="#2d6234" />)}
        <Palm x={1700} y={760} s={0.9} lean={-20} />
      </Layer>
      <Layer d={0.85}>
        <Ground y={780} c1="#7aa44f" c2="#8c8156" h={500} />
        <rect x={320} y={190} width={1280} height={640} fill={L.c(wall)} />
        <rect x={320} y={190} width={1280} height={40} fill={L.c('#9c4a3a')} />
        <path d={`M 280 200 L 960 40 L 1640 200 Z`} fill={L.c(member ? '#a5502f' : '#8d98a0')} stroke={L.c('#4a3a30')} strokeWidth={4} />
        {Array.from({length: 14}).map((_, i) => <path key={i} d={`M ${280 + i * 105} 200 L ${960 + (i - 6.5) * 14} 46`} stroke={L.c('#6a737a')} strokeWidth={2} opacity={0.6} />)}
        <rect x={880} y={330} width={160} height={440} fill={L.c('#5d3f2a')} stroke={L.c('#3a2718')} strokeWidth={5} />
        <path d="M 960 330 V 770" stroke={L.c('#3a2718')} strokeWidth={4} />
        <circle cx={1010} cy={560} r={8} fill="#d8b24a" />
        {[480, 1240].map((x) => (
          <g key={x}><rect x={x} y={340} width={190} height={210} fill={L.c('#3a2a1c')} stroke={L.c('#5d3f2a')} strokeWidth={8} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M ${x + 24 + i * 48} 346 V 544`} stroke="#222" strokeWidth={4} />)}<rect x={x + 6} y={346} width={178} height={198} fill="#ffcf6a" opacity={L.night || L.dusk ? 0.7 : 0.0} /></g>
        ))}
        {[320, 960, 1600].map((x) => <rect key={x} x={x - 16} y={230} width={32} height={560} fill={L.c('#c9b78e')} stroke={L.c('#8d7c58')} strokeWidth={3} />)}
        <rect x={290} y={770} width={1340} height={40} fill={L.c('#a89a78')} />
        {(L.night || L.dusk) && <Glow x={960} y={500} r={520} color="#ffb84a" o={0.35} />}
      </Layer>
      <Layer d={1}>
        <Ground y={810} c1="#a78c5e" c2="#85694a" h={400} />
        <g transform="translate(1720,930)"><rect x={-26} y={-150} width={52} height={150} rx={8} fill={L.c('#6c7a85')} /><rect x={-70} y={-170} width={110} height={20} rx={6} fill={L.c('#6c7a85')} /><path d="M -70 -160 q -40 10 -50 50" stroke={L.c('#6c7a85')} strokeWidth={10} fill="none" /></g>
      </Layer>
    </>
  );
};

const Lane: React.FC<{layer: 'back' | 'front'; scroll?: number}> = ({layer, scroll = 0}) => {
  const L = useLook();
  const t = useT();
  const off = (k: number, period: number) => -((t * scroll * k) % period);
  if (layer === 'front') {
    return (
      <Layer d={1.3}>
        <g transform={`translate(${off(1.4, 1200)},0)`}>
          {[0, 1, 2, 3].map((i) => <Grass key={i} x0={-300 + i * 1200} x1={900 + i * 1200} y={1110} n={26} />)}
        </g>
      </Layer>
    );
  }
  return (
    <>
      <Layer d={0.2}>
        <Sky h={680} />
        <Sun x={1380} y={250} r={70} />
        <Cloud x={500} y={170} s={1.2} /><Cloud x={1300} y={120} s={1} />
        <Ridge y={600} amp={12} color="#6aa05a" seed={2} />
      </Layer>
      <Layer d={0.45}>
        <g transform={`translate(${off(0.3, 960)},0)`}>
          {Array.from({length: 8}).map((_, i) => <Tree key={i} x={-400 + i * 480} y={700} s={0.6 + hashN(i) * 0.3} c="#2e6a35" />)}
        </g>
      </Layer>
      <Layer d={0.8}>
        <Ground y={690} c1="#7fb057" c2="#5f9444" h={200} />
        <g transform={`translate(${off(0.7, 1400)},0)`}>
          {Array.from({length: 6}).map((_, i) => <Hut key={i} x={-300 + i * 700} y={800} w={300} h={170} wall={['#c49a68', '#b98c5e', '#c9a574'][i % 3]} roof="#929da5" lit={L.night} />)}
          {Array.from({length: 6}).map((_, i) => <g key={i} transform={`translate(${-50 + i * 700},800)`}><rect x={-5} y={-420} width={10} height={420} fill={L.c('#6d5a40')} /><path d="M -50 -400 H 50" stroke={L.c('#6d5a40')} strokeWidth={6} /></g>)}
        </g>
      </Layer>
      <Layer d={1}>
        <Ground y={790} c1="#a8905f" c2="#866c40" h={450} />
        <path d={`M ${X0} 880 L ${X0 + WW} 880 L ${X0 + WW} 1090 L ${X0} 1090 Z`} fill={L.c('#b89f6e')} opacity={0.7} />
        <g transform={`translate(${off(1, 600)},0)`}>
          {Array.from({length: 10}).map((_, i) => <ellipse key={i} cx={-300 + i * 300} cy={960 + (i % 3) * 36} rx={40} ry={7} fill={L.c('#6e5733')} opacity={0.35} />)}
        </g>
      </Layer>
    </>
  );
};

const Shop: React.FC<{layer: 'back' | 'front'}> = ({layer}) => {
  const L = useLook();
  const t = useT();
  if (layer === 'front') {
    return (
      <Layer d={1.2}>
        <rect x={-300} y={1050} width={2700} height={120} fill={L.c('#7a6648')} />
        <rect x={140} y={960} width={340} height={100} rx={8} fill={L.c('#6b5636')} stroke={L.c('#3d3020')} strokeWidth={4} />
        <path d="M 160 980 h 90 M 300 980 h 150" stroke="#222" strokeWidth={3} opacity={0.4} />
      </Layer>
    );
  }
  return (
    <>
      <Layer d={0.25}>
        <Sky h={620} />
        <Sun x={1560} y={230} r={70} />
        <Ridge y={560} amp={14} color="#5b8a5a" seed={11} />
      </Layer>
      <Layer d={0.7}>
        <Ground y={700} c1="#9c8559" c2="#7d6841" h={400} />
        <rect x={140} y={170} width={1640} height={620} fill={L.c('#c7b79a')} />
        <path d="M 100 190 L 960 70 L 1820 190 L 1820 230 L 100 230 Z" fill={L.c('#7f8a93')} stroke={L.c('#4d565d')} strokeWidth={5} />
        <rect x={220} y={300} width={1480} height={470} fill={L.c('#3a2f26')} />
        {/* shelves with products */}
        {[0, 1].map((r) => <rect key={r} x={240} y={380 + r * 170} width={1440} height={14} fill={L.c('#7a5d3a')} />)}
        {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${300 + i * 150},380)`}><circle cx={44} cy={-64} r={50} fill="none" stroke="#9aa3ab" strokeWidth={5} /><g transform={`translate(44,-64) rotate(${i % 2 ? t * 200 : 0})`}>{[0, 120, 240].map((a) => <ellipse key={a} cx={0} cy={-24} rx={9} ry={26} fill="#cfd5dc" transform={`rotate(${a})`} />)}</g><rect x={38} y={-14} width={12} height={14} fill="#555" /></g>)}
        {[0, 1, 2, 3].map((i) => <rect key={i} x={1020 + i * 150} y={290} width={110} height={90} rx={14} fill={L.c('#46616f')} stroke="#223540" strokeWidth={3} />)}
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(${320 + i * 120},550)`}><rect x={0} y={0} width={90} height={150} rx={8} fill="#e6e2d6" stroke="#8d8a82" strokeWidth={3} /><path d="M 0 60 H 90" stroke="#8d8a82" strokeWidth={3} /></g>)}
        <rect x={1100} y={560} width={560} height={26} fill={L.c('#7a5d3a')} /><rect x={1120} y={586} width={16} height={190} fill={L.c('#5d4527')} /><rect x={1620} y={586} width={16} height={190} fill={L.c('#5d4527')} />
        <rect x={1180} y={540} width={60} height={20} fill="#c0392b" /><rect x={1260} y={546} width={90} height={14} fill="#aab" />
        <circle cx={700} cy={300} r={16} fill="#ffe9a0" /><Glow x={700} y={310} r={300} color="#ffe39a" o={0.35} />
      </Layer>
      <Layer d={0.95}>
        <g transform="translate(960,250)"><path d="M -4 -190 V -110" stroke="#333" strokeWidth={4} /></g>
      </Layer>
      <Layer d={1}>
        <Ground y={790} c1="#a8905f" c2="#866c40" h={450} />
      </Layer>
    </>
  );
};

const Room: React.FC<{layer: 'back' | 'front'}> = ({layer}) => {
  const L = useLook();
  const t = useT();
  if (layer === 'front') {
    return (
      <Layer d={1.15}>
        <rect x={-300} y={1060} width={2700} height={120} fill={L.c('#5d4630')} />
        <rect x={-300} y={1050} width={2700} height={16} fill={L.c('#7a5d3a')} opacity={0.8} />
      </Layer>
    );
  }
  const fl = 1 + Math.sin(t * 9) * 0.04;
  return (
    <>
      <Layer d={0.6}>
        <rect x={X0} y={-60} width={WW} height={920} fill={L.c('#a98f6c')} />
        {Array.from({length: 30}).map((_, i) => <path key={i} d={`M ${X0 + hashN(i) * WW} ${hashN(i + 3) * 700} q 40 ${hashN(i + 9) * 40 - 20} 90 ${hashN(i + 12) * 30 - 15}`} stroke={L.c('#8a7050')} strokeWidth={4} opacity={0.35} fill="none" />)}
        <rect x={X0} y={700} width={WW} height={200} fill={L.c('#7d6446')} />
        {/* window with moon */}
        <rect x={1360} y={150} width={260} height={320} fill="#0c1632" stroke={L.c('#4a3626')} strokeWidth={16} />
        <circle cx={1500} cy={260} r={50} fill="#eef2ff" /><circle cx={1520} cy={250} r={44} fill="#0c1632" opacity={0.0} />
        {[1420, 1490, 1560].map((x) => <path key={x} d={`M ${x} 156 V 464`} stroke="#222" strokeWidth={6} />)}
        <Glow x={1490} y={300} r={400} color="#bcd0ff" o={0.22} />
        {/* shelf */}
        <rect x={260} y={300} width={360} height={14} fill={L.c('#6b4f31')} />
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(${290 + i * 100},300)`}><path d="M 0 0 q -10 -50 10 -66 h 36 q 20 16 10 66 z" fill={L.c(['#b86a3d', '#8d5a3a', '#a85d3a'][i])} /></g>)}
        {/* wall clock */}
        <circle cx={900} cy={200} r={60} fill="#efe8d6" stroke={L.c('#5a4228')} strokeWidth={8} />
        <path d="M 900 200 V 156" stroke="#222" strokeWidth={5} transform={`rotate(${t * 6} 900 200)`} /><path d="M 900 200 V 170" stroke="#222" strokeWidth={7} transform="rotate(200 900 200)" />
      </Layer>
      <Layer d={0.85}>
        <g transform="translate(1040,880)">
          <rect x={0} y={-80} width={680} height={20} fill={L.c('#6a4a2a')} />
          <rect x={10} y={-60} width={14} height={80} fill={L.c('#573c22')} /><rect x={656} y={-60} width={14} height={80} fill={L.c('#573c22')} />
          <rect x={10} y={-170} width={660} height={96} rx={20} fill={L.c('#8a5a4e')} />
          {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M ${60 + i * 100} -160 l 36 76`} stroke={L.c('#e4cdbb')} strokeWidth={4} opacity={0.5} />)}
          <rect x={30} y={-220} width={210} height={64} rx={26} fill={L.c('#e9e2d0')} />
        </g>
        <g transform="translate(100,880)"><rect x={0} y={-150} width={240} height={150} rx={8} fill={L.c('#586674')} stroke={L.c('#2e3943')} strokeWidth={5} /><rect x={-6} y={-166} width={252} height={26} rx={6} fill={L.c('#697886')} /><circle cx={120} cy={-70} r={12} fill="#c9a24a" /></g>
        <Glow x={820} y={720} r={620 * fl} color="#ffb04a" o={0.32} />
      </Layer>
      <Layer d={1}>
        <rect x={X0} y={880} width={WW} height={300} fill={L.c('#6e5236')} />
        <rect x={400} y={930} width={1100} height={150} rx={10} fill={L.c('#a9503a')} opacity={0.65} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${430 + i * 270} 940 v 130`} stroke="#e6c48a" strokeWidth={5} opacity={0.5} />)}
      </Layer>
    </>
  );
};

const Field: React.FC<{layer: 'back' | 'front'}> = ({layer}) => {
  const L = useLook();
  const t = useT();
  if (layer === 'front') {
    return (
      <Layer d={1.3}>
        <g>{Array.from({length: 60}).map((_, i) => <path key={i} d={`M ${-300 + i * 46} 1150 q ${Math.sin(t * 2 + i) * 6} -70 ${Math.sin(t * 2 + i) * 14} -130`} stroke={L.c('#5f9a3a')} strokeWidth={5} fill="none" strokeLinecap="round" />)}</g>
      </Layer>
    );
  }
  return (
    <>
      <Layer d={0.2}>
        <Sky h={680} />
        <Sun x={900} y={470} r={96} />
        <Cloud x={420} y={170} s={1.4} /><Cloud x={1500} y={130} s={1.1} />
        <Ridge y={620} amp={10} color="#5e8f5a" seed={4} />
      </Layer>
      <Layer d={0.5}>
        {[0, 1, 2, 3, 4, 5].map((i) => <Tree key={i} x={60 + i * 340} y={690} s={0.55 + hashN(i) * 0.2} c="#2f6a36" />)}
        <Palm x={1560} y={700} s={0.7} lean={22} />
      </Layer>
      <Layer d={0.85}>
        <Ground y={680} c1="#8dc25a" c2="#5f9e3f" h={500} />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${X0} ${740 + i * 54} Q 700 ${720 + i * 54 + Math.sin(i) * 14} 1400 ${760 + i * 54} T ${X0 + WW} ${740 + i * 54}`} stroke={L.c('#3f7f33')} strokeWidth={4 + i} fill="none" opacity={0.55} />)}
        {Array.from({length: 80}).map((_, i) => <path key={i} d={`M ${X0 + hashN(i) * WW} ${700 + hashN(i + 5) * 300} q ${Math.sin(t * 2 + i) * 4} -26 ${Math.sin(t * 2 + i) * 9} -40`} stroke={L.c('#d7c35a')} strokeWidth={3} fill="none" opacity={0.7} />)}
        <g transform="translate(1180,900)"><rect x={-5} y={-250} width={10} height={250} fill={L.c('#7a5d3a')} /><rect x={-80} y={-250} width={160} height={70} rx={6} fill="#f3ead0" stroke="#8d7c58" strokeWidth={3} /><text x={0} y={-200} fontSize={34} fontFamily={theme.font} fontWeight={800} fill="#a03b2a" textAnchor="middle">আমাদের জমি</text></g>
      </Layer>
      <Layer d={1}>
        <Ground y={960} c1="#8a7048" c2="#6a5636" h={300} />
      </Layer>
    </>
  );
};

export const Bg: React.FC<{id: BgId; layer: 'back' | 'front'; variant?: string; scroll?: number}> = ({id, layer, variant, scroll}) => {
  switch (id) {
    case 'airport': return <Airport layer={layer} />;
    case 'dhakaNight': return <DhakaNight layer={layer} />;
    case 'courtyard': return <Courtyard layer={layer} v={variant} />;
    case 'agency': return <Agency layer={layer} />;
    case 'dubai': return <Dubai layer={layer} />;
    case 'workersRoom': return <WorkersRoom layer={layer} />;
    case 'rooftop': return <Rooftop layer={layer} />;
    case 'teaStall': return <TeaStall layer={layer} />;
    case 'veranda': return <Veranda layer={layer} v={variant} />;
    case 'lane': return <Lane layer={layer} scroll={scroll} />;
    case 'shop': return <Shop layer={layer} />;
    case 'room': return <Room layer={layer} />;
    case 'field': return <Field layer={layer} />;
    default: return null;
  }
};
