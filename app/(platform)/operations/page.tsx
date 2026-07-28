"use client";

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { PageHeader, LiveBadge } from "@/components/nexus/PageHeader";
import { RecommendationCard } from "@/components/nexus/RecommendationCard";
import { DEMAND_FORECAST_24H, AI_RECOMMENDATIONS, getHourlyLabel } from "@/lib/nexus-data";
import { CHART_COLORS, tooltipStyle } from "@/lib/chart-theme";

const chartData = DEMAND_FORECAST_24H.map((d) => ({
  ...d,
  label: getHourlyLabel(d.hour),
}));

export default function OperationsPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        badge="Predictive Operations Engine"
        title="Demand Forecasting"
        subtitle="24-hour AI-powered projections across food, fuel, merchandise, and customer traffic."
        actions={<LiveBadge />}
      />

      <div className="compass-card-elevated p-6">
        <h3 className="font-semibold mb-1">24-Hour Demand Projection</h3>
        <p className="text-sm text-text-secondary mb-6">Overlay: weather (+12°F heat index), I-35 traffic surge, UT football event</p>
        <ResponsiveContainer width="100%" height={360}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="foodGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={CHART_COLORS.bucees} stopOpacity={0.25} />
                <stop offset="100%" stopColor={CHART_COLORS.bucees} stopOpacity={0} />
              </linearGradient>
              <linearGradient id="fuelGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={CHART_COLORS.cisco} stopOpacity={0.25} />
                <stop offset="100%" stopColor="#049FD9" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} />
            <XAxis dataKey="label" tick={{ fill: CHART_COLORS.text, fontSize: 11 }} interval={2} />
            <YAxis tick={{ fill: CHART_COLORS.text, fontSize: 11 }} />
            <Tooltip contentStyle={tooltipStyle} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Area type="monotone" dataKey="food" name="Food Demand" stroke={CHART_COLORS.bucees} fill="url(#foodGrad)" strokeWidth={2} />
            <Area type="monotone" dataKey="fuel" name="Fuel (gal)" stroke={CHART_COLORS.cisco} fill="url(#fuelGrad)" strokeWidth={2} />
            <Area type="monotone" dataKey="merchandise" name="Merchandise" stroke={CHART_COLORS.success} fill="transparent" strokeWidth={2} strokeDasharray="4 4" />
            <Area type="monotone" dataKey="traffic" name="Customer Traffic" stroke={CHART_COLORS.warning} fill="transparent" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: "Weather Impact", value: "+23% beverage demand", detail: "94°F heat index, Central TX" },
          { label: "Traffic Conditions", value: "I-35 moderate congestion", detail: "+18% northbound volume" },
          { label: "Local Events", value: "UT Football Saturday", detail: "48% food demand increase projected" },
        ].map((item) => (
          <div key={item.label} className="compass-card p-5">
            <p className="text-xs text-text-tertiary uppercase tracking-wider mb-2">{item.label}</p>
            <p className="font-semibold text-[15px]">{item.value}</p>
            <p className="text-xs text-text-secondary mt-1">{item.detail}</p>
          </div>
        ))}
      </div>

      <div>
        <h3 className="font-semibold text-[15px] mb-4">AI Recommendations</h3>
        <div className="grid lg:grid-cols-2 gap-4">
          {AI_RECOMMENDATIONS.map((rec, i) => (
            <RecommendationCard key={rec.id} rec={rec} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
