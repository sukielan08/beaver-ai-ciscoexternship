"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MetricCard } from "@/components/nexus/MetricCard";
import { LiveOrdersFeed } from "@/components/nexus/LiveOrdersFeed";
import { RecommendationCard } from "@/components/nexus/RecommendationCard";
import { PageHeader, LiveBadge } from "@/components/nexus/PageHeader";
import { useDashboardLiveNotifications } from "@/components/nexus/useDashboardLiveNotifications";
import { AI_RECOMMENDATIONS, LOCATIONS } from "@/lib/nexus-data";
import { useLiveKpis, useNexusStore } from "@/lib/nexus-store";
import { formatCurrency } from "@/lib/utils";

export default function DashboardPage() {
  useDashboardLiveNotifications();
  const role = useNexusStore((s) => s.role);
  const selectedLocationId = useNexusStore((s) => s.selectedLocationId);
  const auditTrail = useNexusStore((s) => s.auditTrail);
  const kpis = useLiveKpis();

  const scopedRecs =
    role === "manager" && selectedLocationId
      ? AI_RECOMMENDATIONS.filter((r) => !r.locationId || r.locationId === selectedLocationId)
      : AI_RECOMMENDATIONS;

  const managerLoc = LOCATIONS.find((l) => l.id === selectedLocationId);

  return (
    <div className="space-y-6 sm:space-y-8">
      <PageHeader
        badge="AI Operations Pulse"
        title={role === "manager" ? `${managerLoc?.name ?? "Site"} Command Dashboard` : "Network Command Dashboard"}
        subtitle={
          role === "manager"
            ? `Manager view scoped to ${managerLoc?.city ?? "your site"} — Cisco-secured AI decisions.`
            : "Operational intelligence across Buc-ee's travel centers."
        }
        actions={<LiveBadge />}
      />

      <section className="relative rounded-[20px] overflow-hidden compass-card-elevated p-5 sm:p-8 gradient-hero border border-border">
        <div className="absolute top-0 right-0 w-64 h-64 bg-bucees-yellow/5 rounded-full blur-3xl pointer-events-none" />
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-4 relative">
          <MetricCard label="Locations Online" value={kpis.locationsOnline} suffix={`/${kpis.totalLocations}`} change={0} accent="green" delay={0} />
          <MetricCard label="Current Customers" value={role === "manager" && managerLoc ? managerLoc.currentCustomers : kpis.currentCustomers} change={12.4} accent="blue" delay={0.05} sparkline={[18, 22, 25, 28, 32, 30, 35, 38, 42, 45, 48, 52]} />
          <MetricCard label="Active Alerts" value={kpis.activeAlerts} change={-8.2} accent="red" delay={0.1} />
          <MetricCard label="Waste Prevented" value={kpis.wastePreventedToday} suffix=" lbs" change={15.3} accent="green" delay={0.15} />
          <MetricCard label="Revenue Today" value={(role === "manager" && managerLoc ? managerLoc.revenueToday : kpis.revenueImpact) / 1000} prefix="$" suffix="K" decimals={0} change={8.7} accent="blue" delay={0.2} />
          <MetricCard label="AI Confidence" value={kpis.aiConfidence} suffix="%" change={2.1} accent="blue" delay={0.25} />
        </div>
      </section>

      <div className="grid lg:grid-cols-5 gap-5 sm:gap-6">
        <div className="lg:col-span-3">
          <LiveOrdersFeed />
        </div>
        <div className="lg:col-span-2 space-y-3">
          <div className="flex items-center justify-between px-1">
            <h3 className="font-semibold text-[15px]">AI Recommendations</h3>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-bucees-red bg-bucees-red-dim px-2 py-0.5 rounded-full">
              Explainable AI
            </span>
          </div>
          <div className="space-y-3 max-h-[480px] overflow-y-auto pr-1">
            {scopedRecs.length === 0 ? (
              <div className="compass-card p-6 text-center">
                <p className="text-sm text-text-secondary">No open recommendations for this site.</p>
                <Link href="/operations" className="text-xs text-bucees-red mt-2 inline-block">
                  Review operations forecast →
                </Link>
              </div>
            ) : (
              scopedRecs.slice(0, 4).map((rec, i) => <RecommendationCard key={rec.id} rec={rec} index={i} />)
            )}
          </div>
        </div>
      </div>

      {auditTrail.length > 0 && (
        <div className="compass-card p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-[15px]">Decision audit trail</h3>
            <span className="text-[10px] font-semibold text-cisco-blue">Cisco AI Defense</span>
          </div>
          <ul className="space-y-2 max-h-40 overflow-y-auto">
            {auditTrail.slice(0, 6).map((e) => (
              <li key={e.id} className="text-xs text-text-secondary flex flex-wrap gap-x-2 gap-y-1 border-b border-border/60 pb-2">
                <span className="font-medium text-text-primary">{e.action}</span>
                <span className="truncate">{e.detail}</span>
                {e.ciscoValidated && <span className="text-cisco-blue">Validated</span>}
                <span className="text-text-tertiary ml-auto">{new Date(e.ts).toLocaleTimeString()}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid sm:grid-cols-3 gap-3 sm:gap-4"
      >
        {[
          { label: "Network Revenue Today", value: formatCurrency(kpis.revenueImpact), accent: "text-bucees-red", href: "/operations" },
          { label: "Avg AI Confidence", value: `${kpis.aiConfidence}%`, accent: "text-success", href: "/command-center" },
          { label: "Food Waste Prevented", value: `${kpis.wastePreventedToday.toLocaleString()} lbs`, accent: "text-bucees-red", href: "/sustainability" },
        ].map((stat) => (
          <Link key={stat.label} href={stat.href} className="compass-card p-5 text-center compass-card-interactive block">
            <p className="text-[11px] font-medium text-text-tertiary uppercase tracking-wider mb-2">{stat.label}</p>
            <p className={`text-xl font-bold tabular-nums ${stat.accent}`}>{stat.value}</p>
          </Link>
        ))}
      </motion.div>
    </div>
  );
}
