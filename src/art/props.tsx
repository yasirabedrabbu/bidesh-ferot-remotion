import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {PropId} from '../types';
import {theme} from '../theme';

type P = {id: PropId; held?: boolean; v?: string};

const useT = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return f / fps;
};

const Bag: React.FC<{held?: boolean; v?: string}> = ({held}) => (
  <g transform={held ? 'translate(0,34)' : 'translate(0,-8)'}>
    <path d="M -60 -6 Q -60 -48 0 -48 Q 60 -48 60 -6" stroke="#2c3440" strokeWidth={9} fill="none" strokeLinecap="round" transform={held ? 'translate(0,-34)' : 'translate(0,-100)'} />
    <rect x={-120} y={held ? -14 : -150} width={240} height={150} rx={30} fill="#4a5a72" stroke="#2c3440" strokeWidth={3} />
    <rect x={-120} y={held ? 50 : -86} width={240} height={14} fill="#38465a" />
    <path d={`M -112 ${held ? 24 : -116} H 112`} stroke="#c7ced8" strokeWidth={3} strokeDasharray="10 6" />
    <rect x={-70} y={held ? 74 : -66} width={140} height={54} rx={10} fill="#3b485c" stroke="#2c3440" strokeWidth={2} />
    <circle cx={-96} cy={held ? 60 : -80} r={7} fill="#d8b24a" />
    <rect x={-40} y={held ? 84 : -56} width={52} height={22} rx={3} fill="#f4efe4" />
    <text x={-14} y={held ? 100 : -40} fontSize={14} fontFamily="monospace" fill="#444" textAnchor="middle">DAC-DXB</text>
  </g>
);

const Screwdriver: React.FC<{held?: boolean}> = ({held}) => (
  <g transform={held ? 'translate(0,-4)' : 'rotate(-28) translate(0,-4)'}>
    <rect x={-13} y={-6} width={26} height={74} rx={10} fill="#e2a42a" stroke="#8f6410" strokeWidth={2} />
    <rect x={-13} y={34} width={26} height={30} rx={6} fill="#c9402f" />
    <rect x={-5} y={66} width={10} height={104} fill="#b9c0c9" stroke="#7d848c" strokeWidth={1.5} />
    <path d="M -5 170 l 10 0 l -3 14 l -4 0 z" fill="#d7dde4" />
    <path d="M -2 70 V 160" stroke="#fff" strokeWidth={2} opacity={0.6} />
  </g>
);

const Notebook: React.FC<{held?: boolean; v?: string}> = ({held, v}) => {
  const t = useT();
  if (held && v !== 'open') {
    return (
      <g transform="translate(0,10)">
        <rect x={-48} y={0} width={96} height={128} rx={6} fill="#7a4b2a" stroke="#4d2c15" strokeWidth={3} />
        <rect x={-40} y={10} width={80} height={110} rx={3} fill="#f0e8d2" />
        <path d="M 30 -2 V 126" stroke="#b34a3a" strokeWidth={5} />
      </g>
    );
  }
  return (
    <g>
      <path d="M -150 0 L -6 -10 L -6 160 L -150 170 Z" fill="#f2ead5" stroke="#8d7f5d" strokeWidth={2} />
      <path d="M 150 0 L 6 -10 L 6 160 L 150 170 Z" fill="#f6efdc" stroke="#8d7f5d" strokeWidth={2} />
      {[28, 52, 76, 100, 124].map((y) => <path key={y} d={`M -138 ${y} L -18 ${y - 5}`} stroke="#b8aa86" strokeWidth={1.4} />)}
      {/* compressor sketch */}
      <g stroke="#2d2a26" strokeWidth={2.2} fill="none" strokeLinecap="round">
        <ellipse cx={72} cy={64} rx={34} ry={44} />
        <path d="M 72 20 V 2 M 48 40 H 20 M 96 40 H 122 M 72 108 V 140" />
        <path d="M 52 64 H 92 M 72 44 V 84" strokeWidth={1.4} />
        <path d="M 22 40 q -10 20 0 40" />
      </g>
      <path d={`M -120 148 q 30 ${6 + Math.sin(t * 3) * 3} 70 0`} stroke="#2d2a26" strokeWidth={2} fill="none" />
      <g transform={`translate(${-50 + Math.sin(t * 2) * 4},${150}) rotate(-40)`}>
        <rect x={-4} y={-60} width={8} height={60} fill="#e3a62e" stroke="#8d610f" strokeWidth={1.5} />
        <path d="M -4 0 l 8 0 l -4 12 z" fill="#2a2a2a" />
      </g>
    </g>
  );
};

