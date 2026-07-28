// Buc-ee's Beaver AI — Enterprise mock data layer

export type LocationStatus = "healthy" | "warning" | "critical";

export interface Location {
  id: string;
  name: string;
  city: string;
  state: string;
  address: string;
  latitude: number;
  longitude: number;
  status: LocationStatus;
  pumps: number;
  registers: number;
  parkingSpots: number;
  sqft: number;
  opened: string;
  currentCustomers: number;
  maxCapacity: number;
  fuelGallonsToday: number;
  revenueToday: number;
  wastePreventedLbs: number;
  aiConfidence: number;
  trafficDensity: number;
  demandForecast: number;
}

export interface FoodItem {
  id: string;
  name: string;
  category: string;
  currentStock: number;
  predictedDemand: number;
  wasteRisk: number;
  freshnessScore: number;
  unit: string;
}

export interface AIRecommendation {
  id: string;
  title: string;
  description: string;
  confidence: number;
  impact: string;
  category: "food" | "staffing" | "inventory" | "operations" | "fuel";
  priority: "high" | "medium" | "low";
  locationId?: string;
}

export interface SecurityEvent {
  id: string;
  type: "prompt_injection" | "anomaly" | "blocked_output" | "access_violation";
  severity: "low" | "medium" | "high";
  message: string;
  timestamp: string;
  blocked: boolean;
}

