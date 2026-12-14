import React from 'react';
import {Composition} from 'remotion';
import {COMPS, FPS} from './data';
import {Film} from './engine/Film';

export const RemotionRoot: React.FC = () => (
  <>
    {COMPS.map((c) => (
      <Composition
        key={c.compId}
        id={c.compId}
        component={Film}
        durationInFrames={c.frames}
        fps={FPS}
        width={c.width}
        height={c.height}
        defaultProps={{compId: c.compId}}
      />
    ))}
  </>
);
