import React, {useMemo} from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {COMPS, CompDef, Line} from '../data';
import {ActorSpec, Emotion, FxSpec, PropSpec, ShotSpec, TransId} from '../types';
import {CHARS} from '../art/characters';
import {Character} from '../art/Character';
import {EMO, TAG_EMO, blendEmo} from '../art/emotion';
import {OPEN_ENV, mouthParams, shapeAt} from '../art/mouth';
import {Bg} from '../art/backgrounds';
import {PropArt} from '../art/props';
import {Fx, WORLD_FX} from '../art/fx';
import {CamCtx, Layer, LookCtx, makeLook} from './camera';
import {Captions, Card, Cta, Finish} from '../ui/ui';
import {LONG_PLAN} from '../story/longPlan';
import {REEL_PLANS} from '../story/reelPlans';
import {clamp, easeOutBack, eio, hash, mix, prog} from './util';

const TD = 0.4; // transition seconds
const AMBIENT_ON = false; // false = background loops (hiss, rain, wind, crickets, footsteps) off

type RShot = {spec: ShotSpec; sec: number; start: number; end: number; i: number; secLines: Line[]; trans: TransId};

const buildShots = (comp: CompDef): RShot[] => {
  const tl = comp.tl;
  const plan = comp.kind === 'long' ? LONG_PLAN : [{sec: 0, shots: REEL_PLANS[comp.compId]}];
  const out: RShot[] = [];
  for (const sp of plan) {
    const secLines = tl.lines.filter((l) => l.sec === sp.sec);
    const shots = [...sp.shots].sort((a, b) => a.from - b.from);
    shots.forEach((spec) => {
      const first = secLines[spec.from];
      if (!first) throw new Error(`Plan ${comp.compId} sec ${sp.sec}: no line ${spec.from}`);
      const start = out.length === 0 ? 0 : Math.max(0, first.start - 0.12);
      out.push({spec, sec: sp.sec, start, end: 0, i: out.length, secLines, trans: 'cut'});
    });
  }
  out.forEach((s, i) => {
    s.end = i + 1 < out.length ? out[i + 1].start : comp.tl.durationSec + 1;
    const prev = out[i - 1];
    s.trans = s.spec.trans ?? (!prev ? 'cut' : prev.spec.bg !== s.spec.bg || prev.spec.time !== s.spec.time ? (i % 2 ? 'whip' : 'fade') : 'cut');
  });
  return out;
};

/* ───────── emotion helpers ───────── */
const react = (e: Emotion): Emotion => {
  if (e === 'comic' || e === 'excited' || e === 'laugh') return 'happy';
  if (e === 'sad' || e === 'cry' || e === 'angry') return 'worry';
  if (e === 'shout') return 'shock';
  return 'neutral';
};
const defaultSpeakerEmo = (l: Line): Emotion => {
  if (l.tag && TAG_EMO[l.tag]) return TAG_EMO[l.tag];
  if (l.speaker === 'chacha') return /[!?]/.test(l.text) ? 'comic' : 'happy';
  if (l.speaker === 'ma') return 'warm';
  if (/!/.test(l.text)) return 'excited';
  return 'neutral';
};
const emoOf = (line: Line, a: ActorSpec, shot: RShot): Emotion => {
  const spec = line.sec === shot.sec || shot.sec === 0 ? shot.spec.emo?.[line.idx] : undefined;
  const arr = Array.isArray(spec);
  const spk = (arr ? (spec as [Emotion, Emotion])[0] : (spec as Emotion | undefined));
  if (line.speaker === a.id) return spk ?? defaultSpeakerEmo(line);
  if (a.mood) return a.mood;
  if (line.speaker) return arr ? (spec as [Emotion, Emotion])[1] : react(spk ?? defaultSpeakerEmo(line));
  if (!arr && spec) return spec as Emotion;
  if (line.tag && TAG_EMO[line.tag]) return TAG_EMO[line.tag];
  return 'neutral';
};

