# Science Explainer Methodology

Use this reference for content design, timeline structure, component contracts, rendering, and delivery QA.

## 1. Fact sheet before keyframes

For every scene, record:

- claim in one sentence;
- formula or comparison, including units;
- conditions such as temperature, medium, distance, or observer position;
- numeric example and independent arithmetic check;
- what is measured, simulated, approximate, or merely illustrative;
- safety caveat and source when guidance affects behavior.

For a calculation, keep symbolic, substituted, and rounded forms distinct. For example, `343 m/s × 3.00 s = 1,029 m`, then `1.029 km ≈ 1.03 km`. A rough `seconds / 3` rule must be labeled approximate.

Do not animate a quantity that the narration or caption contradicts. If a visual compresses time or distance, put a short persistent note such as `传播过程未按真实时间比例`.

## 2. Timeline contract

Keep composition dimensions and duration in one module. A useful scene record is:

```ts
type Scene = {
  id: string;
  from: number; // inclusive frame
  to: number;   // exclusive frame
  step: string;
  title: string;
  line: string;
};
```

Use non-overlapping caption windows. Derive active scene, timer values, counts, progress, flash envelopes, and camera state from `frame`. Convert seconds to frames with the composition FPS rather than scattering magic numbers through components.

For narration, write and time the narration before locking scene boundaries. For a text-led mix without narration, 2–4 seconds per idea is usually enough; a formula needs a hold after the final result appears.

Suggested 15-second structure:

| Time | Job | Visual |
| --- | --- | --- |
| 0–2.6 s | Hook | Main question/result and one event flash |
| 2.6–5.2 s | First quantity | Fast signal, speed, arrival state |
| 5.2–8.6 s | Second quantity | Timer, slower propagation, arrival |
| 8.6–12.2 s | Worked example | Formula, substitution, counted result, approximation |
| 12.2–15 s | Takeaway/safety | Direct action and limitation |

This is a pacing example, not a required fixed sequence.

## 3. Component architecture

- `Root.tsx`: registers compositions and reads shared dimensions.
- `motion.ts` or `<topic>Motion.ts`: pure timeline, physical constants, derived state.
- `theme.ts`: colors, font families, recurring dimensions.
- `compositions/`: layer assembly only.
- `viz/` or `components/`: deterministic visual components receiving `frame` or plain progress values.
- `scripts/build-audio.mjs`: repeatable sound generation and loudness normalization.

A visual component should not call `useCurrentFrame`, read the system clock, or own playback state. This makes still rendering and snapshot testing reliable. Use `pathLength={1}` and `strokeDasharray` for path reveals, arc-length lookup for moving heads, and seeded geometry for skyline/rain/lightning variation.

### Reusable scene helpers

`enter(frame, start, duration)` gives an eased, clamped entrance. `SceneLayer` combines opacity and translation with a faster exit. `Reveal` staggers opacity, translation, and slight scale. Keep large gaps in pixels, not `em`, because `em` inside flex containers resolves against the parent font size.

Physical time is different from UI animation. A sound wave at constant speed can use `elapsed / arrivalDuration` directly; do not ease its motion merely to satisfy a motion-design rule. Apply easing to labels, camera moves, and decorative transitions.

## 4. Visual system

For a 1080×1920 science short:

- keep the main diagram and formula roughly between y=320 and y=1360;
- place the caption around y=1400 with a 900–950px content width;
- keep footer/progress away from the bottom edge and account for platform UI;
- use approximately 80–110px for hero lines, 44–54px for caption titles, 28–34px for explanations, and 20–26px for caveats;
- use tabular numerals for timers and counters so digit changes do not shift layout;
- reserve cyan/amber semantic roles for compared signals, and keep the same roles across scenes.

Build depth with a seeded environment, a grade, and a restrained vignette/grain. The diagram must remain more legible than the background. Avoid nested decorative cards; use spacing, rules, and occasional bands for calculation surfaces.

For fonts, either install/bundle an appropriately licensed variable font and wait for `document.fonts.load`, or use a known installed family. Keep font licenses with redistributed assets.

## 5. Audio

If no narration is requested, use restrained ambience plus transition whooshes, timer ticks, and event impacts. Place an impact a few frames before or exactly on its visual event according to the perceived sync; early by 2–3 frames often helps entrances.

The template's Node script writes a 48kHz stereo WAV without downloaded assets and runs `ffmpeg` loudnorm twice:

1. measure the raw mix;
2. apply measured values with `linear=true`;
3. verify with `ebur128=peak=true`.

Target `-14 LUFS` integrated with roughly ±2 LU tolerance and true peak `<= -1 dBTP`. Recheck the final AAC/MP4 audio stream, because lossy encoding can change true peak slightly.

## 6. Render on Windows

Install dependencies with `npm ci`, then:

```powershell
npx tsc --noEmit
npm run audio
npx remotion still <CompositionId> out/check.png --frame=120 --overwrite
npm run render
```

If Remotion cannot download a headless browser, pass an installed Chromium/Chrome executable:

```powershell
--browser-executable="C:\Program Files\Google\Chrome\Application\chrome.exe"
```

Use PNG intermediate frames for dark, high-detail scenes if JPEG compression harms shadow detail. Set H.264, `yuv420p`, and a quality level appropriate for upload; CRF 16–18 is a useful starting range.

## 7. Verification and delivery

Inspect stills at:

- first visible hook moment and a fully readable hold;
- each new diagram after all labels enter;
- timer/counter final value;
- formula result and rough-rule hold;
- safety/end card before exit.

Look for text overlap, clipped glyphs, low contrast over skyline, stale elements during transitions, and numbers changing width. Re-render corrected stills before the final render.

After rendering:

```powershell
ffprobe -v error -show_entries format=duration,size -show_entries stream=codec_name,width,height,r_frame_rate,pix_fmt -of json out/video.mp4
ffmpeg -v error -i out/video.mp4 -f null -
ffmpeg -hide_banner -i out/video.mp4 -af ebur128=peak=true -f null -
```

The full decode command must exit successfully. Confirm duration and frame count match the composition, dimensions are correct, pixel format is widely compatible, and loudness/peak are in range. Extract a few frames from the encoded MP4 as an encode check when compression could affect dark scenes.

Deliver the MP4, a source ZIP without `node_modules`, and a short README containing render commands, facts/assumptions, and any source credits. Link only user-facing output artifacts, not scratch checks.
