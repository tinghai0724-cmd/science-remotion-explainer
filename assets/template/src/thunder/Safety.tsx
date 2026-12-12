import React from 'react';
import {COLORS, FONT_SANS} from '../theme';
import {Reveal, SceneLayer} from './ui';

const ShelterIcon = () => (
  <svg width={132} height={132} viewBox="0 0 132 132" fill="none">
    <path d="M20 62 L66 24 L112 62" stroke={COLORS.light} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M31 57 V108 H101 V57" stroke="rgba(219,233,255,0.82)" strokeWidth={5} strokeLinejoin="round" />
    <path d="M55 108 V76 H77 V108" stroke={COLORS.light} strokeWidth={5} strokeLinejoin="round" />
    <path d="M105 18 L96 34 H106 L99 49" stroke={COLORS.sound} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SAFETY_ROWS = [
  '进入牢固的封闭建筑或硬顶汽车',
  '远离树木、空旷地、水面和金属物',
  '不要为了完成计时而继续停留',
];

export const Safety: React.FC<{frame: number}> = ({frame}) => {
  return (
    <SceneLayer frame={frame} from={366} to={450}>
      <div style={{position: 'absolute', top: 320, left: 64, right: 64, textAlign: 'center'}}>
        <Reveal frame={frame} start={368} style={{display: 'flex', justifyContent: 'center'}}>
          <ShelterIcon />
        </Reveal>
        <Reveal frame={frame} start={374} delay={3}>
          <div style={{marginTop: 18, fontFamily: FONT_SANS, fontSize: 62, fontWeight: 650, color: COLORS.hudText}}>
            听到雷声
          </div>
          <div style={{marginTop: 8, fontFamily: FONT_SANS, fontSize: 94, fontWeight: 800, color: COLORS.sound}}>
            立即避雷
          </div>
        </Reveal>
      </div>

      <div style={{position: 'absolute', top: 790, left: 86, right: 86}}>
        {SAFETY_ROWS.map((text, index) => (
          <Reveal key={text} frame={frame} start={392 + index * 7} style={{marginTop: index === 0 ? 0 : 34}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
              <div
                style={{
                  width: 52,
                  height: 52,
                  flex: '0 0 52px',
                  border: `1px solid ${index === 2 ? 'rgba(255,200,87,0.45)' : COLORS.hudLine}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'Consolas, monospace',
                  fontSize: 23,
                  color: index === 2 ? COLORS.sound : COLORS.light,
                }}
              >
                0{index + 1}
              </div>
              <div style={{fontFamily: FONT_SANS, fontSize: 35, lineHeight: 1.45, color: COLORS.hudText}}>
                {text}
              </div>
            </div>
            {index < SAFETY_ROWS.length - 1 ? (
              <div style={{marginTop: 28, marginLeft: 76, height: 1, backgroundColor: 'rgba(140,190,255,0.12)'}} />
            ) : null}
          </Reveal>
        ))}
      </div>

      <div
        style={{
          position: 'absolute',
          top: 1262,
          left: 86,
          right: 86,
          fontFamily: FONT_SANS,
          fontSize: 27,
          lineHeight: 1.55,
          textAlign: 'center',
          color: 'rgba(210,225,244,0.62)',
        }}
      >
        计时只能估算距离，不能判断下一次雷击的风险
      </div>
    </SceneLayer>
  );
};