/* ───────── per-shot geometry ───────── */
const actorPos = (a: ActorSpec, t: number, shot: RShot) => {
  const k = a.walkTo != null ? prog(t, shot.start, Math.min(shot.end, shot.start + 60), (x) => x) : 0;
  const dur = shot.end - shot.start;
  const kk = a.walkTo != null ? clamp((t - shot.start) / Math.max(0.1, dur)) : 0;
  void k;
  return {x: a.walkTo != null ? mix(a.x, a.walkTo, kk) : a.x, y: a.y ?? 960, moving: a.walkTo != null && kk > 0 && kk < 1};
};

const ShotView: React.FC<{shot: RShot; comp: CompDef; t: number; W: number; H: number; portrait: boolean; transP: number}> = ({shot, comp, t, W, H, portrait, transP}) => {
  const {spec} = shot;
  const tl = comp.tl;
  const look = useMemo(() => makeLook(spec.time), [spec.time]);
  const S = H / 1080;
  const secLines = shot.secLines;
  const lineAt = (i?: number) => (i == null ? undefined : secLines[i]);

  // current line (last started in this section)
  let cur = secLines[0];
  for (const l of secLines) { if (l.start - 0.02 <= t) cur = l; }
  const prevLine = tl.lines[cur.id - 1] && secLines.includes(tl.lines[cur.id - 1]) ? tl.lines[cur.id - 1] : cur;
  const speaking = !!cur.speaker && t >= cur.start - 0.02 && t <= cur.end + 0.1;

  const actors = spec.actors.filter((a) => !a.hide);
  const pos = actors.map((a) => ({a, ...actorPos(a, t, shot)}));
  const speakerPos = (l: Line) => pos.find((p) => p.a.id === l.speaker);

  /* ── camera ── */
  const cam = spec.cam ?? {};
  const kShot = prog(t, shot.start, shot.end, eio);
  const meanX = pos.length ? pos.reduce((s, p) => s + p.x, 0) / pos.length : 960;
  const meanFace = pos.length ? pos.reduce((s, p) => s + p.y - 1260 * (p.a.s ?? 0.5), 0) / pos.length : 420;
  const par = shot.i % 2 ? -1 : 1;
  const baseX = cam.x ? mix(cam.x[0], cam.x[1], kShot) : portrait ? (spec.focus ?? meanX) : mix(960 - 40 * par, 960 + 40 * par, kShot) + (meanX - 960) * 0.2;
  const baseY = cam.y ? mix(cam.y[0], cam.y[1], kShot) : portrait ? Math.min(spec.focusY ?? 9999, meanFace + 230) : 540;
  const baseZ = cam.z ? mix(cam.z[0], cam.z[1], kShot) : portrait ? (spec.zoomP ?? 1.3) * mix(1, 1.07, kShot) : mix(1.0, 1.07, kShot);
  const focus = (l: Line) => {
    const sp = l.speaker ? speakerPos(l) : undefined;
    if (!sp) return {x: baseX, y: baseY, z: 1};
    const face = sp.y - 1260 * (sp.a.s ?? 0.5);
    if (portrait) return {x: sp.x, y: face + 210, z: 1.1};
    return {x: mix(baseX, sp.x, 0.45), y: mix(baseY, face + 160, 0.3), z: 1.08};
  };
  const kIn = prog(t, cur.start - 0.05, cur.start + 0.5, eio);
  const fp = focus(prevLine), fc = focus(cur);
  const spkEmo = cur.speaker ? (shot.spec.emo?.[cur.idx] ? (Array.isArray(shot.spec.emo[cur.idx]) ? (shot.spec.emo[cur.idx] as [Emotion, Emotion])[0] : (shot.spec.emo[cur.idx] as Emotion)) : defaultSpeakerEmo(cur)) : 'neutral';
  const punchy = cur.speaker && (spkEmo === 'comic' || spkEmo === 'shout' || spkEmo === 'shock');
  const punch = punchy && t >= cur.start ? 0.06 * Math.exp(-(t - cur.start) * 4.2) : 0;
  const z0 = baseZ * mix(fp.z, fc.z, kIn) * (1 + punch);
  const visW = (W / S) / z0, visH = 1080 / z0;
  let cx = mix(fp.x, fc.x, kIn) + Math.sin(t * 0.7 + shot.i) * 4;
  let cy = mix(fp.y, fc.y, kIn) + Math.cos(t * 0.9 + shot.i) * 3;
  cx = clamp(cx, visW / 2, 1920 - visW / 2);
  cy = clamp(cy, visH / 2, 1080 - visH / 2);

  /* ── mouth ── */
  const sh = shapeAt(comp.mouth, t);

  const timeFilter = spec.time === 'night' ? 'brightness(0.66) saturate(0.85) hue-rotate(8deg)' : spec.time === 'dusk' ? 'brightness(0.94) sepia(0.22) saturate(1.1)' : spec.time === 'dawn' ? 'brightness(0.98) sepia(0.12) saturate(1.05)' : spec.time === 'sepia' ? 'sepia(0.5)' : undefined;

  const lineT = (l?: number, d = 0) => (l == null ? shot.start + d : (lineAt(l)?.start ?? shot.start) + d);

  /* ── actors ── */
  const actorEls = pos
    .map((p) => {
      const a = p.a;
      const spc = CHARS[a.id];
      const emoNow = emoOf(cur, a, shot);
      const emoPrev = emoOf(prevLine, a, shot);
      const kE = prog(t, cur.start - 0.12, cur.start + 0.3);
      const emo = blendEmo(EMO[emoPrev], EMO[emoNow], kE);
      const emoName = kE > 0.5 ? emoNow : emoPrev;
      const isSpk = speaking && cur.speaker === a.id;
      const enterAt = shot.start + (a.enterAt ?? 0);
      const ep = a.enter ? prog(t, enterAt, enterAt + 0.5, easeOutBack) : 1;
      if (ep <= 0) return null;
      const spkP = cur.speaker && cur.speaker !== a.id ? speakerPos(cur) : undefined;
      let lookX = 0, lookY = 0;
      const mode = a.look ?? 'speaker';
      if (mode === 'speaker') {
        if (spkP) lookX = Math.sign(spkP.x - p.x) * 0.85;
        else if (isSpk) { const other = pos.find((q) => q.a.id !== a.id); if (other) lookX = Math.sign(other.x - p.x) * 0.5; }
      } else if (mode === 'down') lookY = 0.9;
      else if (mode === 'left') lookX = -0.9;
      else if (mode === 'right') lookX = 0.9;
      const flip = !!a.flip;
      const walking = a.pose === 'walk' && (p.moving || a.walkTo == null);
      const pose = a.pose === 'sit' ? 'sit' : walking ? 'walk' : 'stand';
      const sinceStart = t - cur.start;
      const squash = isSpk && emoName === 'comic' && sinceStart >= 0 ? Math.exp(-sinceStart * 6) * Math.sin(sinceStart * 28) * 0.1 : 0;
      const mp = isSpk ? mouthParams(sh.cur, sh.prev, sh.since) : mouthParams('X', 'X', 1);
      const sc = (a.s ?? 0.5) * 0.86 * (a.enter === 'pop' ? ep : 1);
      const ox = a.enter === 'slideL' ? -700 * (1 - ep) : a.enter === 'slideR' ? 700 * (1 - ep) : 0;
      const oy = a.enter === 'rise' ? 400 * (1 - ep) : 0;
      return {
        z: p.y,
        el: (
          <g key={a.id + a.x} transform={`translate(${p.x + ox},${p.y + oy}) scale(${flip ? -sc : sc},${sc})`}>
            <Character
              spec={spc}
              uid={`${a.id}${shot.i}${Math.round(a.x)}`}
              t={t}
              mouth={mp}
              speaking={isSpk}
              env={isSpk ? OPEN_ENV[sh.cur] ?? 0 : 0}
              emo={emo}
              lookX={lookX * (flip ? -1 : 1)}
              lookY={lookY}
              pose={pose}
              walk={(t - shot.start) * 9 + hash(a.id) * 3}
              gesture={a.gesture ?? Math.floor(hash(a.id + cur.id) * 6)}
              hold={a.hold}
              holdHand={a.holdHand ?? 'r'}
              squash={squash}
              cry={emoName === 'cry'}
              laugh={emoName === 'laugh'}
              shock={emoName === 'shock'}
              worry={emoName === 'worry'}
            />
          </g>
        ),
      };
    })
    .filter(Boolean) as {z: number; el: React.ReactNode}[];
  actorEls.sort((a, b) => a.z - b.z);

  /* ── props ── */
  const propEl = (p: PropSpec, i: number) => {
    const t0 = lineT(p.line, p.delay ?? 0);
    const tEnd = p.until != null ? lineAt(p.until)?.start ?? shot.end : shot.end;
    if (t < t0 || t >= tEnd) return null;
    const a = t - t0;
    const pp = prog(t, t0, t0 + 0.45, easeOutBack);
    const anim = p.anim ?? 'pop';
    let sx = p.s ?? 1, dx = 0, dy = 0, op = 1;
    if (anim === 'pop') sx *= Math.max(0.001, pp);
    if (anim === 'fall') { const q = prog(t, t0, t0 + 0.5, (x) => x * x); dy = (1 - q) * -700 + (q >= 1 ? Math.abs(Math.sin(a * 9)) * -22 * Math.exp(-(a - 0.5) * 5) : 0); }
    if (anim === 'slide') dx = (1 - prog(t, t0, t0 + 0.6, eio)) * 500;
    if (p.ride) dx += mix(p.ride[0], p.ride[1], clamp((t - t0) / Math.max(0.2, tEnd - t0))) - p.x;
    if (p.bob) dy += Math.sin(t * 2.2 + i) * 8;
    return (
      <g key={`${p.id}${i}`} opacity={op} transform={`translate(${p.x + dx},${p.y + dy}) rotate(${p.rot ?? 0}) scale(${p.flip ? -sx : sx},${sx})`}>
        <PropArt id={p.id} v={p.v} />
      </g>
    );
  };
  const propsBack = (spec.props ?? []).map((p, i) => (p.front ? null : propEl(p, i)));
  const propsFront = (spec.props ?? []).map((p, i) => (p.front ? propEl(p, i) : null));

  /* ── fx ── */
  const fxEls = (spec.fx ?? []).map((f: FxSpec, i) => {
    const t0 = lineT(f.line, f.delay ?? 0);
    const t1 = f.dur ? t0 + f.dur : shot.end + TD;
    if (t < t0 || t > t1) return null;
    return {f, i, t0, t1};
  }).filter(Boolean) as {f: FxSpec; i: number; t0: number; t1: number}[];
  const worldFx = fxEls.filter((e) => WORLD_FX.includes(e.f.type));
  const screenFx = fxEls.filter((e) => !WORLD_FX.includes(e.f.type));

  const cards = (spec.cards ?? []).map((c, i) => {
    const t0 = lineT(c.line, c.delay ?? 0);
    const t1 = c.until != null ? lineAt(c.until)?.start ?? shot.end : shot.end;
    return t >= t0 && t < t1 + 0.1 ? <Card key={i} c={c} t={t} t0={t0} t1={t1} W={W} H={H} portrait={portrait} /> : null;
  });

  const world = (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '0 0', transform: `translate(${W / 2}px,${H / 2}px) scale(${S * z0}) translate(${-cx}px,${-cy}px)`}}>
      <CamCtx.Provider value={{cx, cy, z: z0}}>
        <LookCtx.Provider value={look}>
          <Bg id={spec.bg} layer="back" variant={spec.bgVariant} scroll={spec.scroll} />
          <Layer d={1}><g style={{filter: timeFilter}}>{propsBack}</g></Layer>
          <Layer d={1}><g style={{filter: timeFilter}}>{actorEls.map((e) => e.el)}</g></Layer>
          <Layer d={1}><g style={{filter: timeFilter}}>{propsFront}</g></Layer>
          <Bg id={spec.bg} layer="front" variant={spec.bgVariant} scroll={spec.scroll} />
          <Layer d={1}>{worldFx.map((e) => <Fx key={e.i} type={e.f.type} t={t} t0={e.t0} t1={e.t1} x={e.f.x ?? 960} y={e.f.y ?? 600} k={e.f.k ?? 1} color={e.f.color} r={e.f.r} W={W} H={H} />)}</Layer>
        </LookCtx.Provider>
      </CamCtx.Provider>
    </div>
  );

  // transition style
  const tr = shot.trans;
  const p = transP;
  const st: React.CSSProperties = {};
  if (p < 1) {
    if (tr === 'fade') st.opacity = p;
    else if (tr === 'whip') { st.transform = `translateX(${(1 - p) * W * 1.05}px)`; st.filter = `blur(${(1 - p) * 12}px)`; }
    else if (tr === 'zoom') { st.transform = `scale(${1 + (1 - p) * 0.4})`; st.opacity = p; }
    else if (tr === 'iris') st.clipPath = `circle(${p * 150}% at 50% 50%)`;
    else if (tr === 'wipe') st.clipPath = `inset(0 ${(1 - p) * 100}% 0 0)`;
    else if (tr === 'slide') { st.transform = `translateY(${(1 - p) * H * 0.2}px)`; st.opacity = p; }
    else if (tr === 'dip') st.opacity = p < 0.5 ? 0 : (p - 0.5) * 2;
  }

  return (
    <AbsoluteFill style={{...st, overflow: 'hidden', filter: [st.filter, spec.time === 'sepia' ? 'sepia(0.6) saturate(0.9) contrast(1.05)' : ''].filter(Boolean).join(' ') || undefined}}>
      {world}
      <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
        {screenFx.map((e) => <Fx key={e.i} type={e.f.type} t={t} t0={e.t0} t1={e.t1} x={0} y={0} k={e.f.k ?? 1} color={e.f.color} W={W} H={H} />)}
      </svg>
      {cards}
    </AbsoluteFill>
  );
};

