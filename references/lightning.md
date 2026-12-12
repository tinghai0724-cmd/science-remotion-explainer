# Lightning Visual Reuse

Read this only for lightning channel, leader, streamer, or return-stroke scenes.

The starter retains `SteppedLeader` alongside `ThunderDelay`. Its `src/viz/geometry.ts` builds a seeded trunk, branches, streamer, rain, and skyline. `Channel.tsx` reveals paths with `pathLength={1}` and `strokeDasharray`; `pointAt` places the leader head by arc length.

## Preserve the visual causal order

1. The stepped leader grows downward in dim blue-violet segments; its tip is the bright moving element.
2. A ground streamer grows upward near the attachment point.
3. Connection produces a brief flash.
4. The return stroke retraces the channel upward with a much brighter white core and stronger glow.
5. Flash decay and afterglow follow.

Do not make the leader fully white from the start, or the upward return stroke will lose its visual contrast. Use separate `leaderReveal`, `streamerReveal`, `returnReveal`, `channelEnergy`, and `flashAmount` functions rather than a single opacity value.

## Scientific boundaries

Cloud-base height, leader step length, gap distance, speeds, and millisecond timings vary widely. The retained example's 1 km cloud-base, 50 m final gap, and 11.24 ms sequence are illustrative values, not universal constants. Label reconstructed or slowed sequences and avoid implying that every lightning flash follows the same timeline.

For thunder-distance videos, use the separate `ThunderDelay` model: light arrival is approximated as immediate, sound speed depends on air temperature, and the resulting distance is an estimate. Do not reuse the leader timeline's milliseconds as the thunder delay.

## Project-specific failure modes

- Draw the ground base before skyline reflections; otherwise the opaque ground gradient hides them.
- Keep camera scale at least `1` and cover the frame with an opaque background to prevent edge gaps.
- Define every `LAYOUT` field used by `interpolate`; an undefined input produces a misleading interpolation error.
- Do not overlap two different captions at the same position during crossfades.
- Avoid CSS text shadows in headless rendering; preserve contrast with background dimming and type hierarchy.
- Use PNG intermediate frames when dark cloud and wet-ground detail matters.
