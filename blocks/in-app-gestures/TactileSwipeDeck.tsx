"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export interface SwipeDeckCard {
  id: string;
  title: string;
  caption: string;
  tag: string;
  imageUrl: string;
}

interface TactileSwipeDeckProps {
  cards: SwipeDeckCard[];
  onSwipe?: (card: SwipeDeckCard, direction: "left" | "right") => void;
}

export function TactileSwipeDeck({ cards, onSwipe }: TactileSwipeDeckProps) {
  const [index, setIndex] = useState(0);
  const topCardRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const deltaXRef = useRef(0);

  const { contextSafe } = useGSAP({ scope: topCardRef });

  const currentCard = cards[index % cards.length];
  const nextCard = cards[(index + 1) % cards.length];

  const commitSwipe = contextSafe((direction: "left" | "right") => {
    if (!topCardRef.current || !currentCard) return;
    const exitX = direction === "right" ? 420 : -420;
    gsap.to(topCardRef.current, {
      x: exitX,
      rotate: direction === "right" ? 18 : -18,
      opacity: 0,
      duration: 0.32,
      ease: "power2.in",
      onComplete: () => {
        onSwipe?.(currentCard, direction);
        setIndex((i) => i + 1);
        if (topCardRef.current) {
          gsap.set(topCardRef.current, { x: 0, y: 0, rotate: 0, opacity: 1 });
        }
      },
    });
  });

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    deltaXRef.current = 0;
  };

  const onPointerMove = contextSafe((e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current || !topCardRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = (e.clientY - dragStartRef.current.y) * 0.25;
    deltaXRef.current = dx;
    gsap.set(topCardRef.current, { x: dx, y: dy, rotate: dx * 0.045 });
  });

  const onPointerUp = contextSafe(() => {
    if (!dragStartRef.current || !topCardRef.current) return;
    dragStartRef.current = null;
    if (Math.abs(deltaXRef.current) > 105) {
      commitSwipe(deltaXRef.current > 0 ? "right" : "left");
    } else {
      gsap.to(topCardRef.current, {
        x: 0,
        y: 0,
        rotate: 0,
        duration: 0.45,
        ease: "elastic.out(1, 0.55)",
      });
    }
  });

  if (!currentCard) return null;

  return (
    <div className="relative mx-auto h-[420px] w-full max-w-sm select-none">
      {/* Underlying Stack Preview Card */}
      {nextCard && (
        <div
          aria-hidden="true"
          className="surface-rim absolute inset-0 translate-y-3 scale-[0.95] overflow-hidden rounded-3xl border border-border-hairline bg-surface-elevated opacity-70"
        >
          <img
            src={nextCard.imageUrl}
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
      )}

      {/* Draggable Foreground Card */}
      <div
        ref={topCardRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        className="surface-rim absolute inset-0 cursor-grab active:cursor-grabbing overflow-hidden rounded-3xl border border-border-hairline bg-surface-elevated shadow-floating touch-none will-change-transform"
      >
        <img
          src={currentCard.imageUrl}
          alt={currentCard.title}
          className="h-full w-full object-cover pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-scrim-dark via-transparent to-transparent"
        />
        <div className="absolute bottom-5 left-5 right-5 text-ink-primary">
          <span className="surface-glass inline-block rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-wider">
            {currentCard.tag}
          </span>
          <h3 className="mt-2 font-display text-2xl font-bold">
            {currentCard.title}
          </h3>
          <p className="mt-1 font-sans text-xs text-ink-secondary">
            {currentCard.caption}
          </p>
        </div>
      </div>
    </div>
  );
}
