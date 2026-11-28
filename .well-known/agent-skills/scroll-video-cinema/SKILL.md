---
name: scroll-video-cinema
description: Build Apple/Awwwards-grade scroll-as-video websites by combining JuneYaooo/rea-video (shot breakdown), JuneYaooo/capsule-cinema (reusable video recipes), Vincentwei1021/video-shotcraft (code-drawn Remotion cinema), ffmpeg WebP frame slicing, and ScrollVideoScrubber.tsx.
---

# Scroll-as-Video Cinema Pipeline Skill

Use this skill whenever the user wants a **"scroll to play a video"** flagship site, cinematic product storytelling, or automated video-to-UI asset pipelines—including on AI engines (like Antigravity, Cursor, or Claude Code) that cannot natively generate videos.

## 1. The 4-Stage Cinema-to-UI Workflow
1. **Reverse-Engineer Reference Video (Optional)**:
   - Use [`JuneYaooo/rea-video`](https://github.com/JuneYaooo/rea-video) to break any reference video down shot-by-shot (frames, camera movement, lighting, live vs AI vs code classification, and remake plan).
2. **Generate or Remake the Video Asset (Zero-Limit 3-Tier Bridge)**:
   - **Zero-Key Code-Drawn Cinema (Recommended for Antigravity / Cursor)**: Use [`Vincentwei1021/video-shotcraft`](https://github.com/Vincentwei1021/video-shotcraft) (`npx skills add Vincentwei1021/video-shotcraft`) for Remotion-rendered product shots, or [`JuneYaooo/capsule-cinema`](https://github.com/JuneYaooo/capsule-cinema) (`repo_signal_grid` recipe) to distill a reusable template.
   - **Host Native / Cloud API**: If running in an engine with native video generation (or with `GEMINI_API_KEY` / `FAL_KEY` / `REPLICATE_API_TOKEN`), generate a 6–10s 16:9 clip via `scripts/media-bridge.mjs`.
   - **Instant Offline Fallback**: Run `node scripts/media-bridge.mjs --prompt "..." --out public/frames` to emit an immediately scrubbable procedural keyframe sequence.
3. **Slice Video to High-DPI WebP Frames**:
   - Run `node scripts/video-to-frames.mjs --input assets/hero.mp4 --out public/frames --fps 24 --width 1280`.
   - Never rely on raw `<video currentTime>` seeking for primary scroll choreography (causes dropped frames on Safari/iOS).
4. **Mount `ScrollVideoScrubber.tsx` + Chapter Beats**:
   - Feed `frames-manifest.json`'s `frameUrls` into `blocks/scroll-video/ScrollVideoScrubber.tsx`.
   - Pair with `blocks/scroll-video/HorizontalScrollGallery.tsx` and `blocks/smooth-scroll/SmoothScrollProvider.tsx`.
   - Run `npm run audit:all` before finishing.
