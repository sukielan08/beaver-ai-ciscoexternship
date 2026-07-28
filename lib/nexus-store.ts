import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useShallow } from "zustand/react/shallow";
import type { LiveNotification } from "@/lib/live-notifications";
import { AI_RECOMMENDATIONS, FOOD_ITEMS, GLOBAL_KPIS, LOCATIONS } from "@/lib/nexus-data";

export type UserRole = "manager" | "corporate";
export type ThemeMode = "dark" | "light";

export type NotificationPrefs = {
  aiRecommendations: boolean;
  securityThreats: boolean;
  demandSurges: boolean;
  wasteRisks: boolean;
};

export type AuditEntry = {
  id: string;
  ts: number;
  action: string;
  detail: string;
  ciscoValidated: boolean;
  impact?: { wasteLbs?: number; revenue?: number; laborHours?: number };
};

export type FoodItemState = {
  id: string;
  predictedDemand: number;
  currentStock: number;
  wasteRisk: number;
  freshnessScore: number;
  unitsSold: number;
};

export type LiveOrderSource = "sale" | "boost" | "reduce" | "system";

export type LiveOrder = {
  id: string;
  foodId: string;
  itemName: string;
  location: string;
  qty: number;
  amount: number;
  ts: number;
  source: LiveOrderSource;
  note?: string;
};

export type DemoControls = {
  weatherSpike: boolean;
  wasteAlert: boolean;
  securityEvent: boolean;
};

const UNIT_PRICE: Record<string, number> = {
  "food-001": 12.49,
  "food-002": 3.49,
  "food-003": 2.99,
  "food-004": 8.99,
  "food-005": 4.49,
  "food-006": 5.99,
  "food-007": 6.49,
  "food-008": 7.49,
};

function seedFood(): FoodItemState[] {
  return FOOD_ITEMS.map((f) => ({
    id: f.id,
    predictedDemand: f.predictedDemand,
    currentStock: f.currentStock,
    wasteRisk: f.wasteRisk,
    freshnessScore: f.freshnessScore,
    unitsSold: Math.round(f.predictedDemand * (0.12 + (f.id.charCodeAt(f.id.length - 1) % 5) * 0.04)),
  }));
}

/** Bump to force-reseed kitchen inventory from FOOD_ITEMS (clears drained localStorage). */
const FOOD_PERSIST_VERSION = 4;

function seedFor(id: string) {
  return FOOD_ITEMS.find((f) => f.id === id);
}

function stockFloor(seedStock: number) {
  return Math.max(12, Math.round(seedStock * 0.45));
}

function withLiveMetrics(item: FoodItemState): FoodItemState {
  return { ...item, ...recomputeRisk(item) };
}

/** Keep shelves near seed levels so live POS never empties the command center. */
function restockIfLow(items: FoodItemState[]): FoodItemState[] {
  return items.map((item) => {
    const seed = seedFor(item.id);
    if (!seed) return withLiveMetrics(item);
    if (item.currentStock >= stockFloor(seed.currentStock)) return withLiveMetrics(item);
    return withLiveMetrics({
      ...item,
      currentStock: seed.currentStock,
      predictedDemand: item.predictedDemand || seed.predictedDemand,
    });
  });
}

function recomputeRisk(item: FoodItemState): Pick<FoodItemState, "wasteRisk" | "freshnessScore"> {
  const coverage = item.currentStock / Math.max(1, item.predictedDemand);
  const wasteRisk = Math.round(Math.min(95, Math.max(5, coverage * 55 + (coverage > 1.2 ? 20 : 0))));
  const freshnessScore = Math.round(
    Math.min(99, Math.max(40, 96 - Math.max(0, coverage - 0.85) * 40 - Math.max(0, 0.5 - coverage) * 25))
  );
  return { wasteRisk, freshnessScore };
}