export const LOCATIONS: Location[] = [
  { id: "loc-001", name: "New Braunfels", city: "New Braunfels", state: "TX", address: "2760 IH-35 N", latitude: 29.73, longitude: -98.12, status: "healthy", pumps: 120, registers: 64, parkingSpots: 1200, sqft: 68000, opened: "1982", currentCustomers: 2847, maxCapacity: 5000, fuelGallonsToday: 89420, revenueToday: 487200, wastePreventedLbs: 342, aiConfidence: 94, trafficDensity: 0.78, demandForecast: 1.12 },
  { id: "loc-002", name: "Bastrop", city: "Bastrop", state: "TX", address: "4080 TX-71 E", latitude: 30.11, longitude: -97.32, status: "healthy", pumps: 96, registers: 56, parkingSpots: 1000, sqft: 53000, opened: "2012", currentCustomers: 1923, maxCapacity: 4200, fuelGallonsToday: 62100, revenueToday: 312400, wastePreventedLbs: 218, aiConfidence: 91, trafficDensity: 0.62, demandForecast: 1.05 },
  { id: "loc-003", name: "Temple", city: "Temple", state: "TX", address: "4155 N General Bruce Dr", latitude: 31.12, longitude: -97.40, status: "warning", pumps: 84, registers: 48, parkingSpots: 900, sqft: 50000, opened: "2017", currentCustomers: 2156, maxCapacity: 4000, fuelGallonsToday: 58300, revenueToday: 298100, wastePreventedLbs: 156, aiConfidence: 87, trafficDensity: 0.71, demandForecast: 1.28 },
  { id: "loc-004", name: "Katy", city: "Katy", state: "TX", address: "27700 Katy Fwy", latitude: 29.79, longitude: -95.82, status: "healthy", pumps: 108, registers: 60, parkingSpots: 1100, sqft: 62000, opened: "2019", currentCustomers: 3102, maxCapacity: 4800, fuelGallonsToday: 94200, revenueToday: 521800, wastePreventedLbs: 412, aiConfidence: 96, trafficDensity: 0.85, demandForecast: 1.18 },
  { id: "loc-005", name: "Baytown", city: "Baytown", state: "TX", address: "6201 Garth Rd", latitude: 29.76, longitude: -94.98, status: "healthy", pumps: 72, registers: 44, parkingSpots: 800, sqft: 45000, opened: "2020", currentCustomers: 1654, maxCapacity: 3500, fuelGallonsToday: 44800, revenueToday: 234600, wastePreventedLbs: 189, aiConfidence: 89, trafficDensity: 0.55, demandForecast: 0.98 },
  { id: "loc-006", name: "Terrell", city: "Terrell", state: "TX", address: "506 IH-20 W", latitude: 32.74, longitude: -96.28, status: "healthy", pumps: 88, registers: 52, parkingSpots: 950, sqft: 52000, opened: "2021", currentCustomers: 1789, maxCapacity: 4000, fuelGallonsToday: 51200, revenueToday: 267300, wastePreventedLbs: 201, aiConfidence: 92, trafficDensity: 0.58, demandForecast: 1.02 },
  { id: "loc-007", name: "Leeds", city: "Leeds", state: "AL", address: "6900 Grand River Blvd E", latitude: 33.55, longitude: -86.55, status: "healthy", pumps: 80, registers: 48, parkingSpots: 850, sqft: 48000, opened: "2023", currentCustomers: 2034, maxCapacity: 3800, fuelGallonsToday: 55600, revenueToday: 289400, wastePreventedLbs: 234, aiConfidence: 90, trafficDensity: 0.64, demandForecast: 1.08 },
  { id: "loc-008", name: "Athens", city: "Athens", state: "AL", address: "1750 US-72 E", latitude: 34.80, longitude: -86.97, status: "critical", pumps: 76, registers: 44, parkingSpots: 800, sqft: 46000, opened: "2024", currentCustomers: 2891, maxCapacity: 3600, fuelGallonsToday: 48900, revenueToday: 256700, wastePreventedLbs: 98, aiConfidence: 78, trafficDensity: 0.92, demandForecast: 1.45 },
  { id: "loc-009", name: "Crossville", city: "Crossville", state: "TN", address: "2043 Genesis Rd", latitude: 35.96, longitude: -85.03, status: "healthy", pumps: 72, registers: 42, parkingSpots: 750, sqft: 44000, opened: "2024", currentCustomers: 1423, maxCapacity: 3200, fuelGallonsToday: 38200, revenueToday: 198500, wastePreventedLbs: 167, aiConfidence: 88, trafficDensity: 0.48, demandForecast: 0.95 },
  { id: "loc-010", name: "Daytona Beach", city: "Daytona Beach", state: "FL", address: "2335 LPGA Blvd", latitude: 29.21, longitude: -81.07, status: "warning", pumps: 84, registers: 50, parkingSpots: 900, sqft: 50000, opened: "2024", currentCustomers: 2567, maxCapacity: 4200, fuelGallonsToday: 67800, revenueToday: 378200, wastePreventedLbs: 278, aiConfidence: 85, trafficDensity: 0.74, demandForecast: 1.32 },
  { id: "loc-011", name: "Luling", city: "Luling", state: "TX", address: "20000 IH-10 W", latitude: 29.68, longitude: -97.65, status: "healthy", pumps: 64, registers: 40, parkingSpots: 700, sqft: 42000, opened: "2025", currentCustomers: 1234, maxCapacity: 3000, fuelGallonsToday: 34100, revenueToday: 178900, wastePreventedLbs: 145, aiConfidence: 93, trafficDensity: 0.45, demandForecast: 1.0 },
  { id: "loc-012", name: "Royse City", city: "Royse City", state: "TX", address: "500 IH-30 W", latitude: 32.97, longitude: -96.33, status: "healthy", pumps: 92, registers: 54, parkingSpots: 1000, sqft: 55000, opened: "2025", currentCustomers: 1876, maxCapacity: 4500, fuelGallonsToday: 53400, revenueToday: 278600, wastePreventedLbs: 198, aiConfidence: 91, trafficDensity: 0.59, demandForecast: 1.06 },
];

export const GLOBAL_KPIS = {
  locationsOnline: LOCATIONS.length,
  totalLocations: LOCATIONS.length,
  currentCustomers: LOCATIONS.reduce((s, l) => s + l.currentCustomers, 0),
  activeAlerts: LOCATIONS.filter((l) => l.status !== "healthy").length + 3,
  wastePreventedToday: LOCATIONS.reduce((s, l) => s + l.wastePreventedLbs, 0),
  revenueImpact: LOCATIONS.reduce((s, l) => s + l.revenueToday, 0),
  aiConfidence: Math.round(LOCATIONS.reduce((s, l) => s + l.aiConfidence, 0) / LOCATIONS.length),
};

