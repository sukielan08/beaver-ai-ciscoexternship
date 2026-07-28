"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/nexus/PageHeader";
import { FOOD_ITEMS } from "@/lib/nexus-data";
import { useNexusStore } from "@/lib/nexus-store";
import { toast } from "@/components/nexus/Toast";
import { cn } from "@/lib/utils";

type SortKey = "name" | "stock" | "demand" | "status";

export default function InventoryPage() {
  const [category, setCategory] = useState("All");
  const [sortKey, setSortKey] = useState<SortKey>("status");
  const [reordered, setReordered] = useState<string[]>([]);
  const pushAudit = useNexusStore((s) => s.pushAudit);
  const foodItems = useNexusStore((s) => s.foodItems);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(FOOD_ITEMS.map((i) => i.category)))],
    []
  );

  const rows = useMemo(() => {
    const mapped = FOOD_ITEMS
      .filter((item) => category === "All" || item.category === category)
      .map((item) => {
        const live = foodItems.find((f) => f.id === item.id);
        const currentStock = live?.currentStock ?? item.currentStock;
        const predictedDemand = live?.predictedDemand ?? item.predictedDemand;
        const ratio = currentStock / predictedDemand;
        const status = ratio < 0.5 ? "critical" : ratio < 0.8 ? "low" : "healthy";
        return { ...item, currentStock, predictedDemand, ratio, status };
      });

    const rank = { critical: 0, low: 1, healthy: 2 };
    return mapped.sort((a, b) => {
      if (sortKey === "name") return a.name.localeCompare(b.name);
      if (sortKey === "stock") return a.currentStock - b.currentStock;
      if (sortKey === "demand") return b.predictedDemand - a.predictedDemand;
      return rank[a.status as keyof typeof rank] - rank[b.status as keyof typeof rank];
    });
  }, [category, sortKey, foodItems]);

  function reorder(id: string, name: string) {
    if (reordered.includes(id)) {
      toast(`Reorder already submitted for ${name}`, "info");
      return;
    }
    setReordered((r) => [...r, id]);
    pushAudit({
      action: "Inventory reorder",
      detail: name,
      ciscoValidated: true,
      impact: { revenue: 1200 },
    });
    toast(`Validated by Cisco AI Defense · Reorder submitted for ${name}`);
  }

  return (
    <div className="space-y-8">
      <PageHeader
        badge="Inventory Management"
        title="Network Inventory Health"
        subtitle="Real-time stock levels and AI-predicted reorder points across all categories."
      />

      <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={cn(
                "h-8 px-3 rounded-lg text-xs font-semibold border transition-colors",
                category === c
                  ? "bg-bucees-red text-white border-bucees-red"
                  : "border-border hover:border-bucees-red/30"
              )}
            >
              {c}
            </button>
          ))}
        </div>
        <label className="text-xs text-text-secondary flex items-center gap-2">
          Sort by
          <select
            value={sortKey}
            onChange={(e) => setSortKey(e.target.value as SortKey)}
            className="h-8 px-2 rounded-lg border border-border bg-surface-elevated text-sm"
          >
            <option value="status">Status</option>
            <option value="name">Name</option>
            <option value="stock">Stock</option>
            <option value="demand">Demand</option>
          </select>
        </label>
      </div>

      <div className="compass-card overflow-x-auto">
        <table className="w-full text-sm min-w-[640px]">
          <thead>
            <tr className="border-b border-border text-text-tertiary text-xs uppercase tracking-wider">
              <th className="text-left p-4 font-medium">Product</th>
              <th className="text-left p-4 font-medium">Category</th>
              <th className="text-right p-4 font-medium">Stock</th>
              <th className="text-right p-4 font-medium">Predicted Demand</th>
              <th className="text-right p-4 font-medium">Status</th>
              <th className="text-right p-4 font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-sm text-text-secondary">
                  No inventory rows match this filter.{" "}
                  <button type="button" onClick={() => setCategory("All")} className="text-bucees-red">
                    Clear filter
                  </button>
                </td>
              </tr>
            ) : (
              rows.map((item) => (
              <tr key={item.id} className="border-b border-border hover:bg-surface-hover transition-colors">
                <td className="p-4 font-medium">{item.name}</td>
                <td className="p-4 text-text-secondary">{item.category}</td>
                <td className="p-4 text-right tabular-nums">{item.currentStock}</td>
                <td className="p-4 text-right tabular-nums text-bucees-red">{item.predictedDemand}</td>
                <td className="p-4 text-right">
                  <span className={cn(
                    "text-xs font-semibold px-2 py-1 rounded-full",
                    item.status === "healthy" ? "bg-success-dim text-success" :
                    item.status === "low" ? "bg-warning-dim text-warning" :
                    "bg-danger-dim text-danger"
                  )}>
                    {item.status === "healthy" ? "Adequate" : item.status === "low" ? "Low Stock" : "Reorder Now"}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <button
                    type="button"
                    onClick={() => reorder(item.id, item.name)}
                    disabled={reordered.includes(item.id) || item.status === "healthy"}
                    className="text-xs h-8 px-3 rounded-lg border border-border hover:border-bucees-red/30 hover:bg-bucees-red-dim disabled:opacity-40 transition-colors"
                  >
                    {reordered.includes(item.id) ? "Ordered" : "Reorder"}
                  </button>
                </td>
              </tr>
            ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
