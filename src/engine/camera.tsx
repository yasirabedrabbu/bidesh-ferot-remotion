import React, {createContext, useContext} from 'react';
import {TimeOfDay} from '../types';
import {hexToRgb, rgb} from './util';

export const CamCtx = createContext({cx: 960, cy: 540, z: 1});

/** Parallax layer: d < 1 = far (moves less), d > 1 = foreground (moves more). */
export const Layer: React.FC<{d: number; children: React.ReactNode; blur?: number; opacity?: number}> = ({d, children, blur, opacity}) => {
  const {cx, cy} = useContext(CamCtx);
  const dx = (cx - 960) * (1 - d);
  const dy = (cy - 540) * (1 - d) * 0.6;
  return (
    <svg
      width={2800}
      height={1200}
      viewBox="-440 -60 2800 1200"
      style={{position: 'absolute', left: -440, top: -60, transform: `translate(${dx}px,${dy}px)`, overflow: 'visible', filter: blur ? `blur(${blur}px)` : undefined, opacity}}
    >
      {children}
    </svg>
  );
};

export type Look = {time: TimeOfDay; c: (hex: string) => string; sky: [string, string]; night: boolean; dusk: boolean; k: number};

const TINT: Record<TimeOfDay, [number, number, number]> = {
  day: [1, 1, 1],
  noon: [1.07, 1.05, 0.96],
  dawn: [1.02, 0.88, 0.84],
  dusk: [1.0, 0.72, 0.55],
  night: [0.3, 0.37, 0.62],
  sepia: [1.06, 0.9, 0.68],
};
const SKY: Record<TimeOfDay, [string, string]> = {
  day: ['#6db8ec', '#dcf0ff'],
  noon: ['#4fa9ee', '#c6e6ff'],
  dawn: ['#6f8fcb', '#ffcba0'],
  dusk: ['#4f4f96', '#ffa05c'],
  night: ['#09122a', '#1d3157'],
  sepia: ['#dcb47c', '#f3e0b8'],
};

export const makeLook = (time: TimeOfDay): Look => {
  const T = TINT[time];
  return {
    time,
    sky: SKY[time],
    night: time === 'night',
    dusk: time === 'dusk' || time === 'dawn',
    k: time === 'night' ? 0.35 : time === 'dusk' ? 0.8 : 1,
    c: (hex: string) => {
      const [r, g, b] = hexToRgb(hex);
      return rgb(r * T[0], g * T[1], b * T[2]);
    },
  };
};

export const LookCtx = createContext<Look>(makeLook('day'));
export const useLook = () => useContext(LookCtx);
