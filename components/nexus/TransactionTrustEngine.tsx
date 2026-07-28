"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { MetricCard } from "@/components/nexus/MetricCard";
import { LiveBadge } from "@/components/nexus/PageHeader";
import {
  TRANSACTION_TRUST_METRICS,
  TRANSACTION_THREATS,
  TRANSACTION_THREAT_TREND,
  CISCO_TX_SECURITY,
  TRUSTED_TRANSACTIONS,
  nextTrustedTransaction,
  type TrustedTransaction,
  type TransactionRisk,
} from "@/lib/nexus-data";
import { CHART_COLORS, tooltipStyle } from "@/lib/chart-theme";
import { cn, formatCurrency } from "@/lib/utils";

const RISK_STYLES: Record<TransactionRisk, { label: string; className: string; dot: string }> = {
  low: { label: "Low · Safe", className: "bg-success-dim text-success", dot: "bg-success" },
  medium: { label: "Medium · Review", className: "bg-warning-dim text-warning", dot: "bg-warning" },
  high: { label: "High · Fraud risk", className: "bg-danger-dim text-danger", dot: "bg-danger" },
};

export function TransactionTrustEngine() {
  const [txns, setTxns] = useState<TrustedTransaction[]>(TRUSTED_TRANSACTIONS);
  const [selected, setSelected] = useState<TrustedTransaction | null>(TRUSTED_TRANSACTIONS[0] ?? null);
  const [seq, setSeq] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setSeq((s) => {
        const next = nextTrustedTransaction(s + 1);
        setTxns((prev) => [next, ...prev].slice(0, 10));
        setSelected((cur) => cur ?? next);
        return s + 1;
      });
    }, 4200);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[10px] font-semibold tracking-[0.14em] uppercase text-cisco-blue">
              Transaction Trust Engine
            </span>
            <LiveBadge />
          </div>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">
            Real-time payment fraud protection
          </h2>
          <p className="text-sm text-text-secondary mt-1 max-w-2xl">
            AI + Cisco Security Cloud monitors Buc-ee&apos;s transactions across every location —
            detecting fraud without profiling customers for marketing.
          </p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <MetricCard label="Fraud Attempts Blocked" value={TRANSACTION_TRUST_METRICS.fraudBlocked} change={12.4} accent="red" delay={0.05} />
        <MetricCard label="Transactions Protected" value={TRANSACTION_TRUST_METRICS.transactionsProtected} change={4.1} accent="blue" delay={0.1} />
        <MetricCard label="Avg Risk Score" value={TRANSACTION_TRUST_METRICS.avgRiskScore} suffix="/100" change={-6.8} accent="green" delay={0.15} />
        <MetricCard label="Threats Detected Today" value={TRANSACTION_TRUST_METRICS.threatsToday} change={8.2} accent="amber" delay={0.2} />
        <MetricCard label="Customer Trust Index" value={TRANSACTION_TRUST_METRICS.trustIndex} decimals={1} suffix="%" change={0.6} accent="green" delay={0.25} className="sm:col-span-2 lg:col-span-1" />
      </div>

      <div className="grid lg:grid-cols-5 gap-5">
        <div className="lg:col-span-3 compass-card-elevated p-5 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold">Live transaction stream</h3>
              <p className="text-xs text-text-tertiary mt-0.5">Risk-scored in real time · Cisco AI Defense</p>
            </div>
          </div>
          <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
            <AnimatePresence initial={false} mode="popLayout">
              {txns.map((tx) => {
                const style = RISK_STYLES[tx.risk];
                const active = selected?.id === tx.id;
                return (
                  <motion.button
                    key={tx.id}
                    type="button"
                    layout
                    initial={{ opacity: 0, y: -12, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.35 }}
                    onClick={() => setSelected(tx)}
                    className={cn(
                      "w-full text-left rounded-xl border p-3.5 transition-colors",
                      active
                        ? "border-cisco-blue/40 bg-cisco-blue-dim"
                        : "border-border bg-surface-elevated hover:border-border-light"
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-semibold tabular-nums">
                            #{tx.id.replace(/^tx-(init-)?/, "").slice(-6).toUpperCase()}
                          </span>
                          <span className={cn("text-[10px] font-semibold px-1.5 py-0.5 rounded-md", style.className)}>
                            {style.label}
                          </span>
                        </div>
                        <p className="text-xs text-text-secondary mt-1 truncate">{tx.location}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-sm font-semibold tabular-nums">{formatCurrency(tx.amount)}</p>
                        <p className="text-[10px] text-text-tertiary mt-0.5">{tx.method}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-2 text-[10px] text-text-tertiary">
                      <span>{new Date(tx.timestamp).toLocaleTimeString()}</span>
                      <span className="tabular-nums">{tx.confidence}% confidence</span>
                    </div>
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        <div className="lg:col-span-2 compass-card-elevated p-5 sm:p-6 flex flex-col">
          <h3 className="font-semibold mb-1">AI risk analysis</h3>
          <p className="text-xs text-text-tertiary mb-4">Explainable score for the selected payment</p>
          {selected ? (
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex-1 space-y-4"
            >
              <div className="rounded-xl border border-border bg-surface p-4">
                <div className="flex items-center gap-2 mb-3">
                  <span className={cn("w-2.5 h-2.5 rounded-full", RISK_STYLES[selected.risk].dot)} />
                  <span className="text-sm font-semibold tabular-nums">
                            #{selected.id.replace(/^tx-(init-)?/, "").slice(-6).toUpperCase()}
                          </span>
                </div>
                <dl className="grid grid-cols-2 gap-x-3 gap-y-2.5 text-xs">
                  <div>
                    <dt className="text-text-tertiary">Location</dt>
                    <dd className="font-medium mt-0.5 leading-snug">{selected.location}</dd>
                  </div>
                  <div>
                    <dt className="text-text-tertiary">Amount</dt>
                    <dd className="font-medium mt-0.5 tabular-nums">{formatCurrency(selected.amount)}</dd>
                  </div>
                  <div>
                    <dt className="text-text-tertiary">Risk score</dt>
                    <dd className={cn("font-semibold mt-0.5", RISK_STYLES[selected.risk].className.split(" ")[1])}>
                      {RISK_STYLES[selected.risk].label}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-text-tertiary">Confidence</dt>
                    <dd className="font-medium mt-0.5 tabular-nums">{selected.confidence}%</dd>
                  </div>
                </dl>
              </div>
              <div className="rounded-xl border border-border bg-surface-elevated p-4">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-cisco-blue mb-1.5">Reason</p>
                <p className="text-sm text-text-secondary leading-relaxed">&ldquo;{selected.reason}&rdquo;</p>
              </div>
              {selected.risk !== "low" && (
                <p className="text-[11px] text-text-tertiary">
                  High-risk decisions require human review before any customer action is taken.
                </p>
              )}
            </motion.div>
          ) : (
            <p className="text-sm text-text-secondary">Select a transaction to inspect.</p>
          )}
        </div>
      </div>

      <div className="grid lg:grid-cols-5 gap-5">
        <div className="lg:col-span-3 compass-card-elevated p-5 sm:p-6">
          <h3 className="font-semibold mb-1">Threat detection</h3>
          <p className="text-xs text-text-tertiary mb-4">Blocked vs. reviewed anomalies · last 14 hours</p>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={TRANSACTION_THREAT_TREND}>
              <defs>
                <linearGradient id="blockedGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={CHART_COLORS.bucees} stopOpacity={0.3} />
                  <stop offset="100%" stopColor={CHART_COLORS.bucees} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="reviewGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={CHART_COLORS.cisco} stopOpacity={0.25} />
                  <stop offset="100%" stopColor={CHART_COLORS.cisco} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} />
              <XAxis dataKey="hour" tick={{ fill: CHART_COLORS.text, fontSize: 11 }} />
              <YAxis tick={{ fill: CHART_COLORS.text, fontSize: 11 }} width={28} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area type="monotone" dataKey="blocked" name="Blocked" stroke={CHART_COLORS.bucees} fill="url(#blockedGrad)" strokeWidth={2} />
              <Area type="monotone" dataKey="reviewed" name="Reviewed" stroke={CHART_COLORS.cisco} fill="url(#reviewGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2 mt-4">
            {TRANSACTION_THREATS.map((t) => (
              <div key={t.id} className="rounded-xl border border-border bg-surface-elevated px-3 py-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] text-text-secondary leading-snug">{t.type}</span>
                  <span
                    className={cn(
                      "text-[10px] font-semibold tabular-nums",
                      t.severity === "high" ? "text-danger" : "text-warning"
                    )}
                  >
                    {t.count}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 compass-card-elevated p-5 sm:p-6">
          <h3 className="font-semibold mb-1">Cisco Security Cloud</h3>
          <p className="text-xs text-text-tertiary mb-4">Stack protecting payment rails</p>
          <div className="space-y-2.5">
            {CISCO_TX_SECURITY.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: 8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="rounded-xl border border-border bg-surface-elevated p-3.5"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <p className="text-sm font-medium">{item.name}</p>
                  <span className="flex items-center gap-1.5 text-[10px] font-semibold text-success">
                    <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
                    {item.status}
                  </span>
                </div>
                <p className="text-xs text-text-secondary leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}
