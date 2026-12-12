import React from 'react';
import {COLORS, FONT_MONO, FONT_SANS} from '../theme';
import {SceneLayer, Reveal, enter} from './ui';

export const Hook: React.FC<{frame: number}> = ({frame}) => {
  const lineProgress = enter(frame, 28, 24);
  const bracketProgress = enter(frame, 42, 18);

  return (
    <SceneLayer frame={frame} from={0} to={78}>
      <div
        style={{
          position: 'absolute',
          top: 326,
          left: 64,
          right: 64,
          textAlign: 'center',
        }}
      >
        <Reveal frame={frame} start={4}>
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 27,
              color: 'rgba(210,226,246,0.62)',
            }}
          >
            同一次雷击，两种信号
          </div>
        </Reveal>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 408,
          left: 48,
          right: 48,
          textAlign: 'center',
        }}
      >
        <Reveal frame={frame} start={8} delay={3}>
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 92,
              fontWeight: 750,
              lineHeight: 1.25,
              color: '#f4f8ff',
            }}
          >
            先看到<span style={{color: COLORS.light}}>闪电</span>
          </div>
        </Reveal>
        <Reveal frame={frame} start={14} delay={4} style={{marginTop: 12}}>
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 92,
              fontWeight: 750,
              lineHeight: 1.25,
              color: '#f4f8ff',
            }}
          >
            后听到<span style={{color: COLORS.sound}}>雷声</span>
          </div>
        </Reveal>
      </div>

      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{position: 'absolute', inset: 0}}
      >
        <line
          x1={170}
          y1={824}
          x2={910}
          y2={824}
          stroke="rgba(155,185,220,0.22)"
          strokeWidth={2}
        />
        <line
          x1={170}
          y1={824}
          x2={170 + 740 * lineProgress}
          y2={824}
          stroke="rgba(180,210,240,0.5)"
          strokeWidth={3}
        />
        <circle cx={270} cy={824} r={12} fill={COLORS.light} />
        <circle cx={810} cy={824} r={12} fill={COLORS.sound} />
        <circle cx={270} cy={824} r={25} fill="none" stroke={COLORS.light} strokeWidth={2} opacity={0.28} />
        <circle
          cx={810}
          cy={824}
          r={25 + Math.sin(frame / 5) * 4}
          fill="none"
          stroke={COLORS.sound}
          strokeWidth={2}
          opacity={0.34}
        />

        <path
          d="M270 932 L270 946 L810 946 L810 932"
          fill="none"
          stroke="rgba(255,200,87,0.48)"
          strokeWidth={2}
          pathLength={1}
          strokeDasharray={`${bracketProgress} 1`}
        />
      </svg>

      <div style={{position: 'absolute', top: 850, left: 120, width: 300, textAlign: 'center'}}>
        <Reveal frame={frame} start={24}>
          <div style={{fontFamily: FONT_SANS, fontSize: 30, color: COLORS.light}}>看到闪光</div>
          <div style={{marginTop: 8, fontFamily: FONT_MONO, fontSize: 24, color: COLORS.hudDim}}>t₁</div>
        </Reveal>
      </div>
      <div style={{position: 'absolute', top: 850, left: 660, width: 300, textAlign: 'center'}}>
        <Reveal frame={frame} start={30}>
          <div style={{fontFamily: FONT_SANS, fontSize: 30, color: COLORS.sound}}>听到雷声</div>
          <div style={{marginTop: 8, fontFamily: FONT_MONO, fontSize: 24, color: COLORS.hudDim}}>t₂</div>
        </Reveal>
      </div>

      <div style={{position: 'absolute', top: 962, left: 64, right: 64, textAlign: 'center'}}>
        <Reveal frame={frame} start={38}>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 116,
              lineHeight: 1,
              color: COLORS.sound,
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            Δt
          </div>
          <div style={{marginTop: 18, fontFamily: FONT_SANS, fontSize: 31, color: COLORS.hudText}}>
            两次到达之间的时间差
          </div>
        </Reveal>
      </div>

    </SceneLayer>
  );
};
