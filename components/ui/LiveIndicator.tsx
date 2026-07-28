"use client";

interface LiveIndicatorProps {
  className?: string;
  label?: string;
}

export function LiveIndicator({ className = "", label = "LIVE" }: LiveIndicatorProps) {
  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 animate-ping" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
      </span>
      <span className="text-xs font-mono font-semibold tracking-widest text-accent uppercase">
        {label}
      </span>
    </div>
  );
}