/** Sales % driven by sell-through, demand progress, freshness lift, and waste drag. */
export function computeSalesPct(item: {
  currentStock: number;
  predictedDemand: number;
  wasteRisk: number;
  freshnessScore: number;
  unitsSold: number;
}): number {
  const demand = Math.max(1, item.predictedDemand);
  const sold = Math.max(0, item.unitsSold);
  const stock = Math.max(0, item.currentStock);

  // How far through today's predicted demand
  const demandProgress = Math.min(1.15, sold / demand);

  // Of units that existed (sold + still on shelf), how much moved
  const sellThrough = sold / Math.max(1, sold + stock);

  // Fresh food converts better; stale stock depresses sales velocity
  const freshnessLift = (item.freshnessScore - 70) / 30; // ~-1 … +1

  // High waste implies overproduction / slow sales relative to prep
  const wasteDrag = item.wasteRisk / 100;

  // Understocked relative to demand = strong sales pressure already realized
  const scarcityBoost = Math.max(0, 1 - stock / demand) * 0.12;

  const raw =
    demandProgress * 58 +
    sellThrough * 28 +
    freshnessLift * 10 -
    wasteDrag * 14 +
    scarcityBoost * 100;

  return Math.round(Math.min(99, Math.max(4, raw)));
}

function pickSaleCandidate(items: FoodItemState[]): FoodItemState | null {
  const candidates = items.filter((f) => f.currentStock > 0);
  if (candidates.length === 0) return null;
  // Weight toward fresher / lower-waste / better stocked-for-demand items
  const weights = candidates.map((f) => {
    const demandFit = Math.min(2, f.predictedDemand / Math.max(1, f.currentStock));
    const score =
      Math.max(0.15, f.freshnessScore / 100) * 2.2 +
      Math.max(0.1, 1 - f.wasteRisk / 100) * 1.6 +
      demandFit * 0.8 +
      Math.random() * 0.35;
    return score;
  });
  const total = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < candidates.length; i++) {
    r -= weights[i];
    if (r <= 0) return candidates[i];
  }
  return candidates[candidates.length - 1];
}

function pickLocationName(selectedId: string | null) {
  const loc =
    LOCATIONS.find((l) => l.id === selectedId) ??
    LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)];
  return `Buc-ee's ${loc.city}, ${loc.state}`;
}

interface NexusState {
  role: UserRole;
  selectedLocationId: string | null;
  sidebarCollapsed: boolean;
  mobileMenuOpen: boolean;
  theme: ThemeMode;
  copilotOpen: boolean;
  presentationMode: boolean;
  appliedRecommendations: string[];
  notificationPrefs: NotificationPrefs;
  liveNotifications: LiveNotification[];
  auditTrail: AuditEntry[];
  foodItems: FoodItemState[];
  liveOrders: LiveOrder[];
  kpiDelta: { wastePrevented: number; revenue: number; alerts: number; customers: number };
  demoControls: DemoControls;
  setRole: (role: UserRole) => void;
  setSelectedLocation: (id: string | null) => void;
  toggleSidebar: () => void;
  setMobileMenuOpen: (open: boolean) => void;
  setTheme: (theme: ThemeMode) => void;
  setCopilotOpen: (open: boolean) => void;
  setPresentationMode: (on: boolean) => void;
  applyRecommendation: (id: string) => void;
  setNotificationPref: (key: keyof NotificationPrefs, value: boolean) => void;
  pushLiveNotification: (notification: LiveNotification) => void;
  markLiveNotificationRead: (id: string) => void;
  markAllLiveNotificationsRead: () => void;
  pushAudit: (entry: Omit<AuditEntry, "id" | "ts">) => void;
  adjustFoodProduction: (id: string, deltaPct: number) => { name: string; delta: number; stock: number } | null;
  resetFoodInventory: () => void;
  simulateSale: (foodId?: string, qty?: number) => void;
  tickLiveStore: () => void;
  setDemoControl: (key: keyof DemoControls, value: boolean) => void;
  triggerDemoEvent: (kind: "weather" | "waste" | "security") => void;
  resetDemoControls: () => void;
}

