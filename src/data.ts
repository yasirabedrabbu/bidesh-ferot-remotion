import longTl from './generated/long.json';
import longLip from './generated/long.lipsync.json';
import r1 from './generated/reel1.json';
import r1l from './generated/reel1.lipsync.json';
import r2 from './generated/reel2.json';
import r2l from './generated/reel2.lipsync.json';
import r3 from './generated/reel3.json';
import r3l from './generated/reel3.lipsync.json';
import r4 from './generated/reel4.json';
import r4l from './generated/reel4.lipsync.json';

export const FPS = 60;

export type Line = {
  id: number; sec: number; idx: number; speaker: string | null; tag: string | null;
  text: string; start: number; end: number;
};
export type Cue = {start: number; end: number; text: string; line: number};
export type Timeline = {
  id: string; title?: string; platform?: string; durationSec: number; audioSec: number | null;
  sections: {n: number; title: string; start: number; end: number}[];
  lines: Line[]; cues: Cue[];
};
export type MouthCue = {start: number; end: number; value: string};

export type CompDef = {
  compId: string; kind: 'long' | 'reel'; tl: Timeline; mouth: MouthCue[];
  audio: string; width: number; height: number; frames: number;
};

const mk = (compId: string, kind: 'long' | 'reel', tl: unknown, lip: unknown, audio: string): CompDef => {
  const t = tl as Timeline;
  return {
    compId, kind, tl: t, mouth: ((lip as {mouthCues?: MouthCue[]}).mouthCues ?? []) as MouthCue[], audio,
    width: kind === 'long' ? 1920 : 1080, height: kind === 'long' ? 1080 : 1920,
    frames: Math.ceil(t.durationSec * FPS),
  };
};

export const COMPS: CompDef[] = [
  mk('LongVideo', 'long', longTl, longLip, 'audio/long.wav'),
  mk('Reel1', 'reel', r1, r1l, 'audio/reel1.wav'),
  mk('Reel2', 'reel', r2, r2l, 'audio/reel2.wav'),
  mk('Reel3', 'reel', r3, r3l, 'audio/reel3.wav'),
  mk('Reel4', 'reel', r4, r4l, 'audio/reel4.wav'),
];
