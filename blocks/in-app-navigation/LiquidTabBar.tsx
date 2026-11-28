"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export interface LiquidTabItem {
  id: string;
  label: string;
  badgeCount?: number;
}

interface LiquidTabBarProps {
  tabs: LiquidTabItem[];
  initialTabId?: string;
  onTabChange?: (tabId: string) => void;
}

export function LiquidTabBar({
  tabs,
  initialTabId,
  onTabChange,
}: LiquidTabBarProps) {
  const [activeId, setActiveId] = useState(initialTabId ?? tabs[0]?.id ?? "");
  const barRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useGSAP(
    () => {
      const btn = btnRefs.current[activeId];
      const pill = pillRef.current;
      const bar = barRef.current;
      if (!btn || !pill || !bar) return;

      const barRect = bar.getBoundingClientRect();
      const btnRect = btn.getBoundingClientRect();
      const x = btnRect.left - barRect.left;
      const scaleX = btnRect.width / Math.max(barRect.width, 1);

      gsap.to(pill, {
        x,
        scaleX,
        duration: 0.42,
        ease: "back.out(1.35)",
      });
    },
    { scope: barRef, dependencies: [activeId] }
  );

  const handleSelect = (id: string) => {
    setActiveId(id);
    onTabChange?.(id);
  };

  return (
    <nav
      aria-label="Primary app navigation"
      className="mx-auto w-full max-w-md px-4"
    >
      <div
        ref={barRef}
        className="surface-glass relative flex items-center rounded-full border border-border-hairline p-1.5"
      >
        <div
          ref={pillRef}
          aria-hidden="true"
          className="absolute left-0 top-1.5 bottom-1.5 w-full origin-left rounded-full bg-accent-primary will-change-transform"
        />

        {tabs.map((tab) => {
          const isActive = tab.id === activeId;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                btnRefs.current[tab.id] = el;
              }}
              type="button"
              onClick={() => handleSelect(tab.id)}
              className={`relative z-10 flex-1 min-h-[44px] rounded-full px-3 py-2 font-sans text-xs font-semibold flex items-center justify-center gap-1.5 active:scale-95 transition-transform ${
                isActive ? "text-surface-elevated" : "text-ink-secondary"
              }`}
            >
              <span>{tab.label}</span>
              {typeof tab.badgeCount === "number" && tab.badgeCount > 0 && (
                <span className="rounded-full bg-surface-canvas/25 px-1.5 py-0.5 font-mono text-[10px] tabular-nums">
                  {tab.badgeCount}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
