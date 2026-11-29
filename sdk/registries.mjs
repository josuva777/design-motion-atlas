/**
 * sdk/registries.mjs — Real Local + Remote shadcn/Motion Component Registry Fetcher
 */

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function walkTsx(relDir) {
  const start = path.join(ROOT_DIR, relDir);
  if (!fs.existsSync(start)) return [];
  const out = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith(".tsx")) {
        out.push(path.relative(ROOT_DIR, full).replace(/\\/g, "/"));
      }
    }
  };
  walk(start);
  return out.sort();
}

export function listLocalBlocks() {
  return {
    blocks: walkTsx("blocks"),
    samples: walkTsx("samples"),
  };
}

export function getLocalBlock({ blockPath }) {
  const rel = String(blockPath || "");
  if (!rel.startsWith("blocks/") && !rel.startsWith("samples/") && !rel.startsWith("src/")) {
    throw new Error("blockPath must start with blocks/, samples/, or src/");
  }
  const full = path.resolve(ROOT_DIR, rel);
  const relative = path.relative(ROOT_DIR, full);
  if (relative.startsWith("..") || path.isAbsolute(relative) || !fs.existsSync(full)) {
    throw new Error(`Block not found: ${rel}`);
  }
  return { path: rel, code: fs.readFileSync(full, "utf8") };
}

export async function fetchShadcnRegistryItem({ registryUrl }) {
  const url = String(registryUrl || "").trim();
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    throw new Error("fetchShadcnRegistryItem requires a valid https:// registry JSON URL.");
  }
  if (parsed.protocol !== "https:" || parsed.username || parsed.password) {
    throw new Error("fetchShadcnRegistryItem requires an HTTPS registry JSON URL.");
  }
  if (/^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|169\.254\.|0\.|::1)/i.test(parsed.hostname)) {
    throw new Error("Registry URLs may not target private or loopback hosts.");
  }
  const res = await fetch(url, {
    headers: { "User-Agent": "design-motion-atlas-codemode" },
    signal: AbortSignal.timeout(12000),
  });
  if (!res.ok) {
    throw new Error(`Registry fetch failed (${res.status}) for ${url}`);
  }
  return res.json();
}

export function installRegistryComponent({ target, cwd = process.cwd() }) {
  const cleanTarget = String(target || "").trim();
  if (!cleanTarget) throw new Error("installRegistryComponent requires `target` (component name or registry URL).");
  const stdout = execFileSync("npx", ["shadcn@latest", "add", cleanTarget, "-y"], {
    cwd,
    encoding: "utf8",
    shell: false,
    timeout: 60000,
  });
  return { installed: cleanTarget, stdout };
}
