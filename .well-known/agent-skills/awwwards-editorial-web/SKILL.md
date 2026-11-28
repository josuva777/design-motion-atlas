---
name: awwwards-editorial-web
description: Build Awwwards, HorizonX, and Site-of-the-Day grade flagship websites with dramatic editorial typography, WebGL2 shaders, Lenis + GSAP scroll choreography, rim-lit dark surfaces, and zero generic AI slop.
---

# Awwwards & HorizonX Editorial Web Craft Skill

Use this skill for flagship product launches, creative studios, spatial AI sites, luxury editorial commerce, and scrollytelling landing pages.

## 1. Visual Craft Formula (Why Awwwards Sites Feel Alive)
1. **Extreme Typographic Scale Contrast**: Pair massive display headlines (`clamp(3.25rem, 8.5vw, 8.25rem)`, `editorial-display`, tight `-0.04em` tracking, `0.90–0.94` line-height) with crisp `11px–12px` mono metadata and generous `18px` body copy capped at `54ch`. Never use flat, medium-sized headings everywhere.
2. **Atmosphere & Lighting Depth (No Flat Wireframes)**:
   - Layer surfaces cleanly: `bg-surface-canvas` base → `.atmosphere-glow` or `InteractiveShaderHeroCanvas` → `.film-grain` subtle texture → `.surface-rim` cards (`1px` top inner specular highlight + soft elevation) → `.surface-glass` floating HUD pills/navbars.
   - Use generous negative space (`32%–45%` open canvas) so the focal visual commands attention.
3. **Asymmetric Editorial Rhythm**: Break away from symmetric 3-column icon grids. Alternate full-bleed `100dvh` pinned stages (`ScrollPinnedHeroStage`) with asymmetric `7/5` or `8/4` editorial splits, oversized pull-metrics, and floating docks (`MagneticSpringDock`).
4. **Choreographed Scroll & 60fps Motion**:
   - Wrap the page in `blocks/smooth-scroll/SmoothScrollProvider.tsx` (`Lenis` synced to `GSAP ScrollTrigger`).
   - Always use `@gsap/react` `useGSAP()` + `gsap.matchMedia()` for `prefers-reduced-motion` safety.
   - Animate ONLY `transform`, `opacity`, and `clipPath` using `expo.out` (`cubic-bezier(0.16, 1, 0.3, 1)`).

## 2. Gold-Standard Starting Blueprint
Copy the structural and visual density of `samples/awwwards-flagship-launch/SpatialFlagshipSample.tsx` and compose from:
- `blocks/shaders/InteractiveShaderHeroCanvas.tsx` (Domain-warped FBM liquid lighting shader hero)
- `blocks/hero-stage/ScrollPinnedHeroStage.tsx` (Pinned clip-path reveal + scrubbed scroll hairline + rim-lit telemetry)
- `blocks/text-reveal/EditorialCurtainTitle.tsx` (Masked line-by-line curtain reveal)
- `blocks/navigation/MagneticSpringDock.tsx` (Pointer-attracted floating dock)

## 3. Anti-Wireframe Self-Critique Gate (Run Before Finishing)
- Does the hero look unmistakably art-directed in the first 2 seconds, or does it look like a dark box with plain text?
- Are real display fonts (`Clash Display`, `Zodiak`, `Sentient`, `Panchang`) loaded via `src/styles/globals.css`?
- Is there clear depth separation between background, media scrim, rim-lit cards, and floating glass controls?
- Does every interactive element have a crisp hover/active micro-response without `transition-all`?
- Run `npm run audit:all` and confirm zero P0/P1 violations.
