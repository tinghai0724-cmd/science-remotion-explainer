import React from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS, FONT_SANS} from '../theme';
import {SCENES} from './thunderMotion';
import {enter, exit} from './ui';

export const ExplainerCaption: React.FC<{frame: number}> = ({frame}) => {
  const scene = SCENES.find((item) => frame >= item.from && frame < item.to);
  if (!scene) return null;

  const entrance = enter(frame, scene.from + 2, 10);
  const departure = exit(frame, scene.to, 8);
  const opacity = Math.min(entrance, departure);

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div
        style={{
          position: 'absolute',
          left: 64,
          top: 1408,
          width: 952,
          opacity,
          transform: `translateY(${(1 - entrance) * 22}px)`,
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <div
            style={{
              width: 7,
              height: 48,
              backgroundColor: scene.id === 'safety' ? COLORS.warn : COLORS.light,
            }}
          />
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 48,
              fontWeight: 700,
              lineHeight: 1.2,
              color: '#f5f8ff',
            }}
          >
            {scene.title}
          </div>
        </div>
        <div
          style={{
            marginTop: 18,
            marginLeft: 25,
            width: 900,
            fontFamily: FONT_SANS,
            fontSize: 31,
            fontWeight: 400,
            lineHeight: 1.55,
            color: 'rgba(220,233,250,0.82)',
          }}
        >
          {scene.line}
        </div>
      </div>
    </AbsoluteFill>
  );
};
