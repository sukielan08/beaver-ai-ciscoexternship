"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValueEvent, useSpring, useTransform } from "framer-motion";

interface AnimatedNumberProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

function formatValue(v: number, decimals: number, prefix: string, suffix: string) {
  const formatted = decimals > 0 ? v.toFixed(decimals) : Math.round(v).toLocaleString();
  return `${prefix}${formatted}${suffix}`;
}

export function AnimatedNumber({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  className,
}: AnimatedNumberProps) {
  const spring = useSpring(value, { stiffness: 80, damping: 20 });
  const display = useTransform(spring, (v) => formatValue(v, decimals, prefix, suffix));
  const [text, setText] = useState(() => formatValue(value, decimals, prefix, suffix));

  useEffect(() => {
    spring.set(value);
  }, [value, spring]);

  useMotionValueEvent(display, "change", setText);

  return <motion.span className={className}>{text}</motion.span>;
}
