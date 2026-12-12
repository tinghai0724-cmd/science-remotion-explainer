import React from 'react';
import {Composition} from 'remotion';
import {DURATION_IN_FRAMES, FPS, HEIGHT, WIDTH} from './motion';
import {SteppedLeader} from './compositions/SteppedLeader';
import {ThunderDelay} from './thunder/ThunderDelay';
import {
  THUNDER_DURATION,
  THUNDER_FPS,
  THUNDER_HEIGHT,
  THUNDER_WIDTH,
} from './thunder/thunderMotion';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ThunderDelay"
        component={ThunderDelay}
        durationInFrames={THUNDER_DURATION}
        fps={THUNDER_FPS}
        width={THUNDER_WIDTH}
        height={THUNDER_HEIGHT}
      />
      <Composition
        id="SteppedLeader"
        component={SteppedLeader}
        durationInFrames={DURATION_IN_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
    </>
  );
};