const Bicycle: React.FC<{v?: string}> = ({v}) => {
  const t = useT();
  const spin = (v === 'still' ? 0 : t * 360 * 1.1);
  const Wheel: React.FC<{cx: number}> = ({cx}) => (
    <g transform={`translate(${cx},-86)`}>
      <circle r={84} fill="none" stroke="#2a2a2a" strokeWidth={10} />
      <circle r={78} fill="none" stroke="#a4a09a" strokeWidth={2} />
      <g transform={`rotate(${spin})`}>
        {Array.from({length: 14}).map((_, i) => <line key={i} x1={0} y1={0} x2={0} y2={-78} stroke="#bdb9b0" strokeWidth={1.4} transform={`rotate(${(360 / 14) * i})`} />)}
      </g>
      <circle r={9} fill="#6d675c" />
    </g>
  );
  const crank = t * (v === 'still' ? 0 : 360 * 0.55);
  return (
    <g>
      <Wheel cx={-120} /><Wheel cx={120} />
      <path d="M -120 -86 L -30 -86 L 40 -190 L -50 -190 Z M -30 -86 L 40 -190 M 40 -190 L 120 -86 M 40 -190 L 56 -230 M -50 -190 L -64 -204" stroke="#9c3b2a" strokeWidth={9} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M 44 -232 L 86 -240" stroke="#222" strokeWidth={9} strokeLinecap="round" />
      <path d="M -88 -206 L -36 -206" stroke="#222" strokeWidth={14} strokeLinecap="round" />
      <g transform="translate(-30,-86)">
        <circle r={20} fill="none" stroke="#555" strokeWidth={4} />
        <g transform={`rotate(${crank})`}><path d="M 0 0 L 0 40" stroke="#444" strokeWidth={6} /><rect x={-12} y={38} width={24} height={8} fill="#222" /></g>
      </g>
      {/* carrier box + basket */}
      <rect x={-196} y={-196} width={90} height={70} rx={6} fill="#3d6f9c" stroke="#26435f" strokeWidth={3} />
      <path d="M -188 -176 H -114" stroke="#fff" strokeWidth={2} opacity={0.5} />
      <path d="M 74 -250 q 22 -6 40 6 l -6 28 q -18 -6 -40 -2 z" fill="#caa86a" stroke="#7a6032" strokeWidth={2} />
      <circle cx={60} cy={-228} r={8} fill="#d8c04a" stroke="#7a6a20" strokeWidth={2} />
    </g>
  );
};

const Fridge: React.FC<{v?: string}> = ({v}) => (
  <g>
    <rect x={-98} y={-440} width={196} height={440} rx={14} fill="#e9e6df" stroke="#8d8a82" strokeWidth={4} />
    <path d="M -98 -190 H 98" stroke="#8d8a82" strokeWidth={4} />
    <rect x={64} y={-420} width={10} height={90} rx={4} fill="#9b9890" />
    <rect x={64} y={-170} width={10} height={90} rx={4} fill="#9b9890" />
    <rect x={-70} y={-410} width={70} height={26} rx={4} fill="#c0392b" />
    <path d="M -88 -80 q 20 -10 30 10 M 40 -300 q 22 6 34 -10" stroke="#a5521f" strokeWidth={6} opacity={0.5} fill="none" />
    <circle cx={-60} cy={-300} r={20} fill="#d4d0c6" opacity={0.6} />
    {v === 'burnt' && <path d="M -90 -430 Q 0 -380 90 -430" stroke="#1c1b1a" strokeWidth={26} opacity={0.5} fill="none" />}
    <rect x={-80} y={0} width={20} height={10} fill="#555" /><rect x={60} y={0} width={20} height={10} fill="#555" />
  </g>
);