/* ───────── audio plan ───────── */
type Ev = {name: string; at: number; vol: number};
const buildAudio = (comp: CompDef, shots: RShot[]) => {
  const ev: Ev[] = [];
  const amb: {name: string; from: number; to: number; vol: number}[] = [];
  const AMBV: Record<string, number> = {airport: 0.22, rain: 0.28, crickets: 0.18, village: 0.2, wind: 0.2, crowd: 0.18, hum: 0.16, street: 0.2, birds: 0.16, steps: 0.22};
  shots.forEach((s) => {
    const L = (l?: number) => (l == null ? s.start : (s.secLines[l]?.start ?? s.start));
    if (s.i > 0 && s.trans !== 'cut') ev.push({name: 'whoosh', at: Math.max(0, s.start - 0.05), vol: 0.32});
    (s.spec.sfx ?? []).forEach((x) => ev.push({name: x.name, at: L(x.line) + (x.delay ?? 0), vol: x.vol ?? 0.55}));
    (s.spec.props ?? []).forEach((p) => { if ((p.anim ?? 'pop') === 'pop') ev.push({name: 'pop', at: L(p.line) + (p.delay ?? 0), vol: 0.35}); if (p.anim === 'fall') ev.push({name: 'thud', at: L(p.line) + (p.delay ?? 0) + 0.45, vol: 0.5}); });
    (s.spec.cards ?? []).forEach((c) => { if (c.kind !== 'tag') ev.push({name: 'ding', at: L(c.line) + (c.delay ?? 0), vol: 0.25}); });
    s.secLines.forEach((l) => {
      if (l.start < s.start || l.start >= s.end || !l.speaker) return;
      const e = s.spec.emo?.[l.idx];
      const sp = Array.isArray(e) ? e[0] : e ?? defaultSpeakerEmo(l);
      if (sp === 'comic' && l.speaker === 'chacha') ev.push({name: 'boing', at: l.start, vol: 0.3});
    });
    const walk = s.spec.actors.some((a) => a.walkTo != null);
    const name = s.spec.amb && s.spec.amb !== 'none' ? s.spec.amb : null;
    const push = (n: string, v: number) => {
      const last = amb[amb.length - 1];
      const same = amb.find((x) => x.name === n && Math.abs(x.to - s.start) < 0.05);
      if (same) same.to = s.end; else amb.push({name: n, from: s.start, to: s.end, vol: v});
      void last;
    };
    if (name) push(name, AMBV[name] ?? 0.18);
    if (walk) push('steps', AMBV.steps);
  });
  return {ev, amb};
};

