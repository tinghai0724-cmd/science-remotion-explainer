---
name: science-remotion-explainer
description: Build or adapt deterministic science explainers with Remotion, especially vertical short videos containing formulas, diagrams, counters, captions, and verified sound. Use when the user wants a science/engineering explainer video from a Remotion project or asks to generalize one into a reusable template; do not use for ordinary video editing without programmatic visualization.
metadata:
  short-description: 制作经过渲染验证的 Remotion 科学科普视频
---

# Science Remotion Explainer

Deliver a verified video and an editable project, not only a storyboard or code description. Preserve a supplied source project unless the user asks to modify it; copy derivative work into the requested output location.

## Workflow

1. Lock the deliverable: topic, audience, duration, aspect ratio, fps, language, and whether narration is required. Use 1080×1920 and 30fps for a text-led vertical short unless the source or user specifies otherwise.
2. Write a compact fact sheet before animating: claims, quantities, units, assumptions, worked example, uncertainty, and safety implications. Check calculations and distinguish exact values, approximations, and illustrative scales.
3. Read [references/methodology.md](references/methodology.md) before changing the timeline or visual components. Use `assets/template/` as a complete worked starter; omit `node_modules`, old renders, and cache files when copying.
4. For lightning leader/return-stroke visuals, also read [references/lightning.md](references/lightning.md).
5. For an existing project, read its composition, timeline, theme, and component contracts before editing. Keep one source of truth for timing and derived values.
6. Build scene by scene. Give each scene one main idea, an early visual movement, coordinated entrances, a readable hold, and a faster exit. Use semantic colors consistently for compared signals.
7. Render stills at hook, each scene's fully readable hold, calculation result, and ending. Inspect the images, fix overlap and contrast, and repeat. Then render the video and verify the actual MP4 with `ffprobe`, full decoding, and loudness measurement.

## Non-negotiable constraints

- Derive every visual state from the frame number. Do not use `Date.now`, `Math.random`, `setTimeout`, CSS animation, or hidden mutable state. Use seeded data for geometry.
- Clamp `interpolate` inputs on both sides and ease entrances/exits. Physical propagation may use direct linear progress when constant speed is the scientific model; keep that exception explicit.
- Do not let caption windows overlap at the same position. Keep critical text away from platform UI and inspect long Chinese strings at final size.
- Label reconstructions, compressed propagation, and non-to-scale diagrams. Never turn a rough estimation rule into an exact measurement or a reason to delay safety action.
- Load fonts reliably and avoid unlicensed font redistribution. Do not rely on CSS text shadows to rescue unreadable text.
- Include sound design or narration when audio is in scope. Target approximately `-14 LUFS` integrated and true peak at or below `-1 dBTP`, then verify the encoded video.
- Never deliver without watching or sampling the rendered result and checking the encoded file. Typechecking alone is not visual verification.

## Template map

The template's `src/thunder/thunderMotion.ts` is the example timeline and physics source of truth. `src/thunder/ui.tsx` contains entrance and scene helpers; `ExplainerHud.tsx` and `ExplainerCaption.tsx` carry persistent text; `SignalRace.tsx`, `Calculator.tsx`, and `Safety.tsx` show how to build topic-specific scenes. `scripts/build-audio.mjs` creates a deterministic stereo mix and performs two-pass loudness normalization.

Replace the example facts, scene IDs, captions, and measurements together. Do not leave thunder-specific labels or constants in an unrelated video.
