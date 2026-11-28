#!/usr/bin/env node
/**
 * Design Motion Atlas v8.0 — Production 3-Tool Code-Mode MCP Server (stdio JSON-RPC 2.0)
 *
 * Follows the Code-Mode pattern: instead of flooding agent context with 30+ MCP schemas,
 * exposes exactly 3 ultra-lightweight meta-tools (<1,000 tokens total):
 *   1. discover_sdk      — search all 28 verified ecosystems + 18 executable SDK actions
 *   2. run_sdk           — execute any real sdk/*.mjs module (Context7, registries, skills, media, frames, archetypes, visualQa)
 *   3. audit_and_verify  — run 15-rule anti-slop scan + optional live Playwright visual QA gate
 */

import readline from "node:readline";
import { dispatchSdkCall, searchEcosystemCatalog, archetypes } from "../sdk/index.mjs";
import { scanContent } from "../scripts/detect-slop.mjs";

const SERVER_INFO = {
  name: "design-motion-atlas-codemode",
  version: "8.0.0",
};

const TOOLS = [
  {
    name: "discover_sdk",
    description:
      "Search the 28-entry verified ecosystem catalog (Context7, emilkowalski/skills, taste-skill, 21st.dev, shadcn, React Bits, Magic UI, Aceternity, rea-video, capsule-cinema, video-shotcraft, fal, Chrome DevTools) and list all executable Code-Mode SDK actions.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Optional filter keyword (e.g. 'context7', 'video', 'mobile', 'motion', 'taste'). Omit to list all.",
        },
      },
    },
  },
  {
    name: "run_sdk",
    description:
      "Execute any real Code-Mode SDK action in sdk/ (e.g. 'context7.searchLibrary', 'context7.fetchLibraryDocs', 'skills.readLocalSkill', 'skills.installExternalSkill', 'registries.getLocalBlock', 'registries.fetchShadcnRegistryItem', 'archetypes.getArchetypeContract', 'media.checkEnvironment', 'media.generateMedia', 'frames.sliceVideoToFrames', 'visualQa.verifyRenderedUrl').",
    inputSchema: {
      type: "object",
      properties: {
        action: { type: "string", description: "SDK action name from discover_sdk" },
        params: { type: "object", description: "JSON arguments object for the SDK action" },
      },
      required: ["action"],
    },
  },
  {
    name: "audit_and_verify",
    description:
      "Run the 15-rule Anti-Slop code scanner on a TSX/CSS snippet and optionally run headless Playwright Visual QA (fonts, broken images, overflow, console errors, screenshots) against a live local URL.",
    inputSchema: {
      type: "object",
      properties: {
        code: { type: "string", description: "Optional TSX/CSS source code to scan" },
        filename: { type: "string", description: "Virtual filename (default: Component.tsx)" },
        url: { type: "string", description: "Optional live http://localhost:... URL for real Playwright Visual QA" },
        expectedFonts: {
          type: "array",
          items: { type: "string" },
          description: "Optional font families that must be loaded (e.g. ['Clash Display', 'General Sans'])",
        },
      },
    },
  },
];

async function handleToolCall(name, args = {}) {
  if (name === "discover_sdk") {
    const result = searchEcosystemCatalog({ query: args.query || "" });
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  }

  if (name === "run_sdk") {
    const output = await dispatchSdkCall(args.action, args.params || {});
    return { content: [{ type: "text", text: JSON.stringify(output, null, 2) }] };
  }

  if (name === "audit_and_verify") {
    const report = { staticAudit: null, visualQa: null };
    if (args.code) {
      const hits = scanContent(String(args.code), String(args.filename || "Component.tsx"));
      report.staticAudit = { passed: hits.length === 0, violationCount: hits.length, violations: hits };
    }
    if (args.url) {
      report.visualQa = await dispatchSdkCall("visualQa.verifyRenderedUrl", {
        url: args.url,
        expectedFonts: Array.isArray(args.expectedFonts) ? args.expectedFonts : [],
      });
    }
    return { content: [{ type: "text", text: JSON.stringify(report, null, 2) }] };
  }

  throw new Error(`Unknown MCP tool: ${name}`);
}

function sendResponse(id, result) {
  process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id, result }) + "\n");
}

function sendError(id, code, message) {
  process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id, error: { code, message } }) + "\n");
}

async function processLine(line) {
  const trimmed = line.trim();
  if (!trimmed) return;
  let req;
  try {
    req = JSON.parse(trimmed);
  } catch {
    return;
  }

  const { id, method, params } = req;
  if (method === "notifications/initialized") return;

  try {
    if (method === "initialize") {
      sendResponse(id, {
        protocolVersion: "2024-11-05",
        capabilities: { tools: {}, resources: {} },
        serverInfo: SERVER_INFO,
      });
    } else if (method === "tools/list") {
      sendResponse(id, { tools: TOOLS });
    } else if (method === "tools/call") {
      const result = await handleToolCall(params?.name, params?.arguments || {});
      sendResponse(id, result);
    } else if (method === "resources/list") {
      sendResponse(id, {
        resources: [
          { uri: "atlas://ecosystem-catalog", name: "28-Entry Ecosystem Catalog", mimeType: "application/json" },
          { uri: "atlas://globals-css", name: "Atlas v8.0 globals.css", mimeType: "text/css" },
        ],
      });
    } else if (method === "resources/read") {
      const uri = params?.uri;
      if (uri === "atlas://ecosystem-catalog") {
        sendResponse(id, {
          contents: [{ uri, mimeType: "application/json", text: JSON.stringify(searchEcosystemCatalog(), null, 2) }],
        });
      } else if (uri === "atlas://globals-css") {
        sendResponse(id, {
          contents: [{ uri, mimeType: "text/css", text: archetypes.getGlobalsCss().css }],
        });
      } else {
        sendError(id, -32602, `Unknown resource URI: ${uri}`);
      }
    } else if (id !== undefined) {
      sendError(id, -32601, `Method not found: ${method}`);
    }
  } catch (err) {
    if (id !== undefined) {
      sendError(id, -32000, err instanceof Error ? err.message : String(err));
    }
  }
}

const rl = readline.createInterface({ input: process.stdin, terminal: false });
let queue = Promise.resolve();
rl.on("line", (line) => {
  queue = queue.then(() => processLine(line));
});
