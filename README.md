# Buc-ee's Beaver AI

**Cisco-powered operations intelligence** for Buc-ee's travel centers — predict demand, cut food waste, optimize staffing, and secure every AI decision with Cisco AI Defense.

> Beaver AI is the operations OS for Buc-ee's travel centers — predicting demand, cutting food waste, and securing every AI decision with Cisco AI Defense.

## 60-second pitch

Travel centers face volatile demand, high food waste, and AI risk. Beaver AI gives corporate ops and store managers one command surface: network pulse, 24h forecasts, food production controls, digital twins, scenario projections, and a Cisco Security Center. Decisions can be applied with an audit trail and exported as board-ready PDF / PowerPoint / Excel reports.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment (OTP email)

Copy `.env.local` (or set):

```
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
SMTP_FROM=
```

If SMTP is unavailable, use **Enter demo session** on the login page (presenter bypass).

## Demo script (8–10 min)

1. **Landing** — Problem → Approach → Outcome strip; partnership frame.
2. **Login** — OTP or demo session → Dashboard.
3. **Dashboard** — Map + Apply one AI recommendation (Cisco-validated audit).
4. **Operations / Food** — Forecast → adjust production; watch risk bars.
5. **Security** — AI Defense events + Hypershield segmentation viz.
6. **Command Center** — Use suggested prompts only (Guided AI).
7. **Digital twin** — One store with correlated telemetry.
8. **Reports** — Export Cybersecurity + ESG PDF as the leave-behind.

**Presentation Mode:** `Ctrl+Shift+P` (or Settings → Start Presentation Tour).

## What is simulated vs real

| Real | Simulated (pilot UX) |
|------|----------------------|
| OTP email when SMTP configured | Operational KPIs, forecasts, twins |
| Session cookie auth | Keyword / guided AI responses |
| Client-side PDF / PPTX / XLSX exports | Security event stream & Hypershield map |
| Theme, prefs, applied-rec persistence | Demand / waste / staffing numbers |

Position as a **reference architecture / enterprise pilot UX** secured in the spirit of Cisco AI Defense — not a live Cisco product API integration.

## Stack

- Next.js 16 · React 19 · Tailwind · Framer Motion · Zustand · Recharts
- Reports: jsPDF, PptxGenJS, ExcelJS

## Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Local development |
| `npm run build` | Production build |
| `npm start` | Serve production build |
| `npm run lint` | ESLint |
