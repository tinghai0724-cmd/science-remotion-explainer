import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync, spawnSync} from 'node:child_process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const audioDir = path.join(root, 'public', 'audio');
const rawPath = path.join(audioDir, 'thunder-delay-raw.wav');
const outputPath = path.join(audioDir, 'thunder-delay.wav');
fs.mkdirSync(audioDir, {recursive: true});

const sampleRate = 48000;
const duration = 15;
const frameCount = sampleRate * duration;
const left = new Float32Array(frameCount);
const right = new Float32Array(frameCount);

let seed = 917263;
const random = () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return (seed / 4294967296) * 2 - 1;
};

let brownLeft = 0;
let brownRight = 0;
let lowLeft = 0;
let lowRight = 0;

for (let i = 0; i < frameCount; i += 1) {
  const t = i / sampleRate;
  const whiteLeft = random();
  const whiteRight = random();
  brownLeft = (brownLeft + whiteLeft * 0.016) / 1.016;
  brownRight = (brownRight + whiteRight * 0.016) / 1.016;
  lowLeft += (whiteLeft - lowLeft) * 0.055;
  lowRight += (whiteRight - lowRight) * 0.055;

  const droneLeft =
    Math.sin(2 * Math.PI * 48 * t) * 0.026 +
    Math.sin(2 * Math.PI * 72.4 * t + 0.4) * 0.012;
  const droneRight =
    Math.sin(2 * Math.PI * 48.2 * t + 0.2) * 0.026 +
    Math.sin(2 * Math.PI * 72.7 * t + 0.8) * 0.012;

  left[i] = droneLeft + brownLeft * 0.13 + (whiteLeft - lowLeft) * 0.009;
  right[i] = droneRight + brownRight * 0.13 + (whiteRight - lowRight) * 0.009;
}

const addThunder = (at, gain) => {
  const start = Math.round(at * sampleRate);
  const length = Math.round(4.2 * sampleRate);
  let rumbleLeft = 0;
  let rumbleRight = 0;

  for (let j = 0; j < length && start + j < frameCount; j += 1) {
    const i = start + j;
    const dt = j / sampleRate;
    const whiteLeft = random();
    const whiteRight = random();
    rumbleLeft = (rumbleLeft + whiteLeft * 0.028) / 1.028;
    rumbleRight = (rumbleRight + whiteRight * 0.028) / 1.028;

    const attack = Math.min(1, dt * 14);
    const body = attack * Math.exp(-dt * 0.72);
    const crack = (whiteLeft + whiteRight) * 0.5 * Math.exp(-dt * 10) * 0.2;
    const sub = Math.sin(2 * Math.PI * (54 * dt - 7 * dt * dt)) * Math.exp(-dt * 2.1) * 0.34;
    const envelope = body * gain;

    left[i] += (sub + crack + rumbleLeft * 0.95) * envelope;
    right[i] += (sub * 0.97 + crack * 0.8 + rumbleRight * 0.95) * envelope;
  }
};

const addWhoosh = (at, length, gain) => {
  const start = Math.round(at * sampleRate);
  const samples = Math.round(length * sampleRate);
  let smoothLeft = 0;
  let smoothRight = 0;

  for (let j = 0; j < samples && start + j < frameCount; j += 1) {
    const i = start + j;
    const p = j / samples;
    const envelope = Math.sin(Math.PI * p) ** 2;
    smoothLeft += (random() - smoothLeft) * 0.12;
    smoothRight += (random() - smoothRight) * 0.12;
    left[i] += smoothLeft * envelope * gain;
    right[i] += smoothRight * envelope * gain;
  }
};

const addTick = (at, frequency = 880, gain = 0.07) => {
  const start = Math.round(at * sampleRate);
  const samples = Math.round(0.09 * sampleRate);
  for (let j = 0; j < samples && start + j < frameCount; j += 1) {
    const i = start + j;
    const dt = j / sampleRate;
    const envelope = Math.exp(-dt * 55);
    const tone = Math.sin(2 * Math.PI * frequency * dt) * envelope * gain;
    left[i] += tone;
    right[i] += tone;
  }
};

