# Quick start

## Requirements

- Node.js 20+
- Git

## Install

```bash
npm install
npm run dev
```

Open the demo at `http://127.0.0.1:4173/demo`.

## Verify

```bash
npm run typecheck
npm run audit:all
npm test
```

## MCP

The repository provides `.mcp.json` entries for Design Motion Atlas, Context7, and Chrome DevTools.

```bash
npm run mcp
```

Use `discover_sdk` first, then `run_sdk` with an action returned by discovery. Use `audit_and_verify` for static source audits or live browser checks.
