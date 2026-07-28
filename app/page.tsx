"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { BucEesLogo, CiscoBadge } from "@/components/nexus/BucEesLogo";
import { FeatureShowcase } from "@/components/nexus/FeatureShowcase";
import { VirtualBeaverAssistant } from "@/components/nexus/VirtualBeaverAssistant";
import { GLOBAL_KPIS } from "@/lib/nexus-data";

const CAPABILITIES = [
  {
    title: "Predictive Operations",
    desc: "AI forecasts food, fuel, and traffic demand 24 hours ahead with weather and event overlays.",
    icon: (
      <svg className="w-6 h-6 text-bucees-red" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
      </svg>
    ),
  },
  {
    title: "Fresh Food Intelligence",
    desc: "Reduce waste with real-time production optimization across every SKU.",
    icon: (
      <svg className="w-6 h-6 text-bucees-red" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M18 8h1a4 4 0 010 8h-1M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z"/>
      </svg>
    ),
  },
  {
    title: "Cisco AI Defense",
    desc: "Enterprise-grade security for every AI decision — prompt injection blocking, anomaly detection, RBAC.",
    icon: (
      <svg className="w-6 h-6 text-cisco-blue" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
  },
  {
    title: "Location Intelligence",
    desc: "Live operational views for every travel center — floor layout, pumps, kitchen, and checkout lines.",
    icon: (
      <svg className="w-6 h-6 text-bucees-red" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
      </svg>
    ),
  },
];

const TICKER_ITEMS = [
  "12 locations online",
  "AI demand forecast active",
  "Cisco Security Cloud",
  "Real-time food optimization",
  "Digital twin sync",
  "Zero-trust AI pipeline",
];

const PROBLEM_STATS = [
  {
    value: "66.2M",
    unit: "tons",
    label: "Food wasted annually in the U.S.",
    context: "Retail, foodservice, and travel-center operations contribute billions of pounds of preventable loss each year.",
    source: "USDA Economic Research Service",
  },
  {
    value: "$218B",
    unit: "",
    label: "Annual cost of food waste nationwide",
    context: "Spoilage, overproduction, and demand misalignment erode margin across high-volume food operations.",
    source: "ReFED · U.S. food system",
  },
  {
    value: "38%",
    unit: "",
    label: "Of prepared food lost before sale",
    context: "Hot food, bakery, and fresh categories are especially volatile without real-time demand signals.",
    source: "Industry foodservice benchmarks",
  },
  {
    value: "24/7",
    unit: "",
    label: "Demand volatility at travel centers",
    context: "Traffic surges from weather, holidays, and corridor events make static production plans obsolete.",
    source: "Highway retail operations",
  },
  {
    value: "8.4",
    unit: "min",
    label: "Peak checkout wait — industry average",
    context: "Understaffed registers and unpredictable rushes degrade guest experience and throughput.",
    source: "Convenience & travel retail",
  },
  {
    value: "67%",
    unit: "",
    label: "Of operators lack unified AI policy controls",
    context: "Automated decisions without policy guardrails create security and compliance exposure at scale.",
    source: "Enterprise AI adoption surveys",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
};

function formatRevenue(n: number) {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `$${(n / 1_000).toFixed(0)}K`;
  return `$${n}`;
}

function HeroVisual() {
  const heroMetrics = [
    {
      label: "Customers Today",
      value: GLOBAL_KPIS.currentCustomers.toLocaleString(),
      delta: "+4.2%",
    },
    {
      label: "Revenue",
      value: formatRevenue(GLOBAL_KPIS.revenueImpact),
      delta: "+2.8%",
    },
    {
      label: "Waste Prevented",
      value: `${GLOBAL_KPIS.wastePreventedToday.toLocaleString()} lbs`,
      delta: "-18%",
    },
    {
      label: "AI Confidence",
      value: `${GLOBAL_KPIS.aiConfidence}%`,
      delta: "High",
    },
  ];

  return (
    <div className="relative w-full aspect-[4/3] max-w-lg mx-auto lg:mx-0 lg:ml-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="absolute inset-0 rounded-2xl border border-border bg-surface-elevated shadow-2xl shadow-bucees-red/10 overflow-hidden scan-line"
      >
        <div className="absolute inset-0 grid-pattern opacity-60" />
        <div className="relative p-5 sm:p-6 h-full flex flex-col">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-bucees-red animate-pulse" />
              <span className="text-[11px] font-semibold uppercase tracking-wider text-text-secondary">Live Network</span>
            </div>
            <span className="text-[10px] font-mono text-bucees-red tabular-nums">
              {GLOBAL_KPIS.locationsOnline} sites
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-4">
            {heroMetrics.map((m, i) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.08 }}
                className="rounded-xl border border-border bg-surface p-3"
              >
                <p className="text-[10px] text-text-tertiary mb-1">{m.label}</p>
                <p className="text-lg font-bold tabular-nums">{m.value}</p>
                <p className="text-[10px] font-medium text-success mt-0.5">{m.delta}</p>
              </motion.div>
            ))}
          </div>

          <div className="flex-1 rounded-xl border border-bucees-red/15 bg-bucees-red-dim p-4 flex flex-col min-h-0">
            <p className="text-[10px] font-semibold text-bucees-red uppercase tracking-wider mb-3 shrink-0">
              Demand Forecast — 24h
            </p>
            <div className="flex items-end justify-between gap-1 flex-1 min-h-[48px]">
              {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ delay: 0.6 + i * 0.05, duration: 0.5, ease: "easeOut" }}
                  className="flex-1 rounded-t bg-bucees-red/70 min-h-[4px]"
                />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function LandingPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);

  return (
    <div ref={containerRef} className="min-h-screen bg-background overflow-x-hidden">
      <div className="fixed inset-0 gradient-hero pointer-events-none" />
      <div className="fixed inset-0 grid-pattern opacity-40 pointer-events-none" />

      {/* Nav */}
      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-20 w-full border-b border-border glass"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <BucEesLogo size="md" />
          <div className="flex items-center gap-3">
            <CiscoBadge className="hidden sm:inline-flex" />
            <Link href="/login" className="btn-primary h-9 px-5 text-sm">
              Enter Platform
            </Link>
          </div>
        </div>
      </motion.nav>

      {/* Hero */}
      <section className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-16 sm:pt-24 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div style={{ y: heroY, opacity: heroOpacity }}>
            <motion.div
              custom={0}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="flex flex-wrap items-center gap-2 mb-6"
            >
              <span className="badge-brand">Cisco × Buc-ee&apos;s Partnership</span>
            </motion.div>

            <motion.h1
              custom={1}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.08] mb-6"
            >
              The Operating System for{" "}
              <span className="gradient-brand">Intelligent</span>{" "}
              <span className="text-bucees-red">Travel Centers</span>
            </motion.h1>

            <motion.p
              custom={2}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="text-base sm:text-lg text-text-secondary max-w-xl mb-6 leading-relaxed"
            >
              Beaver AI is the operations OS for Buc-ee&apos;s travel centers — predicting demand,
              cutting food waste, and securing every AI decision with Cisco AI Defense.
            </motion.p>

            <motion.div
              custom={2}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="grid grid-cols-3 gap-3 mb-8 max-w-xl"
            >
              {[
                { label: "Problem", value: "Waste & volatility", hint: "Food, fuel, labor" },
                { label: "Approach", value: "Predict → Act", hint: "Cisco-secured AI" },
                {
                  label: "Outcome",
                  value: `${GLOBAL_KPIS.wastePreventedToday.toLocaleString()} lbs`,
                  hint: "Waste prevented today",
                },
              ].map((item) => (
                <div key={item.label} className="rounded-xl border border-border bg-surface-elevated/80 p-3">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-bucees-red mb-1">{item.label}</p>
                  <p className="text-sm font-semibold leading-tight">{item.value}</p>
                  <p className="text-[10px] text-text-tertiary mt-1">{item.hint}</p>
                </div>
              ))}
            </motion.div>

            <motion.div
              custom={3}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="flex flex-col sm:flex-row gap-3"
            >
              <Link href="/login" className="btn-primary h-12 px-8 text-[15px] rounded-2xl shadow-lg shadow-bucees-red/20">
                Launch Dashboard
              </Link>
              <Link href="/login" className="btn-secondary h-12 px-8 text-[15px] rounded-2xl">
                Manager Sign In
              </Link>
            </motion.div>
          </motion.div>

          <HeroVisual />
        </div>
      </section>

      {/* Ticker */}
      <div className="relative z-10 border-y border-border bg-surface-elevated/80 overflow-hidden">
        <div className="flex whitespace-nowrap" style={{ animation: "ticker 30s linear infinite" }}>
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-2 px-8 py-3 text-xs font-medium text-text-secondary">
              <span className="w-1.5 h-1.5 rounded-full bg-bucees-red" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* The Problem We Solve */}
      <section className="relative z-10 border-b border-border bg-surface/60">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-12 sm:mb-14"
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bucees-red">
              Industry challenge
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mt-3 mb-4">
              The Problem We Solve
            </h2>
            <p className="text-text-secondary text-[15px] sm:text-base leading-relaxed">
              Travel centers run 24/7 at massive scale — yet waste, demand swings, and unsecured AI
              decisions still cost operators billions. Beaver AI targets the gaps legacy systems cannot close.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {PROBLEM_STATS.map((stat, i) => (
              <motion.article
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.06, duration: 0.45 }}
                className="compass-card p-6 sm:p-7 border border-border hover:border-bucees-red/15 transition-colors"
              >
                <div className="flex items-baseline gap-1.5 mb-3">
                  <span className="text-3xl sm:text-4xl font-bold tabular-nums tracking-tight text-bucees-red">
                    {stat.value}
                  </span>
                  {stat.unit && (
                    <span className="text-sm font-semibold text-text-secondary">{stat.unit}</span>
                  )}
                </div>
                <h3 className="font-semibold text-[15px] leading-snug mb-2">{stat.label}</h3>
                <p className="text-sm text-text-secondary leading-relaxed mb-4">{stat.context}</p>
                <p className="text-[10px] font-medium uppercase tracking-wider text-text-tertiary">
                  {stat.source}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">Enterprise AI Capabilities</h2>
          <p className="text-text-secondary max-w-lg">
            Built to Cisco Security Cloud standards. Designed for Buc-ee&apos;s operational excellence.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5">
          {CAPABILITIES.map((cap, i) => (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="compass-card p-6 sm:p-7 border border-border hover:border-bucees-red/20 compass-card-interactive group"
            >
              <div className="w-11 h-11 rounded-xl bg-bucees-red-dim border border-bucees-red/15 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-300">
                {cap.icon}
              </div>
              <h3 className="font-semibold text-lg mb-2">{cap.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{cap.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <FeatureShowcase />

      <VirtualBeaverAssistant />

      <footer className="relative z-10 border-t border-border py-8 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <BucEesLogo size="sm" />
          <p className="text-xs text-text-tertiary">
            Cisco-Powered Operations Intelligence · Buc-ee&apos;s Beaver AI
          </p>
        </div>
      </footer>
    </div>
  );
}
