"use client";

import { cn } from "@/lib/utils";

interface SkeletonLoaderProps {
  className?: string;
  variant?: "card" | "line" | "circle" | "chart";
}

export function SkeletonLoader({ className, variant = "line" }: SkeletonLoaderProps) {
  const baseClass = "bg-surface-light rounded animate-pulse";

  if (variant === "card") {
    return (
      <div className={cn("card p-6 space-y-4", className)}>
        <div className={cn(baseClass, "h-4 w-24")} />
        <div className={cn(baseClass, "h-8 w-32")} />
        <div className={cn(baseClass, "h-16 w-full")} />
      </div>
    );
  }

  if (variant === "circle") {
    return <div className={cn(baseClass, "h-10 w-10 rounded-full", className)} />;
  }

  if (variant === "chart") {
    const barHeights = [65, 42, 88, 35, 71, 50, 93, 28, 77, 55, 84, 40];
    return (
      <div className={cn("card p-6 space-y-3", className)}>
        <div className={cn(baseClass, "h-4 w-32")} />
        <div className="flex items-end gap-1 h-24">
          {barHeights.map((h, i) => (
            <div
              key={i}
              className={cn(baseClass, "flex-1")}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    );
  }

  return <div className={cn(baseClass, "h-4 w-full", className)} />;
}