const TinBox: React.FC<{v?: string; held?: boolean}> = ({v, held}) => {
  const open = v === 'open';
  return (
    <g transform={held ? 'translate(0,20)' : ''}>
      <rect x={-110} y={-120} width={220} height={120} rx={10} fill="#7d8a8f" stroke="#444c50" strokeWidth={4} />
      <rect x={-96} y={-106} width={192} height={92} rx={6} fill="#98a6a3" opacity={0.6} />
      {[-60, -20, 20, 60].map((x) => <circle key={x} cx={x} cy={-60} r={14} fill="#b25d5d" opacity={0.55} />)}
      <path d="M -108 -80 q 16 10 30 0 M 70 -30 q 20 -8 36 4" stroke="#a56a3b" strokeWidth={6} opacity={0.55} fill="none" />
      {open ? (
        <g>
          <path d="M -110 -120 L -94 -210 L 94 -210 L 110 -120 Z" fill="#6c787c" stroke="#444c50" strokeWidth={4} />
          <rect x={-90} y={-134} width={180} height={18} fill="#e0d6b6" />
          <rect x={-76} y={-146} width={150} height={20} rx={3} fill="#8aa56d" stroke="#566b3f" strokeWidth={2} />
          <rect x={-60} y={-158} width={150} height={20} rx={3} fill="#9fb27d" stroke="#566b3f" strokeWidth={2} />
          <rect x={-30} y={-172} width={110} height={26} rx={2} fill="#f6efd8" stroke="#8d8466" strokeWidth={2} transform="rotate(-6 0 -160)" />
        </g>
      ) : (
        <rect x={-114} y={-134} width={228} height={20} rx={6} fill="#6c787c" stroke="#444c50" strokeWidth={4} />
      )}
    </g>
  );
};

const Receipt: React.FC<{held?: boolean}> = ({held}) => (
  <g transform={held ? 'translate(0,18)' : ''}>
    <path d="M -90 -250 L 90 -258 L 94 0 L -86 8 Z" fill="#f4ecd2" stroke="#9b8d68" strokeWidth={3} />
    <rect x={-70} y={-232} width={140} height={20} rx={3} fill="#b83a2c" opacity={0.85} />
    <text x={0} y={-217} fontSize={17} fontFamily={theme.font} fontWeight={800} fill="#fff" textAnchor="middle">বায়না রশিদ</text>
    {[-190, -166, -142, -118, -94, -70].map((y) => <path key={y} d={`M -70 ${y} H ${y % 48 ? 60 : 30}`} stroke="#8c805f" strokeWidth={3} opacity={0.7} />)}
    <circle cx={44} cy={-40} r={30} fill="none" stroke="#2a4f9c" strokeWidth={4} opacity={0.75} />
    <path d="M 24 -40 h 40 M 44 -60 v 40" stroke="#2a4f9c" strokeWidth={2} opacity={0.6} />
    <path d="M -64 -30 q 12 -20 22 0 q 8 -18 20 -4" stroke="#222" strokeWidth={2.4} fill="none" />
  </g>
);

const Phone: React.FC<{v?: string; held?: boolean}> = ({v, held}) => {
  const t = useT();
  const on = v !== 'off';
  return (
    <g transform={held ? 'translate(0,8)' : ''}>
      {on && <ellipse cx={0} cy={-80} rx={130} ry={150} fill="#bfe0ff" opacity={0.18 + Math.sin(t * 3) * 0.02} />}
      <rect x={-34} y={-130} width={68} height={130} rx={10} fill="#16181d" stroke="#454a55" strokeWidth={3} />
      <rect x={-29} y={-123} width={58} height={112} rx={5} fill={on ? '#cfe8ff' : '#0a0b0d'} />
      {on && <path d="M -18 -100 h 36 M -18 -84 h 26 M -18 -68 h 32" stroke="#4f86c6" strokeWidth={4} />}
      {!on && <path d="M -14 -90 l 28 38 M 14 -90 l -28 38" stroke="#444" strokeWidth={2} opacity={0.5} />}
    </g>
  );
};

const Wrench: React.FC<{held?: boolean}> = () => (
  <g transform="rotate(-20)">
    <rect x={-8} y={-130} width={16} height={130} rx={7} fill="#aeb6c0" stroke="#6d747d" strokeWidth={2} />
    <path d="M -22 -150 a 22 22 0 1 1 44 0 l -12 0 l 0 -14 l -20 0 l 0 14 z" fill="#aeb6c0" stroke="#6d747d" strokeWidth={2} />
  </g>
);

