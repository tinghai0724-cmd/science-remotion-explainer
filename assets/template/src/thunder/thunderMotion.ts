export const THUNDER_FPS = 30;
export const THUNDER_WIDTH = 1080;
export const THUNDER_HEIGHT = 1920;
export const THUNDER_DURATION = 450;

export const SCENES = [
  {
    id: 'hook',
    from: 0,
    to: 78,
    step: '01',
    title: '先看到闪电，后听到雷声',
    line: '它们几乎同时产生，差别主要在传播速度。',
  },
  {
    id: 'light',
    from: 78,
    to: 156,
    step: '02',
    title: '光，几乎瞬间到达',
    line: '光速约为 300,000 千米/秒，近距离可忽略传播时间。',
  },
  {
    id: 'sound',
    from: 156,
    to: 258,
    step: '03',
    title: '声音，需要更长时间',
    line: '在约 20°C 的空气中，声速取 343 米/秒。',
  },
  {
    id: 'calculate',
    from: 258,
    to: 366,
    step: '04',
    title: '3 秒，约 1.03 千米',
    line: '距离约等于声速乘时间差；粗略口算可以除以 3。',
  },
  {
    id: 'safety',
    from: 366,
    to: 450,
    step: '05',
    title: '计时不是安全许可',
    line: '不要为了数完秒数，继续留在户外或危险位置。',
  },
] as const;

export const EXAMPLE_START = 156;
export const SOUND_ARRIVAL = 246;
export const EXAMPLE_SECONDS = 3;
export const SPEED_OF_SOUND = 343;
export const ESTIMATED_DISTANCE = SPEED_OF_SOUND * EXAMPLE_SECONDS;

export const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

const pulse = (frame: number, at: number, amplitude: number, tau: number) => {
  const dt = frame - at;
  return dt < 0 ? 0 : amplitude * Math.exp(-dt / tau);
};

export const thunderFlash = (frame: number) =>
  clamp(
    pulse(frame, 10, 0.82, 3.4) +
      pulse(frame, 19, 0.24, 5),
  );

export const cameraScale = (frame: number) =>
  1.015 + 0.018 * clamp(frame / THUNDER_DURATION) + Math.sin(frame / 70) * 0.003;

export const activeSceneIndex = (frame: number) => {
  const index = SCENES.findIndex((scene) => frame < scene.to);
  return index === -1 ? SCENES.length - 1 : index;
};