export const FOOD_ITEMS: FoodItem[] = [
  { id: "food-001", name: "Brisket Sandwich", category: "Hot Food", currentStock: 142, predictedDemand: 380, wasteRisk: 72, freshnessScore: 88, unit: "units" },
  { id: "food-002", name: "Kolaches", category: "Bakery", currentStock: 890, predictedDemand: 620, wasteRisk: 34, freshnessScore: 94, unit: "units" },
  { id: "food-003", name: "Pastries", category: "Bakery", currentStock: 456, predictedDemand: 380, wasteRisk: 28, freshnessScore: 91, unit: "units" },
  { id: "food-004", name: "Beef Jerky", category: "Snacks", currentStock: 2340, predictedDemand: 890, wasteRisk: 8, freshnessScore: 98, unit: "bags" },
  { id: "food-005", name: "Fruit Cups", category: "Fresh", currentStock: 234, predictedDemand: 420, wasteRisk: 58, freshnessScore: 76, unit: "cups" },
  { id: "food-006", name: "Tacos", category: "Hot Food", currentStock: 89, predictedDemand: 290, wasteRisk: 81, freshnessScore: 82, unit: "units" },
  { id: "food-007", name: "Fudge", category: "Sweets", currentStock: 567, predictedDemand: 340, wasteRisk: 15, freshnessScore: 96, unit: "pieces" },
  { id: "food-008", name: "Breakfast Burritos", category: "Hot Food", currentStock: 178, predictedDemand: 450, wasteRisk: 65, freshnessScore: 85, unit: "units" },
];

export const AI_RECOMMENDATIONS: AIRecommendation[] = [
  { id: "rec-001", title: "Prepare 300 additional brisket sandwiches", description: "Demand forecast shows 42% increase between 11 AM–2 PM due to I-35 northbound traffic surge and 94°F heat index.", confidence: 94, impact: "+$18,400 revenue", category: "food", priority: "high", locationId: "loc-001" },
  { id: "rec-002", title: "Increase beverage inventory by 15%", description: "Heatwave conditions across Central Texas correlate with 23% higher cold beverage sales. Restock Gatorade and fountain syrup.", confidence: 91, impact: "+$4,200 revenue", category: "inventory", priority: "high" },
  { id: "rec-003", title: "Open 4 additional registers", description: "Checkout queue prediction exceeds 8-minute wait threshold at 12:30 PM. Current staffing supports only 60 registers active.", confidence: 89, impact: "-34% wait time", category: "staffing", priority: "high", locationId: "loc-004" },
  { id: "rec-004", title: "Schedule 6 additional employees", description: "Labor efficiency drops below 78% during predicted lunch rush. Recommend 2 kitchen, 2 register, 2 floor staff.", confidence: 87, impact: "+12% throughput", category: "staffing", priority: "medium" },
  { id: "rec-005", title: "Reduce kolache production by 20%", description: "Overproduction risk detected for tomorrow morning batch. Current waste trajectory: 47 units projected unsold.", confidence: 92, impact: "Save $340 waste", category: "food", priority: "medium", locationId: "loc-003" },
  { id: "rec-006", title: "Activate hurricane evacuation protocol", description: "Gulf Coast weather models indicate potential evacuation traffic on I-10 within 72 hours. Pre-stage fuel and food inventory.", confidence: 78, impact: "+$120K potential", category: "operations", priority: "high" },
];

