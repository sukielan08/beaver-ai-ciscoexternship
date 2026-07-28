"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { PageHeader, StatusDot } from "@/components/nexus/PageHeader";
import { LOCATIONS } from "@/lib/nexus-data";
import { useNexusStore } from "@/lib/nexus-store";
import { formatCurrency, formatNumber } from "@/lib/utils";

export default function LocationsPage() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "healthy" | "warning" | "critical">("all");
  const role = useNexusStore((s) => s.role);
  const selectedLocationId = useNexusStore((s) => s.selectedLocationId);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return LOCATIONS.filter((loc) => {
      if (role === "manager" && selectedLocationId && loc.id !== selectedLocationId) return false;
      if (statusFilter !== "all" && loc.status !== statusFilter) return false;
      if (!q) return true;
      return (
        loc.name.toLowerCase().includes(q) ||
        loc.city.toLowerCase().includes(q) ||
        loc.state.toLowerCase().includes(q)
      );
    });
  }, [query, statusFilter, role, selectedLocationId]);

  return (
    <div className="space-y-8">
      <PageHeader
        badge="Location Network"
        title="All Travel Centers"
        subtitle={
          role === "manager"
            ? "Your assigned travel center overview."
            : `${LOCATIONS.length} Buc-ee's locations across the United States.`
        }
      />

      <div className="flex flex-col sm:flex-row gap-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by city, name, or state..."
          className="input-field flex-1"
        />
        <div className="flex gap-2 flex-wrap">
          {(["all", "healthy", "warning", "critical"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatusFilter(s)}
              className={`h-11 px-3 rounded-xl text-xs font-semibold border capitalize transition-colors ${
                statusFilter === s
                  ? "bg-bucees-red text-white border-bucees-red"
                  : "border-border hover:border-bucees-red/30"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((loc, i) => (
          <motion.div
            key={loc.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
          >
            <Link href={`/locations/${loc.id}`} className="block compass-card p-5 hover:border-border-light transition-all group">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <StatusDot status={loc.status} />
                  <h3 className="font-semibold group-hover:text-bucees-red transition-colors">{loc.name}</h3>
                </div>
                <span className="text-xs text-text-tertiary">{loc.state}</span>
              </div>
              <p className="text-xs text-text-secondary mb-4">{loc.address}, {loc.city}</p>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div><span className="text-text-tertiary">Customers</span><p className="font-medium tabular-nums">{formatNumber(loc.currentCustomers)}</p></div>
                <div><span className="text-text-tertiary">Revenue</span><p className="font-medium tabular-nums">{formatCurrency(loc.revenueToday)}</p></div>
                <div><span className="text-text-tertiary">AI Confidence</span><p className="font-medium">{loc.aiConfidence}%</p></div>
                <div><span className="text-text-tertiary">Pumps</span><p className="font-medium">{loc.pumps}</p></div>
              </div>
              <p className="text-xs text-bucees-red mt-4 font-medium">Open location →</p>
            </Link>
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-sm text-text-secondary py-10">No locations match your filters.</p>
      )}
    </div>
  );
}
