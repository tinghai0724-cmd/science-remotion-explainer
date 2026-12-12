# 为什么先看到闪电，后听到雷声

15 秒竖屏科学解释动画，使用 Remotion 逐帧渲染。包含光与声音传播对比、3 秒计时示例、距离计算和避雷提示；配乐与音效由确定性脚本合成，无旁白。

- 成片：`out/thunder-delay.mp4`
- 合成 ID：`ThunderDelay`
- 规格：1080×1920、30fps、450 帧、H.264、`yuv420p`、AAC 48kHz 立体声
- 另保留原雷电通道样片合成：`SteppedLeader`

## 重新生成

```powershell
npm ci
npm run audio
npm run typecheck
npm run render
```

`npm run render` 使用本机 Chrome：

```powershell
--browser-executable="C:\Program Files\Google\Chrome\Application\chrome.exe"
```

如果 Chrome 路径不同，或在其他系统运行，请修改 `package.json` 中的渲染命令，或直接执行 `npx remotion render ThunderDelay out/thunder-delay.mp4` 让 Remotion 选择可用浏览器。

预览与逐帧检查：

```powershell
npx remotion studio
npx remotion still ThunderDelay out/check.png --frame=350 --overwrite
```

## 内容与计算

| 时间 | 内容 |
| --- | --- |
| 0.0–2.6 s | 同一次雷击产生光与声音，到达存在时间差 |
| 2.6–5.2 s | 光速约 300,000 km/s，近距离可忽略传播时间 |
| 5.2–8.6 s | 20°C 空气中声速取 343 m/s，3 秒后听到雷声的示例 |
| 8.6–12.2 s | `d ≈ v × Δt`，`343 × 3 = 1,029 m ≈ 1.03 km` |
| 12.2–15.0 s | 计时只能估算距离，听到雷声应立即避雷 |

“千米数约等于秒数除以 3”是粗略口算，不是精确换算。声速会随气温、湿度等条件变化；光的传播时间在这里被近似忽略。传播轨迹和城市背景为科学示意，不按真实距离与时间比例绘制。

安全表述参考美国国家气象局 NWS 的雷电安全建议：听到雷声时，应立即进入有水电设施的坚固建筑，或车窗关闭的封闭金属顶汽车；不要为了完成计时停留在户外。

参考：<https://www.weather.gov/safety/lightning-tips>

## 代码结构

- `src/thunder/thunderMotion.ts`：15 秒场景表、物理常数、计时与闪光包络。
- `src/thunder/ThunderDelay.tsx`：图层装配、本地字体、音频和氛围层。
- `src/thunder/SignalRace.tsx`：光与声音的双轨道传播。
- `src/thunder/Calculator.tsx`：公式代入、数字计数和单位换算。
- `src/thunder/Safety.tsx`：安全提示。
- `src/thunder/ExplainerHud.tsx`、`ExplainerCaption.tsx`：进度与分段字幕。
- `src/thunder/ui.tsx`：缓动、入场、场景退出等复用辅助。
- `src/viz/`：从原工程保留的夜空、城市、铁塔、雨丝和闪电几何组件。
- `scripts/build-audio.mjs`：合成雨声、低频氛围、雷声、转场声和计时音，并进行两遍响度归一化。

修改新主题时，应同时替换场景表、标题、字幕、物理常数、公式和安全提示，避免只改画面而留下旧主题文案。

## 验证记录

- `npx tsc --noEmit` 通过。
- 已检查开头、闪电动画、光到达、雷声传播与到达、公式结果、口算规则、安全页等关键静帧。
- 成片完整解码通过；`ffprobe` 确认 450 帧、15 秒合成时间轴和正确画幅。
- 成片响度约 `-15.4 LUFS`，真峰值约 `-1.9 dBFS`，符合 `-14 LUFS ±2 LU` 与 `<= -1 dBTP` 的目标。

中文字体为 Noto Sans SC，按 SIL Open Font License 随包提供 `public/fonts/OFL.txt`。