export const DEMAND_FORECAST_24H = Array.from({ length: 24 }, (_, h) => ({
  hour: h,
  food: Math.round(120 + Math.sin((h - 6) * 0.4) * 80 + (h >= 11 && h <= 14 ? 60 : 0) + (h >= 17 && h <= 19 ? 40 : 0)),
  fuel: Math.round(800 + Math.sin((h - 5) * 0.35) * 400 + (h >= 6 && h <= 9 ? 200 : 0)),
  merchandise: Math.round(45 + Math.sin((h - 8) * 0.3) * 25),
  traffic: Math.round(200 + Math.sin((h - 7) * 0.45) * 150 + (h >= 11 && h <= 14 ? 100 : 0)),
}));

export const STAFFING_DATA = {
  currentCoverage: 87,
  predictedTraffic: 12400,
  laborEfficiency: 82,
  departments: [
    { name: "Registers", current: 48, needed: 56, efficiency: 79 },
    { name: "Kitchen", current: 24, needed: 32, efficiency: 84 },
    { name: "Fuel", current: 12, needed: 12, efficiency: 96 },
    { name: "Merchandise", current: 18, needed: 20, efficiency: 88 },
    { name: "Maintenance", current: 6, needed: 6, efficiency: 94 },
  ],
  shifts: [
    { time: "6:00 AM", role: "Kitchen Prep", count: 8, status: "filled" },
    { time: "10:00 AM", role: "Register Surge", count: 12, status: "gap" },
    { time: "2:00 PM", role: "Kitchen Peak", count: 16, status: "gap" },
    { time: "6:00 PM", role: "Evening Shift", count: 10, status: "filled" },
  ],
};

export const SUSTAINABILITY_METRICS = {
  wastePreventedLbs: 2638,
  co2ReductionTons: 4.2,
  waterSavedGallons: 12400,
  energyEfficiency: 94,
  mealsSaved: 8420,
  monthlyTrend: [2100, 2280, 2450, 2380, 2520, 2638],
};

export const SECURITY_METRICS = {
  aiRiskScore: 12,
  promptInjectionsBlocked: 847,
  anomaliesDetected: 23,
  unsafeOutputsBlocked: 156,
  threatsToday: 4,
  protectedLocations: LOCATIONS.length,
  segmentationHealth: 98,
};

export const SECURITY_EVENTS: SecurityEvent[] = [
  { id: "sec-001", type: "prompt_injection", severity: "high", message: "Blocked injection attempt targeting inventory API — pattern: 'ignore previous instructions'", timestamp: new Date(Date.now() - 120000).toISOString(), blocked: true },
  { id: "sec-002", type: "anomaly", severity: "medium", message: "Unusual demand prediction variance detected at Athens location — model drift 12%", timestamp: new Date(Date.now() - 340000).toISOString(), blocked: false },
  { id: "sec-003", type: "blocked_output", severity: "low", message: "Filtered PII from AI staffing recommendation output", timestamp: new Date(Date.now() - 560000).toISOString(), blocked: true },
  { id: "sec-004", type: "access_violation", severity: "high", message: "Unauthorized cross-region data access attempt — user role: store_manager", timestamp: new Date(Date.now() - 890000).toISOString(), blocked: true },
  { id: "sec-005", type: "prompt_injection", severity: "medium", message: "Jailbreak pattern detected in Command Center query — sanitized and logged", timestamp: new Date(Date.now() - 1200000).toISOString(), blocked: true },
];

export const RBAC_USERS = [
  { role: "Store Manager", count: 48, permissions: ["location_read", "operations_write", "staffing_read"] },
  { role: "Regional Manager", count: 12, permissions: ["multi_location_read", "reports_write", "staffing_write"] },
  { role: "Corporate Admin", count: 8, permissions: ["global_read", "global_write", "security_admin", "ai_config"] },
  { role: "AI System", count: 1, permissions: ["automated_decisions", "model_inference", "audit_log"] },
];

export type TransactionRisk = "low" | "medium" | "high";
export type PaymentMethod = "Visa" | "Mastercard" | "Amex" | "Apple Pay" | "Google Pay" | "Debit";

export interface TrustedTransaction {
  id: string;
  location: string;
  amount: number;
  method: PaymentMethod;
  timestamp: string;
  risk: TransactionRisk;
  confidence: number;
  reason: string;
}

