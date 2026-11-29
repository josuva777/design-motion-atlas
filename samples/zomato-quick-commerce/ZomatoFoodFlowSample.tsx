"use client";

import React, { useState } from "react";
import { TactileCartCounterPill } from "../../blocks/in-app-commerce/TactileCartCounterPill";
import { SpringBottomSheetModal } from "../../blocks/in-app-sheets/SpringBottomSheetModal";
import { DynamicStatusIslandToast } from "../../blocks/in-app-feedback/DynamicStatusIslandToast";

interface MenuItem {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  rating: string;
  eta: string;
  tag: string;
  imageUrl: string;
}

const MENU_ITEMS: MenuItem[] = [
  {
    id: "truffle-pizza",
    name: "Artisanal Truffle Wood-Fired Pizza",
    category: "Signature",
    description:
      "72-hour fermented sourdough crust, charred wild mushrooms, aged parmesan, and cold-pressed truffle oil.",
    price: 540,
    rating: "4.9",
    eta: "18 mins",
    tag: "Bestseller",
    imageUrl:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "burrata-bowl",
    name: "Heirloom Burrata & Roasted Tomato Bowl",
    category: "Fresh Bowls",
    description:
      "Creamy Pugliese burrata over blistered cherry tomatoes, basil oil, and toasted sourdough crisps.",
    price: 420,
    rating: "4.8",
    eta: "14 mins",
    tag: "Chef Special",
    imageUrl:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80",
  },
];

const CATEGORIES = ["All", "Signature", "Fresh Bowls", "Express 15m"];

export function ZomatoFoodFlowSample() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeDish, setActiveDish] = useState<MenuItem | null>(null);
  const [crust, setCrust] = useState("Sourdough Hand-Stretched");
  const [cartQuantities, setCartQuantities] = useState<Record<string, number>>(
    {}
  );

  const visibleItems =
    selectedCategory === "All" || selectedCategory === "Express 15m"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === selectedCategory);

  const totalItems = Object.values(cartQuantities).reduce((a, b) => a + b, 0);
  const totalAmount = MENU_ITEMS.reduce(
    (sum, item) => sum + (cartQuantities[item.id] || 0) * item.price,
    0
  );

  return (
    <main
      data-archetype="04-tactile-consumer-app"
      className="mx-auto min-h-screen max-w-md bg-surface-canvas text-ink-primary pb-28 shadow-elevated"
    >
      {/* Translucent Sticky Location & Delivery Header */}
      <header className="surface-glass sticky top-0 z-30 border-b border-border-hairline px-5 pt-4 pb-3.5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              Delivering now
            </span>
            <h1 className="font-display text-lg font-bold tracking-tight text-ink-primary">
              Indiranagar, 100ft Road
            </h1>
          </div>
          <span className="rounded-full bg-accent-soft px-3 py-1 font-mono text-xs font-semibold text-accent-primary tabular-nums">
            18 MIN
          </span>
        </div>

        {/* Category Filter Chips */}
        <div className="mt-3.5 flex items-center gap-2 overflow-x-auto pb-1">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[36px] shrink-0 rounded-full px-4 py-1.5 font-sans text-xs font-semibold active:scale-95 transition-transform ${
                  active
                    ? "bg-ink-primary text-surface-elevated"
                    : "surface-rim bg-surface-elevated border border-border-hairline text-ink-secondary"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </header>

      <div className="px-5 pt-4 space-y-5">
        <DynamicStatusIslandToast
          phase="live-tracking"
          title="Kitchen firing fresh"
          detail="Rider 1.4 km away"
        />

        {/* Photo-Forward Tactile Dish Cards */}
        <div className="space-y-5">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="surface-rim overflow-hidden rounded-3xl border border-border-hairline bg-surface-elevated"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-scrim-dark via-transparent to-transparent"
                />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="surface-glass rounded-full px-3 py-1 font-sans text-[11px] font-semibold text-ink-primary">
                    {item.tag}
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <span className="rounded-full bg-status-success px-2.5 py-0.5 font-mono text-xs font-semibold text-surface-elevated tabular-nums">
                    ★ {item.rating}
                  </span>
                  <span className="surface-glass rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink-primary tabular-nums">
                    {item.eta}
                  </span>
                </div>
              </div>

              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display text-lg font-bold leading-snug text-ink-primary">
                      {item.name}
                    </h2>
                    <p className="mt-1 font-sans text-xs leading-relaxed text-ink-muted">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 pt-3 border-t border-border-hairline/70">
                  <div>
                    <span className="block font-mono text-base font-bold text-ink-primary tabular-nums">
                      ₹{item.price}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveDish(item)}
                      className="mt-0.5 font-sans text-xs font-medium text-accent-primary hover:underline active:scale-95 transition-transform"
                    >
                      Customize toppings
                    </button>
                  </div>

                  <TactileCartCounterPill
                    itemName={item.name}
                    unitPrice={item.price}
                    currencySymbol="₹"
                    showFloatingDock={false}
                    onQuantityChange={(qty) =>
                      setCartQuantities((prev) => ({ ...prev, [item.id]: qty }))
                    }
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Unified Floating Checkout Dock */}
      {totalItems > 0 && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-full max-w-md px-5">
          <button
            type="button"
            className="w-full min-h-[58px] rounded-2xl bg-accent-primary text-surface-elevated px-5 py-3 flex items-center justify-between shadow-floating active:scale-[0.98] transition-transform"
          >
            <div className="text-left">
              <span className="block font-mono text-[11px] uppercase tracking-wider opacity-85 tabular-nums">
                {totalItems} {totalItems === 1 ? "item" : "items"} in bag
              </span>
              <span className="block font-sans text-base font-bold tabular-nums">
                ₹{totalAmount.toLocaleString("en-IN")}
              </span>
            </div>
            <span className="font-sans text-sm font-semibold">
              Checkout →
            </span>
          </button>
        </div>
      )}

      {/* Velocity-Aware Spring Bottom Sheet */}
      <SpringBottomSheetModal
        isOpen={Boolean(activeDish)}
        onClose={() => setActiveDish(null)}
        title={activeDish ? `Customize ${activeDish.name}` : "Customize"}
      >
        <div className="space-y-3">
          <p className="font-sans text-sm text-ink-secondary">
            Choose your base preparation. Drag this sheet down anytime to
            dismiss.
          </p>
          {[
            "Sourdough Hand-Stretched",
            "Thin Crispy Neapolitan",
            "Gluten-Free Ancient Grain (+₹90)",
          ].map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setCrust(option)}
              className={`w-full min-h-[48px] rounded-xl border px-4 py-3 text-left font-sans text-sm font-medium flex items-center justify-between active:scale-[0.99] transition-transform ${
                crust === option
                  ? "border-accent-primary bg-accent-soft text-ink-primary"
                  : "border-border-hairline bg-surface-canvas text-ink-secondary"
              }`}
            >
              <span>{option}</span>
              <span className="font-mono text-xs text-accent-primary">
                {crust === option ? "Selected" : "Choose"}
              </span>
            </button>
          ))}
        </div>
      </SpringBottomSheetModal>
    </main>
  );
}
