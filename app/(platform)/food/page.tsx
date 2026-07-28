"use client";

import { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { PageHeader, LiveBadge } from "@/components/nexus/PageHeader";
import { FOOD_ITEMS } from "@/lib/nexus-data";
import { computeSalesPct, useNexusStore } from "@/lib/nexus-store";
import { toast } from "@/components/nexus/Toast";
import { cn } from "@/lib/utils";
import { AnimatedNumber } from "@/components/nexus/AnimatedNumber";

const BAR_SPRING = { type: "spring" as const, stiffness: 110, damping: 22, mass: 0.75 };

/** Bar fills on a 0–250% scale so overstock never pins at 100%. */
const STOCK_DEMAND_BAR_MAX = 250;

function stockDemandRatio(stock: number, demand: number) {
  return Math.round((stock / Math.max(1, demand)) * 100);
}

function stockDemandBarColor(ratioPct: number) {
  if (ratioPct > 130) return "bg-danger";
  if (ratioPct > 95) return "bg-warning";
  if (ratioPct < 45) return "bg-cisco-blue";
  return "bg-success";
}

function stockDemandTextColor(ratioPct: number) {
  if (ratioPct > 130) return "text-danger";
  if (ratioPct > 95) return "text-warning";
  if (ratioPct < 45) return "text-cisco-blue";
  return "text-success";
}

function wasteBarColor(pct: number) {
  if (pct > 50) return "bg-danger";
  if (pct > 30) return "bg-warning";
  return "bg-success";
}

function salesBarColor(pct: number) {
  if (pct >= 70) return "bg-success";
  if (pct >= 40) return "bg-warning";
  return "bg-cisco-blue";
}

function wasteTextColor(pct: number) {
  if (pct > 50) return "text-danger";
  if (pct > 30) return "text-warning";
  return "text-success";
}

function salesTextColor(pct: number) {
  if (pct >= 70) return "text-success";
  if (pct >= 40) return "text-warning";
  return "text-cisco-blue";
}

function LiveMetricBar({
  value,
  colorClass,
  max = 100,
}: {
  value: number;
  colorClass: string;
  max?: number;
}) {
  const pct = Math.min(99, Math.max(4, (value / max) * 100));

  return (
    <div className="h-1.5 rounded-full bg-surface-hover overflow-hidden">
      <motion.div
        className={cn("h-full rounded-full", colorClass)}
        initial={false}
        animate={{ width: `${pct}%` }}
        transition={BAR_SPRING}
      />
    </div>
  );
}

type FoodCardItem = {
  id: string;
  name: string;
  category: string;
  unit: string;
  currentStock: number;
  predictedDemand: number;
  wasteRisk: number;
  salesPct: number;
  stockDemandRatio: number;
};

function FoodItemCard({
  item,
  index,
  selected,
  cardRef,
  onAdjust,
}: {
  item: FoodCardItem;
  index: number;
  selected: boolean;
  cardRef: (el: HTMLDivElement | null) => void;
  onAdjust: (id: string, direction: -1 | 1) => void;
}) {
  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      className={cn(
        "compass-card p-5 transition-all",
        selected && "ring-2 ring-bucees-red/30 border-bucees-red/30"
      )}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-surface-hover border border-border flex items-center justify-center shrink-0">
          <span className="text-[10px] font-bold text-text-tertiary">
            {item.category.slice(0, 2).toUpperCase()}
          </span>
        </div>
        <div>
          <h4 className="font-semibold text-[15px]">{item.name}</h4>
          <p className="text-xs text-text-tertiary">{item.category}</p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-text-secondary">Stock</span>
          <span className="font-medium tabular-nums">
            <AnimatedNumber value={item.currentStock} /> {item.unit}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-text-secondary">Predicted Demand</span>
          <span className="font-medium tabular-nums text-bucees-red">
            <AnimatedNumber value={item.predictedDemand} />
          </span>
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-text-tertiary">Stock vs demand</span>
            <span className={cn("font-medium tabular-nums", stockDemandTextColor(item.stockDemandRatio))}>
              <AnimatedNumber value={item.stockDemandRatio} suffix="%" />
            </span>
          </div>
          <LiveMetricBar
            value={item.stockDemandRatio}
            max={STOCK_DEMAND_BAR_MAX}
            colorClass={stockDemandBarColor(item.stockDemandRatio)}
          />
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-text-tertiary">Waste Risk</span>
            <span className={cn("font-medium tabular-nums", wasteTextColor(item.wasteRisk))}>
              <AnimatedNumber value={item.wasteRisk} suffix="%" />
            </span>
          </div>
          <LiveMetricBar value={item.wasteRisk} colorClass={wasteBarColor(item.wasteRisk)} />
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-text-tertiary">Sales</span>
            <span className={cn("font-medium tabular-nums", salesTextColor(item.salesPct))}>
              <AnimatedNumber value={item.salesPct} suffix="%" />
            </span>
          </div>
          <LiveMetricBar value={item.salesPct} colorClass={salesBarColor(item.salesPct)} />
        </div>

        <div className="flex gap-2 pt-1">
          <button
            type="button"
            onClick={() => onAdjust(item.id, -1)}
            className="flex-1 h-8 text-[11px] font-semibold rounded-lg border border-border hover:border-bucees-red/30 hover:bg-bucees-red-dim"
          >
            Reduce 25%
          </button>
          <button
            type="button"
            onClick={() => onAdjust(item.id, 1)}
            className="flex-1 h-8 text-[11px] font-semibold rounded-lg bg-bucees-red text-white hover:bg-bucees-red-dark"
          >
            Boost 25%
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function FoodIntelligencePage() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const foodItems = useNexusStore((s) => s.foodItems);
  const adjustFoodProduction = useNexusStore((s) => s.adjustFoodProduction);

  const items = useMemo(
    () =>
      FOOD_ITEMS.map((item) => {
        const live = foodItems.find((f) => f.id === item.id);
        const currentStock = live?.currentStock ?? item.currentStock;
        const predictedDemand = live?.predictedDemand ?? item.predictedDemand;
        const wasteRisk = live?.wasteRisk ?? item.wasteRisk;
        const freshnessScore = live?.freshnessScore ?? item.freshnessScore;
        const unitsSold = live?.unitsSold ?? 0;
        const salesPct = computeSalesPct({
          currentStock,
          predictedDemand,
          wasteRisk,
          freshnessScore,
          unitsSold,
        });
        return {
          id: item.id,
          name: item.name,
          category: item.category,
          unit: item.unit,
          predictedDemand,
          currentStock,
          wasteRisk,
          salesPct,
          stockDemandRatio: stockDemandRatio(currentStock, predictedDemand),
        };
      }),
    [foodItems]
  );

  function focusItem(id: string) {
    setSelectedId(id);
    cardRefs.current[id]?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function adjustProduction(id: string, direction: -1 | 1) {
    const result = adjustFoodProduction(id, direction * 0.25);
    if (!result) return;
    const units = Math.abs(result.delta);
    toast(
      direction > 0
        ? `Stock increased for ${result.name} (+${units} units)`
        : `Stock reduced for ${result.name} (−${units} units)`
    );
  }

  return (
    <div className="space-y-8">
      <PageHeader
        badge="Fresh Food Intelligence"
        title="Food Production Command Center"
        subtitle="Control kitchen stock in real time — Boost and Reduce update live inventory as guests buy."
        actions={<LiveBadge label="Live" />}
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((item, i) => (
          <FoodItemCard
            key={item.id}
            item={item}
            index={i}
            selected={selectedId === item.id}
            cardRef={(el) => {
              cardRefs.current[item.id] = el;
            }}
            onAdjust={adjustProduction}
          />
        ))}
      </div>

      <div className="compass-card-elevated p-6">
        <h3 className="font-semibold mb-1">Waste Prevention Heatmap</h3>
        <p className="text-sm text-text-secondary mb-6">
          Click a cell to jump to that item — highest overproduction risk in the next 4 hours
        </p>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
          {items.map((item) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => focusItem(item.id)}
              layout
              initial={false}
              animate={{
                scale: selectedId === item.id ? 1.04 : 1,
              }}
              transition={BAR_SPRING}
              className={cn(
                "aspect-square rounded-xl flex flex-col items-center justify-center text-center p-2 border transition-colors",
                selectedId === item.id && "ring-2 ring-bucees-red/40",
                item.wasteRisk > 60
                  ? "bg-danger-dim border-danger/30"
                  : item.wasteRisk > 35
                    ? "bg-warning-dim border-warning/30"
                    : "bg-success-dim border-success/20"
              )}
            >
              <span className="text-[10px] font-bold text-text-secondary">
                {item.name.split(" ")[0].slice(0, 3).toUpperCase()}
              </span>
              <span className="text-[10px] text-text-tertiary tabular-nums">
                <AnimatedNumber value={item.wasteRisk} suffix="%" />
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
