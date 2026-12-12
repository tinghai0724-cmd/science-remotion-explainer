import React from 'react';
import {interpolate} from 'remotion';
import {COLORS, FONT_MONO, FONT_SANS} from '../theme';
import {ESTIMATED_DISTANCE, SPEED_OF_SOUND} from './thunderMotion';
import {EASE_OUT, MonoNumber, Reveal, SceneLayer} from './ui';

export const Calculator: React.FC<{frame: number}> = ({frame}) => {
  const countProgress = interpolate(frame, [286, 326], [0, 1], {
    easing: EASE_OUT,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const meters = Math.round(ESTIMATED_DISTANCE * countProgress);

  return (
    <SceneLayer frame={frame} from={258} to={366}>
      <div style={{position: 'absolute', top: 326, left: 64, right: 64, textAlign: 'center'}}>
        <Reveal frame={frame} start={260}>
          <div style={{fontFamily: FONT_SANS, fontSize: 28, color: COLORS.hudDim}}>
            假设时间差 Δt = 3.00 秒
          </div>
        </Reveal>
      </div>

      <div style={{position: 'absolute', top: 398, left: 48, right: 48, textAlign: 'center'}}>
        <Reveal frame={frame} start={264} delay={4}>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 82,
              lineHeight: 1.1,
              color: COLORS.hudText,
            }}
          >
            d ≈ v × Δt
          </div>
        </Reveal>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 540,
          left: 64,
          right: 64,
          height: 1,
          backgroundColor: COLORS.hudLine,
        }}
      />

      <div style={{position: 'absolute', top: 586, left: 40, right: 40, textAlign: 'center'}}>
        <Reveal frame={frame} start={274}>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 47,
              color: 'rgba(220,234,252,0.9)',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {SPEED_OF_SOUND} m/s × 3.00 s
          </div>
        </Reveal>
      </div>

      <Reveal
        frame={frame}
        start={282}
        style={{
          position: 'absolute',
          top: 682,
          left: 64,
          right: 64,
          height: 258,
          backgroundColor: 'rgba(7,17,29,0.66)',
          borderTop: `1px solid rgba(111,227,255,0.34)`,
          borderBottom: `1px solid rgba(111,227,255,0.16)`,
          textAlign: 'center',
          paddingTop: 30,
          boxSizing: 'border-box',
        }}
      >
        <div style={{fontFamily: FONT_SANS, fontSize: 24, color: COLORS.hudDim}}>估算距离</div>
        <div style={{marginTop: 14, display: 'flex', justifyContent: 'center', alignItems: 'baseline'}}>
          <MonoNumber size={116} color={COLORS.light}>
            {meters.toLocaleString('en-US')}
          </MonoNumber>
          <span style={{marginLeft: 16, fontFamily: FONT_MONO, fontSize: 36, color: COLORS.hudDim}}>m</span>
        </div>
        <Reveal frame={frame} start={316}>
          <div style={{marginTop: 12, fontFamily: FONT_SANS, fontSize: 43, color: COLORS.hudText}}>
            约 <span style={{fontFamily: FONT_MONO, color: COLORS.light}}>1.03</span> 千米
          </div>
        </Reveal>
      </Reveal>

      <div style={{position: 'absolute', top: 994, left: 64, right: 64, textAlign: 'center'}}>
        <Reveal frame={frame} start={332}>
          <div style={{fontFamily: FONT_SANS, fontSize: 24, color: COLORS.hudDim}}>粗略口算法</div>
          <div
            style={{
              marginTop: 14,
              fontFamily: FONT_SANS,
              fontSize: 52,
              fontWeight: 650,
              color: COLORS.hudText,
            }}
          >
            千米数 ≈ 秒数 <span style={{color: COLORS.sound}}>÷ 3</span>
          </div>
          <div style={{marginTop: 18, fontFamily: FONT_MONO, fontSize: 30, color: COLORS.sound}}>
            3 秒 ÷ 3 ≈ 1 千米
          </div>
        </Reveal>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 1322,
          left: 64,
          right: 64,
          textAlign: 'center',
          fontFamily: FONT_SANS,
          fontSize: 22,
          color: 'rgba(190,207,228,0.48)',
        }}
      >
        声速会随气温、湿度等条件变化，因此结果只是近似值
      </div>
    </SceneLayer>
  );
};
