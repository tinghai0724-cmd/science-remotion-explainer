import React, {useEffect, useState} from 'react';
import {
  AbsoluteFill,
  Audio,
  continueRender,
  delayRender,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import {Rain, Sky, Skyline, Tower} from '../viz';
import {ExplainerHud} from './ExplainerHud';
import {ExplainerCaption} from './ExplainerCaption';
import {Hook} from './Hook';
import {SignalRace} from './SignalRace';
import {Calculator} from './Calculator';
import {Safety} from './Safety';
import {StormBolt} from './StormBolt';
import {cameraScale, thunderFlash} from './thunderMotion';

const noiseSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2"/></filter><rect width="220" height="220" filter="url(#n)" opacity="0.5"/></svg>`;
const noiseUrl = `url("data:image/svg+xml,${encodeURIComponent(noiseSvg)}")`;

const useLocalFonts = () => {
  const [handle] = useState(() => delayRender('Loading local explainer fonts'));

  useEffect(() => {
    Promise.all([
      document.fonts.load('400 32px "Noto Sans SC"', '雷电科学先看到闪电后听到雷声'),
      document.fonts.load('700 48px "Noto Sans SC"', '先看到闪电后听到雷声立即避雷'),
    ])
      .then(() => document.fonts.ready)
      .then(() => continueRender(handle))
      .catch((error) => {
        console.error(error);
        continueRender(handle);
      });
  }, [handle]);
};

export const ThunderDelay: React.FC = () => {
  useLocalFonts();
  const frame = useCurrentFrame();
  const flash = thunderFlash(frame);

  return (
    <AbsoluteFill style={{backgroundColor: '#03060c', overflow: 'hidden'}}>
      <style>{`
        @font-face {
          font-family: 'Noto Sans SC';
          src: url('${staticFile('fonts/NotoSansSC-VF.ttf')}') format('truetype');
          font-weight: 100 900;
          font-display: block;
        }
      `}</style>

      <Audio src={staticFile('audio/thunder-delay.wav')} volume={1} />

      <AbsoluteFill style={{transform: `scale(${cameraScale(frame)})`, transformOrigin: '52% 48%'}}>
        <Sky frame={frame} flash={flash} />
        <Skyline frame={frame} flash={flash} />
        <Tower frame={frame} flash={flash} />
        <StormBolt frame={frame} flash={flash} />
        <Rain frame={frame} />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          backgroundColor: 'rgba(2,6,12,0.46)',
          background:
            'linear-gradient(180deg, rgba(2,5,11,0.62) 0%, rgba(2,6,12,0.28) 24%, rgba(2,6,12,0.38) 68%, rgba(2,5,10,0.78) 100%)',
          pointerEvents: 'none',
        }}
      />

      <AbsoluteFill
        style={{
          backgroundColor: `rgba(220,238,255,${flash * 0.1})`,
          pointerEvents: 'none',
        }}
      />

      <Hook frame={frame} />
      <SignalRace frame={frame} />
      <Calculator frame={frame} />
      <Safety frame={frame} />

      <ExplainerHud frame={frame} />
      <ExplainerCaption frame={frame} />

      <div
        style={{
          position: 'absolute',
          left: 64,
          right: 64,
          top: 1658,
          textAlign: 'center',
          fontFamily: '"Noto Sans SC", sans-serif',
          fontSize: 19,
          color: 'rgba(184,202,224,0.5)',
          pointerEvents: 'none',
        }}
      >
        科学动画示意 · 数值取典型条件 · 传播过程未按真实时间比例
      </div>

      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 52%, rgba(0,2,7,0.42) 100%)',
          pointerEvents: 'none',
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage: noiseUrl,
          backgroundSize: '220px 220px',
          backgroundPosition: `${(frame * 7) % 220}px ${(frame * 13) % 220}px`,
          opacity: 0.035,
          mixBlendMode: 'overlay',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
