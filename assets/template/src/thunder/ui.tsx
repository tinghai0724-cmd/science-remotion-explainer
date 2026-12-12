import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {clamp} from './thunderMotion';

export const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const EASE_IN_OUT = Easing.bezier(0.65, 0, 0.35, 1);

export const enter = (frame: number, start: number, duration = 18) =>
  interpolate(frame, [start, start + duration], [0, 1], {
    easing: EASE_OUT,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

export const exit = (frame: number, end: number, duration = 10) =>
  1 -
  interpolate(frame, [end - duration, end], [0, 1], {
    easing: EASE_IN_OUT,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

export const useSceneVisibility = (frame: number, from: number, to: number) => {
  const entrance = enter(frame, from, 12);
  const departure = exit(frame, to, 10);
  const visible = frame >= from && frame < to;
  const translateY = (1 - entrance) * 34 - (1 - departure) * 22;
  return {
    visible,
    opacity: clamp(entrance * departure),
    transform: `translateY(${translateY}px)`,
  };
};

export const SceneLayer: React.FC<{
  frame: number;
  from: number;
  to: number;
  children: React.ReactNode;
}> = ({frame, from, to, children}) => {
  const visibility = useSceneVisibility(frame, from, to);
  if (!visibility.visible || visibility.opacity <= 0.001) return null;
  return (
    <AbsoluteFill
      style={{
        opacity: visibility.opacity,
        transform: visibility.transform,
        pointerEvents: 'none',
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const Reveal: React.FC<{
  frame: number;
  start: number;
  children: React.ReactNode;
  delay?: number;
  distance?: number;
  style?: React.CSSProperties;
}> = ({frame, start, children, delay = 0, distance = 28, style}) => {
  const progress = enter(frame, start + delay, 20);
  return (
    <div
      style={{
        ...style,
        opacity: progress,
        transform: `translateY(${(1 - progress) * distance}px) scale(${0.97 + progress * 0.03})`,
      }}
    >
      {children}
    </div>
  );
};

export const MonoNumber: React.FC<{
  children: React.ReactNode;
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}> = ({children, size = 64, color = '#f3f8ff', style}) => (
  <span
    style={{
      fontFamily: 'Consolas, monospace',
      fontSize: size,
      lineHeight: 1,
      color,
      fontVariantNumeric: 'tabular-nums',
      ...style,
    }}
  >
    {children}
  </span>
);
