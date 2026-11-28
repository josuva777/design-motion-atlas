"use client";

import React from "react";
import { SmoothScrollProvider } from "../../blocks/smooth-scroll/SmoothScrollProvider";
import { InteractiveShaderHeroCanvas } from "../../blocks/shaders/InteractiveShaderHeroCanvas";
import { ScrollPinnedHeroStage } from "../../blocks/hero-stage/ScrollPinnedHeroStage";
import { MagneticSpringDock } from "../../blocks/navigation/MagneticSpringDock";

export function SpatialFlagshipSample() {
  return (
    <SmoothScrollProvider>
      <div
        data-archetype="03-spatial-webgl-flagship"
        className="min-h-screen bg-surface-canvas text-ink-primary selection:bg-accent-primary selection:text-surface-canvas"
      >
        {/* Act I: Realtime WebGL2 FBM Specular Hero */}
        <InteractiveShaderHeroCanvas
          badgeText="HORIZON ENGINE · RELEASE 06"
          title="Interfaces sculpted from light and physics."
          subtitle="A spatial web architecture combining real-time WebGL2 lighting, scroll-choreographed reveals, and tactile 60fps micro-interactions."
          ctaLabel="Launch Interactive Stage"
          secondaryLabel="Scroll to explore"
        />

        {/* Act II: Pinned Clip-Path Narrative Stage */}
        <ScrollPinnedHeroStage
          eyebrow="SPATIAL CHOREOGRAPHY"
          headline="Every pixel responds to velocity."
          subheadline="Hardware-accelerated clip-path reveals synced directly to Lenis momentum, framed by rim-lit glass telemetry."
          mediaUrl="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1800&q=85"
          mediaAlt="Abstract sculptural dark architectural light surface"
          metrics={[
            { label: "Frame Budget", value: "16.6ms" },
            { label: "GPU Layers", value: "Compositor" },
            { label: "Shader Pass", value: "WebGL2 FBM" },
            { label: "Motion Safety", value: "Reduced-Aware" },
          ]}
        />

        {/* Act III: Asymmetric 7/5 Editorial Architecture Breakdown */}
        <section className="atmosphere-glow relative px-6 py-24 md:px-14 md:py-36">
          <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent-primary">
                Surface & Lighting System
              </span>
              <h2 className="editorial-display text-4xl sm:text-6xl font-semibold text-ink-primary">
                Depth without visual clutter.
              </h2>
              <p className="max-w-[52ch] font-sans text-lg leading-relaxed text-ink-secondary">
                Instead of flat hairline wireframes or heavy drop shadows,
                surfaces separate through calibrated OKLCH luminance steps,
                1px top rim highlights, and subtle procedural film grain.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="surface-rim rounded-2xl border border-border-hairline bg-surface-elevated p-6">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                  Optical Hierarchy
                </span>
                <h3 className="mt-2 font-display text-2xl font-semibold text-ink-primary">
                  Display-to-Meta Contrast
                </h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-ink-secondary">
                  Oversized Clash Display headlines paired with General Sans
                  body copy and tabular Fragment Mono telemetry.
                </p>
              </div>

              <div className="surface-rim rounded-2xl border border-border-hairline bg-surface-elevated p-6">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                  Compositor Discipline
                </span>
                <h3 className="mt-2 font-display text-2xl font-semibold text-ink-primary">
                  Zero Main-Thread Layout Thrash
                </h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-ink-secondary">
                  Strict transform, opacity, and clip-path choreography wrapped
                  in automatic GSAP matchMedia cleanup.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Floating Pointer-Attracted Dock */}
        <div className="pb-16 flex justify-center">
          <MagneticSpringDock
            items={[
              { id: "stage", label: "Stage", href: "#stage" },
              { id: "optics", label: "Optics", href: "#optics" },
              { id: "motion", label: "Motion", href: "#motion" },
              { id: "specs", label: "Specs", href: "#specs" },
            ]}
          />
        </div>
      </div>
    </SmoothScrollProvider>
  );
}
