"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useNexusStore, type LiveOrder } from "@/lib/nexus-store";
import { LiveBadge } from "@/components/nexus/PageHeader";
import { cn, formatCurrency } from "@/lib/utils";

const SOURCE_STYLE: Record<LiveOrder["source"], string> = {
  sale: "bg-success-dim text-success",
  boost: "bg-bucees-red-dim text-bucees-red",
  reduce: "bg-warning-dim text-warning",
  system: "bg-cisco-blue-dim text-cisco-blue",
};

const SOURCE_LABEL: Record<LiveOrder["source"], string> = {
  sale: "Sale",
  boost: "Stock ↑",
  reduce: "Stock ↓",
  system: "System",
};

export function LiveOrdersFeed({ className }: { className?: string }) {
  const liveOrders = useNexusStore((s) => s.liveOrders);

  return (
    <div className={cn("compass-card-elevated flex flex-col overflow-hidden min-h-[480px]", className)}>
      <div className="px-5 py-4 border-b border-border flex items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <h3 className="font-semibold text-[15px]">Live Feed</h3>
            <LiveBadge label="Live" />
          </div>
          <p className="text-xs text-text-tertiary">
            POS orders + kitchen stock moves · synced with Food Intelligence
          </p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-2 max-h-[520px]">
        {liveOrders.length === 0 ? (
          <div className="h-full min-h-[280px] flex flex-col items-center justify-center text-center px-6">
            <p className="text-sm text-text-secondary">Waiting for live orders…</p>
            <p className="text-xs text-text-tertiary mt-1">
              Sales and Boost/Reduce actions will stream here in real time.
            </p>
          </div>
        ) : (
          <AnimatePresence initial={false} mode="popLayout">
            {liveOrders.map((order) => (
              <motion.div
                key={order.id}
                layout
                initial={{ opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.28 }}
                className="rounded-xl border border-border bg-surface-elevated p-3.5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-semibold">{order.itemName}</span>
                      <span className={cn("text-[10px] font-semibold px-1.5 py-0.5 rounded-md", SOURCE_STYLE[order.source])}>
                        {SOURCE_LABEL[order.source]}
                      </span>
                    </div>
                    <p className="text-xs text-text-secondary mt-1 truncate">{order.location}</p>
                    {order.note && <p className="text-[11px] text-text-tertiary mt-0.5">{order.note}</p>}
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-semibold tabular-nums">
                      {order.source === "sale"
                        ? formatCurrency(order.amount)
                        : `${order.source === "reduce" ? "−" : "+"}${order.qty}`}
                    </p>
                    <p className="text-[10px] text-text-tertiary mt-0.5">
                      {order.source === "sale" ? `×${order.qty}` : "units"}
                    </p>
                  </div>
                </div>
                <p className="text-[10px] text-text-tertiary mt-2">
                  {new Date(order.ts).toLocaleTimeString()}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
