import {
  AI_RECOMMENDATIONS,
  FOOD_ITEMS,
  GLOBAL_KPIS,
  LOCATIONS,
  SECURITY_EVENTS,
  SECURITY_METRICS,
  SUSTAINABILITY_METRICS,
} from "@/lib/nexus-data";
import { formatCurrency } from "@/lib/utils";

export type ReportId = "ops" | "waste" | "revenue" | "ai" | "security" | "esg" | "brief";

export type ReportFormat = "PDF" | "PowerPoint" | "Excel";

export const REPORT_META: Record<ReportId, { name: string; desc: string }> = {
  brief: { name: "Executive Brief", desc: "One-page summary for stakeholders" },
  ops: { name: "Operational Efficiency", desc: "Throughput, wait times, and labor metrics" },
  waste: { name: "Food Waste Analysis", desc: "Waste prevention and sales velocity" },
  revenue: { name: "Revenue Optimization", desc: "Revenue impact and demand forecasting" },
  ai: { name: "AI Performance", desc: "Model accuracy, confidence, and recommendations" },
  security: { name: "Cybersecurity", desc: "Threat logs, AI defense, and access audit" },
  esg: { name: "Sustainability Impact", desc: "Environmental and social impact metrics" },
};

export type ReportKpi = { label: string; value: string; detail?: string };
export type ReportSection = { title: string; rows: { metric: string; value: string; note?: string }[] };
export type ReportTable = { title: string; headers: string[]; rows: string[][] };

export type ReportContext = {
  id: ReportId;
  title: string;
  subtitle: string;
  generatedAt: Date;
  executiveSummary: string;
  kpis: ReportKpi[];
  sections: ReportSection[];
  tables: ReportTable[];
  insights: string[];
};

function avgWaitMinutes(density: number) {
  return (2.1 + density * 6.4).toFixed(1);
}

function laborEfficiency(confidence: number, density: number) {
  return Math.round(confidence - density * 8);
}

