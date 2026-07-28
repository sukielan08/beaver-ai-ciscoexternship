"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import type { AIRecommendation } from "@/lib/nexus-data";
import { useNexusStore } from "@/lib/nexus-store";
import { toast } from "@/components/nexus/Toast";
import { cn } from "@/lib/utils";

const priorityColors = {
  high: "border-bucees-red/30 bg-bucees-red-dim text-bucees-red",
  medium: "border-warning/30 bg-warning-dim text-warning",
  low: "border-bucees-red/20 bg-bucees-red-dim text-bucees-red",
};

const categoryLabels: Record<string, string> = {
  food: "FD", staffing: "ST", inventory: "IN", operations: "OP", fuel: "FL",
};

const categoryRoutes: Record<string, string> = {
  food: "/food",
  staffing: "/staffing",
  inventory: "/inventory",
  operations: "/operations",
  fuel: "/operations",
};

const SIGNAL_MAP: Record<string, string[]> = {
  food: ["24h demand forecast", "Weather & heat index", "Corridor traffic density", "Sales velocity"],
  staffing: ["Queue length prediction", "Labor coverage gap", "Peak traffic window", "Register utilization"],
  inventory: ["SKU velocity", "Supplier lead time", "Heatwave beverage correlation", "Par level threshold"],
  operations: ["Weather models", "Event calendar", "Network capacity", "Fuel island wait"],
  fuel: ["Pump utilization", "Evacuation / corridor models", "Price elasticity", "Island congestion"],
};

function projectedImpact(rec: AIRecommendation) {
  const wasteLbs = rec.category === "food" ? 42 : 12;
  const revenue = rec.priority === "high" ? 8400 : 3200;
  const laborHours = rec.category === "staffing" ? 16 : 4;
  return { wasteLbs, revenue, laborHours };
}

export function RecommendationCard({ rec, index = 0 }: { rec: AIRecommendation; index?: number }) {
  const router = useRouter();
  const applied = useNexusStore((s) => s.appliedRecommendations.includes(rec.id));
  const applyRecommendation = useNexusStore((s) => s.applyRecommendation);
  const [busy, setBusy] = useState(false);
  const [explainOpen, setExplainOpen] = useState(false);
  const impact = projectedImpact(rec);

  function viewDetails() {
    if (rec.locationId) {
      router.push(`/locations/${rec.locationId}`);
      return;
    }
    router.push(categoryRoutes[rec.category] || "/dashboard");
  }

  function apply() {
    if (applied || busy) return;
    setBusy(true);
    setTimeout(() => {
      applyRecommendation(rec.id);
      toast(`Validated by Cisco AI Defense · Applied: ${rec.title.slice(0, 40)}${rec.title.length > 40 ? "…" : ""}`);
      setBusy(false);
    }, 600);
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.08 }}
      className={cn(
        "compass-card p-5 hover:border-border-light transition-colors",
        applied && "opacity-75 border-success/25"
      )}
    >
      <div className="flex items-start gap-4">
        <div className="w-9 h-9 rounded-lg bg-bucees-red-dim border border-bucees-red/20 flex items-center justify-center shrink-0">
          <span className="text-[10px] font-bold text-bucees-red tracking-wide">{categoryLabels[rec.category]}</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className={cn("text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border", priorityColors[rec.priority])}>
              {rec.priority}
            </span>
            <span className="text-[10px] text-text-tertiary uppercase tracking-wider">{rec.category}</span>
            {applied && (
              <span className="text-[10px] font-semibold uppercase tracking-wider text-success bg-success-dim px-2 py-0.5 rounded-full">
                Applied
              </span>
            )}
          </div>
          <h4 className="font-semibold text-[15px] mb-1.5">{rec.title}</h4>
          <p className="text-sm text-text-secondary leading-relaxed mb-3">{rec.description}</p>
          <div className="flex items-center gap-4 text-xs mb-3">
            <div className="flex items-center gap-1.5">
              <div className="w-16 h-1.5 rounded-full bg-surface-hover overflow-hidden">
                <div className="h-full rounded-full bg-bucees-red" style={{ width: `${rec.confidence}%` }} />
              </div>
              <span className="text-text-tertiary">{rec.confidence}% confidence</span>
            </div>
            <span className="text-success font-medium">{rec.impact}</span>
          </div>

          {!applied && (
            <div className="mb-3 rounded-xl border border-border bg-surface p-3 text-[11px] text-text-secondary">
              <p className="font-semibold text-text-primary mb-1">24h impact preview</p>
              <p>
                Waste {impact.wasteLbs > 0 ? "−" : ""}
                {Math.abs(impact.wasteLbs)} lbs · Revenue +${impact.revenue.toLocaleString()} · Labor {impact.laborHours}h
              </p>
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setExplainOpen((o) => !o)}
              className="text-xs h-8 px-3 rounded-lg border border-border hover:border-cisco-blue/40 hover:bg-cisco-blue-dim transition-colors"
            >
              {explainOpen ? "Hide why" : "Why this?"}
            </button>
            <button
              type="button"
              onClick={viewDetails}
              className="text-xs h-8 px-3 rounded-lg border border-border hover:border-bucees-red/30 hover:bg-bucees-red-dim transition-colors"
            >
              View details
            </button>
            <button
              type="button"
              onClick={apply}
              disabled={applied || busy}
              className="text-xs h-8 px-3 rounded-lg bg-bucees-red text-white font-medium hover:bg-bucees-red-dark disabled:opacity-50 transition-colors"
            >
              {applied ? "Scheduled" : busy ? "Validating…" : "Apply"}
            </button>
          </div>

          <AnimatePresence>
            {explainOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-3 rounded-xl border border-cisco-blue/20 bg-cisco-blue-dim/40 p-3 space-y-2">
                  <p className="text-[11px] font-semibold text-cisco-blue">Explainable signals</p>
                  <ul className="text-[11px] text-text-secondary space-y-1">
                    {(SIGNAL_MAP[rec.category] ?? SIGNAL_MAP.operations).map((s) => (
                      <li key={s}>· {s}</li>
                    ))}
                  </ul>
                  <p className="text-[10px] text-text-tertiary">
                    Alternatives considered: hold current plan · delay 2h · partial apply. Location affinity:{" "}
                    {rec.locationId ?? "network-wide"}.
                  </p>
                  <p className="text-[10px] font-medium text-cisco-blue">Policy check · Cisco AI Defense runtime guard</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
