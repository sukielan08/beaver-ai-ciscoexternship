"use client";

import { motion } from "framer-motion";

interface GaugeChartProps {
  value: number;
  max: number;
  label?: string;
  color?: string;
  size?: number;
  className?: string;
}

export function GaugeChart({
  value,
  max,
  label,
  color = "#00E5A0",
  size = 120,
  className = "",
}: GaugeChartProps) {
  const percentage = Math.min(value / max, 1);
  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = Math.PI * radius;
  const offset = circumference * (1 - percentage);

  let gaugeColor = color;
  if (percentage > 0.9) gaugeColor = "#FF4757";
  else if (percentage > 0.7) gaugeColor = "#F5A623";

  return (
    <div className={`flex flex-col items-center gap-2 ${className}`}>
      <svg width={size} height={size / 2 + 10} viewBox={`0 0 ${size} ${size / 2 + 10}`}>
        <path
          d={`M ${strokeWidth / 2} ${size / 2} A ${radius} ${radius} 0 0 1 ${
            size - strokeWidth / 2
          } ${size / 2}`}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        <motion.path
          d={`M ${strokeWidth / 2} ${size / 2} A ${radius} ${radius} 0 0 1 ${
            size - strokeWidth / 2
          } ${size / 2}`}
          fill="none"
          stroke={gaugeColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      </svg>
      {label && (
        <span className="text-xs text-text-secondary font-medium">{label}</span>
      )}
    </div>
  );
}
