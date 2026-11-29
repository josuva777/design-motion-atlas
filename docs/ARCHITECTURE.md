# Architecture

## Data flow

An MCP-compatible agent calls `discover_sdk` to find a capability, `run_sdk` to dispatch it, or `audit_and_verify` to scan and test the result.

The MCP server stays intentionally small. It imports the SDK dispatcher and static scanner, then exposes only 3 JSON-RPC tools. Detailed operations remain in `sdk/`.

## Contracts

- Archetypes define a domain, typography, colors, surfaces, motion, and required blocks.
- DTCG token files describe archetype color and type values.
- `registry.json` describes installable shadcn-compatible blocks.
- The spec verifier checks missing files and broken block references.
- The anti-slop scanner catches deterministic implementation tells.
- The TypeScript build validates block and sample source.

## SDK modules

- `archetypes.mjs`: contract loading
- `context7.mjs`: live library documentation
- `registries.mjs`: registry discovery and installation
- `skills.mjs`: local and external skill access
- `media.mjs`: real provider media generation
- `frames.mjs`: FFmpeg frame extraction
- `visual-qa.mjs`: browser verification