export function buildReportContext(id: ReportId): ReportContext {
  const generatedAt = new Date();
  const meta = REPORT_META[id];
  const totalRevenue = GLOBAL_KPIS.revenueImpact;

  const locationRows = LOCATIONS.map((l) => [
    l.name,
    l.state,
    l.status.toUpperCase(),
    l.currentCustomers.toLocaleString(),
    formatCurrency(l.revenueToday),
    `${Math.round(l.trafficDensity * 100)}%`,
    `${l.aiConfidence}%`,
  ]);

  const base = {
    id,
    title: meta.name,
    subtitle: meta.desc,
    generatedAt,
    tables: [
      {
        title: "Network Location Performance",
        headers: ["Location", "State", "Status", "Customers", "Revenue Today", "Traffic", "AI Confidence"],
        rows: locationRows,
      },
    ],
  };

  switch (id) {
    case "ops":
      return {
        ...base,
        executiveSummary: `Network operations are running at 87% efficiency across ${GLOBAL_KPIS.locationsOnline} active Buc-ee's travel centers. Current foot traffic of ${GLOBAL_KPIS.currentCustomers.toLocaleString()} customers is tracking 12% above baseline, with AI predicting ${(12400).toLocaleString()} peak-hour visits during the afternoon rush. ${GLOBAL_KPIS.activeAlerts} locations require attention.`,
        kpis: [
          { label: "Operational Coverage", value: "87%", detail: "Network-wide efficiency score" },
          { label: "Predicted Peak Traffic", value: "12,400", detail: "Next 4-hour forecast" },
          { label: "Avg Checkout Wait", value: "4.8 min", detail: "Network weighted average" },
          { label: "Labor Utilization", value: "82%", detail: "Active shift coverage" },
          { label: "Locations Online", value: `${GLOBAL_KPIS.locationsOnline}/${GLOBAL_KPIS.totalLocations}`, detail: "Real-time status" },
          { label: "Active Alerts", value: String(GLOBAL_KPIS.activeAlerts), detail: "Requires manager review" },
        ],
        sections: [
          {
            title: "Throughput & Labor Metrics",
            rows: LOCATIONS.slice(0, 6).map((l) => ({
              metric: `${l.name} (${l.state})`,
              value: `${avgWaitMinutes(l.trafficDensity)} min wait · ${laborEfficiency(l.aiConfidence, l.trafficDensity)}% labor eff.`,
              note: l.status !== "healthy" ? `Status: ${l.status}` : undefined,
            })),
          },
          {
            title: "Register & Fuel Operations",
            rows: [
              { metric: "Total Registers Active", value: "612 of 642", note: "95% utilization" },
              { metric: "Fuel Gallons Dispensed", value: LOCATIONS.reduce((s, l) => s + l.fuelGallonsToday, 0).toLocaleString(), note: "Today network-wide" },
              { metric: "Peak Hour Window", value: "11:00 AM – 2:00 PM", note: "Highest congestion" },
              { metric: "AI Staffing Recommendations", value: "14 pending", note: "6 high priority" },
            ],
          },
        ],
        insights: [
          "Athens (AL) is at critical capacity — deploy surge staffing immediately.",
          "Katy register queues predicted to exceed 8-minute threshold by 12:30 PM.",
          "Opening 4 additional registers at high-traffic locations could reduce wait times by 34%.",
        ],
      };

    case "waste":
      return {
        ...base,
        executiveSummary: `Buc-ee's Beaver AI prevented ${GLOBAL_KPIS.wastePreventedToday.toLocaleString()} lbs of food waste today across the network, equivalent to ${SUSTAINABILITY_METRICS.mealsSaved.toLocaleString()} meals saved. Demand-aligned production is driving a 15.3% improvement week-over-week.`,
        kpis: [
          { label: "Waste Prevented Today", value: `${GLOBAL_KPIS.wastePreventedToday.toLocaleString()} lbs`, detail: "AI-optimized production" },
          { label: "Meals Saved", value: SUSTAINABILITY_METRICS.mealsSaved.toLocaleString(), detail: "Equivalent meal impact" },
          { label: "Sales Velocity", value: "Strong", detail: "Across hot food & bakery" },
          { label: "High-Risk Items", value: String(FOOD_ITEMS.filter((f) => f.wasteRisk > 50).length), detail: "Require intervention" },
          { label: "CO₂ Avoided", value: `${SUSTAINABILITY_METRICS.co2ReductionTons} tons`, detail: "From waste reduction" },
          { label: "Weekly Trend", value: "+15.3%", detail: "Waste prevention improvement" },
        ],
        sections: [
          {
            title: "Food Item Risk Analysis",
            rows: FOOD_ITEMS.map((f) => ({
              metric: f.name,
              value: `${f.wasteRisk}% waste risk`,
              note: `Stock: ${f.currentStock} ${f.unit} · Demand: ${f.predictedDemand}`,
            })),
          },
          {
            title: "Location Waste Prevention",
            rows: LOCATIONS.map((l) => ({
              metric: l.name,
              value: `${l.wastePreventedLbs} lbs prevented`,
              note: l.wastePreventedLbs < 150 ? "Below network average" : "Above network average",
            })),
          },
        ],
        tables: [
          ...base.tables,
          {
            title: "High-Risk Food Items",
            headers: ["Item", "Category", "Waste Risk", "Stock", "Predicted Demand"],
            rows: FOOD_ITEMS.map((f) => [
              f.name,
              f.category,
              `${f.wasteRisk}%`,
              String(f.currentStock),
              String(f.predictedDemand),
            ]),
          },
        ],
        insights: [
          "Tacos and brisket sandwiches show highest waste risk — reduce batch sizes by 18%.",
          "Temple breakfast overproduction up 14% week-over-week — adjust kolache schedule.",
          "Beef jerky and fudge categories performing optimally with <15% waste risk.",
        ],
      };

    case "revenue":
      return {
        ...base,
        executiveSummary: `Network revenue today stands at ${formatCurrency(totalRevenue)}, tracking 8.7% above forecast. Holiday weekend simulations project a +34% uplift (${formatCurrency(4_200_000)} incremental). AI demand forecasting confidence is ${GLOBAL_KPIS.aiConfidence}% with ${AI_RECOMMENDATIONS.filter((r) => r.priority === "high").length} high-priority revenue actions pending.`,
        kpis: [
          { label: "Revenue Today", value: formatCurrency(totalRevenue), detail: "All 12 locations" },
          { label: "Holiday Uplift Forecast", value: "+34%", detail: "Memorial Day weekend" },
          { label: "Incremental Revenue", value: formatCurrency(4_200_000), detail: "Projected holiday impact" },
          { label: "Fuel Revenue Share", value: "38%", detail: "Of total daily revenue" },
          { label: "Food & Merch Share", value: "62%", detail: "Higher-margin categories" },
          { label: "AI Confidence", value: `${GLOBAL_KPIS.aiConfidence}%`, detail: "Revenue forecast model" },
        ],
        sections: [
          {
            title: "Top Revenue Locations",
            rows: [...LOCATIONS]
              .sort((a, b) => b.revenueToday - a.revenueToday)
              .slice(0, 5)
              .map((l) => ({
                metric: l.name,
                value: formatCurrency(l.revenueToday),
                note: `Fuel: ${l.fuelGallonsToday.toLocaleString()} gal · ${l.currentCustomers.toLocaleString()} customers`,
              })),
          },
          {
            title: "Revenue Optimization Actions",
            rows: AI_RECOMMENDATIONS.filter((r) => r.category === "food" || r.category === "inventory")
              .slice(0, 4)
              .map((r) => ({
                metric: r.title,
                value: r.impact,
                note: `${r.confidence}% confidence`,
              })),
          },
        ],
        insights: [
          "New Braunfels and Katy are top performers — replicate inventory staging playbook.",
          "Heatwave conditions driving +23% cold beverage sales across Central Texas.",
          "Memorial Day pre-staging could capture an additional $4.2M network-wide.",
        ],
      };

    case "ai":
      return {
        ...base,
        executiveSummary: `Beaver-Ops v3.2 is operating at ${GLOBAL_KPIS.aiConfidence}% average confidence across ${GLOBAL_KPIS.locationsOnline} locations. The platform generated ${AI_RECOMMENDATIONS.length} active recommendations today with 94% model accuracy on demand forecasting. Cisco AI Defense integration ensures all inference outputs are sanitized and audited.`,
        kpis: [
          { label: "Model Version", value: "Beaver-Ops v3.2", detail: "Production deployment" },
          { label: "Network AI Confidence", value: `${GLOBAL_KPIS.aiConfidence}%`, detail: "Weighted average" },
          { label: "Forecast Accuracy", value: "94%", detail: "7-day rolling window" },
          { label: "Active Recommendations", value: String(AI_RECOMMENDATIONS.length), detail: `${AI_RECOMMENDATIONS.filter((r) => r.priority === "high").length} high priority` },
          { label: "Inference Latency", value: "142ms", detail: "P95 response time" },
          { label: "Model Drift Alerts", value: "1", detail: "Athens location flagged" },
        ],
        sections: [
          {
            title: "AI Confidence by Location",
            rows: LOCATIONS.map((l) => ({
              metric: l.name,
              value: `${l.aiConfidence}%`,
              note: l.aiConfidence < 85 ? "Below threshold — review model inputs" : "Within target range",
            })),
          },
          {
            title: "Top AI Recommendations",
            rows: AI_RECOMMENDATIONS.map((r) => ({
              metric: r.title,
              value: r.impact,
              note: `${r.confidence}% confidence · ${r.priority} priority`,
            })),
          },
        ],
        insights: [
          "Athens model drift at 12% — schedule retraining with local traffic patterns.",
          "Demand forecast accuracy peaks at 96% for Katy and New Braunfels corridors.",
          "6 high-priority recommendations could deliver $26K+ incremental revenue today.",
        ],
      };

    case "security":
      return {
        ...base,
        executiveSummary: `Cisco AI Defense is protecting all ${SECURITY_METRICS.protectedLocations} Buc-ee's locations with a network risk score of ${SECURITY_METRICS.aiRiskScore}/100. Today: ${SECURITY_METRICS.threatsToday} threats detected, ${SECURITY_METRICS.promptInjectionsBlocked.toLocaleString()} lifetime prompt injections blocked, and ${SECURITY_METRICS.segmentationHealth}% network segmentation health.`,
        kpis: [
          { label: "AI Risk Score", value: `${SECURITY_METRICS.aiRiskScore}/100`, detail: "Lower is better" },
          { label: "Threats Today", value: String(SECURITY_METRICS.threatsToday), detail: "All mitigated" },
          { label: "Injections Blocked", value: SECURITY_METRICS.promptInjectionsBlocked.toLocaleString(), detail: "Lifetime total" },
          { label: "Anomalies Detected", value: String(SECURITY_METRICS.anomaliesDetected), detail: "Last 24 hours" },
          { label: "Unsafe Outputs Blocked", value: String(SECURITY_METRICS.unsafeOutputsBlocked), detail: "PII & policy filters" },
          { label: "Segmentation Health", value: `${SECURITY_METRICS.segmentationHealth}%`, detail: "Zero-trust posture" },
        ],
        sections: [
          {
            title: "Recent Security Events",
            rows: SECURITY_EVENTS.map((e) => ({
              metric: e.type.replace(/_/g, " ").toUpperCase(),
              value: e.blocked ? "BLOCKED" : "MONITORING",
              note: e.message,
            })),
          },
          {
            title: "Access Control Summary",
            rows: [
              { metric: "Store Managers", value: "48 active", note: "Location-scoped access" },
              { metric: "Regional Managers", value: "12 active", note: "Multi-location read/write" },
              { metric: "Corporate Admins", value: "8 active", note: "Global + security admin" },
              { metric: "Cross-Region Violations", value: "1 blocked today", note: "RBAC policy enforced" },
            ],
          },
        ],
        tables: [
          {
            title: "Security Event Log",
            headers: ["Type", "Severity", "Status", "Message", "Timestamp"],
            rows: SECURITY_EVENTS.map((e) => [
              e.type.replace(/_/g, " "),
              e.severity,
              e.blocked ? "Blocked" : "Monitoring",
              e.message.slice(0, 60) + (e.message.length > 60 ? "…" : ""),
              new Date(e.timestamp).toLocaleString(),
            ]),
          },
        ],
        insights: [
          "Prompt injection attempts targeting inventory API increased 18% — maintain Cisco AI Defense rules.",
          "Athens anomaly correlates with model drift — not a security breach, but flagged for review.",
          "Zero-trust segmentation at 98% — 2 minor policy gaps in legacy POS integration.",
        ],
      };

    case "esg":
      return {
        ...base,
        executiveSummary: `Buc-ee's sustainability program delivered ${SUSTAINABILITY_METRICS.wastePreventedLbs.toLocaleString()} lbs of food waste prevented this month, ${SUSTAINABILITY_METRICS.co2ReductionTons} tons of CO₂ avoided, and ${SUSTAINABILITY_METRICS.waterSavedGallons.toLocaleString()} gallons of water saved through AI-optimized operations. Energy efficiency across the network stands at ${SUSTAINABILITY_METRICS.energyEfficiency}%.`,
        kpis: [
          { label: "Waste Prevented (MTD)", value: `${SUSTAINABILITY_METRICS.wastePreventedLbs.toLocaleString()} lbs`, detail: "Month to date" },
          { label: "CO₂ Reduction", value: `${SUSTAINABILITY_METRICS.co2ReductionTons} tons`, detail: "Carbon avoided" },
          { label: "Water Saved", value: `${SUSTAINABILITY_METRICS.waterSavedGallons.toLocaleString()} gal`, detail: "Production optimization" },
          { label: "Energy Efficiency", value: `${SUSTAINABILITY_METRICS.energyEfficiency}%`, detail: "HVAC & kitchen systems" },
          { label: "Meals Saved", value: SUSTAINABILITY_METRICS.mealsSaved.toLocaleString(), detail: "Community impact" },
          { label: "Monthly Trend", value: "+25.6%", detail: "6-month improvement" },
        ],
        sections: [
          {
            title: "Monthly Waste Prevention Trend (lbs)",
            rows: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((month, i) => ({
              metric: month,
              value: `${SUSTAINABILITY_METRICS.monthlyTrend[i].toLocaleString()} lbs`,
              note: i > 0 ? `+${(((SUSTAINABILITY_METRICS.monthlyTrend[i] - SUSTAINABILITY_METRICS.monthlyTrend[i - 1]) / SUSTAINABILITY_METRICS.monthlyTrend[i - 1]) * 100).toFixed(1)}% vs prior` : "Baseline",
            })),
          },
          {
            title: "Location Sustainability Contribution",
            rows: LOCATIONS.map((l) => ({
              metric: l.name,
              value: `${l.wastePreventedLbs} lbs prevented`,
              note: `${Math.round((l.wastePreventedLbs / GLOBAL_KPIS.wastePreventedToday) * 100)}% of daily network total`,
            })),
          },
        ],
        insights: [
          "June waste prevention hit a record 2,638 lbs — on track for 8% YoY improvement.",
          "AI-driven production scheduling accounts for 72% of total waste reduction.",
          "Katy and New Braunfels lead sustainability contribution with optimized hot-food batching.",
        ],
      };

    case "brief":
      return {
        ...base,
        executiveSummary: `Beaver AI is the operations OS for Buc-ee's travel centers — predicting demand, cutting food waste, and securing every AI decision with Cisco AI Defense. Today: ${GLOBAL_KPIS.locationsOnline} sites online, ${GLOBAL_KPIS.wastePreventedToday.toLocaleString()} lbs waste prevented, ${GLOBAL_KPIS.aiConfidence}% AI confidence, ${SECURITY_METRICS.promptInjectionsBlocked} injections blocked.`,
        kpis: [
          { label: "Sites Online", value: `${GLOBAL_KPIS.locationsOnline}`, detail: "Live network" },
          { label: "Waste Prevented", value: `${GLOBAL_KPIS.wastePreventedToday.toLocaleString()} lbs`, detail: "Today" },
          { label: "Revenue Impact", value: formatCurrency(GLOBAL_KPIS.revenueImpact), detail: "Network today" },
          { label: "AI Confidence", value: `${GLOBAL_KPIS.aiConfidence}%`, detail: "Model ensemble" },
          { label: "AI Risk Score", value: `${SECURITY_METRICS.aiRiskScore}/100`, detail: "Cisco AI Defense" },
          { label: "Meals Saved", value: SUSTAINABILITY_METRICS.mealsSaved.toLocaleString(), detail: "Community impact" },
        ],
        sections: [
          {
            title: "Platform pillars",
            rows: [
              { metric: "Predict → Act", value: "Demand, food, staffing", note: "Explainable recommendations" },
              { metric: "Sustainability", value: `${SUSTAINABILITY_METRICS.wastePreventedLbs.toLocaleString()} lbs MTD`, note: "Waste prevented" },
              { metric: "Trust layer", value: "Cisco AI Defense", note: "Policy validation + audit" },
            ],
          },
        ],
        insights: [
          "Reference architecture for Cisco × Buc-ee's intelligent travel centers.",
          "Every apply/reorder action can be validated and audited under Cisco AI Defense framing.",
          "Export this brief as the one-page leave-behind for executive stakeholders.",
        ],
      };

    default:
      return { ...base, executiveSummary: "", kpis: [], sections: [], insights: [] };
  }
}

export function reportFilename(id: ReportId, format: ReportFormat): string {
  const slug = REPORT_META[id].name.replace(/\s+/g, "-");
  const date = new Date().toISOString().slice(0, 10);
  const ext = format === "PDF" ? "pdf" : format === "Excel" ? "xlsx" : "pptx";
  return `BucEes-BeaverAI-${slug}-${date}.${ext}`;
}
