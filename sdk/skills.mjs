/**
 * sdk/skills.mjs — Real Local & External GitHub/skills.sh Skill Loader & Installer
 */

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SKILLS_DIR = path.join(ROOT_DIR, ".well-known/agent-skills");
const CACHE_DIR = path.join(ROOT_DIR, ".skills-cache");

export function listLocalSkills() {
  if (!fs.existsSync(SKILLS_DIR)) return { skills: [] };
  const skills = fs
    .readdirSync(SKILLS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => {
      const mdPath = path.join(SKILLS_DIR, d.name, "SKILL.md");
      const preview = fs.existsSync(mdPath)
        ? fs.readFileSync(mdPath, "utf8").split("\n").slice(0, 6).join("\n")
        : "";
      return { name: d.name, path: `.well-known/agent-skills/${d.name}/SKILL.md`, preview };
    });
  return { skills };
}

export function readLocalSkill({ skillName }) {
  const clean = String(skillName || "").replace(/[^a-zA-Z0-9_-]/g, "");
  const full = path.join(SKILLS_DIR, clean, "SKILL.md");
  if (!fs.existsSync(full)) {
    throw new Error(`Local skill not found: ${clean}`);
  }
  return { name: clean, content: fs.readFileSync(full, "utf8") };
}

export function installExternalSkill({ repo }) {
  const cleanRepo = String(repo || "").trim();
  if (!/^[a-zA-Z0-9_.-]+\/[a-zA-Z0-9_.-]+$/.test(cleanRepo)) {
    throw new Error("installExternalSkill requires GitHub slug `owner/repo` (e.g. 'emilkowalski/skills', 'Leonxlnx/taste-skill', 'Vincentwei1021/video-shotcraft').");
  }
  fs.mkdirSync(CACHE_DIR, { recursive: true });
  const dest = path.join(CACHE_DIR, cleanRepo.replace("/", "__"));
  if (fs.existsSync(dest)) {
    execFileSync("git", ["-C", dest, "pull", "--ff-only"], { encoding: "utf8", shell: false, timeout: 60000 });
    return { status: "updated", repo: cleanRepo, localPath: dest };
  }
  execFileSync("git", ["clone", "--depth", "1", `https://github.com/${cleanRepo}.git`, dest], {
    encoding: "utf8",
    shell: false,
    timeout: 60000,
  });
  return { status: "cloned", repo: cleanRepo, localPath: dest };
}

export function listCachedSkills() {
  if (!fs.existsSync(CACHE_DIR)) return { cached: [] };
  const cached = fs
    .readdirSync(CACHE_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => ({ id: d.name, path: path.join(".skills-cache", d.name) }));
  return { cached };
}
