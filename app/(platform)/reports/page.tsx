"use client";

import { useState } from "react";
import { PageHeader } from "@/components/nexus/PageHeader";
import { downloadBlobFile, toast } from "@/components/nexus/Toast";
import { REPORT_META, type ReportId } from "@/lib/report-data";
import { generateReport } from "@/lib/report-generator";

const REPORT_TYPES = Object.entries(REPORT_META).map(([id, meta]) => ({
  id: id as ReportId,
  ...meta,
}));

const FORMATS = ["PDF", "PowerPoint", "Excel"] as const;

export default function ReportsPage() {
  const [busy, setBusy] = useState<string | null>(null);

  async function exportReport(reportId: ReportId, format: (typeof FORMATS)[number]) {
    const key = `${reportId}-${format}`;
    setBusy(key);
    toast(`Generating ${format}…`, "info");
    try {
      const { filename, blob } = await generateReport(reportId, format);
      downloadBlobFile(filename, blob);
      toast(`${format} downloaded — ${filename}`);
    } catch {
      toast(`Failed to generate ${format}. Please try again.`, "warning");
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="space-y-8">
      <PageHeader
        badge="Executive Reports"
        title="Report Generator"
        subtitle="Generate and export presentation-ready reports for stakeholders."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {REPORT_TYPES.map((report) => (
          <div key={report.id} className="compass-card p-5 hover:border-border-light transition-colors">
            <h3 className="font-semibold text-[15px]">{report.name}</h3>
            <p className="text-sm text-text-secondary mt-1 mb-4">{report.desc}</p>
            <div className="flex gap-2">
              {FORMATS.map((fmt) => {
                const key = `${report.id}-${fmt}`;
                return (
                  <button
                    key={fmt}
                    type="button"
                    disabled={busy === key}
                    onClick={() => exportReport(report.id, fmt)}
                    className="text-xs px-3 py-1.5 rounded-lg border border-border hover:border-bucees-red/30 hover:bg-bucees-red-dim transition-colors disabled:opacity-50"
                  >
                    {busy === key ? "…" : fmt}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
