"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

interface ElasticParallaxHeaderProps {
  title: string;
  subtitle: string;
  imageUrl: string;
  children: React.ReactNode;
}

export function ElasticParallaxHeader({
  title,
  subtitle,
  imageUrl,
  children,
}: ElasticParallaxHeaderProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const startYRef = useRef<number | null>(null);
  const [collapsed, setCollapsed] = useState(false);

  const { contextSafe } = useGSAP({ scope: heroRef });

  const onScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const top = e.currentTarget.scrollTop;
    setCollapsed(top > 120);
    if (heroRef.current) {
      gsap.set(heroRef.current, { y: top * 0.35 });
    }
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.scrollTop === 0) {
      startYRef.current = e.clientY;
    }
  };

  const onPointerMove = contextSafe((e: React.PointerEvent<HTMLDivElement>) => {
    if (startYRef.current === null || !heroRef.current) return;
    const pull = Math.max(0, Math.min(110, e.clientY - startYRef.current));
    if (pull > 0) {
      gsap.set(heroRef.current, { scale: 1 + pull / 320 });
    }
  });

  const onPointerUp = contextSafe(() => {
    if (startYRef.current === null || !heroRef.current) return;
    startYRef.current = null;
    gsap.to(heroRef.current, {
      scale: 1,
      duration: 0.45,
      ease: "elastic.out(1, 0.55)",
    });
  });

  return (
    <div
      onScroll={onScroll}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      className="relative h-[640px] w-full max-w-md mx-auto overflow-y-auto rounded-3xl border border-border-hairline bg-surface-canvas shadow-elevated"
    >
      {/* Collapsing Frosted Sticky Top Bar */}
      <header
        className={`surface-glass sticky top-0 z-30 flex items-center justify-between px-5 py-3.5 border-b border-border-hairline transition-opacity ${
          collapsed ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <span className="font-display text-sm font-bold text-ink-primary">
          {title}
        </span>
        <span className="font-mono text-[11px] text-accent-primary">LIVE</span>
      </header>

      {/* Overscroll-Stretching Hero Banner */}
      <div className="relative -mt-12 h-60 w-full overflow-hidden">
        <div
          ref={heroRef}
          className="h-full w-full origin-top will-change-transform"
        >
          <img
            src={imageUrl}
            alt={title}
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-surface-canvas via-scrim-dark/40 to-transparent"
          />
        </div>
        <div className="absolute bottom-4 left-5 right-5 z-10">
          <h2 className="font-display text-2xl font-bold text-ink-primary">
            {title}
          </h2>
          <p className="mt-1 font-sans text-xs text-ink-secondary">{subtitle}</p>
        </div>
      </div>

      <div className="p-5 space-y-4">{children}</div>
    </div>
  );
}
