"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ScrollPinnedHeroStageProps {
  eyebrow: string;
  headline: string;
  subheadline: string;
  mediaUrl: string;
  mediaAlt: string;
  metrics?: { label: string; value: string }[];
}

export function ScrollPinnedHeroStage({
  eyebrow,
  headline,
  subheadline,
  mediaUrl,
  mediaAlt,
  metrics = [],
}: ScrollPinnedHeroStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stageRef.current,
            start: "top top",
            end: "+=140%",
            pin: true,
            scrub: 0.65,
          },
        });

        tl.fromTo(
          ".hero-media-frame",
          {
            clipPath: "inset(16% 12% 16% 12% round 16px)",
            scale: 0.92,
          },
          {
            clipPath: "inset(0% 0% 0% 0% round 0px)",
            scale: 1,
            ease: "power2.inOut",
          },
          0
        )
          .fromTo(
            ".hero-copy-layer",
            { yPercent: 0, opacity: 1 },
            { yPercent: -18, opacity: 0.18, ease: "power2.out" },
            0
          )
          .fromTo(
            ".hero-scroll-progress",
            { scaleY: 0 },
            { scaleY: 1, ease: "none" },
            0
          )
          .fromTo(
            ".hero-telemetry-card",
            { yPercent: 90, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              stagger: 0.08,
              ease: "expo.out",
            },
            0.28
          );
      });
    },
    { scope: stageRef }
  );

  return (
    <section
      ref={stageRef}
      className="relative min-h-[100dvh] w-full overflow-hidden bg-surface-canvas text-ink-primary flex flex-col justify-between p-6 md:p-14 border-b border-border-hairline"
    >
      <div className="hero-copy-layer relative z-20 max-w-5xl pt-6 will-change-transform">
        <span className="surface-glass inline-flex items-center gap-2 rounded-full border border-border-hairline px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-secondary mb-5">
          <span className="h-1.5 w-1.5 rounded-full bg-accent-primary" />
          {eyebrow}
        </span>
        <h2 className="editorial-display text-4xl sm:text-6xl lg:text-[5.5rem] font-semibold text-ink-primary">
          {headline}
        </h2>
        <p className="font-sans text-base sm:text-lg text-ink-secondary mt-5 max-w-[56ch] leading-relaxed">
          {subheadline}
        </p>
      </div>

      {/* Pinned Media Stage with Calibrated Scrim & Subtle Film Grain */}
      <div className="hero-media-frame absolute inset-0 z-10 overflow-hidden will-change-transform">
        <img
          src={mediaUrl}
          alt={mediaAlt}
          className="h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-surface-canvas via-scrim-dark/60 to-surface-canvas/40"
        />
        <div aria-hidden="true" className="film-grain absolute inset-0" />
      </div>

      {/* Scrubbed Hairline Scroll Depth Indicator */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute right-8 top-1/2 -translate-y-1/2 z-20 h-32 w-[2px] bg-border-hairline/60 overflow-hidden"
      >
        <div className="hero-scroll-progress h-full w-full origin-top bg-accent-primary will-change-transform" />
      </div>

      {metrics.length > 0 && (
        <div className="relative z-20 grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6">
          {metrics.map((m, idx) => (
            <div
              key={idx}
              className="hero-telemetry-card surface-glass surface-rim rounded-xl border border-border-hairline p-5 will-change-transform"
            >
              <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                {m.label}
              </span>
              <span className="mt-2 block font-display text-2xl sm:text-3xl font-semibold text-ink-primary tabular-nums">
                {m.value}
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