const Blanket: React.FC = () => (
  <g>
    <path d="M -150 0 L -150 -90 Q 0 -120 150 -90 L 150 0 Z" fill="#c8312b" stroke="#7d1812" strokeWidth={3} />
    {[-110, -60, -10, 40, 90].map((x) => <path key={x} d={`M ${x} -100 V 0`} stroke="#f0c35a" strokeWidth={5} opacity={0.8} />)}
    <path d="M -150 -30 Q 0 -60 150 -30" stroke="#f0c35a" strokeWidth={5} fill="none" opacity={0.8} />
    <path d="M -150 0 h 300" stroke="#8a1b15" strokeWidth={6} strokeDasharray="4 6" />
  </g>
);

const Shirts: React.FC = () => (
  <g>
    <path d="M -90 0 L -90 -50 L -60 -80 L 60 -80 L 90 -50 L 90 0 Z" fill="#9aa3ad" stroke="#5c646d" strokeWidth={3} />
    <path d="M -70 0 L -70 -30 L -40 -58 L 80 -52 L 76 0 Z" fill="#d8d2c4" stroke="#8b8576" strokeWidth={3} />
    <path d="M -30 -80 L 0 -62 L 30 -80" stroke="#5c646d" strokeWidth={3} fill="none" />
  </g>
);

const Money: React.FC = () => (
  <g>
    <rect x={-60} y={-50} width={120} height={50} rx={4} fill="#7aa06c" stroke="#3f5f36" strokeWidth={3} />
    <rect x={-52} y={-60} width={110} height={44} rx={4} fill="#98b884" stroke="#3f5f36" strokeWidth={2} />
    <rect x={-12} y={-62} width={24} height={64} fill="#d8cf9a" stroke="#8d8447" strokeWidth={2} />
    <circle cx={-34} cy={-34} r={10} fill="none" stroke="#3f5f36" strokeWidth={2} />
  </g>
);

const Eggs: React.FC = () => (
  <g>
    <path d="M -60 -26 Q 0 20 60 -26 L 50 -6 Q 0 30 -50 -6 Z" fill="#a7743e" stroke="#6b4521" strokeWidth={3} />
    <ellipse cx={-22} cy={-40} rx={22} ry={29} fill="#f6efe0" stroke="#b9ad8d" strokeWidth={2.4} />
    <ellipse cx={22} cy={-38} rx={22} ry={29} fill="#f2e8d4" stroke="#b9ad8d" strokeWidth={2.4} />
    <ellipse cx={-30} cy={-52} rx={6} ry={9} fill="#fff" opacity={0.7} />
  </g>
);

const Fan: React.FC<{v?: string}> = ({v}) => {
  const t = useT();
  const sp = v === 'on' ? t * 900 : 0;
  return (
    <g>
      <rect x={-60} y={-18} width={120} height={18} rx={6} fill="#4d5560" />
      <rect x={-8} y={-130} width={16} height={116} fill="#6a727c" />
      <circle cx={0} cy={-190} r={74} fill="none" stroke="#8a929c" strokeWidth={5} />
      <circle cx={0} cy={-190} r={50} fill="none" stroke="#8a929c" strokeWidth={2} opacity={0.6} />
      <g transform={`translate(0,-190) rotate(${sp})`}>
        {[0, 120, 240].map((a) => <path key={a} d="M 0 0 Q 22 -22 14 -62 Q -14 -56 -6 0 Z" fill="#cfd5dc" stroke="#7a828c" strokeWidth={2} transform={`rotate(${a})`} />)}
      </g>
      <circle cx={0} cy={-190} r={12} fill="#444" />
    </g>
  );
};

const Broom: React.FC = () => (
  <g transform="rotate(8)">
    <rect x={-6} y={-300} width={12} height={230} rx={5} fill="#8a6a3c" />
    <path d="M -34 -80 Q 0 -66 34 -80 L 54 0 Q 0 12 -54 0 Z" fill="#c9a24a" stroke="#7a6024" strokeWidth={2} />
    {[-30, -12, 6, 24].map((x) => <path key={x} d={`M ${x} -70 L ${x * 1.5} 0`} stroke="#8a6c28" strokeWidth={2} />)}
  </g>
);

