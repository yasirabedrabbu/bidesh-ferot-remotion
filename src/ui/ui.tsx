import React from 'react';
import {Cue, Line} from '../data';
import {SPEAKER_COLOR, SPEAKER_NAME, theme} from '../theme';
import {CardSpec} from '../types';
import {easeOutBack, eo, prog} from '../engine/util';
import {Img, staticFile} from 'remotion';

/* ───────── captions (Bangla, from the SRT) ───────── */
export const Captions: React.FC<{cues: Cue[]; lines: Line[]; t: number; W: number; H: number; portrait: boolean}> = ({cues, lines, t, W, H, portrait}) => {
  let cue: Cue | undefined;
  for (const c of cues) { if (t >= c.start - 0.03 && t < c.end + 0.12) { cue = c; break; } }
  if (!cue) return null;
  const line = lines[cue.line];
  const words = cue.text.split(/\s+/).filter(Boolean);
  const totalChars = words.reduce((s, w) => s + w.length, 0);
  const dur = Math.max(0.2, cue.end - cue.start);
  const p = prog(t, cue.start - 0.03, cue.start + 0.18, easeOutBack);
  const out = 1 - prog(t, cue.end, cue.end + 0.12);
  const k = (t - cue.start) / dur;
  let acc = 0;
  const size = portrait ? 62 : 60;
  const sp = line.speaker;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: portrait ? H * 0.665 : undefined, bottom: portrait ? undefined : 64, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, opacity: Math.min(1, p) * out, transform: `translateY(${(1 - p) * 26}px) scale(${0.92 + 0.08 * p})`}}>
      {sp && (
        <div style={{fontFamily: theme.font, fontWeight: 800, fontSize: size * 0.5, color: '#1a1410', background: SPEAKER_COLOR[sp] ?? '#fff', padding: '2px 22px', borderRadius: 999, boxShadow: '0 6px 18px rgba(0,0,0,.4)'}}>
          {SPEAKER_NAME[sp] ?? sp}
        </div>
      )}
      <div style={{maxWidth: W * (portrait ? 0.9 : 0.8), background: theme.colors.chip, borderRadius: 26, padding: portrait ? '16px 30px 22px' : '12px 36px 18px', textAlign: 'center', fontFamily: theme.font, fontWeight: 800, fontSize: size, lineHeight: 1.32, color: '#fff', boxShadow: '0 12px 36px rgba(0,0,0,.35)', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: size * 0.28}}>
        {words.map((w, i) => {
          const start = acc / totalChars;
          acc += w.length;
          const on = k >= start - 0.02;
          return (
            <span key={i} style={{display: 'inline-block', color: on ? (k < acc / totalChars + 0.05 ? theme.colors.gold : '#fff') : 'rgba(255,255,255,.62)', textShadow: '0 3px 0 rgba(0,0,0,.45)'}}>
              {w}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/* ───────── CTA button (Subscribe / Follow) ───────── */
export const Cta: React.FC<{text: string; t: number; start: number; end: number; W: number; H: number; portrait: boolean}> = ({text, t, start, end, W, H, portrait}) => {
  const yt = /subscribe/i.test(text);
  const fb = /follow/i.test(text);
  if (!yt && !fb) return null;
  const NAME = 'গল্প জোনাকি';
  const a = t - start;
  const pIn = prog(t, start - 0.1, start + 0.45, easeOutBack);
  const pOut = 1 - prog(t, end + 0.2, end + 0.55);
  if (pIn <= 0 || pOut <= 0) return null;
  const clickAt = Math.min(2.2, (end - start) * 0.55);
  const press = Math.exp(-Math.pow((a - clickAt) * 6, 2));
  const clicked = a > clickAt;
  const bell = Math.sin(a * 14) * (clicked ? 14 * Math.exp(-(a - clickAt) * 1.2) : 0);
  const s = portrait ? 1.0 : 1.1;
  return (
    <div style={{position: 'absolute', right: portrait ? undefined : 70, left: portrait ? 0 : undefined, width: portrait ? W : undefined, top: portrait ? H * 0.2 : 70, display: 'flex', justifyContent: 'center', transform: `scale(${s * pIn * pOut})`, transformOrigin: portrait ? '50% 0' : '100% 0', opacity: pOut}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 20, background: 'rgba(255,255,255,.96)', padding: '16px 26px', borderRadius: 24, boxShadow: '0 14px 40px rgba(0,0,0,.4)'}}>
        <Img src={staticFile('logo.webp')} style={{width: 68, height: 68, borderRadius: '50%', objectFit: 'cover', boxShadow: '0 0 0 3px #ffd34d'}} />
        <div style={{fontFamily: theme.font, fontWeight: 800, fontSize: 36, color: '#1a1410'}}>{NAME}</div>
        <div style={{transform: `scale(${1 - press * 0.1})`, background: yt ? (clicked ? '#cfcfcf' : '#e5322d') : (clicked ? '#cfd6e6' : '#1f6fe5'), color: clicked ? '#333' : '#fff', fontFamily: theme.font, fontWeight: 800, fontSize: 34, padding: '10px 28px', borderRadius: 999, display: 'flex', alignItems: 'center', gap: 10}}>
          {!yt && !clicked && <span style={{fontSize: 40, lineHeight: 1}}>+</span>}
          {yt ? (clicked ? 'Subscribed' : 'Subscribe') : (clicked ? 'Following' : 'Follow')}
        </div>
        {yt && (
          <svg width={52} height={52} viewBox="0 0 52 52" style={{transform: `rotate(${bell}deg)`, transformOrigin: '26px 6px'}}>
            <path d="M 26 6 C 14 6 12 18 12 28 L 8 38 H 44 L 40 28 C 40 18 38 6 26 6 Z" fill="#444" /><circle cx={26} cy={44} r={5} fill="#444" />
          </svg>
        )}
        <svg width={56} height={56} viewBox="0 0 56 56" style={{transform: `scale(${1 + press * 0.2})`}}>
          <path d="M 8 26 H 18 V 48 H 8 Z M 22 26 L 32 6 C 38 6 38 14 36 20 H 48 C 52 20 52 28 50 32 L 46 46 C 45 48 43 48 41 48 H 22 Z" fill={clicked ? '#1f6fe5' : '#444'} />
        </svg>
      </div>
    </div>
  );
};

/* ───────── cards (price tags, big words) ───────── */
export const Card: React.FC<{c: CardSpec; t: number; t0: number; t1: number; W: number; H: number; portrait: boolean}> = ({c, t, t0, t1, W, H, portrait}) => {
  const p = prog(t, t0, t0 + 0.5, easeOutBack);
  const out = 1 - prog(t, t1 - 0.3, t1);
  if (p <= 0 || out <= 0) return null;
  const x = portrait ? W / 2 + (c.x - 960) * 0.45 : c.x;
  const y = portrait ? H * 0.1 + (c.y / 1080) * H * 0.38 : c.y;
  const size = (c.size ?? 70) * (portrait ? 0.82 : 1);
  const bob = Math.sin((t - t0) * 2.2) * 6;
  const col = c.color ?? theme.colors.gold;
  const kind = c.kind ?? 'tag';
  const base: React.CSSProperties = {position: 'absolute', left: x, top: y + bob, transform: `translate(-50%,-50%) rotate(${(c.tilt ?? 0) * p}deg) scale(${p * out})`, opacity: out, textAlign: 'center', fontFamily: theme.font, fontWeight: 800, whiteSpace: 'nowrap'};
  if (kind === 'price') {
    return (
      <div style={base}>
        <div style={{background: '#fff3c8', border: `6px solid ${col}`, borderRadius: 999, padding: '10px 40px', fontSize: size, color: '#7a3b00', boxShadow: '0 14px 36px rgba(0,0,0,.4)'}}>{c.text}</div>
        {c.sub && <div style={{marginTop: 10, fontSize: size * 0.42, color: '#fff', textShadow: '0 3px 8px rgba(0,0,0,.7)'}}>{c.sub}</div>}
      </div>
    );
  }
  if (kind === 'big') {
    return (
      <div style={{...base, fontSize: size * 1.25, color: col, WebkitTextStroke: '10px #1a1410', paintOrder: 'stroke fill', textShadow: '0 10px 0 rgba(0,0,0,.35)'}}>{c.text}</div>
    );
  }
  return (
    <div style={base}>
      <div style={{background: '#fff8e4', color: '#2a1d10', border: '5px solid #2a1d10', borderRadius: 18, padding: '8px 30px', fontSize: size * 0.72, boxShadow: '0 12px 30px rgba(0,0,0,.4)'}}>{c.text}</div>
      {c.sub && <div style={{marginTop: 8, fontSize: size * 0.4, color: '#fff', textShadow: '0 3px 8px rgba(0,0,0,.7)'}}>{c.sub}</div>}
    </div>
  );
};

/* ───────── film finish: grade, grain, vignette ───────── */
export const Finish: React.FC<{t: number; W: number; H: number; warm?: boolean; cool?: boolean}> = ({t, W, H, warm, cool}) => {
  const frame = Math.floor(t * 60);
  const noise = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E")`;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: warm ? 'rgba(255,170,80,.13)' : cool ? 'rgba(80,120,255,.10)' : 'rgba(255,200,140,.05)', mixBlendMode: 'soft-light'}} />
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,.14), transparent 24%, transparent 74%, rgba(0,0,0,.22))'}} />
      <div style={{position: 'absolute', inset: 0, backgroundImage: noise, backgroundSize: '180px', backgroundPosition: `${(frame * 37) % 180}px ${(frame * 59) % 180}px`, opacity: 0.05, mixBlendMode: 'multiply'}} />
      <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at center, transparent ${W > H ? 56 : 50}%, rgba(0,0,0,.34) 100%)`}} />
    </>
  );
};

export {eo};
