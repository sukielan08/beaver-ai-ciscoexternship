import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import ExcelJS from "exceljs";
import PptxGenJS from "pptxgenjs";
import {
  buildReportContext,
  reportFilename,
  type ReportContext,
  type ReportFormat,
  type ReportId,
} from "@/lib/report-data";

const BRAND = {
  red: "D41426",
  redDark: "A81020",
  white: "FFFFFF",
  black: "1A1A1A",
  gray: "666666",
  lightGray: "F5F5F5",
  border: "E5E5E5",
};

function formatDate(d: Date) {
  return d.toLocaleString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  });
}

function formatShortDate(d: Date) {
  return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

function addPdfHeader(doc: jsPDF, ctx: ReportContext, pageW: number) {
  doc.setFillColor(BRAND.red);
  doc.rect(0, 0, pageW, 28, "F");
  doc.setTextColor(BRAND.white);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("Buc-ee's Beaver AI", 14, 12);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text("Executive Intelligence Report", 14, 19);
  doc.setFontSize(8);
  doc.text(`Secured by Cisco AI Defense`, pageW - 14, 12, { align: "right" });
  doc.text(formatShortDate(ctx.generatedAt), pageW - 14, 19, { align: "right" });
}

function addPdfFooter(doc: jsPDF, pageW: number, pageH: number, page: number, total: number) {
  doc.setDrawColor(BRAND.border);
  doc.line(14, pageH - 14, pageW - 14, pageH - 14);
  doc.setTextColor(BRAND.gray);
  doc.setFontSize(7);
  doc.text("CONFIDENTIAL — Buc-ee's Travel Centers · Beaver AI Platform", 14, pageH - 8);
  doc.text(`Page ${page} of ${total}`, pageW - 14, pageH - 8, { align: "right" });
}

async function generatePdf(ctx: ReportContext): Promise<Blob> {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();

  // ── Page 1: Cover & Executive Summary ──
  addPdfHeader(doc, ctx, pageW);

  doc.setTextColor(BRAND.black);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text(ctx.title, 14, 42);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(BRAND.gray);
  doc.text(ctx.subtitle, 14, 50);
  doc.setFontSize(9);
  doc.text(`Generated ${formatDate(ctx.generatedAt)}`, 14, 57);

  // KPI grid
  doc.setFillColor(BRAND.lightGray);
  doc.roundedRect(14, 64, pageW - 28, 38, 2, 2, "F");
  const kpiCols = 3;
  const kpiW = (pageW - 28) / kpiCols;
  ctx.kpis.slice(0, 6).forEach((kpi, i) => {
    const col = i % kpiCols;
    const row = Math.floor(i / kpiCols);
    const x = 18 + col * kpiW;
    const y = 72 + row * 16;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.setTextColor(BRAND.red);
    doc.text(kpi.value, x, y);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(BRAND.black);
    doc.text(kpi.label, x, y + 5);
    if (kpi.detail) {
      doc.setTextColor(BRAND.gray);
      doc.setFontSize(7);
      doc.text(kpi.detail, x, y + 9);
    }
  });

  // Executive summary box
  doc.setTextColor(BRAND.black);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text("Executive Summary", 14, 112);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(BRAND.gray);
  const summaryLines = doc.splitTextToSize(ctx.executiveSummary, pageW - 28);
  doc.text(summaryLines, 14, 119);

  // Key insights
  let yPos = 119 + summaryLines.length * 4.5 + 8;
  doc.setTextColor(BRAND.black);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text("Key Insights", 14, yPos);
  yPos += 6;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  ctx.insights.forEach((insight) => {
    doc.setTextColor(BRAND.red);
    doc.text("•", 14, yPos);
    doc.setTextColor(BRAND.gray);
    const lines = doc.splitTextToSize(insight, pageW - 32);
    doc.text(lines, 18, yPos);
    yPos += lines.length * 4.5 + 2;
  });

  // ── Page 2+: Detail sections & tables ──
  doc.addPage();
  addPdfHeader(doc, ctx, pageW);

  let cursorY = 36;
  for (const section of ctx.sections) {
    if (cursorY > pageH - 50) {
      doc.addPage();
      addPdfHeader(doc, ctx, pageW);
      cursorY = 36;
    }
    doc.setTextColor(BRAND.black);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text(section.title, 14, cursorY);
    cursorY += 4;

    autoTable(doc, {
      startY: cursorY,
      head: [["Metric", "Value", "Notes"]],
      body: section.rows.map((r) => [r.metric, r.value, r.note ?? ""]),
      margin: { left: 14, right: 14 },
      styles: { fontSize: 8, cellPadding: 2.5, textColor: BRAND.black },
      headStyles: { fillColor: BRAND.red, textColor: BRAND.white, fontStyle: "bold" },
      alternateRowStyles: { fillColor: BRAND.lightGray },
      columnStyles: { 0: { cellWidth: 55 }, 1: { cellWidth: 50 }, 2: { cellWidth: "auto" } },
    });
    cursorY = (doc as jsPDF & { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 10;
  }

  for (const table of ctx.tables) {
    if (cursorY > pageH - 60) {
      doc.addPage();
      addPdfHeader(doc, ctx, pageW);
      cursorY = 36;
    }
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(BRAND.black);
    doc.text(table.title, 14, cursorY);
    cursorY += 4;

    autoTable(doc, {
      startY: cursorY,
      head: [table.headers],
      body: table.rows,
      margin: { left: 14, right: 14 },
      styles: { fontSize: 7, cellPadding: 2, textColor: BRAND.black, overflow: "linebreak" },
      headStyles: { fillColor: BRAND.redDark, textColor: BRAND.white, fontStyle: "bold" },
      alternateRowStyles: { fillColor: BRAND.lightGray },
    });
    cursorY = (doc as jsPDF & { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 10;
  }

  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    addPdfFooter(doc, pageW, pageH, p, totalPages);
  }

  return doc.output("blob");
}

async function generateExcel(ctx: ReportContext): Promise<Blob> {
  const wb = new ExcelJS.Workbook();
  wb.creator = "Buc-ee's Beaver AI";
  wb.created = ctx.generatedAt;

  const headerFill: ExcelJS.Fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFD41426" } };
  const headerFont: Partial<ExcelJS.Font> = { bold: true, color: { argb: "FFFFFFFF" }, size: 11 };
  const titleFont: Partial<ExcelJS.Font> = { bold: true, size: 16, color: { argb: "FFD41426" } };
  const subFont: Partial<ExcelJS.Font> = { size: 10, color: { argb: "FF666666" } };

  function styleHeaderRow(row: ExcelJS.Row) {
    row.eachCell((cell) => {
      cell.fill = headerFill;
      cell.font = headerFont;
      cell.alignment = { vertical: "middle", horizontal: "left" };
      cell.border = { bottom: { style: "thin", color: { argb: "FFCCCCCC" } } };
    });
    row.height = 22;
  }

  // ── Summary sheet ──
  const summary = wb.addWorksheet("Executive Summary", {
    properties: { tabColor: { argb: "FFD41426" } },
    views: [{ showGridLines: false }],
  });
  summary.columns = [{ width: 28 }, { width: 22 }, { width: 40 }];

  summary.mergeCells("A1:C1");
  const titleCell = summary.getCell("A1");
  titleCell.value = `Buc-ee's Beaver AI — ${ctx.title}`;
  titleCell.font = titleFont;
  titleCell.alignment = { vertical: "middle" };
  summary.getRow(1).height = 30;

  summary.mergeCells("A2:C2");
  summary.getCell("A2").value = ctx.subtitle;
  summary.getCell("A2").font = subFont;

  summary.getCell("A4").value = "Generated";
  summary.getCell("B4").value = formatDate(ctx.generatedAt);
  summary.getCell("A5").value = "Platform";
  summary.getCell("B5").value = "Buc-ee's Beaver AI";
  summary.getCell("A6").value = "Security";
  summary.getCell("B6").value = "Cisco AI Defense";

  summary.getCell("A8").value = "Executive Summary";
  summary.getCell("A8").font = { bold: true, size: 12 };
  summary.mergeCells("A9:C12");
  summary.getCell("A9").value = ctx.executiveSummary;
  summary.getCell("A9").font = { size: 10, color: { argb: "FF444444" } };
  summary.getCell("A9").alignment = { wrapText: true, vertical: "top" };

  summary.getCell("A14").value = "Key Performance Indicators";
  summary.getCell("A14").font = { bold: true, size: 12 };
  const kpiHeader = summary.getRow(15);
  kpiHeader.values = ["Metric", "Value", "Detail"];
  styleHeaderRow(kpiHeader);
  ctx.kpis.forEach((kpi, i) => {
    const row = summary.getRow(16 + i);
    row.values = [kpi.label, kpi.value, kpi.detail ?? ""];
    if (i % 2 === 1) {
      row.eachCell((cell) => {
        cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFF5F5F5" } };
      });
    }
  });

  const insightStart = 16 + ctx.kpis.length + 2;
  summary.getCell(`A${insightStart}`).value = "Key Insights";
  summary.getCell(`A${insightStart}`).font = { bold: true, size: 12 };
  ctx.insights.forEach((insight, i) => {
    summary.mergeCells(`A${insightStart + 1 + i}:C${insightStart + 1 + i}`);
    const cell = summary.getCell(`A${insightStart + 1 + i}`);
    cell.value = `• ${insight}`;
    cell.font = { size: 10, color: { argb: "FF444444" } };
    cell.alignment = { wrapText: true };
  });

  // ── Detail sheets per section ──
  for (const section of ctx.sections) {
    const sheetName = section.title.slice(0, 31);
    const ws = wb.addWorksheet(sheetName);
    ws.columns = [{ width: 32 }, { width: 28 }, { width: 45 }];
    const h = ws.getRow(1);
    h.values = ["Metric", "Value", "Notes"];
    styleHeaderRow(h);
    section.rows.forEach((r, i) => {
      const row = ws.getRow(2 + i);
      row.values = [r.metric, r.value, r.note ?? ""];
      if (i % 2 === 1) {
        row.eachCell((cell) => {
          cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFF5F5F5" } };
        });
      }
    });
  }

  // ── Table sheets ──
  for (const table of ctx.tables) {
    const sheetName = table.title.slice(0, 31);
    const ws = wb.addWorksheet(sheetName);
    table.headers.forEach((_, i) => {
      ws.getColumn(i + 1).width = i === 0 ? 18 : 14;
    });
    const h = ws.getRow(1);
    h.values = table.headers;
    styleHeaderRow(h);
    table.rows.forEach((row, i) => {
      const r = ws.getRow(2 + i);
      r.values = row;
      if (i % 2 === 1) {
        r.eachCell((cell) => {
          cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFF5F5F5" } };
        });
      }
    });
  }

  const buffer = await wb.xlsx.writeBuffer();
  return new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });
}

async function generatePowerPoint(ctx: ReportContext): Promise<Blob> {
  const pptx = new PptxGenJS();
  pptx.author = "Buc-ee's Beaver AI";
  pptx.title = ctx.title;
  pptx.subject = ctx.subtitle;
  pptx.company = "Buc-ee's Travel Centers";
  pptx.layout = "LAYOUT_16x9";

  const RED = BRAND.red;
  const WHITE = BRAND.white;
  const DARK = BRAND.black;
  const GRAY = BRAND.gray;

  // ── Slide 1: Title ──
  const titleSlide = pptx.addSlide();
  titleSlide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: "100%", h: 1.1, fill: { color: RED } });
  titleSlide.addText("Buc-ee's Beaver AI", {
    x: 0.6, y: 0.25, w: 8, h: 0.5,
    fontSize: 14, bold: true, color: WHITE, fontFace: "Arial",
  });
  titleSlide.addText(ctx.title, {
    x: 0.6, y: 1.6, w: 8.5, h: 1,
    fontSize: 32, bold: true, color: DARK, fontFace: "Arial",
  });
  titleSlide.addText(ctx.subtitle, {
    x: 0.6, y: 2.6, w: 8, h: 0.5,
    fontSize: 14, color: GRAY, fontFace: "Arial",
  });
  titleSlide.addText(formatDate(ctx.generatedAt), {
    x: 0.6, y: 3.3, w: 8, h: 0.4,
    fontSize: 11, color: GRAY, fontFace: "Arial",
  });
  titleSlide.addText("Secured by Cisco AI Defense", {
    x: 0.6, y: 4.8, w: 5, h: 0.3,
    fontSize: 10, color: GRAY, italic: true, fontFace: "Arial",
  });

  // ── Slide 2: Executive Summary ──
  const summarySlide = pptx.addSlide();
  summarySlide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: "100%", h: 0.7, fill: { color: RED } });
  summarySlide.addText("Executive Summary", { x: 0.5, y: 0.15, w: 9, h: 0.4, fontSize: 18, bold: true, color: WHITE, fontFace: "Arial" });
  summarySlide.addText(ctx.executiveSummary, {
    x: 0.5, y: 1.0, w: 9, h: 3.5,
    fontSize: 13, color: DARK, fontFace: "Arial", valign: "top",
  });

  // ── Slide 3: KPIs ──
  const kpiSlide = pptx.addSlide();
  kpiSlide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: "100%", h: 0.7, fill: { color: RED } });
  kpiSlide.addText("Key Performance Indicators", { x: 0.5, y: 0.15, w: 9, h: 0.4, fontSize: 18, bold: true, color: WHITE, fontFace: "Arial" });

  const kpiData = ctx.kpis.slice(0, 6).map((k) => [
    { text: k.label, options: { fontSize: 10, color: GRAY, fontFace: "Arial" } },
    { text: k.value, options: { fontSize: 18, bold: true, color: RED, fontFace: "Arial" } },
    { text: k.detail ?? "", options: { fontSize: 9, color: GRAY, fontFace: "Arial" } },
  ]);
  kpiSlide.addTable(kpiData, {
    x: 0.5, y: 1.0, w: 9,
    colW: [3, 2.5, 3.5],
    border: { type: "solid", color: "E5E5E5", pt: 0.5 },
    fill: { color: "F5F5F5" },
  });

  // ── Slide 4+: Section slides ──
  for (const section of ctx.sections.slice(0, 2)) {
    const slide = pptx.addSlide();
    slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: "100%", h: 0.7, fill: { color: RED } });
    slide.addText(section.title, { x: 0.5, y: 0.15, w: 9, h: 0.4, fontSize: 18, bold: true, color: WHITE, fontFace: "Arial" });

    const rows = section.rows.slice(0, 8).map((r) => [
      { text: r.metric, options: { fontSize: 10, bold: true, color: DARK, fontFace: "Arial" } },
      { text: r.value, options: { fontSize: 10, color: DARK, fontFace: "Arial" } },
      { text: r.note ?? "", options: { fontSize: 9, color: GRAY, fontFace: "Arial" } },
    ]);
    slide.addTable(
      [
        [
          { text: "Metric", options: { bold: true, color: WHITE, fill: { color: RED } } },
          { text: "Value", options: { bold: true, color: WHITE, fill: { color: RED } } },
          { text: "Notes", options: { bold: true, color: WHITE, fill: { color: RED } } },
        ],
        ...rows,
      ],
      { x: 0.5, y: 1.0, w: 9, colW: [3.2, 2.8, 3], fontSize: 10, border: { type: "solid", color: "E5E5E5", pt: 0.5 } }
    );
  }

  // ── Location table slide ──
  if (ctx.tables[0]) {
    const table = ctx.tables[0];
    const slide = pptx.addSlide();
    slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: "100%", h: 0.7, fill: { color: RED } });
    slide.addText(table.title, { x: 0.5, y: 0.15, w: 9, h: 0.4, fontSize: 18, bold: true, color: WHITE, fontFace: "Arial" });

    const headerRow = table.headers.map((h) => ({
      text: h,
      options: { bold: true, color: WHITE, fill: { color: RED }, fontSize: 8, fontFace: "Arial" },
    }));
    const dataRows = table.rows.slice(0, 8).map((row) =>
      row.map((cell) => ({ text: String(cell), options: { fontSize: 8, color: DARK, fontFace: "Arial" } }))
    );
    slide.addTable([headerRow, ...dataRows], {
      x: 0.3, y: 1.0, w: 9.4,
      fontSize: 8,
      border: { type: "solid", color: "E5E5E5", pt: 0.5 },
    });
  }

  // ── Insights slide ──
  const insightSlide = pptx.addSlide();
  insightSlide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: "100%", h: 0.7, fill: { color: RED } });
  insightSlide.addText("Key Insights & Recommendations", { x: 0.5, y: 0.15, w: 9, h: 0.4, fontSize: 18, bold: true, color: WHITE, fontFace: "Arial" });
  ctx.insights.forEach((insight, i) => {
    insightSlide.addShape(pptx.ShapeType.rect, { x: 0.5, y: 1.0 + i * 1.1, w: 0.08, h: 0.6, fill: { color: RED } });
    insightSlide.addText(insight, {
      x: 0.75, y: 1.0 + i * 1.1, w: 8.5, h: 0.8,
      fontSize: 12, color: DARK, fontFace: "Arial", valign: "middle",
    });
  });

  // ── Closing slide ──
  const closeSlide = pptx.addSlide();
  closeSlide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: "100%", h: "100%", fill: { color: RED } });
  closeSlide.addText("Buc-ee's Beaver AI", { x: 0, y: 1.8, w: "100%", h: 0.6, fontSize: 28, bold: true, color: WHITE, align: "center", fontFace: "Arial" });
  closeSlide.addText("Powered by Cisco AI Defense", { x: 0, y: 2.6, w: "100%", h: 0.4, fontSize: 14, color: WHITE, align: "center", fontFace: "Arial" });
  closeSlide.addText("CONFIDENTIAL", { x: 0, y: 4.5, w: "100%", h: 0.3, fontSize: 10, color: WHITE, align: "center", fontFace: "Arial" });

  const output = await pptx.write({ outputType: "blob" });
  return output as Blob;
}

export async function generateReport(
  id: ReportId,
  format: ReportFormat
): Promise<{ filename: string; blob: Blob }> {
  const ctx = buildReportContext(id);
  const filename = reportFilename(id, format);

  let blob: Blob;
  switch (format) {
    case "PDF":
      blob = await generatePdf(ctx);
      break;
    case "Excel":
      blob = await generateExcel(ctx);
      break;
    case "PowerPoint":
      blob = await generatePowerPoint(ctx);
      break;
  }

  return { filename, blob };
}