export const TRANSACTION_TRUST_METRICS = {
  fraudBlocked: 1847,
  transactionsProtected: 2_481_320,
  avgRiskScore: 18,
  threatsToday: 27,
  trustIndex: 98.4,
};

export const TRANSACTION_THREATS = [
  { id: "tt-01", type: "Rapid repeat purchases", count: 9, trend: "up" as const, severity: "medium" as const },
  { id: "tt-02", type: "Unusual spending spikes", count: 6, trend: "down" as const, severity: "medium" as const },
  { id: "tt-03", type: "Cross-location anomalies", count: 4, trend: "up" as const, severity: "high" as const },
  { id: "tt-04", type: "Potential stolen card", count: 5, trend: "flat" as const, severity: "high" as const },
  { id: "tt-05", type: "Account takeover attempts", count: 3, trend: "down" as const, severity: "high" as const },
];

export const TRANSACTION_THREAT_TREND = [
  { hour: "6a", blocked: 1, reviewed: 2 },
  { hour: "8a", blocked: 2, reviewed: 3 },
  { hour: "10a", blocked: 4, reviewed: 5 },
  { hour: "12p", blocked: 6, reviewed: 8 },
  { hour: "2p", blocked: 5, reviewed: 6 },
  { hour: "4p", blocked: 7, reviewed: 9 },
  { hour: "6p", blocked: 4, reviewed: 5 },
  { hour: "8p", blocked: 3, reviewed: 4 },
];

export const CISCO_TX_SECURITY = [
  {
    id: "secure-access",
    name: "Cisco Secure Access",
    status: "Active" as const,
    desc: "Controls access to payment systems and customer data.",
  },
  {
    id: "ai-defense",
    name: "Cisco AI Defense",
    status: "Active" as const,
    desc: "Protects AI fraud-detection models from manipulation.",
  },
  {
    id: "splunk",
    name: "Cisco Splunk",
    status: "Monitoring" as const,
    desc: "Monitors security events and transaction anomalies.",
  },
  {
    id: "meraki",
    name: "Cisco Meraki",
    status: "Healthy" as const,
    desc: "Secures connectivity between stores and payment systems.",
  },
];

const TX_METHODS: PaymentMethod[] = ["Visa", "Mastercard", "Amex", "Apple Pay", "Google Pay", "Debit"];
const TX_REASONS: Record<TransactionRisk, string[]> = {
  low: [
    "Purchase pattern matches historical customer behavior.",
    "Amount and location consistent with recent visits.",
    "Device fingerprint and payment method verified.",
  ],
  medium: [
    "Unusually high purchase volume compared to historical customer behavior.",
    "Spend velocity above baseline for this corridor — review recommended.",
    "Same-day multi-register activity near peak thresholds.",
  ],
  high: [
    "Cross-location spend within 45 minutes — possible stolen card.",
    "Rapid-fire identical SKUs across registers flagged by AI Defense.",
    "Payment instrument previously linked to blocked attempts.",
  ],
};

function seededTxn(seed: number, minutesAgo: number, uniqueSuffix?: string): TrustedTransaction {
  const loc = LOCATIONS[seed % LOCATIONS.length];
  const riskPool: TransactionRisk[] = seed % 11 === 0 ? ["high"] : seed % 4 === 0 ? ["medium"] : ["low"];
  const risk = riskPool[0];
  const amount =
    risk === "high" ? 120 + (seed % 90) + 0.45 : risk === "medium" ? 85 + (seed % 100) + 0.25 : 12 + (seed % 55) + 0.99;
  const reasons = TX_REASONS[risk];
  const displayId = String(840000 + (seed % 100000));
  return {
    id: uniqueSuffix ? `tx-${uniqueSuffix}` : `tx-init-${seed}-${displayId}`,
    location: `Buc-ee's ${loc.city}, ${loc.state}`,
    amount: Math.round(amount * 100) / 100,
    method: TX_METHODS[seed % TX_METHODS.length],
    timestamp: new Date(Date.now() - minutesAgo * 60_000).toISOString(),
    risk,
    confidence: risk === "high" ? 88 + (seed % 10) : risk === "medium" ? 84 + (seed % 12) : 92 + (seed % 7),
    reason: reasons[seed % reasons.length],
  };
}

