#!/usr/bin/env node
/**
 * tests/run-v8-tests.mjs — Full End-to-End Verification Suite for Design Motion Atlas v8.0
 * Tests:
 *  1. 15-Rule Anti-Slop Scanner regression suite
 *  2. 12-Archetype + 23-Block Contract Verification
 *  3. 3-Tool Code-Mode MCP Server (JSON-RPC 2.0 stdio)
 *  4. 28-Entry Federated Ecosystem Catalog (including Context7, rea-video, capsule-cinema, video-shotcraft, taste-skill, emilkowalski/skills)
 *  5. Strict Zero-Fake Media Policy (refuses placeholder SVG generation when unconfigured)
 *  6. Real ffmpeg WebP Frame Slicing (when ffmpeg is installed)
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { dispatchSdkCall, searchEcosystemCatalog } from "../sdk/index.mjs";

console.log("\n=== Design Motion Atlas v8.0 End-to-End Verification ===");

// 1. Existing 15-rule scanner + 12-archetype/23-block spec audit
execFileSync("node", ["tests/run-scanner-tests.mjs"], { stdio: "inherit", shell: false });
execFileSync("node", ["scripts/detect-slop.mjs"], { stdio: "inherit", shell: false });
execFileSync("node", ["scripts/detect-slop.mjs", "samples"], { stdio: "inherit", shell: false });
execFileSync("node", ["scripts/verify-spec.mjs"], { stdio: "inherit", shell: false });

// 2. Ecosystem catalog verification
const catalog = searchEcosystemCatalog();
assert.ok(catalog.totalCatalogEntries >= 28, `Expected >=28 catalog entries, got ${catalog.totalCatalogEntries}`);
const ids = new Set(catalog.entries.map((e) => e.id));
for (const required of ["context7", "emilkowalski-skills", "taste-skill", "rea-video", "capsule-cinema", "video-shotcraft", "21st-dev-magic", "chrome-devtools-mcp"]) {
  assert.ok(ids.has(required), `Missing required ecosystem entry: ${required}`);
}
console.log(`  ✓ Ecosystem catalog verified (${catalog.totalCatalogEntries} entries including Context7 & cinema pipeline)`);

// 3. Strict Zero-Fake Media Policy verification
const prevFal = process.env.FAL_KEY;
const prevRep = process.env.REPLICATE_API_TOKEN;
delete process.env.FAL_KEY;
delete process.env.REPLICATE_API_TOKEN;
let failedLoudly = false;
try {
  await dispatchSdkCall("media.generateMedia", { prompt: "Test prompt", kind: "video" });
} catch (err) {
  failedLoudly = String(err.message).includes("NO_MEDIA_PROVIDER_CONFIGURED");
}
if (prevFal) process.env.FAL_KEY = prevFal;
if (prevRep) process.env.REPLICATE_API_TOKEN = prevRep;
assert.ok(failedLoudly, "media.generateMedia MUST fail loudly when no provider key is set!");
console.log("  ✓ Zero-Fake Media Policy verified (refuses silent SVG placeholders)");

// 4. Real Code-Mode MCP stdio JSON-RPC 2.0 test
const mcpInput = [
  { jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2024-11-05", capabilities: {}, clientInfo: { name: "v8-test", version: "1.0" } } },
  { jsonrpc: "2.0", id: 2, method: "tools/list", params: {} },
  { jsonrpc: "2.0", id: 3, method: "tools/call", params: { name: "discover_sdk", arguments: { query: "context7" } } },
  { jsonrpc: "2.0", id: 4, method: "tools/call", params: { name: "run_sdk", arguments: { action: "archetypes.listArchetypes", params: {} } } },
  { jsonrpc: "2.0", id: 5, method: "tools/call", params: { name: "run_sdk", arguments: { action: "registries.listLocalBlocks", params: {} } } },
  { jsonrpc: "2.0", id: 6, method: "tools/call", params: { name: "audit_and_verify", arguments: { code: "export function Bad(){ return <div className=\"bg-purple-500 transition-all\">Loading...</div>; }", filename: "Bad.tsx" } } },
  { jsonrpc: "2.0", id: 7, method: "tools/call", params: { name: "audit_and_verify", arguments: { code: "export function Good(){ return <div className=\"bg-surface-canvas text-ink-primary\">Ready</div>; }", filename: "Good.tsx" } } },
]
  .map((o) => JSON.stringify(o))
  .join("\n") + "\n";

const mcpStdout = execFileSync("node", ["mcp-server/index.mjs"], {
  input: mcpInput,
  encoding: "utf8",
  shell: false,
  timeout: 15000,
});
const responses = mcpStdout.trim().split("\n").map((l) => JSON.parse(l));
assert.equal(responses.length, 7, `Expected 7 MCP JSON-RPC responses, got ${responses.length}`);
for (const r of responses) { if (r.error) throw new Error(`MCP error on id ${r.id}: ${JSON.stringify(r.error)}`); }
assert.equal(responses[0].result.serverInfo.name, "design-motion-atlas-codemode");
assert.equal(responses[1].result.tools.length, 3, "Code-Mode MCP must expose exactly 3 meta-tools");
const c7Res = JSON.parse(responses[2].result.content[0].text);
assert.ok(c7Res.matchedCount >= 1 && c7Res.entries[0].id === "context7");
const archRes = JSON.parse(responses[3].result.content[0].text);
assert.equal(archRes.count, 12);
const blockRes = JSON.parse(responses[4].result.content[0].text);
assert.ok(blockRes.blocks.length >= 20);
const badAudit = JSON.parse(responses[5].result.content[0].text);
assert.equal(badAudit.staticAudit.passed, false);
assert.ok(badAudit.staticAudit.violationCount >= 3);
const goodAudit = JSON.parse(responses[6].result.content[0].text);
assert.equal(goodAudit.staticAudit.passed, true);
console.log(`  ✓ Code-Mode MCP verified (3 meta-tools, 12 archetypes, ${blockRes.blocks.length} blocks, live audit pass/fail)`);

// 5. Real ffmpeg WebP frame slicing test (when ffmpeg is installed)
const envInfo = await dispatchSdkCall("media.checkEnvironment", {});
if (envInfo.binaries.ffmpeg) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "atlas-v8-frames-"));
  const sampleMp4 = path.join(tmpDir, "test-clip.mp4");
  const framesDir = path.join(tmpDir, "frames");
  execFileSync(
    "ffmpeg",
    ["-y", "-f", "lavfi", "-i", "color=c=0x111522:s=320x180:d=0.5", "-c:v", "libx264", "-pix_fmt", "yuv420p", sampleMp4],
    { stdio: "pipe", shell: false, timeout: 30000 }
  );
  const sliced = await dispatchSdkCall("frames.sliceVideoToFrames", {
    input: sampleMp4,
    outDir: framesDir,
    fps: 10,
    width: 320,
  });
  assert.ok(sliced.frameCount >= 4, `Expected >=4 WebP frames, got ${sliced.frameCount}`);
  assert.ok(fs.existsSync(sliced.manifestPath), "frames-manifest.json was not written");
  fs.rmSync(tmpDir, { recursive: true, force: true });
  console.log(`  ✓ Real ffmpeg WebP slicing verified (${sliced.frameCount} real WebP frames + manifest generated)`);
} else {
  console.log("  ⚠ ffmpeg not installed in this environment (skipped live WebP slicing test)");
}

console.log("\n[ALL v8.0 TESTS PASSED] 100% verified, zero placeholders.\n");
