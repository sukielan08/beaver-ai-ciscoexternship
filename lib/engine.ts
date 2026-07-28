/**
 * ShelfSync Pricing Engine
 *
 * Evaluates campaign trigger rules against current conditions
 * to determine whether a subsidy should activate.
 */

export interface TriggerRule {
  type: string;
  operator?: string;
  value?: number;
  unit?: string;
  // Time-window fields
  days?: string[];
  startTime?: string;
  endTime?: string;
  // Local event fields
  eventType?: string;
  radius?: string;
  timeWindow?: string;
}

interface EvalContext {
  temperature: number;
  daysToExpiry: number;
  currentVelocity: number;
  stockLevel: number;
  zipCode: string;
  demoMode: boolean;
}

// ── Hyper-Local Events (mock Ticketmaster / SeatGeek) ──────────────────

interface LocalEventResult {
  active: boolean;
  eventName: string;
  venue: string;
  startsAt: string;
}

const MOCK_EVENTS: Record<string, LocalEventResult> = {
  concert: {
    active: true,
    eventName: "Bad Bunny – Most Wanted Tour",
    venue: "Barclays Center",
    startsAt: new Date(Date.now() + 3 * 60 * 60 * 1000).toISOString(),
  },
  sports: {
    active: true,
    eventName: "Brooklyn Nets vs. Knicks",
    venue: "Barclays Center",
    startsAt: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
  },
  festival: {
    active: true,
    eventName: "Smorgasburg Brooklyn",
    venue: "Williamsburg Waterfront",
    startsAt: new Date(Date.now() + 1 * 60 * 60 * 1000).toISOString(),
  },
};

export function checkLocalEvents(
  zipCode: string,
  eventType?: string,
  demoMode = false
): LocalEventResult {
  if (demoMode) {
    const key = (eventType || "concert").toLowerCase();
    return MOCK_EVENTS[key] || MOCK_EVENTS.concert;
  }

  // Production: would call Ticketmaster / SeatGeek API with zipCode + radius
  void zipCode;
  return { active: false, eventName: "", venue: "", startsAt: "" };
}

// ── Rule Evaluator ─────────────────────────────────────────────────────

function compareValue(actual: number, operator: string, threshold: number): boolean {
  if (operator === ">") return actual > threshold;
  if (operator === "<") return actual < threshold;
  if (operator === "=") return Math.abs(actual - threshold) < 0.5;
  if (operator === ">=") return actual >= threshold;
  if (operator === "<=") return actual <= threshold;
  return actual > threshold;
}

function evaluateWeather(rule: TriggerRule, ctx: EvalContext): boolean {
  return compareValue(ctx.temperature, rule.operator ?? ">", rule.value ?? 85);
}

function evaluateExpiry(rule: TriggerRule, ctx: EvalContext): boolean {
  return compareValue(ctx.daysToExpiry, rule.operator ?? "<", rule.value ?? 7);
}

function evaluateVelocity(rule: TriggerRule, ctx: EvalContext): boolean {
  return compareValue(ctx.currentVelocity, rule.operator ?? "<", rule.value ?? 5);
}

function evaluateInventoryLevel(rule: TriggerRule, ctx: EvalContext): boolean {
  return compareValue(ctx.stockLevel, rule.operator ?? ">", rule.value ?? 15);
}

function evaluateTimeWindow(rule: TriggerRule): boolean {
  const now = new Date();
  const dayName = now
    .toLocaleDateString("en-US", { weekday: "long" })
    .toLowerCase();
  if (rule.days && !rule.days.includes(dayName)) return false;

  if (rule.startTime && rule.endTime) {
    const [startH, startM] = rule.startTime.split(":").map(Number);
    const [endH, endM] = rule.endTime.split(":").map(Number);
    const mins = now.getHours() * 60 + now.getMinutes();
    if (mins < startH * 60 + startM || mins > endH * 60 + endM) return false;
  }
  return true;
}

function evaluateLocalEvent(rule: TriggerRule, ctx: EvalContext): boolean {
  const result = checkLocalEvents(ctx.zipCode, rule.eventType, ctx.demoMode);
  return result.active;
}

const evaluators: Record<
  string,
  (rule: TriggerRule, ctx: EvalContext) => boolean
> = {
  weather: evaluateWeather,
  inventory_expiry: evaluateExpiry,
  velocity: evaluateVelocity,
  inventory_level: evaluateInventoryLevel,
  time: evaluateTimeWindow,
  local_event: evaluateLocalEvent,
};

export function shouldActivateSubsidy(
  rules: TriggerRule[],
  context: EvalContext
): boolean {
  if (rules.length === 0) return false;
  return rules.every((rule) => {
    const evaluator = evaluators[rule.type];
    return evaluator ? evaluator(rule, context) : false;
  });
}

/**
 * Build the SMS notification body for a subsidy activation.
 * Called from the client-side DemoOverlay when a subsidy fires.
 */
export function buildSubsidySMSMessage(
  productName: string,
  discountLabel: string,
  campaignName: string
): string {
  return `ShelfSync: ${campaignName} activated. ${productName} are ${discountLabel}. We've got your margin covered. 💰`;
}
