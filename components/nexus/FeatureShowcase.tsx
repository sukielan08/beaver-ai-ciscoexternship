"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Feature = {
  id: string;
  title: string;
  description: string;
  cta: string;
  href: string;
  panelLabel: string;
  rows: { primary: string; secondary: string; accent: string; note: string }[];
  icon: React.ReactNode;
};

const FEATURES: Feature[] = [
  {
    id: "demand",
    title: "Demand forecasting",
    description:
      "AI predicts food, fuel, and traffic 24 hours ahead using weather, events, and historical velocity — so every kitchen and pump is ready before the rush.",
    cta: "See it in action",
    href: "/login?next=/operations",
    panelLabel: "Demand signals",
    rows: [
      { primary: "Kolaches", secondary: "New Braunfels", accent: "+18%", note: "UT game corridor — 2pm peak" },
      { primary: "Fuel gallons", secondary: "Katy", accent: "+12%", note: "Heatwave 101°F — AC traffic" },
      { primary: "Brisket sandwiches", secondary: "Temple", accent: "+24%", note: "Lunch surge predicted" },
      { primary: "Beverages", secondary: "Athens", accent: "+31%", note: "Critical capacity alert" },
    ],
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
  },
  {
    id: "waste",
    title: "Zero waste intelligence",
    description:
      "SKU-level production optimization cuts food waste before it happens — with recommendations managers can act on in seconds.",
    cta: "Open food intelligence",
    href: "/login?next=/food",
    panelLabel: "Waste prevention",
    rows: [
      { primary: "Breakfast burritos", secondary: "Temple", accent: "-22%", note: "Overproduction Tue–Thu" },
      { primary: "Kolache batch", secondary: "Katy", accent: "-15%", note: "Reduce weekday bake" },
      { primary: "Fresh fruit cups", secondary: "Daytona", accent: "Risk", note: "Expiry window 6h" },
      { primary: "Network waste", secondary: "All sites", accent: "-18%", note: "Lbs prevented today" },
    ],
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M11 20A7 7 0 019.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z" />
      </svg>
    ),
  },
  {
    id: "staffing",
    title: "Smart staffing",
    description:
      "Match labor to predicted traffic density. Beaver AI flags understaffed shifts and recommends surge FTEs before lines form at registers or kitchens.",
    cta: "View staffing board",
    href: "/login?next=/staffing",
    panelLabel: "Staffing recommendations",
    rows: [
      { primary: "Athens AL", secondary: "Critical", accent: "+6 FTE", note: "92% capacity — surge now" },
      { primary: "Daytona Beach", secondary: "Warning", accent: "+4 FTE", note: "Evening register gap" },
      { primary: "Temple TX", secondary: "Warning", accent: "+4 FTE", note: "Kitchen lunch shortfall" },
      { primary: "New Braunfels", secondary: "Healthy", accent: "OK", note: "Coverage within target" },
    ],
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
  },
  {
    id: "twins",
    title: "Location intelligence",
    description:
      "Live operational views for every travel center — pumps, kitchen, parking, and checkout — so corporate and managers share one source of truth.",
    cta: "Explore locations",
    href: "/login?next=/locations/loc-001",
    panelLabel: "Site status",
    rows: [
      { primary: "Fuel islands", secondary: "New Braunfels", accent: "Live", note: "120 pumps · 78% util" },
      { primary: "Kitchen line", secondary: "Katy", accent: "Busy", note: "Avg ticket 4.2 min" },
      { primary: "Registers", secondary: "Athens", accent: "Alert", note: "Wait > 8 min" },
      { primary: "Parking", secondary: "Daytona", accent: "74%", note: "Lot density rising" },
    ],
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    id: "security",
    title: "Cisco AI Defense",
    description:
      "Every AI recommendation is guarded by Cisco Security Cloud — prompt injection blocking, anomaly detection, and role-based access across the network.",
    cta: "Open security center",
    href: "/login?next=/security",
    panelLabel: "Security events",
    rows: [
      { primary: "Prompt injection", secondary: "Blocked", accent: "High", note: "AI Defense · 2m ago" },
      { primary: "Anomaly score", secondary: "Network", accent: "Low", note: "Within baseline" },
      { primary: "Hypershield", secondary: "Segmentation", accent: "98%", note: "Policy health" },
      { primary: "RBAC audit", secondary: "Corporate", accent: "OK", note: "All roles verified" },
    ],
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
];

