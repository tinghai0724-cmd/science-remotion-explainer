import React from 'react';
import {BRANCHES, TRUNK, toPath} from '../viz/geometry';

export const StormBolt: React.FC<{frame: number; flash: number}> = ({frame, flash}) => {
  const restingOpacity = frame < 78 ? 0.15 : 0.065;
  const opacity = restingOpacity + flash * 0.9;

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{position: 'absolute', inset: 0, opacity}}
    >
      <defs>
        <filter id="bolt-soft-blur" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation={10} />
        </filter>
      </defs>
      <path
        d={toPath(TRUNK.pts)}
        fill="none"
        stroke="#78aee8"
        strokeWidth={24}
        filter="url(#bolt-soft-blur)"
        opacity={0.34}
      />
      {BRANCHES.map((branch, index) => (
        <path
          key={index}
          d={toPath(branch.poly.pts)}
          fill="none"
          stroke="#aacdec"
          strokeWidth={1.4}
          opacity={0.38}
        />
      ))}
      <path
        d={toPath(TRUNK.pts)}
        fill="none"
        stroke="#dceeff"
        strokeWidth={2.4}
        strokeLinecap="round"
      />
    </svg>
  );
};
