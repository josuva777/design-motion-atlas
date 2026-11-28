"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export interface MorphCardItem {
  id: string;
  title: string;
  subtitle: string;
  price: string;
  badge: string;
  imageUrl: string;
  details: string;
}

interface SharedCardMorphTransitionProps {
  items: MorphCardItem[];
}

export function SharedCardMorphTransition({
  items,
}: SharedCardMorphTransitionProps) {
  const [selected, setSelected] = useState<MorphCardItem | null>(null);
  const originRectRef = useRef<DOMRect | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);

  const openCard = (item: MorphCardItem, el: HTMLElement) => {
    originRectRef.current = el.getBoundingClientRect();
    setSelected(item);
  };

  useGSAP(
    () => {
      if (!selected || !modalRef.current || !backdropRef.current) return;
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      const modalRect = modalRef.current.getBoundingClientRect();
      const origin = originRectRef.current;

      gsap.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.28, ease: "power2.out" }
      );

      if (origin) {
        const dx = origin.left + origin.width / 2 - (modalRect.left + modalRect.width / 2);
        const dy = origin.top + origin.height / 2 - (modalRect.top + modalRect.height / 2);
        const sx = Math.max(0.25, origin.width / Math.max(modalRect.width, 1));
        const sy = Math.max(0.25, origin.height / Math.max(modalRect.height, 1));

        gsap.fromTo(
          modalRef.current,
          { x: dx, y: dy, scaleX: sx, scaleY: sy, opacity: 0.85 },
          {
            x: 0,
            y: 0,
            scaleX: 1,
            scaleY: 1,
            opacity: 1,
            duration: 0.46,
            ease: "expo.out",
          }
        );
      }
    },
    { dependencies: [selected] }
  );

  return (
    <div className="relative">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={(e) => openCard(item, e.currentTarget)}
            className="surface-rim text-left overflow-hidden rounded-3xl border border-border-hairline bg-surface-elevated active:scale-[0.98] transition-transform"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <img
                src={item.imageUrl}
                alt={item.title}
                className="h-full w-full object-cover"
              />
              <span className="surface-glass absolute top-3 left-3 rounded-full px-3 py-1 font-sans text-[11px] font-semibold text-ink-primary">
                {item.badge}
              </span>
            </div>
            <div className="p-4 flex items-end justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-bold text-ink-primary">
                  {item.title}
                </h3>
                <p className="mt-0.5 font-sans text-xs text-ink-muted">
                  {item.subtitle}
                </p>
              </div>
              <span className="font-mono text-sm font-bold text-accent-primary tabular-nums">
                {item.price}
              </span>
            </div>
          </button>
        ))}
      </div>

      {selected && (
        <div
          ref={backdropRef}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-scrim-dark p-4"
        >
          <div
            ref={modalRef}
            onClick={(e) => e.stopPropagation()}
            className="surface-rim w-full max-w-md overflow-hidden rounded-3xl border border-border-hairline bg-surface-elevated shadow-floating will-change-transform"
          >
            <div className="relative aspect-[16/11] w-full overflow-hidden">
              <img
                src={selected.imageUrl}
                alt={selected.title}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close detail view"
                className="surface-glass absolute top-4 right-4 min-h-[40px] min-w-[40px] rounded-full font-sans text-sm font-bold text-ink-primary flex items-center justify-center active:scale-90 transition-transform"
              >
                ✕
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-accent-primary">
                    {selected.badge}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-ink-primary">
                    {selected.title}
                  </h3>
                </div>
                <span className="font-mono text-lg font-bold text-ink-primary tabular-nums">
                  {selected.price}
                </span>
              </div>
              <p className="font-sans text-sm leading-relaxed text-ink-secondary">
                {selected.details}
              </p>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="w-full min-h-[50px] rounded-2xl bg-accent-primary font-sans text-sm font-semibold text-surface-elevated active:scale-[0.98] transition-transform"
              >
                Add to Order · {selected.price}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
