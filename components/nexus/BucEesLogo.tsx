import Image from "next/image";
import { cn } from "@/lib/utils";

interface BucEesLogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  className?: string;
}

const sizes = {
  sm: { img: 32, text: "text-[15px]" },
  md: { img: 40, text: "text-lg" },
  lg: { img: 56, text: "text-2xl" },
};

export function BucEesLogo({ size = "md", showText = true, className }: BucEesLogoProps) {
  const s = sizes[size];
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <Image
        src="/logos/bucees-logo.png"
        alt="Buc-ee's"
        width={s.img}
        height={s.img}
        className="rounded-full shrink-0"
        priority
      />
      {showText && (
        <div className={cn("font-semibold tracking-tight leading-none", s.text)}>
          <span>Buc-ee&apos;s</span>
          <span className="text-bucees-red ml-1.5">Beaver AI</span>
        </div>
      )}
    </div>
  );
}

/** Inline Cisco bridge + wordmark — transparent, works on light and dark */
function CiscoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-label="Cisco"
      role="img"
    >
      <g fill="#1BA0D7">
        <rect x="18" y="18" width="5.5" height="8" rx="2.75" />
        <rect x="27" y="12" width="5.5" height="14" rx="2.75" />
        <rect x="36" y="6" width="5.5" height="20" rx="2.75" />
        <rect x="45" y="12" width="5.5" height="14" rx="2.75" />
        <rect x="54" y="18" width="5.5" height="8" rx="2.75" />
        <rect x="63" y="12" width="5.5" height="14" rx="2.75" />
        <rect x="72" y="6" width="5.5" height="20" rx="2.75" />
        <rect x="81" y="12" width="5.5" height="14" rx="2.75" />
        <rect x="90" y="18" width="5.5" height="8" rx="2.75" />
      </g>
      <text
        x="60"
        y="42"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="14"
        fontWeight="700"
        letterSpacing="2.5"
        fill="#E2231A"
      >
        CISCO
      </text>
    </svg>
  );
}

export function CiscoBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 h-8 px-3 rounded-full",
        "border border-border bg-surface",
        "transition-colors hover:border-border-light",
        className
      )}
    >
      <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-text-tertiary leading-none">
        Powered by
      </span>
      <CiscoMark className="h-[18px] w-auto" />
    </span>
  );
}
