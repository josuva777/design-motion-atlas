/**
 * sdk/frames.mjs — Real ffmpeg / ffprobe Video-to-WebP Frame Sequence Engine
 * Slices real .mp4 / .mov / .webm videos into high-DPI WebP frames + frames-manifest.json
 * for blocks/scroll-video/ScrollVideoScrubber.tsx.
 */

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

export function probeVideoMetadata({ input }) {
  if (!input || !fs.existsSync(input)) {
    throw new Error(`Input video not found: ${input}`);
  }
  const stdout = execFileSync(
    "ffprobe",
    ["-v", "quiet", "-print_format", "json", "-show_format", "-show_streams", input],
    { encoding: "utf8", shell: false, timeout: 30000 }
  );
  const parsed = JSON.parse(stdout);
  const videoStream = (parsed.streams || []).find((s) => s.codec_type === "video") || {};
  return {
    file: path.basename(input),
    durationSeconds: Number(parsed.format?.duration || 0),
    width: videoStream.width || null,
    height: videoStream.height || null,
    codec: videoStream.codec_name || null,
  };
}

export function sliceVideoToFrames({
  input,
  outDir = "public/frames",
  fps = 24,
  width = 1280,
  quality = 78,
}) {
  if (!input || !fs.existsSync(input)) {
    throw new Error(`Input video not found: ${input}`);
  }
  const numericFps = Number(fps);
  const numericWidth = Number(width);
  const numericQuality = Number(quality);
  if (!Number.isFinite(numericFps) || numericFps < 1 || numericFps > 120) {
    throw new Error("fps must be a number between 1 and 120.");
  }
  if (!Number.isInteger(numericWidth) || numericWidth < 64 || numericWidth > 7680) {
    throw new Error("width must be an integer between 64 and 7680.");
  }
  if (!Number.isFinite(numericQuality) || numericQuality < 1 || numericQuality > 100) {
    throw new Error("quality must be a number between 1 and 100.");
  }
  fs.mkdirSync(outDir, { recursive: true });
  for (const entry of fs.readdirSync(outDir)) {
    if (/^frame-\d{4}\.webp$/i.test(entry) || entry === "frames-manifest.json") {
      fs.rmSync(path.join(outDir, entry), { force: true });
    }
  }
  const pattern = path.join(outDir, "frame-%04d.webp");

  execFileSync(
    "ffmpeg",
    [
      "-y",
      "-i",
      input,
      "-vf",
      `fps=${numericFps},scale=${numericWidth}:-2:flags=lanczos`,
      "-c:v",
      "libwebp",
      "-quality",
      String(numericQuality),
      "-preset",
      "picture",
      pattern,
    ],
    { stdio: "pipe", shell: false, timeout: 120000 }
  );

  const frames = fs
    .readdirSync(outDir)
    .filter((f) => f.endsWith(".webp"))
    .sort()
    .map((f) => `/${outDir.replace(/^public\/?/, "")}/${f}`.replace(/\/+/g, "/"));

  const manifestPath = path.join(outDir, "frames-manifest.json");
  const manifest = {
    generatedAt: new Date().toISOString(),
    sourceVideo: path.basename(input),
    fps: numericFps,
    width: numericWidth,
    frameCount: frames.length,
    frameUrls: frames,
  };
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
  return { manifestPath, ...manifest };
}
