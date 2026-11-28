---
name: tactile-mobile-app-ui
description: Build Zomato, Swiggy, Airbnb, and Apple-grade mobile app interfaces with spring physics, swipeable bottom sheets, odometer steppers, appetizing photo-forward cards, and thumb-zone ergonomics.
---

# Tactile Mobile App UI & Micro-Interactions Skill

Use this skill for consumer mobile apps, food/quick-commerce flows, fintech mobile wallets, travel booking, and interactive phone prototypes.

## 1. Visual Craft Formula (No Brutalist Wireframes in Consumer Apps)
1. **Photo-Forward & Scannable Hierarchy**:
   - Lead cards with full-bleed high-contrast imagery (`aspect-[16/10]` or `aspect-square`), subtle bottom gradient scrims for overlaid badges, crisp `rounded-2xl` or `rounded-3xl` geometry (`16px–24px`), and clean `shadow-card` elevation—never sharp `0px` hairline boxes stuffed with all-caps monospace labels.
   - Reserve `font-mono` strictly for prices, ETAs, ratings, and tabular counts (`tabular-nums`). Keep dish names, titles, and buttons in warm, legible `font-display` (`Cabinet Grotesk`) and `font-sans` (`Switzer`).
2. **Thumb-Zone Ergonomics & Touch Targets**:
   - Every tappable control must be at least `44x44px` with `active:scale-95` tactile press compression.
   - Anchor primary actions (cart dock, checkout CTA, bottom sheets, tab bars) in the bottom 30% thumb zone.
3. **Spring Physics & Stateful Continuity**:
   - Never pop modals in abruptly or show raw `"Loading..."` text.
   - Use `blocks/in-app-commerce/TactileCartCounterPill.tsx` (`ADD +` morphing into an elastic odometer stepper + floating checkout dock).
   - Use `blocks/in-app-sheets/SpringBottomSheetModal.tsx` (1:1 pointer-capture drag-to-dismiss with velocity snap-back).
   - Use `blocks/in-app-feedback/DynamicStatusIslandToast.tsx` (live status pill with pulsing indicator).
   - Use `blocks/in-app-loaders/ChoreographedSkeletonLoader.tsx` for async states.

## 2. Gold-Standard Starting Blueprint
Match the finish, spacing, and visual hierarchy of `samples/zomato-quick-commerce/ZomatoFoodFlowSample.tsx` using `data-archetype="04-tactile-consumer-app"`.

## 3. Mobile Polish Self-Critique Gate
- Would a real user mistake this for a shipped iOS/Android consumer app rather than a developer wireframe?
- Are imagery, dietary/rating badges, prices, and primary CTAs instantly scannable at `360x800`?
- Do steppers, sheets, and floating cart bars animate smoothly at 60fps via `transform` and `opacity` only?
- Run `npm run audit:all` and verify zero P0/P1 violations.