/* ───────── Film ───────── */
export const Film: React.FC<{compId: string}> = ({compId}) => {
  const frame = useCurrentFrame();
  const {fps, width: W, height: H} = useVideoConfig();
  const comp = COMPS.find((c) => c.compId === compId)!;
  const portrait = comp.kind === 'reel';
  const t = frame / fps;
  const shots = useMemo(() => buildShots(comp), [comp]);
  const audio = useMemo(() => buildAudio(comp, shots), [comp, shots]);

  let ci = 0;
  shots.forEach((s, i) => { if (s.start <= t) ci = i; });
  const cur = shots[ci];
  const transP = ci === 0 ? 1 : prog(t, cur.start, cur.start + TD, eio);
  const showPrev = ci > 0 && transP < 1 && cur.trans !== 'cut';

  const ctaLines = comp.tl.lines.filter((l) => /subscribe|follow/i.test(l.text));
  const dip = cur.trans === 'dip' && transP < 1 ? Math.sin(transP * Math.PI) : 0;

  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <Audio src={staticFile(comp.audio)} volume={1} />
      {audio.ev.map((e, i) => (
        <Sequence key={i} from={Math.round(e.at * fps)} durationInFrames={Math.round(3 * fps)} layout="none">
          <Audio src={staticFile(`sfx/${e.name}.wav`)} volume={e.vol} />
        </Sequence>
      ))}
      {(AMBIENT_ON ? audio.amb : []).map((a, i) => {
        const dur = Math.round((a.to - a.from) * fps);
        return (
          <Sequence key={`a${i}`} from={Math.round(a.from * fps)} durationInFrames={dur} layout="none">
            <Audio src={staticFile(`sfx/${a.name === 'steps' ? 'steps' : 'amb_' + a.name}.wav`)} loop volume={(f) => a.vol * interpolate(f, [0, 30, dur - 30, dur], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
          </Sequence>
        );
      })}
      {showPrev && <ShotView shot={shots[ci - 1]} comp={comp} t={t} W={W} H={H} portrait={portrait} transP={1} />}
      <ShotView shot={cur} comp={comp} t={t} W={W} H={H} portrait={portrait} transP={transP} />
      {dip > 0 && <AbsoluteFill style={{background: '#000', opacity: dip}} />}
      <Finish t={t} W={W} H={H} warm={cur.spec.grade === 'warm' || cur.spec.time === 'dusk' || cur.spec.time === 'dawn'} cool={cur.spec.grade === 'cool' || cur.spec.time === 'night'} />
      {ctaLines.map((l) => <Cta key={l.id} text={l.text} t={t} start={l.start} end={l.end} W={W} H={H} portrait={portrait} />)}
      <Captions cues={comp.tl.cues} lines={comp.tl.lines} t={t} W={W} H={H} portrait={portrait} />
    </AbsoluteFill>
  );
};
