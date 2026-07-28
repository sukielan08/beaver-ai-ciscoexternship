"use client";

import { cn } from "@/lib/utils";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  badge?: string;
  actions?: React.ReactNode;
}

export function PageHeader({ title, subtitle, badge, actions }: PageHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
      <div>
        {badge && (
          <span className="inline-block text-[11px] font-semibold uppercase tracking-widest text-bucees-red mb-2">
            {badge}
          </span>
        )}
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">{title}</h1>
        {subtitle && <p className="text-text-secondary mt-1.5 text-[15px] max-w-2xl">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-3 shrink-0">{actions}</div>}
    </div>
  );
}

export function LiveBadge({ label = "Live network" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-success" title="Live operational feed">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-40" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-success" />
      </span>
      {label}
    </span>
  );
}

export function StatusDot({ status }: { status: "healthy" | "warning" | "critical" }) {
  const colors = { healthy: "bg-success", warning: "bg-warning", critical: "bg-danger" };
  return <span className={cn("w-2 h-2 rounded-full", colors[status])} />;
}