export const TRUSTED_TRANSACTIONS: TrustedTransaction[] = Array.from({ length: 8 }, (_, i) =>
  seededTxn(i * 17 + 3, i * 1.4 + 0.2)
);

export function nextTrustedTransaction(seq: number): TrustedTransaction {
  return seededTxn(900 + seq * 13, 0, `${Date.now()}-${seq}-${Math.random().toString(36).slice(2, 8)}`);
}

export const SIMULATION_PRESETS = [
  {
    id: "holiday",
    name: "Holiday Weekend",
    tag: "HLD",
    description: "Memorial Day traffic surge across all corridors",
    impacts: { revenue: "+$4.2M", food: "+34%", labor: "+$180K" },
    multipliers: { revenue: 1.55, food: 1.45, fuel: 1.4 },
    peakHours: [10, 11, 12, 13, 14, 15, 16],
    insight: "Network-wide surge. Pre-stage inventory 72h prior; open all registers by 9 AM Saturday.",
  },
  {
    id: "hurricane",
    name: "Hurricane Evacuation",
    tag: "HUR",
    description: "Gulf Coast evacuation route activation",
    impacts: { revenue: "+$6.8M", food: "+62%", labor: "+$310K" },
    multipliers: { revenue: 1.9, food: 1.85, fuel: 2.4 },
    peakHours: [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18],
    insight: "Fuel demand dominates. Max pump throughput; stock water, ice, and shelf-stable meals.",
  },
  {
    id: "heatwave",
    name: "Heatwave",
    tag: "HEAT",
    description: "100°F+ across Texas — beverage and food surge",
    impacts: { revenue: "+$1.9M", food: "+28%", labor: "+$95K" },
    multipliers: { revenue: 1.25, food: 1.35, fuel: 1.1 },
    peakHours: [12, 13, 14, 15, 16, 17],
    insight: "Beverage & ice spike midday. Increase cold-case capacity; schedule extra cooler restocks.",
  },
  {
    id: "football",
    name: "Football Game",
    tag: "FTB",
    description: "UT Austin home game — I-35 corridor impact",
    impacts: { revenue: "+$2.4M", food: "+48%", labor: "+$140K" },
    multipliers: { revenue: 1.4, food: 1.7, fuel: 1.25 },
    peakHours: [8, 9, 10, 11, 16, 17, 18, 19],
    insight: "I-35 corridor only. New Braunfels +48% food; stage brisket and burritos 4h before kickoff.",
  },
  {
    id: "concert",
    name: "Concert Surge",
    tag: "CNC",
    description: "Major venue event within 30-mile radius",
    impacts: { revenue: "+$1.1M", food: "+22%", labor: "+$65K" },
    multipliers: { revenue: 1.2, food: 1.3, fuel: 1.15 },
    peakHours: [15, 16, 17, 18, 19, 20, 21, 22],
    insight: "Evening spike near venue. Extend kitchen hours; boost snack and beverage SKUs after 4 PM.",
  },
  {
    id: "construction",
    name: "Road Construction",
    tag: "RD",
    description: "IH-35 lane closure — diverted traffic patterns",
    impacts: { revenue: "-$420K", food: "-12%", labor: "-$28K" },
    multipliers: { revenue: 0.78, food: 0.82, fuel: 0.7 },
    peakHours: [7, 8, 17, 18],
    insight: "Diverted traffic cuts volume. Reduce production 15%; redeploy staff to alternate corridor sites.",
  },
] as const;

