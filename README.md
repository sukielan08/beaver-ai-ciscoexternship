# Buc-ee's Beaver AI

**Cisco-powered operations intelligence** for Buc-ee's travel centers — predict demand, cut food waste, optimize staffing, and secure every AI decision with Cisco AI Defense.

> Beaver AI is a mock operations platform for Buc-ee's travel centers — predicting demand, cutting food waste, and securing every AI decision with Cisco AI Defense.

## Overview

Travel centers face volatile demand, high food waste, and AI risk. Beaver AI gives corporate ops and store managers one command surface: network pulse, 24h forecasts, food production controls, digital twins, scenario projections, and a Cisco Security Center. Decisions can be applied with an audit trail and exported as PDF / PowerPoint / Excel reports.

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

If SMTP is unavailable, use **Enter demo session** on the login page.

## What is simulated vs real

| Real | Simulated (mock data) |
|------|----------------------|
| OTP email when SMTP configured | Operational KPIs, forecasts, twins |
| Session cookie auth | Keyword / guided AI responses |
| Client-side PDF / PPTX / XLSX exports | Security event stream & Hypershield map |
| Theme, prefs, applied-rec persistence | Demand / waste / staffing numbers |

This is a **reference architecture / mock example project** styled in the spirit of Cisco AI Defense — not a live Cisco product API integration.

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