const Brochure: React.FC = () => (
  <g>
    <rect x={-120} y={-300} width={240} height={300} rx={10} fill="#0d3a66" stroke="#071f38" strokeWidth={4} />
    <rect x={-108} y={-288} width={216} height={150} rx={6} fill="#ffb347" />
    <path d="M -108 -150 L -60 -210 L -30 -170 L 0 -270 L 14 -170 L 50 -200 L 108 -150 Z" fill="#1b2d4a" />
    <circle cx={60} cy={-250} r={20} fill="#fff3c4" />
    <text x={0} y={-96} fontSize={36} fontFamily={theme.font} fontWeight={800} fill="#ffd34d" textAnchor="middle">দুবাই</text>
    <text x={0} y={-52} fontSize={30} fontFamily={theme.font} fontWeight={800} fill="#fff" textAnchor="middle">৳ ৮০,০০০ / মাস</text>
    <rect x={-70} y={-34} width={140} height={20} rx={10} fill="#e5322d" />
  </g>
);

const Dog: React.FC = () => {
  const t = useT();
  const k = Math.sin(t * 22);
  return (
    <g>
      <path d={`M 90 -100 Q 130 ${-120 - k * 6} 120 -140`} stroke="#8c5a2c" strokeWidth={14} fill="none" strokeLinecap="round" />
      <ellipse cx={0} cy={-100} rx={96} ry={48} fill="#a96d34" stroke="#6b4018" strokeWidth={3} />
      <ellipse cx={-96} cy={-120} rx={44} ry={36} fill="#b57a3d" stroke="#6b4018" strokeWidth={3} />
      <path d="M -126 -148 l -14 -30 l 26 10 z" fill="#6b4018" />
      <ellipse cx={-140} cy={-112} rx={18} ry={12} fill="#2a1a0c" />
      <circle cx={-104} cy={-128} r={6} fill="#111" />
      <path d={`M -140 -96 q 6 ${14 + k * 4} 16 12`} stroke="#d94a5a" strokeWidth={6} fill="none" strokeLinecap="round" />
      {[-60, -30, 40, 70].map((x, i) => <path key={x} d={`M ${x} -70 L ${x + (i % 2 ? 1 : -1) * k * 34} 0`} stroke="#8d5628" strokeWidth={16} strokeLinecap="round" />)}
    </g>
  );
};

const Sign: React.FC = () => (
  <g>
    <rect x={-250} y={-120} width={500} height={110} rx={12} fill="#1d5a3c" stroke="#0e3322" strokeWidth={6} />
    <rect x={-238} y={-108} width={476} height={86} rx={8} fill="none" stroke="#f6e27a" strokeWidth={3} />
    <text x={0} y={-74} fontSize={44} fontFamily={theme.font} fontWeight={800} fill="#fff6c2" textAnchor="middle">রফিক ইলেকট্রিক</text>
    <text x={0} y={-38} fontSize={24} fontFamily={theme.font} fontWeight={600} fill="#e6f2da" textAnchor="middle">ফ্যান • ফ্রিজ • মোটর মেরামত</text>
    <path d="M -180 -10 V 30 M 180 -10 V 30" stroke="#4a3a28" strokeWidth={6} />
  </g>
);

const Coin: React.FC = () => {
  const t = useT();
  const sx = Math.abs(Math.cos(t * 5));
  return (
    <g>
      <ellipse cx={0} cy={-30} rx={28 * Math.max(0.12, sx)} ry={28} fill="#e8c24d" stroke="#9a7a1a" strokeWidth={3} />
      <ellipse cx={0} cy={-30} rx={16 * Math.max(0.1, sx)} ry={16} fill="none" stroke="#9a7a1a" strokeWidth={2} />
    </g>
  );
};

