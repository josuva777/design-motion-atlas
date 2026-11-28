# Upgrade Instructions for Antigravity — Design Motion Atlas v8.0 (Code-Mode MCP + Context7)

Open your local clone of `https://github.com/josuva777/design-motion-atlas` in **Antigravity** (or Cursor / Claude Code), place this Google Drive folder alongside it, and paste the prompt below.

## One-Shot Prompt for Antigravity

> Upgrade this repository (`josuva777/design-motion-atlas`) to **v8.0 (Production 3-Tool Code-Mode MCP + Executable SDK + Context7 + Real Visual QA)** using the `Design-Motion-Atlas-v8-CodeMode-MCP` folder:
>
> 1. Apply `design-motion-atlas-v8-upgrade.patch` with `git apply design-motion-atlas-v8-upgrade.patch` (or extract `design-motion-atlas-v8-codemode-mcp.zip` over the repo while keeping `.git/`).
> 2. Run the full real verification suite:
>    - `npm test`
>    - `npm run audit:all`
> 3. Confirm `.mcp.json` connects `design-motion-atlas` (`node mcp-server/index.mjs`), `context7` (`npx -y @upstash/context7-mcp@latest`), and `chrome-devtools`.
> 4. Stage, commit (`feat: v8.0 Code-Mode MCP, executable SDK, Context7, zero-fake media & ffmpeg pipeline, and Visual QA`), and push to `main`.

## Optional Environment Variables (For Real Cloud Video/Image Generation)

`sdk/media.mjs` enforces a strict **Zero-Fake Policy** (it refuses to emit placeholder SVGs). To generate real AI videos/images from Antigravity or Cursor via `run_sdk("media.generateMedia", ...)`:
- `export FAL_KEY="your_fal_key"` (fal.ai — Flux, Kling, etc.)
- `export REPLICATE_API_TOKEN="your_replicate_token"` (Replicate)
- Or for **zero-API-key code-drawn Remotion video**, run `run_sdk("skills.installExternalSkill", { repo: "Vincentwei1021/video-shotcraft" })`.

## Live Visual QA Gate

To enable real headless browser verification (`1440x900` + `360x800` screenshots, loaded web font checks, zero broken images, zero horizontal overflow) via `audit_and_verify`:
```bash
npm i -D playwright && npx playwright install chromium
```
