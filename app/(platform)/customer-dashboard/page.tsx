"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PageHeader, LiveBadge } from "@/components/nexus/PageHeader";
import {
  COMMAND_PERSONAS,
  FOOD_ITEMS,
  LOCATIONS,
  resolveCommandResponse,
} from "@/lib/nexus-data";
import { useNexusStore } from "@/lib/nexus-store";
import { cn } from "@/lib/utils";

type Msg = { role: "user" | "ai"; text: string };

const FAQS = [
  {
    q: "Where are the cleanest / shortest restroom lines?",
    a: "Main restrooms are past the food court on your left. Right now the west wing has the shortest wait (~2 min).",
  },
  {
    q: "What are Beaver Nuggets?",
    a: "Sweet, crunchy Buc-ee's snack mix — a guest favorite. Find them in merch aisles near the front registers.",
  },
  {
    q: "Can I fill up with diesel and get food without moving the truck?",
    a: "Park at diesel islands, then use the food-court entrance closest to pumps 40–60. Ask Customer AI for the live map.",
  },
  {
    q: "Do you have EV charging?",
    a: "Yes — EV stalls are on the north lot edge. Current open stalls update live under Wait Times.",
  },
  {
    q: "Lost & found?",
    a: "Visit Guest Services near registers 1–8. Items are tagged and held for 14 days.",
  },
  {
    q: "RV parking tips?",
    a: "Use the oversized lot on the south side. Overnight parking is not available — this is a travel-center stop.",
  },
];

const DEALS = [
  { id: "d1", title: "Brisket Combo", detail: "Sandwich + fountain + chips", price: "$14.99", tag: "Kitchen" },
  { id: "d2", title: "Jerky Bundle", detail: "Any 2 bags · save $3", price: "$14.98", tag: "Snacks" },
  { id: "d3", title: "Fountain Refill", detail: "Any size refill today", price: "$0.99", tag: "Drinks" },
  { id: "d4", title: "Kolache 3-Pack", detail: "Morning bakery special", price: "$7.49", tag: "Bakery" },
];

const SCAN_SKUS = [
  { id: "food-001", blurb: "Slow-smoked brisket on a toasted bun — guest favorite at lunch." },
  { id: "food-002", blurb: "Fresh-baked kolaches; peak demand before 11 AM." },
  { id: "food-004", blurb: "House jerky — high protein road snack." },
  { id: "food-006", blurb: "Street-style tacos — a lunch favorite at this stop." },
];

