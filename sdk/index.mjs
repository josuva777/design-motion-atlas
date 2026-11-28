/**
 * sdk/index.mjs — Unified Code-Mode SDK Dispatcher (Design Motion Atlas v8.0)
 * Exposes all 7 real executable modules through a single lightweight code protocol.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as archetypes from "./archetypes.mjs";
import * as context7 from "./context7.mjs";
import * as frames from "./frames.mjs";
import * as media from "./media.mjs";
import * as registries from "./registries.mjs";
import * as skills from "./skills.mjs";
import * as visualQa from "./visual-qa.mjs";

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export const SDK_ACTIONS = {
  "archetypes.listArchetypes": archetypes.listArchetypes,
  "archetypes.getArchetypeContract": archetypes.getArchetypeContract,
  "archetypes.getGlobalsCss": archetypes.getGlobalsCss,
  "context7.searchLibrary": context7.searchLibrary,
  "context7.fetchLibraryDocs": context7.fetchLibraryDocs,
  "registries.listLocalBlocks": registries.listLocalBlocks,
  "registries.getLocalBlock": registries.getLocalBlock,
  "registries.fetchShadcnRegistryItem": registries.fetchShadcnRegistryItem,
  "registries.installRegistryComponent": registries.installRegistryComponent,
  "skills.listLocalSkills": skills.listLocalSkills,
  "skills.readLocalSkill": skills.readLocalSkill,
  "skills.installExternalSkill": skills.installExternalSkill,
  "skills.listCachedSkills": skills.listCachedSkills,
  "media.checkEnvironment": media.checkEnvironment,
  "media.generateMedia": media.generateMedia,
  "frames.probeVideoMetadata": frames.probeVideoMetadata,
  "frames.sliceVideoToFrames": frames.sliceVideoToFrames,
  "visualQa.verifyRenderedUrl": visualQa.verifyRenderedUrl,
};

export function searchEcosystemCatalog({ query = "" } = {}) {
  const catalog = JSON.parse(
    fs.readFileSync(path.join(ROOT_DIR, "sdk/ecosystem-catalog.json"), "utf8")
  );
  const q = String(query || "").trim().toLowerCase();
  const matches = q
    ? catalog.entries.filter(
        (e) =>
          e.id.toLowerCase().includes(q) ||
          e.category.toLowerCase().includes(q) ||
          e.name.toLowerCase().includes(q) ||
          e.whenToUse.toLowerCase().includes(q)
      )
    : catalog.entries;
  return {
    totalCatalogEntries: catalog.entries.length,
    matchedCount: matches.length,
    availableSdkActions: Object.keys(SDK_ACTIONS),
    entries: matches,
  };
}

export async function dispatchSdkCall(action, params = {}) {
  const fn = SDK_ACTIONS[action];
  if (!fn) {
    throw new Error(
      `Unknown SDK action "${action}". Valid actions: ${Object.keys(SDK_ACTIONS).join(", ")}`
    );
  }
  return await fn(params);
}

export { archetypes, context7, frames, media, registries, skills, visualQa };
