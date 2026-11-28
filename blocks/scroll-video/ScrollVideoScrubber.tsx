"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export interface StoryBeat {
  startProgress: number;
  endProgress: number;
  eyebrow: string;
  headline: string;
  caption: string;
}

interface ScrollVideoScrubberProps {
  /** Array of pre-sliced WebP/AVIF frame URLs generated via scripts/video-to-frames.mjs */
  frameUrls?: string[];
  /** Total virtual frames when rendering procedural cinema fallback (no external video needed) */
  proceduralFrameCount?: number;
  beats: StoryBeat[];
  scrollDistance?: string;
}

export function ScrollVideoScrubber({
  frameUrls = [],
  proceduralFrameCount = 120,
  beats,
  scrollDistance = "+=320%",
}: ScrollVideoScrubberProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameStateRef = useRef({ frame: 0, progress: 0 });
  const [activeBeatIndex, setActiveBeatIndex] = useState(0);
  const [progressPct, setProgressPct] = useState(0);

  const totalFrames =
    frameUrls.length > 0 ? frameUrls.length : proceduralFrameCount;

  useEffect(() => {
    if (frameUrls.length === 0) return;
    imagesRef.current = frameUrls.map((url) => {
      const img = new Image();
      img.decoding = "async";
      img.src = url;
      return img;
    });
  }, [frameUrls]);

  const drawFrame = (frameIndex: number, progress: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
    const height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }

    const idx = Math.min(
      Math.max(0, Math.round(frameIndex)),
      Math.max(0, totalFrames - 1)
    );
    const img = imagesRef.current[idx];

    if (img && img.complete && img.naturalWidth > 0) {
      const scale = Math.max(
        width / img.naturalWidth,
        height / img.naturalHeight
      );
      const drawW = img.naturalWidth * scale;
      const drawH = img.naturalHeight * scale;
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(img, (width - drawW) / 2, (height - drawH) / 2, drawW, drawH);
      return;
    }

    /* Procedural high-contrast cinema lighting sequence fallback (zero external assets required) */
    ctx.clearRect(0, 0, width, height);
    const cx = width * (0.5 + Math.sin(progress * Math.PI * 2) * 0.14);
    const cy = height * (0.52 + Math.cos(progress * Math.PI * 1.5) * 0.08);
    const radius = Math.min(width, height) * (0.22 + progress * 0.24);

    const bg = ctx.createRadialGradient(cx, cy, radius * 0.1, cx, cy, width * 0.85);
    bg.addColorStop(0, "oklch(0.28 0.09 55)");
    bg.addColorStop(0.38, "oklch(0.14 0.03 255)");
    bg.addColorStop(1, "oklch(0.08 0.01 265)");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    /* Kinetic orbital light rings driven directly by scroll frame */
    ctx.save();
    ctx.translate(width / 2, height / 2);
    ctx.rotate(progress * Math.PI * 1.4);
    for (let i = 0; i < 4; i++) {
      const r = radius * (0.65 + i * 0.28);
      ctx.beginPath();
      ctx.ellipse(0, 0, r, r * (0.42 + progress * 0.22), i * 0.55, 0, Math.PI * 2);
      ctx.strokeStyle =
        i === 0 ? "oklch(0.78 0.16 55 / 0.55)" : "oklch(0.88 0.02 250 / 0.14)";
      ctx.lineWidth = i === 0 ? 2 * dpr : 1 * dpr;
      ctx.stroke();
    }
    ctx.restore();
  };

  useGSAP(
    () => {
      drawFrame(0, 0);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(frameStateRef.current, {
          frame: totalFrames - 1,
          progress: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: scrollDistance,
            pin: true,
            scrub: 0.45,
            onUpdate: (self) => {
              const p = self.progress;
              drawFrame(p * (totalFrames - 1), p);
              setProgressPct(Math.round(p * 100));
              const nextIdx = beats.findIndex(
                (b) => p >= b.startProgress && p <= b.endProgress
              );
              if (nextIdx !== -1) setActiveBeatIndex(nextIdx);
            },
          },
        });
      });
    },
    { scope: containerRef, dependencies: [totalFrames, beats.length] }
  );

  const activeBeat = beats[activeBeatIndex] ?? beats[0];

  return (
    <section
      ref={containerRef}
      className="relative h-[100dvh] w-full overflow-hidden bg-surface-canvas text-ink-primary border-b border-border-hairline"
    >
      <canvas
        ref={canvasRef}
        aria-label="Scroll-scrubbed cinematic sequence"
        className="absolute inset-0 h-full w-full"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-surface-canvas/90 via-transparent to-surface-canvas/55 pointer-events-none"
      />
      <div aria-hidden="true" className="film-grain absolute inset-0 pointer-events-none" />

      {/* Top Cinema Telemetry HUD */}
      <div className="relative z-10 flex items-center justify-between px-6 py-6 md:px-14">
        <span className="surface-glass rounded-full border border-border-hairline px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-secondary">
          {activeBeat?.eyebrow ?? "CHAPTER"}
        </span>
        <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted tabular-nums">
          FRAME {String(Math.round((progressPct / 100) * (totalFrames - 1)) + 1).padStart(3, "0")} / {String(totalFrames).padStart(3, "0")}
        </span>
      </div>

      {/* Chapter-Locked Editorial Typography Beat */}
      {activeBeat && (
        <div className="relative z-10 flex h-[calc(100%-9rem)] flex-col justify-end px-6 pb-12 md:px-14 md:pb-16 max-w-4xl">
          <h2 className="editorial-display text-4xl sm:text-6xl lg:text-7xl font-semibold text-ink-primary">
            {activeBeat.headline}
          </h2>
          <p className="mt-4 max-w-[54ch] font-sans text-base sm:text-lg leading-relaxed text-ink-secondary">
            {activeBeat.caption}
          </p>
        </div>
      )}

      {/* Scrubbed Progress Hairline */}
      <div className="absolute bottom-0 left-0 right-0 z-20 h-[3px] bg-border-hairline/40">
        <div
          className="h-full bg-accent-primary origin-left will-change-transform"
          style={{ transform: `scaleX(${progressPct / 100})` }}
        />
      </div>
    </section>
  );
}
