"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { getLocation } from "@/lib/nexus-data";
import { StatusDot } from "@/components/nexus/PageHeader";
import { MetricCard } from "@/components/nexus/MetricCard";
import { formatCurrency, formatNumber } from "@/lib/utils";

export default function LocationTwinPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const loc = getLocation(id);
  const [customers, setCustomers] = useState(loc?.currentCustomers ?? 0);
  const [zonePct, setZonePct] = useState({ kitchen: 78, registers: 57, merchandise: 62, restrooms: 45 });

  useEffect(() => {
    if (!loc) return;
    setCustomers(loc.currentCustomers);
    const base = Math.round((loc.currentCustomers / loc.maxCapacity) * 100);
    setZonePct({ kitchen: Math.min(95, base + 12), registers: base, merchandise: Math.min(90, base - 8), restrooms: Math.min(80, base - 18) });
  }, [loc]);

  useEffect(() => {
    if (!loc) return;
    let tick = 0;
    const t = setInterval(() => {
      tick += 1;
      // Correlated 24h-style sine curve shared across twin metrics (not random jitter)
      const wave = Math.sin(tick / 4) * 0.04 + Math.sin(tick / 9) * 0.02;
      const nextCustomers = Math.round(loc.currentCustomers * (1 + wave));
      const base = Math.round((nextCustomers / loc.maxCapacity) * 100);
      setCustomers(Math.max(100, nextCustomers));
      setZonePct({
        kitchen: Math.min(98, Math.max(25, base + 12 + Math.round(Math.sin(tick / 5) * 3))),
        registers: Math.min(98, Math.max(20, base + Math.round(Math.sin(tick / 4) * 4))),
        merchandise: Math.min(95, Math.max(20, base - 6 + Math.round(Math.cos(tick / 6) * 3))),
        restrooms: Math.min(90, Math.max(15, base - 16 + Math.round(Math.sin(tick / 7) * 2))),
      });
    }, 5000);
    return () => clearInterval(t);
  }, [loc]);

  if (!loc) {
    return (
      <div className="text-center py-20">
        <p className="text-text-secondary">Location not found.</p>
        <Link href="/locations" className="text-bucees-red text-sm mt-2 inline-block">← Back to locations</Link>
      </div>
    );
  }

  const capacity = Math.round((customers / loc.maxCapacity) * 100);

  return (
    <div className="space-y-8">
      <div>
        <Link href="/locations" className="text-xs text-bucees-red mb-3 inline-block">← All Locations</Link>
        <div className="flex items-center gap-3">
          <StatusDot status={loc.status} />
          <h1 className="text-2xl font-semibold">{loc.name} — Location Overview</h1>
        </div>
        <p className="text-text-secondary mt-1">{loc.address}, {loc.city}, {loc.state} · Opened {loc.opened}</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard label="Current Customers" value={customers} change={8.2} accent="blue" />
        <MetricCard label="Revenue Today" value={loc.revenueToday / 1000} prefix="$" suffix="K" decimals={0} change={12.1} accent="green" />
        <MetricCard label="Fuel Gallons" value={loc.fuelGallonsToday} change={5.4} accent="blue" />
        <MetricCard label="Waste Prevented" value={loc.wastePreventedLbs} suffix=" lbs" change={15.3} accent="green" />
      </div>

      {/* Floor layout visualization */}
      <div className="compass-card-elevated p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-5">
          <div>
            <h3 className="font-semibold text-lg">Live Floor Layout</h3>
            <p className="text-sm text-text-secondary mt-1">
              {formatNumber(loc.sqft)} sq ft · {loc.parkingSpots} parking · {loc.pumps} fuel pumps · {loc.registers} registers
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-success px-2.5 py-1 rounded-full bg-success-dim border border-success/20 self-start sm:self-auto">
            <span className="w-1.5 h-1.5 rounded-full bg-success" style={{ animation: "live-pulse 2s infinite" }} />
            Simulated telemetry · correlated 5s curve
          </div>
        </div>

        <div className="relative rounded-2xl border border-border bg-gradient-to-b from-surface-elevated to-surface overflow-hidden p-3 sm:p-4">
          <div className="absolute inset-0 grid-pattern opacity-40 pointer-events-none" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-32 bg-bucees-red/[0.04] blur-3xl pointer-events-none" />

          <div className="relative space-y-3">
            {/* Parking */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl border border-border bg-surface/90 backdrop-blur-sm px-4 py-4 sm:py-5 shadow-sm"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-lg bg-surface-elevated border border-border flex items-center justify-center text-text-secondary">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="M3 10h18" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-text-tertiary">Parking</p>
                    <p className="text-lg font-bold tabular-nums leading-tight">{capacity}% capacity</p>
                  </div>
                </div>
                <div className="hidden sm:block w-40">
                  <div className="h-2 rounded-full bg-surface-hover overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${capacity}%` }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-bucees-red to-bucees-red-dark"
                    />
                  </div>
                  <p className="text-[10px] text-text-tertiary mt-1.5 text-right tabular-nums">
                    {formatNumber(customers)} / {formatNumber(loc.maxCapacity)} guests
                  </p>
                </div>
              </div>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-3">
              {/* Fuel islands */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 }}
                className="rounded-xl border border-bucees-red/20 bg-bucees-red-dim/80 backdrop-blur-sm p-4 sm:p-5 min-h-[140px] flex flex-col justify-between"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-bucees-red">Fuel Islands</p>
                    <p className="text-lg font-bold mt-1">{loc.pumps} pumps active</p>
                  </div>
                  <span className="w-9 h-9 rounded-lg bg-surface/70 border border-bucees-red/15 flex items-center justify-center text-bucees-red">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M3 22V7a2 2 0 012-2h7a2 2 0 012 2v15M8 10h3M14 11h2a2 2 0 012 2v3a1 1 0 001 1h1V9l-3-3" />
                    </svg>
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-6 gap-1.5">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <div
                      key={i}
                      className="h-2 rounded-full bg-bucees-red/25 overflow-hidden"
                      title={`Island ${i + 1}`}
                    >
                      <div
                        className="h-full rounded-full bg-bucees-red"
                        style={{ width: `${55 + ((i * 17) % 40)}%` }}
                      />
                    </div>
                  ))}
                </div>
                <p className="text-[10px] text-text-tertiary mt-3">Island utilization across canopy</p>
              </motion.div>

              {/* Store interior */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 }}
                className="rounded-xl border border-bucees-red/20 bg-bucees-red-dim/80 backdrop-blur-sm p-4 sm:p-5"
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-bucees-red mb-3">Store Interior</p>
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { label: "Kitchen", status: loc.status === "critical" ? "warning" : "healthy", pct: zonePct.kitchen },
                    { label: "Registers", status: loc.status, pct: zonePct.registers },
                    { label: "Merchandise", status: "healthy", pct: zonePct.merchandise },
                    { label: "Restrooms", status: "healthy", pct: zonePct.restrooms },
                  ].map((zone, i) => (
                    <motion.div
                      key={zone.label}
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.18 + i * 0.05 }}
                      className="rounded-xl bg-surface/90 border border-border p-3 shadow-sm hover:border-bucees-red/25 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <p className="text-xs font-semibold">{zone.label}</p>
                        <span
                          className={
                            zone.status === "critical"
                              ? "w-1.5 h-1.5 rounded-full bg-danger"
                              : zone.status === "warning"
                                ? "w-1.5 h-1.5 rounded-full bg-warning"
                                : "w-1.5 h-1.5 rounded-full bg-success"
                          }
                        />
                      </div>
                      <div className="h-1.5 rounded-full bg-surface-hover overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${zone.pct}%` }}
                          transition={{ duration: 0.7, delay: 0.2 + i * 0.05, ease: "easeOut" }}
                          className="h-full rounded-full bg-bucees-red"
                        />
                      </div>
                      <p className="text-[10px] text-text-tertiary mt-1.5 tabular-nums">{zone.pct}% utilization</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: "Checkout Lines", value: `${Math.min(loc.registers, Math.ceil(customers / 80))} active`, detail: `of ${loc.registers} registers` },
          { label: "Food Operations", value: loc.status === "critical" ? "Overloaded" : "Normal", detail: "Kitchen throughput" },
          { label: "Inventory Health", value: `${loc.aiConfidence}%`, detail: "AI-assessed stock levels" },
        ].map((item) => (
          <div key={item.label} className="compass-card p-5">
            <p className="text-xs text-text-tertiary">{item.label}</p>
            <p className="text-lg font-semibold mt-1">{item.value}</p>
            <p className="text-xs text-text-secondary mt-0.5">{item.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
