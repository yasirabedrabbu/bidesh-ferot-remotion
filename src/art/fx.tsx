import React, {useId} from 'react';
import {FxId} from '../types';
import {hashN, prog, eo} from '../engine/util';

type FxProps = {type: FxId; t: number; t0: number; t1: number; x: number; y: number; k: number; color?: string; r?: number; W: number; H: number};

/** world-space effects (drawn inside the camera) */
export const WORLD_FX: FxId[] = ['smoke', 'steam', 'sparks', 'impact', 'stars', 'coins', 'confetti', 'hearts', 'glow', 'leaves'];

export const Fx: React.FC<FxProps> = ({type, t, t0, t1, x, y, k, color, r = 160, W, H}) => {
  const id = useId().replace(/:/g, '');
  const a = t - t0;
  const fadeIn = prog(t, t0, t0 + 0.4);
  const fadeOut = 1 - prog(t, t1 - 0.5, t1);
  const vis = fadeIn * fadeOut;
  if (vis <= 0) return null;

  if (type === 'smoke' || type === 'steam') {
    const col = type === 'smoke' ? '#2b2b2f' : '#f2f2f2';
    const n = Math.round(14 * k);
    return (
      <g opacity={vis}>
        {Array.from({length: n}).map((_, i) => {
          const life = 3.2;
          const ph = ((a + i * (life / n)) % life) / life;
          const px = x + (hashN(i) - 0.5) * 60 + Math.sin(a * 1.3 + i) * 40 * ph + ph * 60;
          const py = y - ph * 460 * (type === 'smoke' ? 1 : 0.7);
          const rr = 26 + ph * 110;
          return <circle key={i} cx={px} cy={py} r={rr} fill={col} opacity={(1 - ph) * (type === 'smoke' ? 0.55 : 0.35)} />;
        })}
      </g>
    );
  }
  if (type === 'sparks') {
    return (
      <g opacity={vis}>
        {Array.from({length: Math.round(22 * k)}).map((_, i) => {
          const life = 0.9;
          const ph = ((a * 1.2 + hashN(i) * life) % life) / life;
          const ang = hashN(i + 3) * Math.PI * 2;
          const d = 30 + ph * 220 * hashN(i + 7);
          return <circle key={i} cx={x + Math.cos(ang) * d} cy={y + Math.sin(ang) * d + ph * ph * 120} r={4 * (1 - ph) + 1} fill={i % 2 ? '#ffd24a' : '#ff7a2a'} opacity={1 - ph} />;
        })}
      </g>
    );
  }
  if (type === 'impact') {
    const p = prog(a, 0, 0.45, eo);
    const rot = 0;
    return (
      <g opacity={vis * (1 - prog(a, 0.25, 0.6))} transform={`translate(${x},${y}) rotate(${rot})`}>
        {Array.from({length: 26}).map((_, i) => {
          const ang = (i / 26) * Math.PI * 2 + hashN(i) * 0.1;
          const r0 = 120 + p * 60, r1 = r0 + 150 + hashN(i + 4) * 160 * p;
          return <path key={i} d={`M ${Math.cos(ang) * r0} ${Math.sin(ang) * r0} L ${Math.cos(ang + 0.02) * r1} ${Math.sin(ang + 0.02) * r1}`} stroke={color ?? '#fff'} strokeWidth={5 + hashN(i + 9) * 6} strokeLinecap="round" />;
        })}
      </g>
    );
  }
  if (type === 'stars') {
    return (
      <g opacity={vis}>
        {Array.from({length: Math.round(8 * k)}).map((_, i) => {
          const ph = ((a * 0.8 + i * 0.37) % 1.4) / 1.4;
          const ang = (i / 8) * Math.PI * 2 + a;
          const rr = 60 + hashN(i) * 90;
          const s = (1 - ph) * (14 + hashN(i + 2) * 16);
          return <path key={i} transform={`translate(${x + Math.cos(ang) * rr},${y + Math.sin(ang) * rr * 0.6 - ph * 40}) rotate(${a * 120 + i * 40})`} d={`M 0 ${-s} L ${s * 0.3} ${-s * 0.3} L ${s} 0 L ${s * 0.3} ${s * 0.3} L 0 ${s} L ${-s * 0.3} ${s * 0.3} L ${-s} 0 L ${-s * 0.3} ${-s * 0.3} Z`} fill={color ?? '#ffe27a'} />;
        })}
      </g>
    );
  }
  if (type === 'coins') {
    return (
      <g opacity={vis}>
        {Array.from({length: Math.round(10 * k)}).map((_, i) => {
          const ph = ((a * 0.7 + hashN(i) * 2) % 2) / 2;
          const sx = Math.abs(Math.cos(a * 6 + i));
          return <ellipse key={i} cx={x + (hashN(i + 2) - 0.5) * 420} cy={y - 200 + ph * 560} rx={18 * Math.max(0.15, sx)} ry={18} fill="#e8c24d" stroke="#9a7a1a" strokeWidth={2} />;
        })}
      </g>
    );
  }
  if (type === 'confetti') {
    const cols = ['#ff5a5f', '#ffd34d', '#4dd0a0', '#4d8cff', '#ff8ad8'];
    return (
      <g opacity={vis}>
        {Array.from({length: Math.round(46 * k)}).map((_, i) => {
          const ph = ((a * 0.6 + hashN(i) * 3) % 3) / 3;
          return <rect key={i} x={x + (hashN(i + 3) - 0.5) * 1400 + Math.sin(a * 3 + i) * 30} y={y - 500 + ph * 1100} width={12} height={20} fill={cols[i % 5]} transform={`rotate(${a * 200 + i * 40} ${x} ${y})`} />;
        })}
      </g>
    );
  }
  if (type === 'hearts') {
    return (
      <g opacity={vis}>
        {Array.from({length: Math.round(6 * k)}).map((_, i) => {
          const ph = ((a * 0.5 + i * 0.3) % 1.8) / 1.8;
          return <path key={i} transform={`translate(${x + (hashN(i) - 0.5) * 160},${y - ph * 260}) scale(${1 - ph * 0.4})`} d="M 0 10 C -24 -10 -14 -30 0 -16 C 14 -30 24 -10 0 10 Z" fill="#ff6b8a" opacity={1 - ph} />;
        })}
      </g>
    );
  }
  if (type === 'glow') {
    return (
      <g opacity={vis} style={{mixBlendMode: 'screen'}}>
        <defs><radialGradient id={id}><stop offset="0" stopColor={color ?? '#fff3b0'} stopOpacity={0.8 * k} /><stop offset="1" stopColor={color ?? '#fff3b0'} stopOpacity={0} /></radialGradient></defs>
        <circle cx={x} cy={y} r={r * (1 + Math.sin(a * 3) * 0.05)} fill={`url(#${id})`} />
      </g>
    );
  }
  if (type === 'leaves') {
    return (
      <g opacity={vis}>
        {Array.from({length: Math.round(14 * k)}).map((_, i) => {
          const ph = ((a * 0.18 + hashN(i)) % 1);
          return <path key={i} transform={`translate(${-200 + ph * 2400},${200 + hashN(i + 2) * 700 + Math.sin(a * 2 + i) * 60}) rotate(${a * 90 + i * 50})`} d="M 0 0 q 14 -10 30 0 q -14 10 -30 0 z" fill={i % 2 ? '#8aa83a' : '#c98a2a'} />;
        })}
      </g>
    );
  }

  /* screen-space effects */
  if (type === 'rain') {
    return (
      <g opacity={vis * 0.75}>
        {Array.from({length: Math.round(150 * k)}).map((_, i) => {
          const sp = 1.6 + hashN(i) * 0.8;
          const ph = (a * sp + hashN(i + 1)) % 1;
          const px = hashN(i + 2) * (W + 300) - 150 + ph * 80;
          const py = ph * (H + 200) - 100;
          return <line key={i} x1={px} y1={py} x2={px - 14} y2={py + 46} stroke="#cfe4ff" strokeWidth={1.6 + hashN(i + 3)} opacity={0.35 + hashN(i + 4) * 0.4} />;
        })}
      </g>
    );
  }
  if (type === 'dust') {
    return (
      <g opacity={vis * 0.7}>
        {Array.from({length: Math.round(60 * k)}).map((_, i) => {
          const px = ((hashN(i) * W + a * (14 + hashN(i + 5) * 26)) % (W + 80)) - 40;
          const py = (hashN(i + 1) * H + Math.sin(a * 0.6 + i) * 40) % H;
          return <circle key={i} cx={px} cy={py} r={1.4 + hashN(i + 2) * 3.2} fill={color ?? '#fff1c8'} opacity={0.2 + hashN(i + 3) * 0.5} />;
        })}
      </g>
    );
  }
  if (type === 'fireflies') {
    return (
      <g opacity={vis}>
        {Array.from({length: Math.round(26 * k)}).map((_, i) => {
          const px = hashN(i) * W + Math.sin(a * 0.7 + i * 2) * 70;
          const py = H * 0.3 + hashN(i + 1) * H * 0.55 + Math.cos(a * 0.9 + i) * 50;
          const tw = 0.5 + 0.5 * Math.sin(a * 3 + i * 5);
          return (
            <g key={i} style={{mixBlendMode: 'screen'}}>
              <circle cx={px} cy={py} r={16} fill="#d8ff6a" opacity={0.18 * tw} />
              <circle cx={px} cy={py} r={3.6} fill="#f4ffb0" opacity={0.9 * tw} />
            </g>
          );
        })}
      </g>
    );
  }
  if (type === 'haze') {
    return (
      <g opacity={vis}>
        <rect x={0} y={0} width={W} height={H} fill="#ffc87a" opacity={0.12 * k} />
        {Array.from({length: 7}).map((_, i) => (
          <rect key={i} x={-40} y={H * (0.45 + i * 0.07) + Math.sin(a * 2.6 + i * 1.7) * 6} width={W + 80} height={10 + (i % 3) * 5} fill="#fff" opacity={0.07 * k} transform={`skewX(${Math.sin(a * 1.4 + i) * 6})`} />
        ))}
      </g>
    );
  }
  if (type === 'rays') {
    return (
      <g opacity={vis * 0.45 * k} style={{mixBlendMode: 'screen'}}>
        <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff3c4" stopOpacity={0.9} /><stop offset="1" stopColor="#fff3c4" stopOpacity={0} /></linearGradient></defs>
        {[0, 1, 2, 3, 4].map((i) => {
          const sway = Math.sin(a * 0.5 + i) * 30;
          const x0 = W * (0.5 + i * 0.16) + sway;
          return <path key={i} d={`M ${x0} -40 L ${x0 + 60 + i * 12} -40 L ${x0 - 420 + i * 30} ${H} L ${x0 - 620 + i * 20} ${H} Z`} fill={`url(#${id})`} opacity={0.5 + 0.3 * Math.sin(a + i)} />;
        })}
      </g>
    );
  }
  if (type === 'flash') {
    const p = 1 - prog(a, 0, 0.5, eo);
    return <rect x={0} y={0} width={W} height={H} fill={color ?? '#fff'} opacity={p * 0.85 * fadeOut} />;
  }
  return null;
};
