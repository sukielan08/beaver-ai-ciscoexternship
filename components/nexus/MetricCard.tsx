"use client";

import { motion } from "framer-motion";
import { AnimatedNumber } from "./AnimatedNumber";
import { SparklineChart } from "./SparklineChart";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  change?: number;
  sparkline?: number[];
  accent?: "blue" | "red" | "green" | "amber" | "default";
  className?: string;
  delay?: number;
}

const accentStyles = {
  blue: { border: "border-cisco-blue/20", bg: "bg-cisco-blue-dim", dot: "bg-cisco-blue" },
  red: { border: "border-bucees-red/15", bg: "bg-bucees-red-dim", dot: "bg-bucees-red" },
  green: { border: "border-success/15", bg: "bg-success-dim", dot: "bg-success" },
  amber: { border: "border-warning/15", bg: "bg-warning-dim", dot: "bg-warning" },
  default: { border: "border-border", bg: "bg-surface-hover", dot: "bg-text-tertiary" },
};

export function MetricCard({
  label, value, prefix, suffix, decimals = 0, change, sparkline, accent = "default", className, delay = 0,
}: MetricCardProps) {
  const style = accentStyles[accent];
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={cn("compass-card p-4 sm:p-5 flex flex-col gap-2 sm:gap-3 compass-card-interactive", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] sm:text-xs text-text-secondary font-medium leading-tight">{label}</span>
        <span className={cn("w-2 h-2 rounded-full shrink-0", style.dot)} />
      </div>
      <div className="flex items-end justify-between gap-3">
        <div>
          <div className="text-xl sm:text-2xl font-semibold tabular-nums tracking-tight">
            <AnimatedNumber value={value} prefix={prefix} suffix={suffix} decimals={decimals} />
          </div>
          {change !== undefined && (
            <span className={cn("text-[11px] font-medium mt-0.5 inline-block", change >= 0 ? "text-success" : "text-danger")}>
              {change >= 0 ? "↑" : "↓"} {Math.abs(change).toFixed(1)}%
            </span>
          )}
        </div>
        {sparkline && <SparklineChart data={sparkline} width={72} height={28} />}
      </div>
    </motion.div>
  );
}
