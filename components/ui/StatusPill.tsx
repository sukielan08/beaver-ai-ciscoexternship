"use client";

import { cn } from "@/lib/utils";

type StatusType = "active" | "paused" | "ended" | "pending" | "paid" | "billed" | "over_budget" | "live";

const statusStyles: Record<StatusType, string> = {
  active: "bg-accent-dim text-accent",
  live: "bg-accent-dim text-accent",
  paused: "bg-amber-dim text-amber",
  pending: "bg-amber-dim text-amber",
  ended: "bg-surface-light text-text-secondary",
  paid: "bg-accent-dim text-accent",
  billed: "bg-surface-light text-text-primary",
  over_budget: "bg-danger-dim text-danger",
};

const statusLabels: Record<StatusType, string> = {
  active: "Active",
  live: "Live",
  paused: "Paused",
  pending: "Pending",
  ended: "Ended",
  paid: "Paid",
  billed: "Billed",
  over_budget: "Over Budget",
};

interface StatusPillProps {
  status: StatusType;
  className?: string;
}

export function StatusPill({ status, className }: StatusPillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium tracking-wide uppercase",
        statusStyles[status] || statusStyles.ended,
        className
      )}
    >
      {(status === "active" || status === "live") && (
        <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
      )}
      {statusLabels[status] || status}
    </span>
  );
}
