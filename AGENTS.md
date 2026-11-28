# AGENTS.md — Universal Visual Craft, Motion & Anti-Slop Contract (v6.0)

## 1. Pre-Flight Protocol & Focused Skill Routing (Mandatory First Step)
Do NOT drown context by reading all 12 archetypes at once. Route cleanly:
1. **Pick the Focused Skill First**:
   - Flagship / Awwwards / HorizonX / Editorial Web → `.well-known/agent-skills/awwwards-editorial-web/SKILL.md` + `samples/awwwards-flagship-launch/SpatialFlagshipSample.tsx`
   - Consumer Mobile App / Zomato / Airbnb / Tactile Flows → `.well-known/agent-skills/tactile-mobile-app-ui/SKILL.md` + `samples/zomato-quick-commerce/ZomatoFoodFlowSample.tsx`
   - Reels & Lyric Videos → `archetypes/11-kinetic-lyric-reel-studio/DESIGN.md` + `samples/lyric-reel-studio/ViralLyricReelSample.tsx`
   - Agentic Command & A2UI Surfaces → `archetypes/12-autonomous-multi-agent-canvas/DESIGN.md` + `blocks/agentic-ui/`
2. **Read Only the Active Archetype Contract**: Read your chosen archetype's `DESIGN.md` + `ui-spec.yaml` and ensure `src/styles/globals.css` is imported (which loads real Fontshare + Google Fonts and defines depth/lighting tokens).
3. **Never Clone a Single Site 1:1**: Blend 4 Atomic Layers across references: Spatial Grid & Asymmetry, Typography & Modular Scale, Motion Choreography, and Interactive Primitives/Shaders.

## 2. Visual Craft & Anti-Wireframe Contract (What Makes UI Extraordinary)
Passing the anti-slop scanner is the *floor*, never the ceiling. Every UI you build must deliver genuine art direction and tactile polish:
- **Real Typography Scale Contrast**: Pair dramatic display headlines (`editorial-display`, `clamp(3.25rem, 8.5vw, 8.25rem)` on flagship web) with crisp body copy and tiny `tabular-nums` metadata. Never default to uniform medium headings or overuse `font-mono uppercase` in consumer mobile apps.
- **Layered Depth, Lighting & Surface Separation**: Never ship flat hairline-bordered wireframe boxes. Combine `bg-surface-canvas`, `.atmosphere-glow`, `.film-grain`, `.surface-rim` (`1px` inset top specular rim light + `shadow-card`), and `.surface-glass` (calibrated translucent blur + rim highlight) to create believable elevation and light.
- **Media & Scrim Discipline**: Pair high-impact photography, 3D renders, or WebGL2 shaders (`InteractiveShaderHeroCanvas`) with calibrated scrims (`bg-scrim-dark` / gradient masks) so overlaid text always has crisp contrast.
- **Tactile Feedback on Every Control**: Every clickable card, pill, and button must respond with `active:scale-95`, crisp focus rings, or spring physics—never dead static clicks.

## 3. Strictly Banned AI Slop Defaults (Enforced by `scripts/detect-slop.mjs`)
- **P0 Bans**:
  - NEVER use `Inter`, `Roboto`, `Arial`, `Open Sans`, or `Montserrat`.
  - NEVER use default Tailwind `indigo`, `violet`, `purple`, or `fuchsia` utilities (`50`–`950`) or gradient-clipped text (`bg-clip-text` + `text-transparent`).
  - NEVER hardcode raw hex colors (`#RRGGBB`, `bg-[#...]`, or inline hex styles) inside `.tsx` or `.jsx` components. Consume ONLY semantic tokens from `src/styles/globals.css`.
  - NEVER build a centered hero stacked directly over a symmetric 3-column icon-card row.
- **P1 Bans**:
  - NEVER use cream + terracotta (`#F5F2EB` + `#D97757`) or near-black + neon-acid-green palettes.
  - NEVER add decorative `01 / 02 / 03` card numbering, 3-part middle-dot eyebrows (`A · B · C`), fake macOS red/yellow/green window dots, or raw `rounded-2xl shadow-lg backdrop-blur` combos (use the calibrated `.surface-glass` and `.surface-rim` utilities from `globals.css` instead).
  - NEVER use `transition-all`, raw `"Loading..."` text, or Lorem Ipsum.

## 4. Motion, 3D, In-App Consumer Physics & Agentic UI Rules
- **Lenis + GSAP Sync**: Wrap scrolling views in `blocks/smooth-scroll/SmoothScrollProvider.tsx` (`Lenis` synced to `GSAP ScrollTrigger`). Always use `@gsap/react` `useGSAP()` with `gsap.matchMedia()` for cleanup and `prefers-reduced-motion: reduce` safety. Never use raw `useEffect` for GSAP tweens.
- **60fps Compositor Discipline**: Animate ONLY `transform` (`x`, `y`, `xPercent`, `yPercent`, `scale`, `rotate`), `opacity`, and `clipPath`.
- **In-App Consumer Physics**: Use `SpringBottomSheetModal.tsx`, `TactileCartCounterPill.tsx`, `ChoreographedSkeletonLoader.tsx`, and `DynamicStatusIslandToast.tsx`.
- **Integrated AI Agents**: Use `blocks/agentic-ui/LiquidCommandBar.tsx` (`Cmd+K`) and `A2UISurfaceRenderer.tsx` rather than bolting on a generic corner chat bubble.

## 5. Closed-Loop Verification Gate (Definition of Done)
1. Run `npm run audit:all` (`node scripts/detect-slop.mjs && node scripts/verify-spec.mjs`) after every UI edit. Fix every reported violation before finishing.
2. Inspect the rendered build across `360x800` (mobile) and `1440x900` (desktop), confirm zero console errors, and verify it passes the **Anti-Wireframe Test** (real fonts loaded, visible depth/lighting, intentional visual hierarchy).
