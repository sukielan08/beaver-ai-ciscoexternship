"use client";

import { useState } from "react";
import { PageHeader } from "@/components/nexus/PageHeader";
import { MetricCard } from "@/components/nexus/MetricCard";
import { STAFFING_DATA } from "@/lib/nexus-data";
import { toast } from "@/components/nexus/Toast";
import { cn } from "@/lib/utils";

export default function StaffingPage() {
  const [requested, setRequested] = useState<string[]>([]);

  function requestStaff(shiftKey: string, role: string) {
    if (requested.includes(shiftKey)) {
      toast(`Staff already requested for ${role}`, "info");
      return;
    }
    setRequested((r) => [...r, shiftKey]);
    toast(`Shift request sent — ${role}`);
  }

  return (
    <div className="space-y-8">
      <PageHeader
        badge="Staffing Intelligence"
        title="Workforce Optimization"
        subtitle="AI-driven shift planning and labor efficiency across all departments."
      />

      <div className="grid sm:grid-cols-3 gap-4">
        <MetricCard label="Current Coverage" value={STAFFING_DATA.currentCoverage} suffix="%" change={3.2} accent="blue" />
        <MetricCard label="Predicted Traffic" value={STAFFING_DATA.predictedTraffic} change={18.4} accent="red" />
        <MetricCard label="Labor Efficiency" value={STAFFING_DATA.laborEfficiency} suffix="%" change={-2.1} accent="amber" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="compass-card p-6">
          <h3 className="font-semibold mb-4">Department Coverage</h3>
          <div className="space-y-4">
            {STAFFING_DATA.departments.map((dept) => (
              <div key={dept.name}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span>{dept.name}</span>
                  <span className="text-text-secondary">{dept.current}/{dept.needed} staff · {dept.efficiency}% efficiency</span>
                </div>
                <div className="h-2 rounded-full bg-surface-hover overflow-hidden">
                  <div
                    className={cn("h-full rounded-full", dept.current >= dept.needed ? "bg-success" : "bg-warning")}
                    style={{ width: `${Math.min(100, (dept.current / dept.needed) * 100)}%` }}
                  />
                </div>
                {dept.current < dept.needed && (
                  <button
                    type="button"
                    onClick={() => requestStaff(`dept-${dept.name}`, `${dept.name} coverage`)}
                    className="mt-2 text-[11px] font-semibold text-bucees-red hover:underline"
                  >
                    Request +{dept.needed - dept.current} staff
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="compass-card p-6">
          <h3 className="font-semibold mb-4">AI Shift Recommendations</h3>
          <div className="space-y-3">
            {STAFFING_DATA.shifts.map((shift) => {
              const key = `${shift.time}-${shift.role}`;
              const filled = shift.status === "filled" || requested.includes(key);
              return (
                <div key={key} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-surface-elevated border border-border">
                  <div>
                    <p className="font-medium text-sm">{shift.time} — {shift.role}</p>
                    <p className="text-xs text-text-secondary">{shift.count} positions needed</p>
                  </div>
                  {filled ? (
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-success-dim text-success">
                      {shift.status === "filled" ? "Filled" : "Requested"}
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => requestStaff(key, shift.role)}
                      className="text-xs font-semibold px-2.5 py-1.5 rounded-full bg-warning-dim text-warning border border-warning/20 hover:bg-warning/20 transition-colors"
                    >
                      Gap — Add Staff
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