export function FeatureShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const feature = FEATURES[active];

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setActive((i) => (i + 1) % FEATURES.length);
    }, 4500);
    return () => clearInterval(t);
  }, [paused, active]);

  return (
    <section className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="mb-10"
      >
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">Why use Beaver AI</h2>
        <p className="text-text-secondary max-w-xl">
          Click through what the platform does — live signals, recommendations, and Cisco-secured decisions.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.65 }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="rounded-2xl border border-border bg-surface-elevated overflow-hidden shadow-xl shadow-bucees-red/5"
      >
        <div className="grid lg:grid-cols-[220px_1fr_280px]">
          {/* Tabs */}
          <div className="border-b lg:border-b-0 lg:border-r border-border p-2 sm:p-3 flex lg:flex-col gap-1 overflow-x-auto">
            {FEATURES.map((f, i) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setActive(i)}
                className={cn(
                  "relative shrink-0 text-left px-3.5 py-3 rounded-xl text-sm font-medium transition-colors",
                  i === active
                    ? "bg-surface text-bucees-red"
                    : "text-text-secondary hover:text-text-primary hover:bg-surface/60"
                )}
              >
                {i === active && (
                  <motion.span
                    layoutId="feature-tab-bar"
                    className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full bg-bucees-red hidden lg:block"
                  />
                )}
                {f.title}
              </button>
            ))}
          </div>

          {/* Live panel */}
          <div className="border-b lg:border-b-0 lg:border-r border-border p-5 sm:p-6 min-h-[320px] bg-surface">
            <AnimatePresence mode="wait">
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <div className="flex items-center justify-between mb-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-text-tertiary">
                    {feature.panelLabel}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-bucees-red">
                    <span className="w-1.5 h-1.5 rounded-full bg-bucees-red" style={{ animation: "live-pulse 2s infinite" }} />
                    Live
                  </span>
                </div>
                <ul className="space-y-3">
                  {feature.rows.map((row, i) => (
                    <motion.li
                      key={row.primary + row.secondary}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 + i * 0.06 }}
                      className="flex items-start justify-between gap-3 rounded-xl border border-border bg-surface-elevated px-3.5 py-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold truncate">{row.primary}</p>
                        <p className="text-[11px] text-text-tertiary mt-0.5">{row.note}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-sm font-bold tabular-nums text-bucees-red">{row.accent}</p>
                        <p className="text-[10px] text-text-tertiary mt-0.5">{row.secondary}</p>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Detail */}
          <div className="p-5 sm:p-6 flex flex-col justify-center bg-surface-elevated">
            <AnimatePresence mode="wait">
              <motion.div
                key={feature.id + "-detail"}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
              >
                <div className="w-10 h-10 rounded-xl bg-bucees-red-dim border border-bucees-red/20 text-bucees-red flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed mb-5">{feature.description}</p>
                <Link
                  href={feature.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-bucees-red hover:gap-2.5 transition-all"
                >
                  {feature.cta}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </Link>
              </motion.div>
            </AnimatePresence>

            {/* Progress dots */}
            <div className="flex gap-1.5 mt-8">
              {FEATURES.map((f, i) => (
                <button
                  key={f.id}
                  type="button"
                  aria-label={`Show ${f.title}`}
                  onClick={() => setActive(i)}
                  className={cn(
                    "h-1 rounded-full transition-all duration-300",
                    i === active ? "w-6 bg-bucees-red" : "w-1.5 bg-border-light hover:bg-bucees-red/40"
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