const Lamp: React.FC = () => {
  const t = useT();
  const fl = 1 + Math.sin(t * 17) * 0.06 + Math.sin(t * 7.3) * 0.05;
  return (
    <g>
      <circle cx={0} cy={-92} r={150 * fl} fill="#ffb84a" opacity={0.2} />
      <circle cx={0} cy={-92} r={90 * fl} fill="#ffd27a" opacity={0.28} />
      <rect x={-34} y={-30} width={68} height={30} rx={8} fill="#6b5a3e" stroke="#3b2f1c" strokeWidth={3} />
      <path d="M -26 -30 q -10 -50 0 -78 h 52 q 10 28 0 78 Z" fill="#cfe4ee" opacity={0.55} stroke="#6b7c85" strokeWidth={3} />
      <path d={`M 0 -50 Q ${-14 * fl} -80 0 ${-110 * fl} Q ${14 * fl} -80 0 -50 Z`} fill="#ffcf5a" />
      <path d={`M 0 -56 Q -6 -76 0 ${-92 * fl} Q 6 -76 0 -56 Z`} fill="#fff3c0" />
      <path d="M -22 -112 q 22 -26 44 0" stroke="#3b2f1c" strokeWidth={5} fill="none" />
    </g>
  );
};

const Chai: React.FC = () => {
  const t = useT();
  return (
    <g>
      <path d="M -22 -56 L 22 -56 L 16 0 L -16 0 Z" fill="#e8f2f7" opacity={0.75} stroke="#9ab0bb" strokeWidth={2} />
      <path d="M -20 -40 L 20 -40 L 16 0 L -16 0 Z" fill="#b6742c" />
      {[0, 1].map((i) => <path key={i} d={`M ${-6 + i * 12} -64 q ${6 + Math.sin(t * 3 + i) * 3} -14 0 -28`} stroke="#fff" strokeWidth={3} fill="none" opacity={0.5} />)}
    </g>
  );
};

const Stool: React.FC = () => (
  <g>
    <rect x={-70} y={-130} width={140} height={22} rx={8} fill="#a8793a" stroke="#6b4a1f" strokeWidth={3} />
    <path d="M -56 -108 L -70 0 M 56 -108 L 70 0 M -20 -108 V 0 M 20 -108 V 0" stroke="#7a5424" strokeWidth={9} strokeLinecap="round" />
    <path d="M -64 -50 H 64" stroke="#7a5424" strokeWidth={7} />
  </g>
);

const AC: React.FC<{v?: string}> = ({v}) => {
  const t = useT();
  const sp = v === 'broken' ? 0 : t * 500;
  return (
    <g>
      <rect x={-150} y={-260} width={300} height={240} rx={12} fill="#d9dde0" stroke="#7d848a" strokeWidth={5} />
      <circle cx={-30} cy={-140} r={88} fill="#9aa2a8" stroke="#6b7278" strokeWidth={5} />
      <g transform={`translate(-30,-140) rotate(${sp})`}>{[0, 72, 144, 216, 288].map((a) => <path key={a} d="M 0 0 Q 26 -28 12 -76 Q -26 -60 0 0 Z" fill="#5b6268" transform={`rotate(${a})`} />)}</g>
      {[-60, -30, 0, 30, 60].map((r) => <circle key={r} cx={-30} cy={-140} r={Math.abs(r) + 18} fill="none" stroke="#6b7278" strokeWidth={1.5} opacity={0.6} />)}
      <rect x={96} y={-250} width={44} height={220} rx={6} fill="#c3c8cc" stroke="#7d848a" strokeWidth={3} />
      {[-232, -214, -196, -178, -160, -142].map((y) => <path key={y} d={`M 102 ${y} H 134`} stroke="#7d848a" strokeWidth={3} />)}
      <rect x={-130} y={-20} width={20} height={20} fill="#555" /><rect x={110} y={-20} width={20} height={20} fill="#555" />
    </g>
  );
};

const Suitcase: React.FC = () => (
  <g>
    <rect x={-100} y={-130} width={200} height={130} rx={12} fill="#8b6a46" stroke="#503a22" strokeWidth={4} />
    <path d="M -100 -66 H 100" stroke="#503a22" strokeWidth={4} />
    <rect x={-20} y={-80} width={40} height={24} rx={4} fill="#d4b255" stroke="#7a6320" strokeWidth={2} />
    <path d="M -34 -130 q 34 -36 68 0" stroke="#3b2a18" strokeWidth={8} fill="none" />
  </g>
);

