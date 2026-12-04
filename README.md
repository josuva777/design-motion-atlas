<div align="center">

# Design Motion Atlas

**The open, executable design system for AI-native interfaces.**

Build flagship web, tactile mobile, scroll-as-video cinema, and agentic products without the generic purple-gradient, glass-card, or wireframe outcomes.

[![CI](https://github.com/josuva777/design-motion-atlas/actions/workflows/atlas-ci.yml/badge.svg)](https://github.com/josuva777/design-motion-atlas/actions/workflows/atlas-ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D20-brightgreen.svg)](https://nodejs.org/)
[![MCP](https://img.shields.io/badge/MCP-3_tool_Code_Mode-black.svg)](#mcp-tools)

[Live demo](https://josuva777.github.io/design-motion-atlas/) · [Quick start](#quick-start) · [MCP tools](#mcp-tools) · [Documentation](#documentation) · [Contributing](#contributing)

</div>

---

## The problem

AI coding agents can generate interfaces quickly, but they repeatedly converge on the same typography, cards, gradients, spacing, and motion patterns. Design Motion Atlas gives agents a stronger operating system:

| Layer | What Atlas provides |
| --- | --- |
| Art direction | 12 DTCG archetypes with explicit layout, typography, surface, and motion contracts |
| Implementation | 22 typed React/TypeScript blocks for web, mobile, cinema, WebGL, and agentic UI |
| Quality | 15 anti-slop rules plus archetype/token/registry drift verification |
| Agent access | 3 lightweight MCP tools backed by an executable SDK |
| Runtime proof | Browser, accessibility, overflow, font, image, console, and media verification |

```mermaid
flowchart LR
    Agent[AI coding agent] --> MCP[Atlas MCP]
    MCP --> Archetypes[12 design archetypes]
    MCP --> Blocks[Typed motion blocks]
    MCP --> Docs[Live ecosystem documentation]
    MCP --> QA[Audit and Visual QA]
    Archetypes --> Product[Distinctive implementation]
    Blocks --> Product
    QA --> Product
```

## Live demo

Try the [live interactive showcase](https://josuva777.github.io/design-motion-atlas/), or run it locally:

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:4173/demo](http://127.0.0.1:4173/demo).

The demo includes:

- A realtime WebGL2 FBM hero
- Scroll-locked cinema choreography
- An interactive tactile commerce flow
- Mobile tab and cart interactions
- Federated MCP ecosystem browsing

## Quick start

### 1. Clone the repository

```bash
git clone https://github.com/josuva777/design-motion-atlas.git
cd design-motion-atlas
npm install
```

### 2. Choose the active archetype

```text
archetypes/
├── 01-b2b-fintech-precision
├── 02-art-editorial-atelier
├── 03-spatial-webgl-flagship
├── 04-tactile-consumer-app
├── 05-luxury-commerce-editorial
├── 06-agentic-command-workspace
├── 07-kinetic-brutalist-experimental
├── 08-interactive-gaming-esports
├── 09-architecture-industrial-minimal
├── 10-creator-media-scrollytelling
├── 11-kinetic-lyric-reel-studio
└── 12-autonomous-multi-agent-canvas
```

Each archetype includes `DESIGN.md`, `ui-spec.yaml`, and DTCG `tokens.dtcg.json`.

### 3. Bootstrap a project

```bash
npm run init:project -- \
  --primary 03-spatial-webgl-flagship \
  --secondary 10-creator-media-scrollytelling
```

### 4. Run the quality gates

```bash
npm run typecheck
npm run audit:all
npm test
```

## MCP tools

Add `.mcp.json` to an MCP-compatible coding agent or run the server directly:

```bash
npm run mcp
# or, after a package install:
atlas-mcp
```

| Tool | Purpose |
| --- | --- |
| `discover_sdk` | Search the ecosystem catalog and list executable SDK actions |
| `run_sdk` | Dispatch archetype, registry, Context7, media, frame, skill, and Visual QA actions |
| `audit_and_verify` | Scan source and optionally verify a live URL in desktop and mobile viewports |

## Repository map

```text
design-motion-atlas/
├── .github/                 # CI and GitHub community configuration
├── .well-known/agent-skills # Portable agent skill routers
├── archetypes/              # 12 domain design contracts
├── blocks/                  # Typed React motion and interface blocks
├── docs/                    # Architecture and product documentation
├── examples/                # Runnable standalone showcase
├── mcp-server/              # 3-tool JSON-RPC MCP server
├── motion-specs/            # Detailed motion behavior specifications
├── samples/                 # Full-surface reference implementations
├── scripts/                 # Audits, project bootstrap, media, frame, and demo tools
├── sdk/                     # Executable Code-Mode SDK
├── src/styles/              # Tailwind v4 and OKLCH design foundation
├── tests/                   # Unit, contract, MCP, and end-to-end verification
└── registry.json            # shadcn-compatible block registry
```

## Core workflows

### Visual QA

```bash
npx playwright install chromium
npm run mcp
```

The Visual QA SDK checks:

- Desktop and mobile renderability
- Horizontal overflow
- Broken images
- Loaded fonts
- Console and page errors
- Failed network requests
- Accessible control names
- Minimum tap-target dimensions
- Fixed/sticky layout overlap

### Frame-locked video

```bash
npm run video:frames -- \
  --input assets/hero.mp4 \
  --out public/frames \
  --fps 24 \
  --width 1280
```

### Scanner formats

```bash
npm run audit:slop
npm run audit:changed
node scripts/detect-slop.mjs --json
node scripts/detect-slop.mjs --sarif
```

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Quick start](docs/QUICKSTART.md)
- [Contributing](CONTRIBUTING.md)
- [Security](SECURITY.md)
- [Roadmap](ROADMAP.md)
- [Code of conduct](CODE_OF_CONDUCT.md)

## Contributing

Contributions are welcome. Before opening a pull request:

1. Read [CONTRIBUTING.md](CONTRIBUTING.md).
2. Keep changes focused and accessible.
3. Run `npm run typecheck && npm run audit:all && npm test`.
4. Add focused regressions for behavior changes.

## Star the project

If Design Motion Atlas improves your AI-assisted craft workflow, please give it a star. It helps the project reach more designers and engineers.

## License

MIT — see [LICENSE](LICENSE).