addThunder(0.38, 0.62);
addThunder(8.2, 0.86);
addThunder(9.05, 0.3);

addWhoosh(2.42, 0.42, 0.16);
addWhoosh(5.02, 0.42, 0.13);
addWhoosh(8.42, 0.48, 0.16);
addWhoosh(12.02, 0.5, 0.14);

addTick(5.2, 760, 0.055);
addTick(6.2, 760, 0.055);
addTick(7.2, 760, 0.055);
addTick(8.2, 520, 0.09);
addTick(12.22, 660, 0.055);
addTick(12.36, 880, 0.045);

const dataBytes = frameCount * 2 * 2;
const wav = Buffer.alloc(44 + dataBytes);
wav.write('RIFF', 0);
wav.writeUInt32LE(36 + dataBytes, 4);
wav.write('WAVE', 8);
wav.write('fmt ', 12);
wav.writeUInt32LE(16, 16);
wav.writeUInt16LE(1, 20);
wav.writeUInt16LE(2, 22);
wav.writeUInt32LE(sampleRate, 24);
wav.writeUInt32LE(sampleRate * 4, 28);
wav.writeUInt16LE(4, 32);
wav.writeUInt16LE(16, 34);
wav.write('data', 36);
wav.writeUInt32LE(dataBytes, 40);

for (let i = 0; i < frameCount; i += 1) {
  const t = i / sampleRate;
  const fadeIn = Math.min(1, t / 0.35);
  const fadeOut = Math.min(1, (duration - t) / 0.8);
  const fade = Math.max(0, Math.min(1, Math.min(fadeIn, fadeOut)));
  const shapedFade = fade * fade * (3 - 2 * fade);
  const sampleLeft = Math.tanh(left[i] * 1.18) * shapedFade;
  const sampleRight = Math.tanh(right[i] * 1.18) * shapedFade;
  const offset = 44 + i * 4;
  wav.writeInt16LE(Math.round(sampleLeft * 32767), offset);
  wav.writeInt16LE(Math.round(sampleRight * 32767), offset + 2);
}

fs.writeFileSync(rawPath, wav);

const loudnorm = 'loudnorm=I=-14:TP=-2:LRA=11:print_format=json';
const measurement = spawnSync(
  'ffmpeg',
  ['-hide_banner', '-i', rawPath, '-af', loudnorm, '-f', 'null', '-'],
  {encoding: 'utf8', maxBuffer: 16 * 1024 * 1024},
);
if (measurement.status !== 0) {
  throw new Error(measurement.stderr || 'ffmpeg loudness measurement failed.');
}
const measuredText = measurement.stderr.match(/\{\s*"input_i"[\s\S]*?\}/)?.[0];
if (!measuredText) throw new Error('Could not parse loudness measurement.');
const measured = JSON.parse(measuredText);
const normalizeFilter = [
  'loudnorm=I=-14:TP=-2:LRA=11',
  `measured_I=${measured.input_i}`,
  `measured_TP=${measured.input_tp}`,
  `measured_LRA=${measured.input_lra}`,
  `measured_thresh=${measured.input_thresh}`,
  `offset=${measured.target_offset}`,
  'linear=true',
  'print_format=summary',
].join(':');

execFileSync(
  'ffmpeg',
  [
    '-y',
    '-hide_banner',
    '-loglevel',
    'error',
    '-i',
    rawPath,
    '-af',
    normalizeFilter,
    '-ar',
    String(sampleRate),
    '-c:a',
    'pcm_s16le',
    outputPath,
  ],
  {stdio: 'inherit'},
);

fs.unlinkSync(rawPath);
console.log(`Audio written to ${outputPath}`);
