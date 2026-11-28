#!/usr/bin/env node
/**
 * scripts/video-to-frames.mjs
 * Slices any .mp4 / .mov / .webm video into an optimized WebP frame sequence + frames-manifest.json
 * ready for blocks/scroll-video/ScrollVideoScrubber.tsx.
 *
 * Usage:
 *   node scripts/video-to-frames.mjs --input assets/hero.mp4 --out public/frames --fps 24 --width 1280
 */

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const args = process.argv.slice(2);
const getArg = (flag, fallback) => {
  const idx = args.indexOf(flag);
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : fallback;
};

const input = getArg("--input", "");
const outDir = getArg("--out", "public/frames");
const fps = Number(getArg("--fps", "24"));
const width = Number(getArg("--width", "1280"));
const quality = Number(getArg("--quality", "78"));

if (!input) {
  console.error(
    "Usage: node scripts/video-to-frames.mjs --input <video.mp4> [--out public/frames] [--fps 24] [--width 1280]"
  );
  process.exit(1);
}

if (!fs.existsSync(input)) {
  console.error(`[ERROR] Input video not found: ${input}`);
  process.exit(1);
}

fs.mkdirSync(outDir, { recursive: true });
const outPattern = path.join(outDir, "frame-%04d.webp");

console.log(`[video-to-frames] Slicing ${input} at ${fps}fps (${width}px wide) -> ${outDir}`);
execFileSync(
  "ffmpeg",
  [
    "-y",
    "-i",
    input,
    "-vf",
    `fps=${fps},scale=${width}:-2:flags=lanczos`,
    "-c:v",
    "libwebp",
    "-quality",
    String(quality),
    "-preset",
    "picture",
    outPattern,
  ],
  { stdio: "inherit", shell: false }
);

const frames = fs
  .readdirSync(outDir)
  .filter((f) => f.endsWith(".webp"))
  .sort()
  .map((f) => `/${outDir.replace(/^public\/?/, "")}/${f}`.replace(/\/+/g, "/"));

const manifestPath = path.join(outDir, "frames-manifest.json");
fs.writeFileSync(
  manifestPath,
  JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      sourceVideo: path.basename(input),
      fps,
      width,
      frameCount: frames.length,
      frameUrls: frames,
    },
    null,
    2
  )
);

console.log(`[video-to-frames] Done! Generated ${frames.length} WebP frames + ${manifestPath}`);
