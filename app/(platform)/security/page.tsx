"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PageHeader, LiveBadge } from "@/components/nexus/PageHeader";
import { MetricCard } from "@/components/nexus/MetricCard";
import { TransactionTrustEngine } from "@/components/nexus/TransactionTrustEngine";
import { SECURITY_METRICS, SECURITY_EVENTS, LOCATIONS } from "@/lib/nexus-data";
import { toast } from "@/components/nexus/Toast";
import { cn } from "@/lib/utils";

export default function SecurityPage() {
  const [expanded, setExpanded] = useState<string | null>(null);
  const [investigated, setInvestigated] = useState<string[]>([]);

  function investigate(id: string) {
    setInvestigated((prev) => (prev.includes(id) ? prev : [...prev, id]));
    toast("Investigation ticket opened — Cisco SOC notified");
  }

  return (
    <div className="space-y-8">
      <PageHeader
        badge="Cisco Security Center"
        title="AI Defense & Observability"
        subtitle="Cisco AI Defense, Hypershield, Transaction Trust Engine, and Splunk-powered monitoring for trusted operations."
        actions={<LiveBadge />}
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard label="AI Risk Score" value={SECURITY_METRICS.aiRiskScore} suffix="/100" change={-18.2} accent="green" />
        <MetricCard label="Injections Blocked" value={SECURITY_METRICS.promptInjectionsBlocked} change={34.1} accent="blue" />
        <MetricCard label="Anomalies Detected" value={SECURITY_METRICS.anomaliesDetected} change={-5.2} accent="amber" />
        <MetricCard label="Unsafe Outputs Blocked" value={SECURITY_METRICS.unsafeOutputsBlocked} change={12.8} accent="red" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="compass-card-elevated p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-cisco-blue-dim flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#049FD9" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            </div>
            <h3 className="font-semibold">Cisco AI Defense</h3>
          </div>
          <div className="space-y-2">
            {SECURITY_EVENTS.map((event, i) => {
              const open = expanded === event.id;
              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="rounded-xl bg-surface-elevated border border-border overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setExpanded(open ? null : event.id)}
                    className="w-full flex items-start gap-3 p-3 text-left hover:bg-surface-hover transition-colors"
                  >
                    <span className={cn(
                      "w-2 h-2 rounded-full mt-1.5 shrink-0",
                      event.severity === "high" ? "bg-danger" : event.severity === "medium" ? "bg-warning" : "bg-cisco-blue"
                    )} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm">{event.message}</p>
                      <p className="text-[11px] text-text-tertiary mt-1">
                        {new Date(event.timestamp).toLocaleTimeString()} · {event.blocked ? "Blocked" : "Logged"} · {event.type.replace("_", " ")}
                      </p>
                    </div>
                  </button>
                  <AnimatePresence>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="px-3 pb-3 pl-8 space-y-2">
                          <p className="text-xs text-text-secondary">
                            Severity: <span className="font-semibold capitalize">{event.severity}</span>
                            {" · "}Policy: Cisco AI Defense runtime guard
                          </p>
                          <button
                            type="button"
                            onClick={() => investigate(event.id)}
                            disabled={investigated.includes(event.id)}
                            className="text-xs h-8 px-3 rounded-lg bg-cisco-blue text-white font-medium hover:bg-cisco-blue-dark disabled:opacity-50"
                          >
                            {investigated.includes(event.id) ? "Ticket opened" : "Investigate"}
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="compass-card-elevated p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-cisco-blue-dim flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#049FD9" strokeWidth="1.5"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/></svg>
            </div>
            <h3 className="font-semibold">Cisco Hypershield</h3>
          </div>
          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="text-center p-3 rounded-xl bg-surface-elevated">
              <p className="text-2xl font-bold text-success">{SECURITY_METRICS.protectedLocations}</p>
              <p className="text-[10px] text-text-tertiary mt-1">Protected Locations</p>
            </div>
            <div className="text-center p-3 rounded-xl bg-surface-elevated">
              <p className="text-2xl font-bold text-cisco-blue">{SECURITY_METRICS.segmentationHealth}%</p>
              <p className="text-[10px] text-text-tertiary mt-1">Segmentation Health</p>
            </div>
            <div className="text-center p-3 rounded-xl bg-surface-elevated">
              <p className="text-2xl font-bold text-warning">{SECURITY_METRICS.threatsToday}</p>
              <p className="text-[10px] text-text-tertiary mt-1">Threats Today</p>
            </div>
          </div>
          <div className="relative h-48 rounded-xl bg-surface overflow-hidden border border-border p-3">
            <svg viewBox="0 0 400 160" className="w-full h-full" role="img" aria-label="Cisco Hypershield network segmentation across Buc-ee locations">
              <defs>
                <radialGradient id="hsGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#049FD9" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#049FD9" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="200" cy="80" r="48" fill="url(#hsGlow)" />
              <circle cx="200" cy="80" r="18" fill="#049FD9" opacity="0.9" />
              <text x="200" y="84" textAnchor="middle" fill="white" fontSize="8" fontWeight="600">AI Defense</text>
              {LOCATIONS.slice(0, 8).map((loc, i) => {
                const angle = (i / 8) * Math.PI * 2 - Math.PI / 2;
                const x = 200 + Math.cos(angle) * 110;
                const y = 80 + Math.sin(angle) * 55;
                const status =
                  loc.status === "critical" ? "#EF4444" : loc.status === "warning" ? "#F59E0B" : "#22C55E";
                return (
                  <g key={loc.id}>
                    <line x1="200" y1="80" x2={x} y2={y} stroke="#049FD9" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray={loc.status === "healthy" ? "0" : "4 3"} />
                    <circle cx={x} cy={y} r="7" fill={status} />
                    <text x={x} y={y + 16} textAnchor="middle" fill="currentColor" className="fill-text-tertiary" fontSize="7">
                      {loc.city.split(" ")[0]}
                    </text>
                  </g>
                );
              })}
            </svg>
            <p className="absolute bottom-2 left-3 right-3 text-[10px] text-text-tertiary text-center">
              Hypershield microsegmentation — policy-isolated travel centers
            </p>
          </div>
        </div>
      </div>

      <TransactionTrustEngine />
    </div>
  );
}
