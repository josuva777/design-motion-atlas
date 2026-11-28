/**
 * sdk/archetypes.mjs — Real Archetype & OKLCH Token Contract Loader
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export function listArchetypes() {
  const dir = path.join(ROOT_DIR, "archetypes");
  const slugs = fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();
  return { count: slugs.length, archetypes: slugs };
}

export function getArchetypeContract({ archetypeId }) {
  const slug = String(archetypeId || "").replace(/[^a-zA-Z0-9_-]/g, "");
  const base = path.join(ROOT_DIR, "archetypes", slug);
  if (!fs.existsSync(base)) {
    throw new Error(`Archetype not found: ${slug}`);
  }
  return {
    archetypeId: slug,
    designMd: fs.readFileSync(path.join(base, "DESIGN.md"), "utf8"),
    tokens: JSON.parse(fs.readFileSync(path.join(base, "tokens.dtcg.json"), "utf8")),
    uiSpecYaml: fs.readFileSync(path.join(base, "ui-spec.yaml"), "utf8"),
  };
}

export function getGlobalsCss() {
  return {
    path: "src/styles/globals.css",
    css: fs.readFileSync(path.join(ROOT_DIR, "src/styles/globals.css"), "utf8"),
  };
}
