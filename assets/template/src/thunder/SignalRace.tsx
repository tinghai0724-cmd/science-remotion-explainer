import React from 'react';
import {COLORS, FONT_MONO, FONT_SANS} from '../theme';
import {
  EXAMPLE_SECONDS,
  EXAMPLE_START,
  SOUND_ARRIVAL,
  clamp,
} from './thunderMotion';
import {MonoNumber, Reveal, SceneLayer, enter} from './ui';

const TRACK_TOP = 590;
const TRACK_BOTTOM = 1030;
const LIGHT_X = 300;
const SOUND_X = 780;

const BoltIcon: React.FC<{color: string}> = ({color}) => (
  <svg width={34} height={42} viewBox="0 0 34 42" fill="none">
    <path d="M20 2 L5 24 H16 L13 40 L29 17 H18 L20 2 Z" fill={color} />
  </svg>
);

const SoundIcon: React.FC<{color: string}> = ({color}) => (
  <svg width={40} height={40} viewBox="0 0 40 40" fill="none">
    <path d="M5 15 H13 L23 7 V33 L13 25 H5 V15 Z" fill={color} />
    <path d="M28 14 C31 17 31 23 28 26" stroke={color} strokeWidth={3} strokeLinecap="round" />
  </svg>
);

export const SignalRace: React.FC<{frame: number}> = ({frame}) => {
  const lightProgress = enter(frame, 88, 12);
  const soundProgress = clamp((frame - EXAMPLE_START) / (SOUND_ARRIVAL - EXAMPLE_START));
  const seconds = soundProgress * EXAMPLE_SECONDS;
  const arrivalAge = frame - SOUND_ARRIVAL;
  const exampleOpacity = enter(frame, 150, 12);
  const lightCaptionOpacity = 1 - enter(frame, 150, 10);

  const lightY = TRACK_TOP + (TRACK_BOTTOM - TRACK_TOP) * lightProgress;
  const soundY = TRACK_TOP + (TRACK_BOTTOM - TRACK_TOP) * soundProgress;

  return (
    <SceneLayer frame={frame} from={78} to={258}>
      <div style={{position: 'absolute', top: 326, left: 64, right: 64, textAlign: 'center'}}>
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            fontFamily: FONT_SANS,
            fontSize: 27,
            color: 'rgba(210,226,246,0.64)',
            opacity: lightCaptionOpacity,
          }}
        >
          把光与声音的传播拆开看
        </div>
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            fontFamily: FONT_SANS,
            fontSize: 27,
            color: 'rgba(210,226,246,0.72)',
            opacity: exampleOpacity,
          }}
        >
          假设：看到闪光后，3 秒听到雷声
        </div>
      </div>

      <div style={{position: 'absolute', top: 402, left: 90, width: 420, textAlign: 'center'}}>
        <Reveal frame={frame} start={80}>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12}}>
            <BoltIcon color={COLORS.light} />
            <span style={{fontFamily: FONT_SANS, fontSize: 38, fontWeight: 650, color: COLORS.light}}>光</span>
          </div>
          <div
            style={{
              marginTop: 12,
              fontFamily: FONT_MONO,
              fontSize: 29,
              color: COLORS.hudText,
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            约 300,000 km/s
          </div>
        </Reveal>
      </div>

      <div style={{position: 'absolute', top: 402, left: 570, width: 420, textAlign: 'center'}}>
        <Reveal frame={frame} start={86} delay={4}>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12}}>
            <SoundIcon color={COLORS.sound} />
            <span style={{fontFamily: FONT_SANS, fontSize: 38, fontWeight: 650, color: COLORS.sound}}>声音</span>
          </div>
          <div
            style={{
              marginTop: 12,
              fontFamily: FONT_MONO,
              fontSize: 29,
              color: COLORS.hudText,
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            约 343 m/s
          </div>
        </Reveal>
      </div>

      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
        <defs>
          <radialGradient id="lightDotGlow">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="35%" stopColor={COLORS.light} stopOpacity="0.42" />
            <stop offset="100%" stopColor={COLORS.light} stopOpacity="0" />
          </radialGradient>
          <radialGradient id="soundDotGlow">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="35%" stopColor={COLORS.sound} stopOpacity="0.38" />
            <stop offset="100%" stopColor={COLORS.sound} stopOpacity="0" />
          </radialGradient>
        </defs>

        {[LIGHT_X, SOUND_X].map((x) => (
          <g key={x}>
            <line x1={x} y1={TRACK_TOP} x2={x} y2={TRACK_BOTTOM} stroke="rgba(155,185,220,0.16)" strokeWidth={3} />
            {[0, 0.25, 0.5, 0.75, 1].map((tick) => (
              <line
                key={tick}
                x1={x - 12}
                x2={x + 12}
                y1={TRACK_TOP + (TRACK_BOTTOM - TRACK_TOP) * tick}
                y2={TRACK_TOP + (TRACK_BOTTOM - TRACK_TOP) * tick}
                stroke="rgba(170,200,230,0.3)"
                strokeWidth={2}
              />
            ))}
          </g>
        ))}

        <line
          x1={LIGHT_X}
          y1={TRACK_TOP}
          x2={LIGHT_X}
          y2={lightY}
          stroke={COLORS.light}
          strokeWidth={4}
          opacity={0.72}
        />
        <line
          x1={SOUND_X}
          y1={TRACK_TOP}
          x2={SOUND_X}
          y2={soundY}
          stroke={COLORS.sound}
          strokeWidth={4}
          opacity={0.72}
        />

        <circle cx={LIGHT_X} cy={lightY} r={48} fill="url(#lightDotGlow)" />
        <circle cx={LIGHT_X} cy={lightY} r={10} fill="#f5fdff" />
        <circle cx={SOUND_X} cy={soundY} r={48} fill="url(#soundDotGlow)" />
        <circle cx={SOUND_X} cy={soundY} r={10} fill="#fff8e8" />

        <circle cx={LIGHT_X} cy={TRACK_BOTTOM + 42} r={7} fill={COLORS.light} opacity={0.8} />
        <circle cx={SOUND_X} cy={TRACK_BOTTOM + 42} r={7} fill={COLORS.sound} opacity={0.8} />

        {arrivalAge >= 0 &&
          [0, 1, 2].map((index) => {
            const radius = 22 + ((arrivalAge * 3.2 + index * 24) % 92);
            const opacity = clamp(1 - radius / 120) * 0.55;
            return (
              <circle
                key={index}
                cx={SOUND_X}
                cy={TRACK_BOTTOM}
                r={radius}
                fill="none"
                stroke={COLORS.sound}
                strokeWidth={3}
                opacity={opacity}
              />
            );
          })}
      </svg>

      <div style={{position: 'absolute', top: 1092, left: 90, width: 420, textAlign: 'center'}}>
        <div style={{fontFamily: FONT_SANS, fontSize: 30, color: COLORS.hudText}}>看到闪光</div>
        <div style={{marginTop: 8, fontFamily: FONT_MONO, fontSize: 23, color: COLORS.light}}>
          几乎无需等待
        </div>
      </div>
      <div style={{position: 'absolute', top: 1092, left: 570, width: 420, textAlign: 'center'}}>
        <div style={{fontFamily: FONT_SANS, fontSize: 30, color: COLORS.hudText}}>听到雷声</div>
        <div style={{marginTop: 8, fontFamily: FONT_MONO, fontSize: 23, color: COLORS.sound}}>
          {frame >= SOUND_ARRIVAL ? '到达' : '传播中'}
        </div>
      </div>

      <div style={{position: 'absolute', top: 1234, left: 64, right: 64, textAlign: 'center'}}>
        <div style={{fontFamily: FONT_SANS, fontSize: 23, color: COLORS.hudDim}}>
          看到闪光后的时间
        </div>
        <div style={{marginTop: 8, display: 'flex', justifyContent: 'center', alignItems: 'baseline'}}>
          <MonoNumber size={72} color={frame >= SOUND_ARRIVAL ? COLORS.sound : COLORS.hudText}>
            {seconds.toFixed(2)}
          </MonoNumber>
          <span style={{marginLeft: 14, fontFamily: FONT_MONO, fontSize: 30, color: COLORS.hudDim}}>s</span>
        </div>
      </div>

    </SceneLayer>
  );
};