export const useNexusStore = create<NexusState>()(
  persist(
    (set, get) => ({
      role: "corporate",
      selectedLocationId: "loc-001",
      sidebarCollapsed: false,
      mobileMenuOpen: false,
      theme: "light",
      copilotOpen: false,
      presentationMode: false,
      appliedRecommendations: [],
      liveNotifications: [],
      auditTrail: [],
      foodItems: seedFood(),
      liveOrders: [],
      kpiDelta: { wastePrevented: 0, revenue: 0, alerts: 0, customers: 0 },
      demoControls: { weatherSpike: false, wasteAlert: false, securityEvent: false },
      notificationPrefs: {
        aiRecommendations: true,
        securityThreats: true,
        demandSurges: true,
        wasteRisks: true,
      },
      setRole: (role) => set({ role }),
      setSelectedLocation: (id) => set({ selectedLocationId: id }),
      toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
      setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),
      setTheme: (theme) => set({ theme }),
      setCopilotOpen: (open) => set({ copilotOpen: open }),
      setPresentationMode: (on) => set({ presentationMode: on }),
      applyRecommendation: (id) => {
        const rec = AI_RECOMMENDATIONS.find((r) => r.id === id);
        set((s) => {
          if (s.appliedRecommendations.includes(id)) return s;
          const wasteLbs = rec?.category === "food" ? 42 : 12;
          const revenue = rec?.priority === "high" ? 8400 : 3200;
          const laborHours = rec?.category === "staffing" ? 16 : 4;
          const entry: AuditEntry = {
            id: `audit-${Date.now()}`,
            ts: Date.now(),
            action: "Apply recommendation",
            detail: rec?.title ?? id,
            ciscoValidated: true,
            impact: { wasteLbs, revenue, laborHours },
          };
          return {
            appliedRecommendations: [...s.appliedRecommendations, id],
            auditTrail: [entry, ...s.auditTrail].slice(0, 50),
            kpiDelta: {
              ...s.kpiDelta,
              wastePrevented: s.kpiDelta.wastePrevented + wasteLbs,
              revenue: s.kpiDelta.revenue + revenue,
              alerts: Math.max(0, s.kpiDelta.alerts - 1),
            },
          };
        });
      },
      setNotificationPref: (key, value) =>
        set((s) => ({
          notificationPrefs: { ...s.notificationPrefs, [key]: value },
        })),
      pushLiveNotification: (notification) =>
        set((s) => ({
          liveNotifications: [notification, ...s.liveNotifications].slice(0, 24),
        })),
      markLiveNotificationRead: (id) =>
        set((s) => ({
          liveNotifications: s.liveNotifications.map((n) =>
            n.id === id ? { ...n, unread: false } : n
          ),
        })),
      markAllLiveNotificationsRead: () =>
        set((s) => ({
          liveNotifications: s.liveNotifications.map((n) => ({ ...n, unread: false })),
        })),
      pushAudit: (entry) =>
        set((s) => ({
          auditTrail: [
            { ...entry, id: `audit-${Date.now()}`, ts: Date.now() },
            ...s.auditTrail,
          ].slice(0, 50),
        })),
      adjustFoodProduction: (id, deltaPct) => {
        let result: { name: string; delta: number; stock: number } | null = null;
        set((s) => {
          const meta = FOOD_ITEMS.find((f) => f.id === id);
          const prior = s.foodItems.find((f) => f.id === id);
          if (!prior || !meta) return s;

          // Large swing: % of current stock plus % of demand so bars move visibly
          const baseline = Math.max(prior.currentStock, meta.currentStock, 1);
          const delta = Math.max(
            1,
            Math.round(baseline * Math.abs(deltaPct) + prior.predictedDemand * Math.abs(deltaPct) * 0.5)
          );
          const signed = deltaPct < 0 ? -delta : delta;
          const currentStock = Math.max(0, prior.currentStock + signed);
          const nextItem = {
            ...prior,
            currentStock,
            ...recomputeRisk({ ...prior, currentStock }),
          };
          const foodItems = s.foodItems.map((item) =>
            item.id === id ? nextItem : withLiveMetrics(item)
          );
          const order: LiveOrder = {
            id: `ord-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            foodId: id,
            itemName: meta.name,
            location: pickLocationName(s.selectedLocationId),
            qty: delta,
            amount: Math.round(delta * (UNIT_PRICE[id] ?? 5) * 100) / 100,
            ts: Date.now(),
            source: deltaPct < 0 ? "reduce" : "boost",
            note: deltaPct < 0 ? "Kitchen reduced batch" : "Kitchen boosted stock",
          };
          result = { name: meta.name, delta: signed, stock: currentStock };
          return {
            foodItems,
            liveOrders: [order, ...s.liveOrders].slice(0, 40),
            kpiDelta: {
              ...s.kpiDelta,
              wastePrevented: s.kpiDelta.wastePrevented + (deltaPct < 0 ? 8 : -4),
            },
            auditTrail: [
              {
                id: `audit-${Date.now()}`,
                ts: Date.now(),
                action: deltaPct < 0 ? "Stock reduced 25%" : "Stock increased 25%",
                detail: `${meta.name} · ${prior.currentStock} → ${currentStock} ${meta.unit}`,
                ciscoValidated: true,
                impact: { wasteLbs: deltaPct < 0 ? 8 : -4 },
              },
              ...s.auditTrail,
            ].slice(0, 50),
          };
        });
        return result;
      },
      resetFoodInventory: () => set({ foodItems: seedFood() }),
      simulateSale: (foodId, qty) => {
        set((s) => {
          const target =
            (foodId ? s.foodItems.find((f) => f.id === foodId && f.currentStock > 0) : null) ??
            pickSaleCandidate(s.foodItems);
          if (!target) return s;
          const meta = FOOD_ITEMS.find((f) => f.id === target.id);
          if (!meta) return s;
          const floor = stockFloor(meta.currentStock);
          const available = Math.max(0, target.currentStock - floor);
          if (available <= 0) {
            const foodItems = s.foodItems.map((item) =>
              item.id === target.id
                ? withLiveMetrics({ ...item, currentStock: meta.currentStock })
                : withLiveMetrics(item)
            );
            return { foodItems };
          }
          // Fresher / hotter demand → slightly larger baskets
          const freshnessBias = target.freshnessScore >= 85 ? 1 : 0;
          const demandPressure = target.currentStock < target.predictedDemand * 0.5 ? 1 : 0;
          const sold = Math.min(
            available,
            qty ?? 1 + Math.floor(Math.random() * 3) + freshnessBias + demandPressure
          );
          if (sold <= 0) return s;
          const currentStock = target.currentStock - sold;
          const nextItem = {
            ...target,
            currentStock,
            unitsSold: (target.unitsSold ?? 0) + sold,
            ...recomputeRisk({ ...target, currentStock }),
          };
          const foodItems = s.foodItems.map((item) =>
            item.id === target.id ? nextItem : withLiveMetrics(item)
          );
          const amount = Math.round(sold * (UNIT_PRICE[target.id] ?? 5) * 100) / 100;
          const order: LiveOrder = {
            id: `ord-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            foodId: target.id,
            itemName: meta.name,
            location: pickLocationName(s.selectedLocationId),
            qty: sold,
            amount,
            ts: Date.now(),
            source: "sale",
            note: "POS sale",
          };
          return {
            foodItems,
            liveOrders: [order, ...s.liveOrders].slice(0, 40),
            kpiDelta: {
              ...s.kpiDelta,
              revenue: s.kpiDelta.revenue + amount,
              customers: s.kpiDelta.customers + 1,
            },
          };
        });
      },
      tickLiveStore: () => {
        get().simulateSale();
        if (Math.random() > 0.55) {
          setTimeout(() => get().simulateSale(), 400);
        }
        // Gentle demand drift + restock so the whole board stays live and healthy
        setTimeout(() => {
          set((s) => {
            const seeded = seedFood();
            let foodItems = restockIfLow(s.foodItems).map((item, i) => {
              const seed = seedFor(item.id) ?? seeded[i];
              const drift =
                Math.random() > 0.25
                  ? Math.round(seed.predictedDemand * (Math.random() * 0.03 - 0.015))
                  : 0;
              const predictedDemand = Math.max(
                Math.round(seed.predictedDemand * 0.88),
                Math.min(Math.round(seed.predictedDemand * 1.14), item.predictedDemand + drift)
              );
              return withLiveMetrics({ ...item, predictedDemand });
            });
            const changed = foodItems.some(
              (item, i) =>
                item.currentStock !== s.foodItems[i]?.currentStock ||
                item.predictedDemand !== s.foodItems[i]?.predictedDemand ||
                item.wasteRisk !== s.foodItems[i]?.wasteRisk ||
                item.freshnessScore !== s.foodItems[i]?.freshnessScore
            );
            return changed ? { foodItems } : s;
          });
        }, 500);
      },
      setDemoControl: (key, value) =>
        set((s) => ({ demoControls: { ...s.demoControls, [key]: value } })),
      triggerDemoEvent: (kind) => {
        const prefs = get().notificationPrefs;
        if (kind === "weather") {
          set((s) => ({ demoControls: { ...s.demoControls, weatherSpike: true } }));
          if (prefs.demandSurges) {
            get().pushLiveNotification({
              id: `demo-weather-${Date.now()}`,
              title: "Heatwave demand spike",
              body: "Corridor traffic +18% — kitchens should boost cold beverages.",
              category: "demandSurges",
              severity: "warning",
              time: "Just now",
              unread: true,
              href: "/operations",
            });
          }
        }
        if (kind === "waste") {
          set((s) => ({ demoControls: { ...s.demoControls, wasteAlert: true } }));
          if (prefs.wasteRisks) {
            get().pushLiveNotification({
              id: `demo-waste-${Date.now()}`,
              title: "Waste risk elevated",
              body: "Fruit cups & tacos overproducing vs 4h demand.",
              category: "wasteRisks",
              severity: "warning",
              time: "Just now",
              unread: true,
              href: "/food",
            });
          }
        }
        if (kind === "security") {
          set((s) => ({ demoControls: { ...s.demoControls, securityEvent: true } }));
          if (prefs.securityThreats) {
            get().pushLiveNotification({
              id: `demo-sec-${Date.now()}`,
              title: "Cisco AI Defense blocked action",
              body: "Bulk reorder paused during anomaly — policy review required.",
              category: "securityThreats",
              severity: "critical",
              time: "Just now",
              unread: true,
              href: "/security",
            });
          }
          get().pushAudit({
            action: "Cisco AI Defense block",
            detail: "Risky bulk reorder blocked pending SOC review",
            ciscoValidated: true,
          });
        }
      },
      resetDemoControls: () =>
        set({
          demoControls: { weatherSpike: false, wasteAlert: false, securityEvent: false },
        }),
    }),
    {
      name: "compass-store",
      partialize: (s) => ({
        role: s.role,
        theme: s.theme,
        sidebarCollapsed: s.sidebarCollapsed,
        selectedLocationId: s.selectedLocationId,
        appliedRecommendations: s.appliedRecommendations,
        notificationPrefs: s.notificationPrefs,
        auditTrail: s.auditTrail,
        foodItems: s.foodItems,
        foodPersistVersion: FOOD_PERSIST_VERSION,
        kpiDelta: s.kpiDelta,
      }),
      merge: (persisted, current) => {
        const p = (persisted ?? {}) as Partial<NexusState> & { foodPersistVersion?: number };
        const kpi = p.kpiDelta ?? current.kpiDelta;
        const seeded = seedFood();
        const foodItems =
          p.foodPersistVersion === FOOD_PERSIST_VERSION && p.foodItems && p.foodItems.length > 0
            ? restockIfLow(
                p.foodItems.map((item) => {
                  const fallback = seeded.find((f) => f.id === item.id);
                  return {
                    ...item,
                    unitsSold: item.unitsSold ?? fallback?.unitsSold ?? 0,
                    predictedDemand: item.predictedDemand || fallback?.predictedDemand || 0,
                  };
                })
              )
            : seeded;
        return {
          ...current,
          ...p,
          foodItems,
          kpiDelta: {
            wastePrevented: kpi.wastePrevented ?? 0,
            revenue: kpi.revenue ?? 0,
            alerts: kpi.alerts ?? 0,
            customers: "customers" in kpi ? (kpi as NexusState["kpiDelta"]).customers : 0,
          },
          liveOrders: current.liveOrders,
        };
      },
    }
  )
);

export function selectLiveKpis(s: NexusState) {
  return {
    locationsOnline: GLOBAL_KPIS.locationsOnline,
    totalLocations: GLOBAL_KPIS.totalLocations,
    currentCustomers: GLOBAL_KPIS.currentCustomers + s.kpiDelta.customers,
    activeAlerts: Math.max(
      0,
      GLOBAL_KPIS.activeAlerts + s.kpiDelta.alerts + (s.demoControls.securityEvent ? 1 : 0)
    ),
    wastePreventedToday: GLOBAL_KPIS.wastePreventedToday + s.kpiDelta.wastePrevented,
    revenueImpact: GLOBAL_KPIS.revenueImpact + s.kpiDelta.revenue,
    aiConfidence: GLOBAL_KPIS.aiConfidence,
  };
}

export function useLiveKpis() {
  return useNexusStore(useShallow(selectLiveKpis));
}