export default function CustomerDashboardPage() {
  const [faqOpen, setFaqOpen] = useState<string | null>(FAQS[0].q);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [query, setQuery] = useState("");
  const [dealIdx, setDealIdx] = useState(0);
  const [scanned, setScanned] = useState<string | null>(null);
  const [waits, setWaits] = useState({ fuel: 3, checkout: 4, restroom: 2, ev: 1 });

  const foodItems = useNexusStore((s) => s.foodItems);
  const selectedLocationId = useNexusStore((s) => s.selectedLocationId);
  const loc = LOCATIONS.find((l) => l.id === selectedLocationId) ?? LOCATIONS[0];
  const guest = COMMAND_PERSONAS.customer;

  const popularPicks = useMemo(() => {
    return FOOD_ITEMS.map((item) => {
      const live = foodItems.find((f) => f.id === item.id);
      return {
        ...item,
        unitsSold: live?.unitsSold ?? 0,
        currentStock: live?.currentStock ?? item.currentStock,
      };
    })
      .sort((a, b) => b.unitsSold - a.unitsSold)
      .slice(0, 5);
  }, [foodItems]);

  useEffect(() => {
    const id = setInterval(() => {
      setDealIdx((i) => (i + 1) % DEALS.length);
      setWaits({
        fuel: Math.max(1, Math.round(2.4 + Math.random() * 3.2)),
        checkout: Math.max(1, Math.round(2.8 + Math.random() * 4)),
        restroom: Math.max(1, Math.round(1.2 + Math.random() * 3)),
        ev: Math.floor(Math.random() * 4) + 1,
      });
    }, 5000);
    return () => clearInterval(id);
  }, []);

  function ask(text: string) {
    if (!text.trim() || typing) return;
    setMessages((m) => [...m, { role: "user", text }]);
    setQuery("");
    setTyping(true);
    setTimeout(() => {
      const res = resolveCommandResponse(text, "customer");
      setMessages((m) => [...m, { role: "ai", text: res.text }]);
      setTyping(false);
    }, 900);
  }

  function waitTone(mins: number) {
    if (mins < 3) return "text-success bg-success-dim";
    if (mins < 5) return "text-warning bg-warning-dim";
    return "text-danger bg-danger-dim";
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      <PageHeader
        badge="Guest Concierge"
        title="Customer Dashboard"
        subtitle={`In-store guest experience for ${loc.name} — ask anything, check waits, deals, and kitchen picks.`}
        actions={<LiveBadge label="Live" />}
      />

      <section>
        <div className="mb-4">
          <h2 className="text-lg font-semibold tracking-tight">Today&apos;s Spotlight Deals</h2>
          <p className="text-sm text-text-secondary mt-0.5">Limited offers at {loc.name} — tap any deal for details</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {DEALS.map((d, i) => (
            <div
              key={d.id}
              className={cn(
                "compass-card p-4",
                i === dealIdx && "ring-2 ring-bucees-red/20 border-bucees-red/25"
              )}
            >
              <p className="text-[10px] font-bold uppercase tracking-wider text-bucees-red">{d.tag}</p>
              <p className="font-semibold text-sm mt-1">{d.title}</p>
              <p className="text-xs text-text-tertiary mt-0.5">{d.detail}</p>
              <p className="text-lg font-bold text-bucees-red mt-3 tabular-nums">{d.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Customer AI — primary ask-anything section */}
      <div className="grid lg:grid-cols-5 gap-5 sm:gap-6">
        <div className="lg:col-span-3 compass-card-elevated flex flex-col min-h-[480px]">
          <div className="px-5 py-4 border-b border-border flex items-center justify-between gap-3">
            <div>
              <h3 className="font-semibold text-[15px]">Customer AI</h3>
              <p className="text-xs text-text-tertiary mt-0.5">Ask any question about this travel center</p>
            </div>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-cisco-blue bg-cisco-blue-dim px-2 py-0.5 rounded-full">
              Cisco secured
            </span>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-3 max-h-[360px]">
            {messages.length === 0 && !typing && (
              <div className="py-8 text-center">
                <h4 className="font-semibold mb-1">{guest.emptyTitle}</h4>
                <p className="text-sm text-text-secondary max-w-md mx-auto">{guest.emptyDesc}</p>
              </div>
            )}
            <AnimatePresence initial={false}>
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(m.role === "user" && "flex justify-end")}
                >
                  <div
                    className={cn(
                      "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
                      m.role === "user" ? "bg-bucees-red text-white rounded-br-md" : "compass-card"
                    )}
                  >
                    {m.text}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {typing && (
              <div className="flex gap-1.5 p-2">
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="w-2 h-2 rounded-full bg-bucees-red"
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="px-5 pb-3 flex flex-wrap gap-2">
            {guest.suggestions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => ask(s)}
                className="text-[11px] px-3 py-1.5 rounded-full border border-border hover:border-bucees-red/30 hover:bg-bucees-red-dim text-text-secondary hover:text-bucees-red transition-colors"
              >
                {s.length > 42 ? `${s.slice(0, 40)}…` : s}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(query);
            }}
            className="p-4 border-t border-border flex gap-3"
          >
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask anything — restrooms, food, lines, parking…"
              className="flex-1 h-11 px-4 rounded-xl bg-surface-elevated border border-border text-sm focus:outline-none focus:border-bucees-red/40"
            />
            <button type="submit" className="btn-primary h-11 px-6">
              Ask
            </button>
          </form>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="compass-card p-5">
            <h3 className="font-semibold text-sm mb-3">Live wait times</h3>
            <div className="grid grid-cols-2 gap-2.5">
              {(
                [
                  ["Fuel islands", waits.fuel, "min"],
                  ["Checkout", waits.checkout, "min"],
                  ["Restrooms", waits.restroom, "min"],
                  ["EV stalls open", waits.ev, ""],
                ] as const
              ).map(([label, val, unit]) => (
                <div key={label} className="rounded-xl bg-surface-elevated border border-border p-3">
                  <p className="text-[11px] text-text-tertiary">{label}</p>
                  <p className={cn("mt-1 inline-flex text-sm font-bold px-2 py-0.5 rounded-lg", waitTone(Number(val)))}>
                    {val}
                    {unit ? ` ${unit}` : ""}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="compass-card p-5">
            <h3 className="font-semibold text-sm mb-1">Popular right now</h3>
            <p className="text-[11px] text-text-tertiary mb-3">Top sellers at this stop</p>
            <div className="space-y-2">
              {popularPicks.map((item, i) => (
                <div key={item.id} className="flex items-center gap-3 text-sm">
                  <span className="w-6 h-6 rounded-full bg-bucees-yellow/25 text-[10px] font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                  <span className="flex-1 truncate font-medium">{item.name}</span>
                  <span className="text-bucees-red font-semibold tabular-nums text-xs">{item.unitsSold} sold</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-5 sm:gap-6">
        <div className="compass-card-elevated p-5">
          <h3 className="font-semibold mb-1">FAQs</h3>
          <p className="text-xs text-text-tertiary mb-4">Quick answers for this stop</p>
          <div className="space-y-2 max-h-[320px] overflow-y-auto pr-1">
            {FAQS.map((f) => (
              <button
                key={f.q}
                type="button"
                onClick={() => setFaqOpen(faqOpen === f.q ? null : f.q)}
                className="w-full text-left rounded-xl border border-border bg-surface-elevated p-3 hover:border-border-light transition-colors"
              >
                <p className="text-sm font-medium">{f.q}</p>
                {faqOpen === f.q && (
                  <p className="text-xs text-text-secondary mt-2 leading-relaxed">{f.a}</p>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="compass-card-elevated p-5">
          <h3 className="font-semibold mb-1">Scan & learn</h3>
          <p className="text-xs text-text-tertiary mb-4">Product info for in-store scanners</p>
          <div className="space-y-2 max-h-[320px] overflow-y-auto pr-1">
            {SCAN_SKUS.map((sku) => {
              const item = FOOD_ITEMS.find((f) => f.id === sku.id)!;
              const live = foodItems.find((f) => f.id === sku.id);
              const open = scanned === sku.id;
              return (
                <button
                  key={sku.id}
                  type="button"
                  onClick={() => setScanned(open ? null : sku.id)}
                  className="w-full text-left rounded-xl border border-border bg-surface-elevated p-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-7 rounded bg-[repeating-linear-gradient(90deg,var(--text-primary)_0,var(--text-primary)_2px,transparent_2px,transparent_4px)] opacity-40" />
                    <div>
                      <p className="text-sm font-semibold">{item.name}</p>
                      <p className="text-[11px] text-text-tertiary">SKU {sku.id.toUpperCase()}</p>
                    </div>
                  </div>
                  {open && (
                    <div className="mt-2 pt-2 border-t border-border text-xs text-text-secondary space-y-1">
                      <p>{sku.blurb}</p>
                      <p>
                        In stock {live?.currentStock ?? item.currentStock} · Popular at this stop
                      </p>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
