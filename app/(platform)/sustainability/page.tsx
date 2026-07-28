"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { PageHeader } from "@/components/nexus/PageHeader";
import { MetricCard } from "@/components/nexus/MetricCard";
import { AnimatedNumber } from "@/components/nexus/AnimatedNumber";
import { LOCATIONS, SUSTAINABILITY_METRICS } from "@/lib/nexus-data";
import { useLiveKpis, useNexusStore } from "@/lib/nexus-store";
import { downloadTextFile, toast } from "@/components/nexus/Toast";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

export default function SustainabilityPage() {
  const [exporting, setExporting] = useState(false);
  const kpiDelta = useNexusStore((s) => s.kpiDelta);
  const liveKpis = useLiveKpis();
  const wastePrevented = SUSTAINABILITY_METRICS.wastePreventedLbs + kpiDelta.wastePrevented;
  const mealsSaved = SUSTAINABILITY_METRICS.mealsSaved + Math.round(kpiDelta.wastePrevented * 1.2);
  const co2 = Number((SUSTAINABILITY_METRICS.co2ReductionTons + kpiDelta.wastePrevented * 0.0015).toFixed(1));

  const trendData = useMemo(
    () =>
      SUSTAINABILITY_METRICS.monthlyTrend.map((v, i) => ({
        month: MONTHS[i],
        waste: i === 5 ? wastePrevented : v,
        meals: Math.round(v * 3.1),
        co2: Number((v * 0.0016).toFixed(2)),
      })),
    [wastePrevented]
  );

  const leaderboard = useMemo(
    () =>
      [...LOCATIONS]
        .map((l) => ({
          ...l,
          waste: l.wastePreventedLbs + (l.id === "loc-001" ? Math.round(kpiDelta.wastePrevented * 0.35) : 0),
        }))
        .sort((a, b) => b.waste - a.waste),
    [kpiDelta.wastePrevented]
  );

  function exportReport() {
    setExporting(true);
    toast("Generating sustainability report…", "info");
    setTimeout(() => {
      const content = [
        "Buc-ee's Beaver AI — Sustainability Impact Report",
        `Generated: ${new Date().toISOString()}`,
        "",
        `Waste Prevented (lbs),${wastePrevented}`,
        `CO2 Reduction (tons),${co2}`,
        `Water Saved (gal),${SUSTAINABILITY_METRICS.waterSavedGallons}`,
        `Energy Efficiency (%),${SUSTAINABILITY_METRICS.energyEfficiency}`,
        `Meals Saved,${mealsSaved}`,
        "",
        "Location,Waste Prevented (lbs)",
        ...leaderboard.map((d) => `${d.name},${d.waste}`),
        "",
        "Month,Waste Prevented,Meals,CO2",
        ...trendData.map((d) => `${d.month},${d.waste},${d.meals},${d.co2}`),
      ].join("\n");
      downloadTextFile("beaver-sustainability-report.csv", content, "text/csv");
      toast("Sustainability report downloaded");
      setExporting(false);
    }, 800);
  }

  return (
    <div className="space-y-8">
      <PageHeader
        badge="Sustainability Hub"
        title="Impact Dashboard"
        subtitle="Board-ready environmental and social metrics across the Buc-ee's network."
        actions={
          <div className="flex gap-2">
            <Link href="/reports" className="btn-secondary h-9 px-4 text-sm inline-flex items-center">
              Board PDF
            </Link>
            <button
              type="button"
              onClick={exportReport}
              disabled={exporting}
              className="btn-primary h-9 px-4 text-sm disabled:opacity-50"
            >
              {exporting ? "Exporting…" : "Export CSV"}
            </button>
          </div>
        }
      />

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="relative rounded-[20px] overflow-hidden compass-card-elevated p-8 text-center gradient-hero">
          <p className="text-xs font-semibold uppercase tracking-wider text-bucees-red mb-2">Environmental</p>
          <p className="text-sm text-text-secondary mb-2">Food Waste Prevented — Network Total</p>
          <div className="text-4xl sm:text-5xl font-bold tabular-nums">
            <AnimatedNumber value={wastePrevented} suffix=" lbs" />
          </div>
          <p className="text-sm text-success mt-2">
            ↑ linked to Food Intelligence · network waste today {liveKpis.wastePreventedToday.toLocaleString()} lbs
          </p>
        </div>
        <div className="relative rounded-[20px] overflow-hidden compass-card-elevated p-8 text-center gradient-hero">
          <p className="text-xs font-semibold uppercase tracking-wider text-bucees-red mb-2">Social</p>
          <p className="text-sm text-text-secondary mb-2">Meals Equivalent Saved</p>
          <div className="text-4xl sm:text-5xl font-bold tabular-nums">
            <AnimatedNumber value={mealsSaved} />
          </div>
          <p className="text-sm text-success mt-2">↑ community & traveler impact proxy</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard label="CO₂ Reduction" value={co2} suffix=" tons" change={12.1} accent="green" />
        <MetricCard label="Water Saved" value={SUSTAINABILITY_METRICS.waterSavedGallons} suffix=" gal" change={8.4} accent="blue" />
        <MetricCard label="Energy Efficiency" value={SUSTAINABILITY_METRICS.energyEfficiency} suffix="%" change={1.8} accent="green" />
        <MetricCard label="Food Bank Redirects" value={1847} change={18.4} accent="blue" />
      </div>

      <div className="grid lg:grid-cols-5 gap-5">
        <div className="lg:col-span-3 compass-card-elevated p-6">
          <h3 className="font-semibold mb-4">Monthly Waste Prevention Trend</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={trendData}>
              <defs>
                <linearGradient id="wasteGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22C55E" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#22C55E" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fill: "#8A8A8A", fontSize: 12 }} />
              <YAxis tick={{ fill: "#8A8A8A", fontSize: 12 }} />
              <Tooltip contentStyle={{ background: "var(--surface-elevated)", border: "1px solid var(--border)", borderRadius: 12 }} />
              <Legend />
              <Area type="monotone" dataKey="waste" name="Waste (lbs)" stroke="#22C55E" fill="url(#wasteGrad)" strokeWidth={2} />
              <Area type="monotone" dataKey="meals" name="Meals eq." stroke="#D41426" fill="transparent" strokeWidth={1.5} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="lg:col-span-2 compass-card p-5">
          <h3 className="font-semibold mb-1">Location waste leaderboard</h3>
          <p className="text-xs text-text-secondary mb-4">Click through to location overview</p>
          <ul className="space-y-2 max-h-[280px] overflow-y-auto">
            {leaderboard.map((loc, i) => (
              <li key={loc.id}>
                <Link
                  href={`/locations/${loc.id}`}
                  className="flex items-center justify-between gap-2 rounded-xl border border-border px-3 py-2 hover:border-bucees-red/30 hover:bg-bucees-red-dim/40 transition-colors"
                >
                  <span className="text-xs text-text-tertiary w-5">{i + 1}</span>
                  <span className="text-sm font-medium flex-1 truncate">{loc.name}</span>
                  <span className="text-xs tabular-nums text-success">{loc.waste} lbs</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: "Cars off the road (eq.)", value: Math.round(co2 * 0.22) },
          { label: "Households' water (days)", value: Math.round(SUSTAINABILITY_METRICS.waterSavedGallons / 80) },
          { label: "Annual waste goal", value: "72%", hint: "of −20% YoY target" },
        ].map((card) => (
          <div key={card.label} className="compass-card p-5 text-center">
            <p className="text-[11px] text-text-tertiary uppercase tracking-wider mb-2">{card.label}</p>
            <p className="text-2xl font-bold tabular-nums text-bucees-red">
              {typeof card.value === "number" ? card.value.toLocaleString() : card.value}
            </p>
            {card.hint && <p className="text-[10px] text-text-tertiary mt-1">{card.hint}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
