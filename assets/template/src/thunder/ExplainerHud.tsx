import React from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS, FONT_MONO, FONT_SANS} from '../theme';
import {
  SCENES,
  THUNDER_DURATION,
  activeSceneIndex,
  clamp,
} from './thunderMotion';
import {enter} from './ui';

export const ExplainerHud: React.FC<{frame: number}> = ({frame}) => {
  const sceneIndex = activeSceneIndex(frame);
  const scene = SCENES[sceneIndex];
  const headerProgress = enter(frame, 2, 18);
  const progress = clamp(frame / (THUNDER_DURATION - 1));

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div
        style={{
          position: 'absolute',
          left: 64,
          right: 64,
          top: 88,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          opacity: headerProgress,
          transform: `translateY(${(1 - headerProgress) * -16}px)`,
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <div style={{width: 8, height: 28, backgroundColor: COLORS.light}} />
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 24,
              color: COLORS.hudText,
            }}
          >
            雷电科学 · 时间差
          </div>
        </div>
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 22,
            color: COLORS.hudDim,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {scene.step} / 05
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          left: 64,
          right: 64,
          top: 146,
          height: 1,
          backgroundColor: COLORS.hudLine,
          opacity: headerProgress,
        }}
      />

      <div style={{position: 'absolute', left: 64, right: 64, bottom: 76}}>
        <div style={{height: 3, backgroundColor: 'rgba(140,190,255,0.16)'}}>
          <div
            style={{
              width: `${progress * 100}%`,
              height: 3,
              backgroundColor: COLORS.light,
            }}
          />
        </div>
        <div
          style={{
            marginTop: 18,
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: FONT_SANS,
            fontSize: 20,
            color: COLORS.hudDim,
          }}
        >
          <span>{scene.id === 'safety' ? '安全提示' : '光与声的传播'}</span>
          <span style={{fontFamily: FONT_MONO, fontVariantNumeric: 'tabular-nums'}}>
            {(frame / 30).toFixed(1)} / 15.0 s
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