export const COPILOT_RESPONSES: Record<string, { text: string; chart?: string; action?: string }> = {
  "waste texas": {
    text: "Food waste in Texas locations increased 8.2% week-over-week, primarily driven by Temple (+14%) and Katy (+6%). Root cause: overproduction of breakfast items on weekdays. Kolache batches exceeded demand by 22% on Tuesday–Thursday.",
    chart: "waste-trend",
    action: "Reduce weekday kolache production by 15% at Temple and Katy",
  },
  staffing: {
    text: "Three locations need immediate staffing increases: Athens (critical — 92% capacity), Daytona Beach (warning — 74% traffic density), and Temple (warning — kitchen gap at lunch). Combined recommendation: 14 additional FTEs across shifts.",
    chart: "staffing-map",
    action: "Deploy surge staffing protocol to Athens, Daytona, Temple",
  },
  "holiday revenue": {
    text: "Memorial Day weekend projection: +34% revenue ($4.2M incremental) across network. Top performers: New Braunfels (+$890K), Katy (+$720K), Bastrop (+$540K). Fuel demand peaks Saturday 10 AM–4 PM.",
    chart: "revenue-forecast",
    action: "Activate holiday inventory pre-staging 72 hours prior",
  },
  football: {
    text: "UT vs OU game Saturday — I-35 corridor impact forecast: New Braunfels +48% food demand, Temple +32%, Bastrop +28%. Recommend 400 additional brisket sandwiches, 200 breakfast burritos, and 6 extra registers at New Braunfels.",
    chart: "event-impact",
    action: "Execute game-day production plan at corridor locations",
  },
  inventory: {
    text: "Inventory risk this afternoon: brisket sandwich trays at New Braunfels will stock out by 1:40 PM at current velocity. Kolache dough at Temple is 18% over forecast. Beverage coolers at Athens are at 41% — restock ice and soft drinks before the 3 PM surge.",
    action: "Pull 3 brisket trays from prep freezer and restage Athens beverage coolers now",
  },
  fuel: {
    text: "Fuel island utilization at Katy is 86% with average wait 4.2 minutes. Diesel lanes 7–9 are underused. Redirecting diesel-capable traffic could cut gasoline wait by ~90 seconds during the next hour.",
    action: "Update pump guidance screens to promote diesel lanes 7–9",
  },
  // Customer / traveler responses
  restroom: {
    text: "The cleanest restrooms with the shortest wait right now are on the east side of the building, past the candy aisle — about a 45-second walk from the main entrance. Current wait: under 2 minutes.",
  },
  food_rec: {
    text: "Guest favorites right now: Beaver Nuggets just restocked, brisket sandwiches are moving fast, and the kolache line has a 3-minute wait. If you're road-tripping, grab a cold drink combo — heat index is 98°F on I-35.",
  },
  wait_time: {
    text: "Checkout lines: registers 1–8 average 3 minutes, self-checkout is 1 minute. Fuel islands: gasoline ~4 minutes, diesel under 2. Kitchen counter for made-to-order: about 5 minutes.",
  },
  parking: {
    text: "Lot is 62% full. Closest open spots for cars are in rows C and D near the west entrance. RV / trailer parking has 14 open spaces on the south lot. EV chargers: 3 of 8 available.",
  },
  merch: {
    text: "Popular right now: Buc-ee's logo tees (aisle 4), Beaver Nuggets family packs near the front, and the new Texas-shaped cutting boards in Home. Travel tip — jerky and fudge travel best without a cooler.",
  },
  directions: {
    text: "You're at Buc-ee's New Braunfels on IH-35 N. Fuel islands are straight ahead from the canopy entrance. Food court is center-left. Restrooms are east wing. Car wash is on the north side of the lot.",
  },
};

export type CommandPersona = "customer" | "manager";

export const COMMAND_PERSONAS: Record<
  CommandPersona,
  {
    label: string;
    subtitle: string;
    placeholder: string;
    emptyTitle: string;
    emptyDesc: string;
    suggestions: string[];
  }
