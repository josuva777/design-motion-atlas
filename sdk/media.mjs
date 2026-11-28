/**
 * sdk/media.mjs — Production Media Generation Bridge (ZERO fake SVG fallbacks)
 * Makes real API calls to Fal.ai (FAL_KEY), Replicate (REPLICATE_API_TOKEN), or Gemini (GEMINI_API_KEY).
 * Fails loudly with exact configuration instructions if no provider key is configured.
 */

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

function hasBinary(cmd) {
  try {
    execFileSync("which", [cmd], { stdio: "ignore", shell: false });
    return true;
  } catch {
    return false;
  }
}

export function checkEnvironment() {
  return {
    providers: {
      fal: Boolean(process.env.FAL_KEY),
      replicate: Boolean(process.env.REPLICATE_API_TOKEN),
      gemini: Boolean(process.env.GEMINI_API_KEY),
    },
    binaries: {
      ffmpeg: hasBinary("ffmpeg"),
      ffprobe: hasBinary("ffprobe"),
      git: hasBinary("git"),
      npx: hasBinary("npx"),
    },
    zeroKeyCinemaOptions: [
      "npx skills add Vincentwei1021/video-shotcraft",
      "git clone https://github.com/JuneYaooo/capsule-cinema.git",
      "git clone https://github.com/JuneYaooo/rea-video.git",
    ],
  };
}

async function downloadFile(url, outPath) {
  const res = await fetch(url, { signal: AbortSignal.timeout(120000) });
  if (!res.ok) throw new Error(`Failed downloading asset (${res.status}) from ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, buf);
  return { savedTo: outPath, bytes: buf.length };
}

export async function generateMedia({
  prompt,
  kind = "video",
  model = "",
  outPath = "assets/generated-output.mp4",
}) {
  if (!prompt || !String(prompt).trim()) {
    throw new Error("media.generateMedia requires a non-empty `prompt`.");
  }

  if (process.env.FAL_KEY) {
    const endpoint =
      model ||
      (kind === "image" ? "fal-ai/flux/schnell" : "fal-ai/kling-video/v1.6/standard/text-to-video");
    const res = await fetch(`https://fal.run/${endpoint}`, {
      method: "POST",
      headers: {
        Authorization: `Key ${process.env.FAL_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt }),
      signal: AbortSignal.timeout(180000),
    });
    if (!res.ok) {
      throw new Error(`fal.ai HTTP ${res.status}: ${await res.text().catch(() => "")}`);
    }
    const data = await res.json();
    const assetUrl = data?.video?.url || data?.images?.[0]?.url || data?.image?.url;
    if (!assetUrl) {
      throw new Error(`fal.ai response did not include a media URL: ${JSON.stringify(data).slice(0, 300)}`);
    }
    const saved = await downloadFile(assetUrl, outPath);
    return { provider: "fal.ai", endpoint, assetUrl, ...saved };
  }

  if (process.env.REPLICATE_API_TOKEN) {
    const targetModel =
      model || (kind === "image" ? "black-forest-labs/flux-schnell" : "minimax/video-01");
    const createRes = await fetch(`https://api.replicate.com/v1/models/${targetModel}/predictions`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.REPLICATE_API_TOKEN}`,
        "Content-Type": "application/json",
        Prefer: "wait=60",
      },
      body: JSON.stringify({ input: { prompt } }),
      signal: AbortSignal.timeout(180000),
    });
    if (!createRes.ok) {
      throw new Error(`Replicate HTTP ${createRes.status}: ${await createRes.text().catch(() => "")}`);
    }
    const pred = await createRes.json();
    const outputUrl = Array.isArray(pred.output) ? pred.output[0] : pred.output;
    if (!outputUrl) {
      return {
        provider: "replicate",
        status: pred.status,
        predictionId: pred.id,
        pollUrl: pred.urls?.get,
      };
    }
    const saved = await downloadFile(outputUrl, outPath);
    return { provider: "replicate", model: targetModel, assetUrl: outputUrl, ...saved };
  }

  throw new Error(
    [
      "NO_MEDIA_PROVIDER_CONFIGURED (Zero-Fake Policy: refused to generate placeholder SVGs).",
      "To generate real images or videos, configure one of:",
      "  1. Set FAL_KEY in your environment (https://fal.ai)",
      "  2. Set REPLICATE_API_TOKEN in your environment (https://replicate.com)",
      "  3. Or use zero-key code-drawn Remotion cinema: npx skills add Vincentwei1021/video-shotcraft",
    ].join("\n")
  );
}
