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
  fs.mkdirSync(outDir, { recursive: true });
  const pattern = path.join(outDir, "frame-%04d.webp");

  execFileSync(
    "ffmpeg",
    [
      "-y",
      "-i",
      input,
      "-vf",
      `fps=${Number(fps)},scale=${Number(width)}:-2:flags=lanczos`,
      "-c:v",
      "libwebp",
      "-quality",
      String(Number(quality)),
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
    fps: Number(fps),
    width: Number(width),
    frameCount: frames.length,
    frameUrls: frames,
  };
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
  return { manifestPath, ...manifest };
}
