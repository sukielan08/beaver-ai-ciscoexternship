"use client";

import { AnimatedNumber } from "./AnimatedNumber";
import { SparklineChart } from "./SparklineChart";

interface MetricCardProps {
  title: string;
  value: number;
  format?: (v: number) => string;
  change?: number;
  changeLabel?: string;
  sparklineData?: number[];
  sparklineColor?: string;
  icon?: React.ReactNode;
  suffix?: string;
  prefix?: string;
  className?: string;
}

export function MetricCard({
  title,
  value,
  format,
  change,
  changeLabel,
  sparklineData,
  sparklineColor = "#00E5A0",
  icon,
  suffix,
  prefix,
  className = "",
}: MetricCardProps) {
  const isPositive = change !== undefined && change >= 0;

  return (
    <div className={`card p-4 flex flex-col gap-2.5 ${className}`}>
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-medium text-text-secondary uppercase tracking-wider">
          {title}
        </span>
        {icon && <span className="text-text-tertiary">{icon}</span>}
      </div>

      <div className="flex items-end justify-between gap-3">
        <div className="flex items-baseline gap-1 min-w-0">
          {prefix && (
            <span className="text-base font-mono text-text-secondary">{prefix}</span>
          )}
          <AnimatedNumber
            value={value}
            format={format || ((v) => v.toLocaleString("en-US", { maximumFractionDigits: 0 }))}
            className="text-xl font-bold font-mono text-text-primary"
          />
          {suffix && (
            <span className="text-xs font-mono text-text-tertiary ml-0.5">{suffix}</span>
          )}
        </div>

        {sparklineData && sparklineData.length > 0 && (
          <SparklineChart data={sparklineData} color={sparklineColor} height={24} width={72} />
        )}
      </div>

      {change !== undefined && (
        <div className="flex items-center gap-1.5">
          <span
            className={`text-[11px] font-mono font-medium ${
              isPositive ? "text-accent" : "text-danger"
            }`}
          >
            {isPositive ? "+" : ""}{Math.abs(change).toFixed(1)}%
          </span>
          {changeLabel && (
            <span className="text-[11px] text-text-tertiary">{changeLabel}</span>
          )}
        </div>
      )}
    </div>
  );
}