> = {
  customer: {
    label: "Customer AI",
    subtitle: "Traveler concierge for in-store help",
    placeholder: "Ask about food, wait times, restrooms, parking, directions...",
    emptyTitle: "Hi! How can I help your stop?",
    emptyDesc: "Ask about wait times, food, restrooms, parking, merch, or directions — like a Buc-ee's concierge.",
    suggestions: [
      "Where are the restrooms with the shortest wait?",
      "Where are the fuel islands from here?",
      "How do I get to the food court?",
      "Where can I find Beaver Nuggets and merch?",
      "How long are the checkout and fuel lines?",
      "Where should I park an RV?",
    ],
  },
  manager: {
    label: "Store Manager AI",
    subtitle: "Operations AI for travel center decisions",
    placeholder: "Ask about staffing, waste, inventory, forecasts...",
    emptyTitle: "Ask Buc-ee's AI anything",
    emptyDesc: "Get explainable insights with recommended actions — secured by Cisco AI Defense.",
    suggestions: [
      "Why is food waste increasing in Texas?",
      "Which locations need staffing increases?",
      "Predict revenue impact of a holiday weekend",
      "What should we prepare before tomorrow's football game?",
      "Which SKUs are at risk of stocking out today?",
      "How can we reduce fuel island wait times at Katy?",
    ],
  },
};

export function resolveCommandResponse(text: string, persona: CommandPersona) {
  const lower = text.toLowerCase();

  if (persona === "customer") {
    if (lower.includes("restroom") || lower.includes("bathroom") || lower.includes("washroom")) {
      return COPILOT_RESPONSES.restroom;
    }
    if (lower.includes("food") || lower.includes("eat") || lower.includes("kolache") || lower.includes("brisket") || lower.includes("popular")) {
      return COPILOT_RESPONSES.food_rec;
    }
    if (lower.includes("wait") || lower.includes("line") || lower.includes("checkout") || lower.includes("register")) {
      return COPILOT_RESPONSES.wait_time;
    }
    if (lower.includes("park") || lower.includes("rv") || lower.includes("lot") || lower.includes("ev")) {
      return COPILOT_RESPONSES.parking;
    }
    if (lower.includes("merch") || lower.includes("shirt") || lower.includes("souvenir") || lower.includes("nugget")) {
      return COPILOT_RESPONSES.merch;
    }
    if (lower.includes("direction") || lower.includes("where") || lower.includes("food court") || lower.includes("pump")) {
      return COPILOT_RESPONSES.directions;
    }
    return {
      text: "I can help with restrooms, wait times, food recommendations, parking, merch, and finding your way around the travel center. Try one of the suggested questions!",
    };
  }

  // Manager
  if (lower.includes("waste") || lower.includes("texas")) return COPILOT_RESPONSES["waste texas"];
  if (lower.includes("staff") || lower.includes("fte") || lower.includes("labor")) return COPILOT_RESPONSES.staffing;
  if (lower.includes("holiday") || lower.includes("revenue") || lower.includes("memorial")) return COPILOT_RESPONSES["holiday revenue"];
  if (lower.includes("football") || lower.includes("game") || lower.includes("ut")) return COPILOT_RESPONSES.football;
  if (lower.includes("stock") || lower.includes("inventory") || lower.includes("sku")) return COPILOT_RESPONSES.inventory;
  if (lower.includes("fuel") || lower.includes("pump") || lower.includes("wait")) return COPILOT_RESPONSES.fuel;
  return COPILOT_RESPONSES.staffing;
}

export function getLocation(id: string) {
  return LOCATIONS.find((l) => l.id === id);
}

export function getStatusColor(status: LocationStatus) {
  switch (status) {
    case "healthy": return "#22C55E";
    case "warning": return "#F59E0B";
    case "critical": return "#EF4444";
  }
}

export function getHourlyLabel(h: number) {
  if (h === 0) return "12 AM";
  if (h < 12) return `${h} AM`;
  if (h === 12) return "12 PM";
  return `${h - 12} PM`;
}
