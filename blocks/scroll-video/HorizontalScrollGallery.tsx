"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export interface GalleryCardItem {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  mediaUrl: string;
  metric: string;
}

interface HorizontalScrollGalleryProps {
  heading: string;
  items: GalleryCardItem[];
}

export function HorizontalScrollGallery({
  heading,
  items,
}: HorizontalScrollGalleryProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const track = trackRef.current;
        if (!track) return;

        const getScrollAmount = () =>
          -(track.scrollWidth - window.innerWidth + 112);

        const proxy = { skew: 0 };
        const skewSetter = gsap.quickSetter(".gallery-skew-card", "skewX", "deg");
        const clampSkew = gsap.utils.clamp(-8, 8);

        gsap.to(track, {
          x: getScrollAmount,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: () => `+=${Math.abs(getScrollAmount())}`,
            pin: true,
            scrub: 0.7,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const velocitySkew = clampSkew(self.getVelocity() / -420);
              if (Math.abs(velocitySkew) > Math.abs(proxy.skew)) {
                proxy.skew = velocitySkew;
                gsap.to(proxy, {
                  skew: 0,
                  duration: 0.65,
                  ease: "power3.out",
                  overwrite: true,
                  onUpdate: () => skewSetter(proxy.skew),
                });
              }
            },
          },
        });
      });
    },
    { scope: sectionRef, dependencies: [items.length] }
  );

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100dvh] w-full overflow-hidden bg-surface-canvas text-ink-primary flex flex-col justify-center py-12 border-b border-border-hairline"
    >
      <div className="px-6 md:px-14 mb-8 flex items-end justify-between gap-4">
        <h2 className="editorial-display text-3xl sm:text-5xl font-semibold text-ink-primary">
          {heading}
        </h2>
        <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
          SCROLL TO GLIDE →
        </span>
      </div>

      <div
        ref={trackRef}
        className="flex items-stretch gap-6 px-6 md:px-14 will-change-transform"
      >
        {items.map((item) => (
          <article
            key={item.id}
            className="gallery-skew-card surface-rim shrink-0 w-[82vw] sm:w-[440px] overflow-hidden rounded-3xl border border-border-hairline bg-surface-elevated will-change-transform"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <img
                src={item.mediaUrl}
                alt={item.title}
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-scrim-dark via-transparent to-transparent"
              />
              <span className="surface-glass absolute top-4 left-4 rounded-full border border-border-hairline px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-ink-primary">
                {item.tag}
              </span>
            </div>

            <div className="p-6 flex items-end justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-semibold text-ink-primary">
                  {item.title}
                </h3>
                <p className="mt-1.5 font-sans text-sm text-ink-secondary">
                  {item.subtitle}
                </p>
              </div>
              <span className="font-mono text-sm font-semibold text-accent-primary tabular-nums shrink-0">
                {item.metric}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
