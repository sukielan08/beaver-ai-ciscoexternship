"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts";
import { PageHeader } from "@/components/nexus/PageHeader";
import { SIMULATION_PRESETS, getHourlyLabel } from "@/lib/nexus-data";
import { downloadTextFile, toast } from "@/components/nexus/Toast";
import { cn } from "@/lib/utils";

type ChartPoint = { hour: string; revenue: number; food: number; fuel: number };

function buildScenarioChart(preset: (typeof SIMULATION_PRESETS)[number]): ChartPoint[] {
  const { multipliers, peakHours } = preset;
  // Deterministic seed from scenario id so re-runs of the same scenario look stable
  let seed = 0;
  for (let i = 0; i < preset.id.length; i++) seed += preset.id.charCodeAt(i);

  return Array.from({ length: 24 }, (_, h) => {
    const peakBoost = (peakHours as readonly number[]).includes(h) ? 1.35 : 1;
    const wave = Math.sin((h - 6) * 0.4);
    const noise = ((seed * (h + 3) * 17) % 40) - 20;
    return {
      hour: getHourlyLabel(h),
      revenue: Math.max(40, Math.round((180 + wave * 120 + noise) * multipliers.revenue * peakBoost)),
      food: Math.max(20, Math.round((80 + Math.sin((h - 5) * 0.35) * 60 + noise * 0.4) * multipliers.food * peakBoost)),
      fuel: Math.max(100, Math.round((600 + Math.sin((h - 4) * 0.3) * 300 + noise * 2) * multipliers.fuel * peakBoost)),
    };
  });
}

export default function SimulationsPage() {
  const [selected, setSelected] = useState<(typeof SIMULATION_PRESETS)[number]["id"]>("heatwave");
  const [running, setRunning] = useState(false);
  const [results, setResults] = useState<{
    id: string;
    chart: ChartPoint[];
  } | null>(null);

  const preset = useMemo(
    () => SIMULATION_PRESETS.find((p) => p.id === selected) ?? SIMULATION_PRESETS[0],
    [selected]
  );

  function selectScenario(id: (typeof SIMULATION_PRESETS)[number]["id"]) {
    setSelected(id);
    setResults(null);
  }

  function runSimulation() {
    setRunning(true);
    setResults(null);
    const chart = buildScenarioChart(preset);
    setTimeout(() => {
      setResults({ id: preset.id, chart });
      setRunning(false);
    }, 2200);
  }

  const showing = results?.id === preset.id ? results : null;
  const impactColor = (value: string) =>
    value.startsWith("-") ? "text-danger" : value.startsWith("+") ? "text-success" : "text-bucees-red";

  return (
    <div className="space-y-8">
      <PageHeader
        badge="Simulation Center"
        title="Scenario Forecasting Engine"
        subtitle="Test future operational scenarios with deterministic scenario projections."
      />

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="space-y-4">
          <h3 className="font-semibold text-sm">Scenario Presets</h3>
          {SIMULATION_PRESETS.map((p) => (
            <button
              key={p.id}
              onClick={() => selectScenario(p.id)}
              className={cn(
                "w-full text-left p-4 rounded-xl border transition-all",
                selected === p.id
                  ? "border-bucees-red/40 bg-bucees-red-dim"
                  : "border-border hover:border-border-light"
              )}
            >
              <span className="inline-flex w-10 h-10 rounded-lg bg-bucees-red-dim border border-bucees-red/20 items-center justify-center text-[10px] font-bold text-bucees-red">
                {p.tag}
              </span>
              <p className="font-medium text-sm mt-2">{p.name}</p>
              <p className="text-xs text-text-secondary mt-1">{p.description}</p>
            </button>
          ))}
          <button
            onClick={runSimulation}
            disabled={running}
            className="btn-primary w-full h-11 disabled:opacity-50"
          >
            {running ? "Running Simulation..." : `Run ${preset.name}`}
          </button>
        </div>

        <div className="lg:col-span-2">
          {running && (
            <div className="compass-card-elevated p-12 flex flex-col items-center justify-center min-h-[400px]">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                className="w-12 h-12 border-2 border-bucees-red border-t-transparent rounded-full mb-4"
              />
              <p className="text-sm font-medium mb-1">Simulating: {preset.name}</p>
              <p className="text-sm text-text-secondary">Projecting demand, labor, and revenue impacts…</p>
            </div>
          )}

          {showing && !running && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-bucees-red">
                    Scenario Result
                  </p>
                  <h3 className="font-semibold text-lg">{preset.name}</h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (!showing) return;
                      const csv = [
                        "hour,revenue,food,fuel",
                        ...showing.chart.map((r) => `${r.hour},${r.revenue},${r.food},${r.fuel}`),
                      ].join("\n");
                      downloadTextFile(`beaver-sim-${preset.id}.csv`, csv, "text/csv");
                      toast("Simulation results exported");
                    }}
                    className="text-xs h-8 px-3 rounded-lg border border-border hover:border-bucees-red/30 hover:bg-bucees-red-dim"
                  >
                    Export CSV
                  </button>
                  <span className="text-[10px] font-mono text-text-tertiary px-2 py-1 rounded-lg border border-border">
                    {preset.tag} · scenario model
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: "Revenue Impact", value: preset.impacts.revenue },
                  { label: "Food Demand", value: preset.impacts.food },
                  { label: "Labor Cost", value: preset.impacts.labor },
                ].map((m) => (
                  <div key={m.label} className="compass-card p-4 text-center">
                    <p className="text-xs text-text-secondary">{m.label}</p>
                    <p className={cn("text-xl font-bold mt-1", impactColor(m.value))}>{m.value}</p>
                  </div>
                ))}
              </div>

              <div className="compass-card p-4 border-bucees-red/15 bg-bucees-red-dim">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-bucees-red mb-1">
                  AI Insight
                </p>
                <p className="text-sm text-text-secondary leading-relaxed">{preset.insight}</p>
              </div>

              <div className="compass-card-elevated p-6">
                <h3 className="font-semibold mb-4">24-Hour Forecast — {preset.name}</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={showing.chart}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(128,128,128,0.12)" />
                    <XAxis dataKey="hour" tick={{ fill: "#8A8A8A", fontSize: 10 }} interval={3} />
                    <YAxis tick={{ fill: "#8A8A8A", fontSize: 10 }} />
                    <Tooltip
                      contentStyle={{
                        background: "var(--surface-elevated)",
                        border: "1px solid var(--border)",
                        borderRadius: 12,
                        color: "var(--text-primary)",
                      }}
                    />
                    <Area type="monotone" dataKey="revenue" name="Revenue ($K)" stroke="#D41426" fill="rgba(212,20,38,0.12)" strokeWidth={2} />
                    <Area type="monotone" dataKey="food" name="Food Units" stroke="#F5C518" fill="rgba(245,197,24,0.1)" strokeWidth={2} />
                    <Area type="monotone" dataKey="fuel" name="Fuel (gal)" stroke="#16A34A" fill="transparent" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          )}

          {!running && !showing && (
            <div className="compass-card p-12 flex flex-col items-center justify-center min-h-[400px] text-center">
              <p className="text-text-secondary text-sm max-w-sm">
                Select <span className="font-medium text-text-primary">{preset.name}</span> and run the
                simulation to see its unique projected outcomes.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