const Pump: React.FC = () => (
  <g>
    <rect x={-80} y={-30} width={160} height={30} rx={6} fill="#3c4a56" />
    <rect x={-70} y={-130} width={110} height={100} rx={16} fill="#2f6aa1" stroke="#1a3d60" strokeWidth={4} />
    <circle cx={60} cy={-80} r={42} fill="#c4c9ce" stroke="#6d747b" strokeWidth={4} />
    <circle cx={60} cy={-80} r={16} fill="#555" />
    {[-52, -34, -16, 2].map((x) => <path key={x} d={`M ${x} -120 V -40`} stroke="#1a3d60" strokeWidth={3} opacity={0.6} />)}
  </g>
);

const Clock: React.FC = () => {
  const t = useT();
  return (
    <g>
      <circle cx={0} cy={-60} r={52} fill="#f4efe0" stroke="#c0392b" strokeWidth={10} />
      <circle cx={-34} cy={-112} r={14} fill="#c0392b" /><circle cx={34} cy={-112} r={14} fill="#c0392b" />
      {Array.from({length: 12}).map((_, i) => <path key={i} d="M 0 -48 V -42" stroke="#333" strokeWidth={3} transform={`translate(0,-60) rotate(${i * 30}) translate(0,60) translate(0,-60) translate(0,60)`} />)}
      <path d={`M 0 -60 L 0 -92`} stroke="#222" strokeWidth={4} transform={`rotate(${t * 6} 0 -60)`} />
      <path d={`M 0 -60 L 0 -80`} stroke="#222" strokeWidth={6} transform={`rotate(${t * 0.5} 0 -60)`} />
      <path d="M -30 0 L -18 -10 M 30 0 L 18 -10" stroke="#333" strokeWidth={5} />
    </g>
  );
};

const Compressor: React.FC = () => (
  <g>
    <rect x={-80} y={-14} width={160} height={14} fill="#333" />
    <rect x={-60} y={-150} width={120} height={138} rx={44} fill="#2b2f33" stroke="#111" strokeWidth={4} />
    <ellipse cx={-14} cy={-100} rx={14} ry={34} fill="#fff" opacity={0.12} />
    <path d="M -20 -150 q 0 -40 -50 -40 M 20 -150 q 0 -60 60 -44" stroke="#c9783a" strokeWidth={9} fill="none" strokeLinecap="round" />
    <rect x={-30} y={-90} width={60} height={26} rx={3} fill="#e9e3cf" />
    <path d="M -22 -80 h 44" stroke="#555" strokeWidth={2} />
  </g>
);

const Motor: React.FC = () => (
  <g>
    <rect x={-90} y={-24} width={180} height={24} rx={4} fill="#3a3f44" />
    <rect x={-70} y={-120} width={130} height={96} rx={18} fill="#46616f" stroke="#223540" strokeWidth={4} />
    {[-50, -30, -10, 10, 30].map((x) => <path key={x} d={`M ${x} -114 V -30`} stroke="#223540" strokeWidth={4} />)}
    <rect x={56} y={-100} width={40} height={60} rx={6} fill="#c6783a" stroke="#7a4518" strokeWidth={3} />
  </g>
);

export const PropArt: React.FC<P> = ({id, held, v}) => {
  switch (id) {
    case 'bag': return <Bag held={held} />;
    case 'screwdriver': return <Screwdriver held={held} />;
    case 'notebook': return <Notebook held={held} v={v} />;
    case 'bicycle': return <Bicycle v={v} />;
    case 'fridge': return <Fridge v={v} />;
    case 'tinbox': return <TinBox v={v} held={held} />;
    case 'receipt': return <Receipt held={held} />;
    case 'phone': return <Phone v={v} held={held} />;
    case 'wrench': return <Wrench held={held} />;
    case 'blanket': return <Blanket />;
    case 'shirts': return <Shirts />;
    case 'moneyBundle': return <Money />;
    case 'eggs': return <Eggs />;
    case 'fan': return <Fan v={v} />;
    case 'broom': return <Broom />;
    case 'brochure': return <Brochure />;
    case 'dog': return <Dog />;
    case 'sign': return <Sign />;
    case 'coin': return <Coin />;
    case 'lamp': return <Lamp />;
    case 'chai': return <Chai />;
    case 'stool': return <Stool />;
    case 'ac': return <AC v={v} />;
    case 'suitcase': return <Suitcase />;
    case 'pump': return <Pump />;
    case 'clock': return <Clock />;
    case 'compressor': return <Compressor />;
    case 'motor': return <Motor />;
    default: return null;
  }
};
