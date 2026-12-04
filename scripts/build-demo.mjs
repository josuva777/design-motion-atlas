#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "dist");
fs.mkdirSync(output, { recursive: true });
fs.copyFileSync(
  path.join(root, "examples", "showcase.html"),
  path.join(output, "index.html")
);
fs.copyFileSync(
  path.join(root, "docs", "assets", "atlas-mark.svg"),
  path.join(output, "atlas-mark.svg")
);
console.log(`Static demo built at ${output}`);
