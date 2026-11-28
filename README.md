# Design Motion Atlas

**Dual-mode UI Craft Repository & 3-Tool Code-Mode MCP** for building Awwwards-grade flagship editorial sites, scroll-as-video cinema experiences, tactile consumer mobile apps, and agentic interfaces across Antigravity, Cursor, Claude Code, Codex, Gemini CLI, Windsurf, and GitHub Copilot.

Design Motion Atlas pairs a strict anti-slop design system (**12 domain archetypes**, **Tailwind v4 OKLCH token lock**, **23 registry blocks**, and a **15-rule static scanner**) with a lightweight **3-tool Code-Mode MCP server** (`discover_sdk`, `run_sdk`, `audit_and_verify`) that keeps agent tool schemas under 1,000 tokens while dispatching live library documentation, component registries, video cinema pipelines, and headless browser Visual QA.

---

## Repository Structure

```text
design-motion-atlas/
├── archetypes/                 # 12 domain design contracts (DESIGN.md, ui-spec.yaml, tokens.dtcg.json)
├── blocks/                     # Production React/TSX motion, WebGL2, scroll-video, mobile & agentic blocks
├── samples/                    # Full-surface reference blueprints (flagship web, mobile commerce, lyric reel)
├── examples/                   # Standalone browser demos (examples/showcase.html)
├── sdk/                        # Executable Code-Mode SDK modules + 28-entry ecosystem-catalog.json
├── mcp-server/                 # Stdio JSON-RPC 2.0 3-tool Code-Mode MCP server (index.mjs)
├── scripts/                    # CLI scanners, spec verifiers, project bootstrapper & media/frame tools
├── tests/                      # End-to-end verification (run-all-tests.mjs) & scanner suite
├── .well-known/agent-skills/   # Focused modular SKILL.md routers for AI coding agents
├── src/styles/globals.css      # Tailwind v4 compiler lock, Fontshare/Google Fonts & depth utilities
├── .mcp.json                   # Pre-wired MCP config (design-motion-atlas, context7, chrome-devtools)
└── registry.json               # shadcn-compatible block registry
```

---

## Quickstart

### 1. Connect `.mcp.json`

The repository ships with [`.mcp.json`](.mcp.json) configured for three complementary MCP servers:

| Server | Command | Purpose |
| :--- | :--- | :--- |
| `design-motion-atlas` | `node mcp-server/index.mjs` | Exposes `discover_sdk`, `run_sdk`, and `audit_and_verify` across all local archetypes, blocks, and SDK actions. |
| `context7` | `npx -y @upstash/context7-mcp@latest` | Live Upstash Context7 documentation lookup for GSAP, Lenis, Tailwind v4, React 19, Three.js, and Remotion. |
| `chrome-devtools` | `npx -y chrome-devtools-mcp@latest` | Live browser inspection, console/FPS telemetry, and `1440x900` + `360x800` visual checks. |

You can also start the Code-Mode MCP server directly:

```bash
npm run mcp
```

### 2. Modular Agent Skills (`.well-known/agent-skills/`)

To avoid loading every archetype into context at once, route tasks through the focused skills:

- **`design-motion-atlas`**: Master router and MCP orchestrator ([`SKILL.md`](.well-known/agent-skills/design-motion-atlas/SKILL.md))
- **`awwwards-editorial-web`**: Display typography, WebGL2 shaders, Lenis + GSAP choreography, and rim-lit surfaces ([`SKILL.md`](.well-known/agent-skills/awwwards-editorial-web/SKILL.md))
- **`tactile-mobile-app-ui`**: Photo-forward consumer flows, odometer cart steppers, spring bottom sheets, and thumb-zone ergonomics ([`SKILL.md`](.well-known/agent-skills/tactile-mobile-app-ui/SKILL.md))
- **`scroll-video-cinema`**: Frame-locked scroll-as-video sites and code-drawn cinema pipelines ([`SKILL.md`](.well-known/agent-skills/scroll-video-cinema/SKILL.md))

### 3. Scroll-as-Video Cinema Pipeline

Build frame-scrubbed Apple/Awwwards-style product stories without relying on fragile `<video currentTime>` seeking:

1. **Reverse-engineer or distil recipes**: Install [`JuneYaooo/rea-video`](https://github.com/JuneYaooo/rea-video) for shot-by-shot breakdowns or [`JuneYaooo/capsule-cinema`](https://github.com/JuneYaooo/capsule-cinema) for reusable video recipes via `run_sdk("skills.installExternalSkill", { repo: "..." })`.
2. **Code-drawn Remotion cinema (zero API key)** or **cloud media generation**:
   - Zero-key Remotion cinema: `run_sdk("skills.installExternalSkill", { repo: "Vincentwei1021/video-shotcraft" })`
   - Cloud AI video/image generation via [`sdk/media.mjs`](sdk/media.mjs) (strict zero-fake policy—refuses placeholder SVGs; configure `FAL_KEY`, `REPLICATE_API_TOKEN`, or `GEMINI_API_KEY`).
3. **Slice video to WebP frames with `ffmpeg`**:
   ```bash
   npm run video:frames -- --input assets/hero.mp4 --out public/frames --fps 24 --width 1280
   ```
4. **Mount the scrubber**: Pass the generated `frames-manifest.json` frame URLs into [`blocks/scroll-video/ScrollVideoScrubber.tsx`](blocks/scroll-video/ScrollVideoScrubber.tsx) inside [`blocks/smooth-scroll/SmoothScrollProvider.tsx`](blocks/smooth-scroll/SmoothScrollProvider.tsx).

### 4. Live Visual QA Gate

[`sdk/visual-qa.mjs`](sdk/visual-qa.mjs) and the `audit_and_verify` MCP tool verify live URLs across `1440x900` (desktop) and `360x800` (mobile) for loaded web fonts (`document.fonts`), broken `<img>` tags, horizontal overflow, console/page errors, and PNG screenshots.

To enable headless Playwright verification locally:

```bash
npm i -D playwright && npx playwright install chromium
```

---

## Verification & CLI Commands

Run the full verification suite and static/spec audits after any change:

```bash
# Full end-to-end suite (15 anti-slop rules, 12 archetypes, 23 registry items, MCP stdio JSON-RPC, zero-fake media, ffmpeg WebP test)
npm test

# Static 15-rule P0/P1/P2 anti-slop scanner + archetype/token/registry sync verifier
npm run audit:all
```

Additional helper scripts in [`package.json`](package.json):

```bash
npm run audit:slop      # Run 15-rule anti-slop scanner only
npm run audit:spec      # Verify archetypes, tokens.dtcg.json, globals.css & registry.json sync
npm run test:scanner    # Run scanner unit regression tests
npm run init:project    # Bootstrap a project recipe from a primary + secondary archetype
npm run install:hooks   # Install Git pre-commit anti-slop hook
```
