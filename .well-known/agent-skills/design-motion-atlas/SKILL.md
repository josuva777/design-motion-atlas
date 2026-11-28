---
name: design-motion-atlas
description: Master router & MCP orchestrator for Design Motion Atlas v7.0 — routes UI builds to Awwwards/HorizonX editorial web, scroll-as-video cinema (rea-video, capsule-cinema, video-shotcraft), Zomato/Apple-grade mobile apps, and federated UI MCPs.
---

# Design Motion Atlas v7.0 — Master Craft & MCP Router

Connect via MCP (`node mcp-server/index.mjs`) or load only the focused skill matching your surface:

1. **Awwwards / HorizonX / Flagship Editorial Web** → `.well-known/agent-skills/awwwards-editorial-web/SKILL.md` + `samples/awwwards-flagship-launch/SpatialFlagshipSample.tsx`
2. **Scroll-as-Video Websites & Cinema Pipelines** → `.well-known/agent-skills/scroll-video-cinema/SKILL.md` + `blocks/scroll-video/ScrollVideoScrubber.tsx` + `scripts/video-to-frames.mjs` + `scripts/media-bridge.mjs`
3. **Zomato / Swiggy / Apple-Grade Mobile App UI** → `.well-known/agent-skills/tactile-mobile-app-ui/SKILL.md` + `samples/zomato-quick-commerce/ZomatoFoodFlowSample.tsx` + `blocks/in-app-transitions/SharedCardMorphTransition.tsx`
4. **Federated Ecosystem (21st.dev, skills.sh, taste-skill, rea-video, capsule-cinema, video-shotcraft)** → Call MCP tool `search_ecosystem_registry` or read `mcp-server/ecosystem-registry.json`.

## Non-Negotiable Visual Craft Floor
- Always import `src/styles/globals.css` (loads real Fontshare + Google Fonts + `.surface-rim` / `.surface-glass` / `.film-grain` depth utilities).
- Never ship a flat wireframe. Every build needs scale contrast, lighting depth, rich media/shaders, and tactile spring feedback.
- Run `npm run audit:all` (or MCP `audit_ui_code`) after every edit.
