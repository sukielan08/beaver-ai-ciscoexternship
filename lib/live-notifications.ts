import type { NotificationPrefs } from "@/lib/nexus-store";

export type LiveNotificationCategory = keyof NotificationPrefs;

export type LiveNotification = {
  id: string;
  title: string;
  body: string;
  time: string;
  severity: "critical" | "warning" | "info";
  href: string;
  unread: boolean;
  category: LiveNotificationCategory;
};

const LOCATIONS = [
  "New Braunfels",
  "Katy",
  "Temple",
  "Athens",
  "Daytona Beach",
  "Bastrop",
  "Royse City",
  "Crossville",
];

const TEMPLATES: Omit<LiveNotification, "id" | "time" | "unread">[] = [
  {
    title: "Kolache demand spike detected",
    body: "AI forecasts +22% breakfast demand in the next 2 hours.",
    severity: "warning",
    href: "/food",
    category: "demandSurges",
  },
  {
    title: "Register wait time rising",
    body: "Checkout queue predicted to exceed 7 minutes at lunch.",
    severity: "warning",
    href: "/staffing",
    category: "demandSurges",
  },
  {
    title: "Brisket tray restock suggested",
    body: "Kitchen batch recommended — brisket trays running low.",
    severity: "info",
    href: "/food",
    category: "aiRecommendations",
  },
  {
    title: "Fuel island congestion alert",
    body: "Gasoline lanes averaging 4.8 min wait — redirect diesel traffic.",
    severity: "warning",
    href: "/operations",
    category: "demandSurges",
  },
  {
    title: "Overproduction risk flagged",
    body: "Weekday kolache batch may exceed demand by 18%.",
    severity: "warning",
    href: "/food",
    category: "wasteRisks",
  },
  {
    title: "Inventory reorder triggered",
    body: "Beverage syrup below AI threshold — auto PO drafted.",
    severity: "info",
    href: "/inventory",
    category: "aiRecommendations",
  },
  {
    title: "Anomalous API pattern detected",
    body: "Cisco AI Defense flagged unusual copilot query volume.",
    severity: "critical",
    href: "/security",
    category: "securityThreats",
  },
  {
    title: "Heatwave beverage surge",
    body: "Cold case velocity +31% — restock recommended before 2 PM.",
    severity: "info",
    href: "/operations",
    category: "demandSurges",
  },
  {
    title: "Staffing gap predicted",
    body: "Kitchen coverage below target for evening rush.",
    severity: "warning",
    href: "/staffing",
    category: "demandSurges",
  },
  {
    title: "Waste prevention win",
    body: "AI adjusted production — 47 lbs saved this hour network-wide.",
    severity: "info",
    href: "/sustainability",
    category: "wasteRisks",
  },
  {
    title: "New AI recommendation ready",
    body: "High-confidence action available for review on the dashboard.",
    severity: "info",
    href: "/dashboard",
    category: "aiRecommendations",
  },
  {
    title: "Suspicious login attempt blocked",
    body: "RBAC policy denied cross-region access — event logged.",
    severity: "critical",
    href: "/security",
    category: "securityThreats",
  },
];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function generateLiveNotification(): LiveNotification {
  const template = pick(TEMPLATES);
  const location = pick(LOCATIONS);
  const id = `live-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

  const withLocation =
    Math.random() > 0.35
      ? {
          ...template,
          title: `${location}: ${template.title.charAt(0).toLowerCase()}${template.title.slice(1)}`,
          body: template.body,
        }
      : template;

  return {
    ...withLocation,
    id,
    time: "Just now",
    unread: true,
  };
}

export function randomDashboardIntervalMs() {
  return 10_000 + Math.floor(Math.random() * 10_001); // 10–20s
}
