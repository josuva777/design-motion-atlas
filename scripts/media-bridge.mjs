#!/usr/bin/env node
/**
 * scripts/media-bridge.mjs — CLI wrapper over sdk/media.mjs (Strict Zero-Fake Policy)
 * Usage:
 *   node scripts/media-bridge.mjs --check
 *   node scripts/media-bridge.mjs --prompt "Dark sculpted titanium watch rotating in rim light" --kind video --out assets/hero.mp4
 */

import { checkEnvironment, generateMedia } from "../sdk/media.mjs";

const args = process.argv.slice(2);
const getArg = (flag, fallback = "") => {
  const idx = args.indexOf(flag);
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : fallback;
};

if (args.includes("--check")) {
  console.log(JSON.stringify(checkEnvironment(), null, 2));
  process.exit(0);
}

const prompt = getArg("--prompt");
const kind = getArg("--kind", "video");
const model = getArg("--model", "");
const outPath = getArg("--out", kind === "image" ? "assets/generated.png" : "assets/generated.mp4");

try {
  const result = await generateMedia({ prompt, kind, model, outPath });
  console.log(JSON.stringify(result, null, 2));
} catch (err) {
  console.error(`[media-bridge ERROR] ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
}
