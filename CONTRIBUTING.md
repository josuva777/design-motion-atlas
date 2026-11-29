# Contributing

Thank you for improving Design Motion Atlas.

## Development setup

Requirements:

- Node.js 20 or newer
- Git
- Optional: FFmpeg/FFprobe
- Optional: Playwright Chromium

```bash
npm install
npm run dev
npm run typecheck
npm run audit:all
npm test
```

## Pull requests

- Keep each pull request focused on one behavior or subsystem.
- Preserve the existing module and naming patterns.
- Do not add placeholder, generated fake, or silent-fallback behavior.
- Add a regression test for fixed behavior.
- Run the full verification suite before submitting.
- Update the README or relevant documentation for user-facing changes.

## Adding an archetype

1. Create `archetypes/<number>-<slug>/`.
2. Add `DESIGN.md`, `ui-spec.yaml`, and `tokens.dtcg.json`.
3. Add matching selectors to `src/styles/globals.css`.
4. Reference at least one existing block in `ui-spec.yaml`.
5. Run `npm run audit:spec`.

## Adding a block

1. Implement the block in `blocks/<domain>/<BlockName>.tsx`.
2. Add a registry entry in `registry.json`.
3. Use semantic design tokens instead of hardcoded component colors.
4. Respect reduced-motion preferences and clean up GSAP/ScrollTrigger resources.
5. Run `npm run typecheck`, `npm run audit:all`, and `npm test`.
