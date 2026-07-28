// Centralized mock data for the entire application.
// Avoids DB dependency for the hackathon demo — everything renders instantly.

export const STORES = [
  { id: "store-001", name: "Mario's Bodega", address: "847 Dekalb Ave", city: "Brooklyn", state: "NY", zipCode: "11221", latitude: 40.6892, longitude: -73.9442, ownerId: "user-store-1", phone: "+1 (718) 555-0147", smsAlertsEnabled: true },
  { id: "store-002", name: "Sunset Corner Store", address: "1230 Sunset Park", city: "Brooklyn", state: "NY", zipCode: "11232", latitude: 40.6453, longitude: -74.0028, ownerId: "user-store-1", phone: "+1 (718) 555-0293", smsAlertsEnabled: true },
  { id: "store-003", name: "Park Slope Provisions", address: "312 5th Ave", city: "Brooklyn", state: "NY", zipCode: "11215", latitude: 40.6710, longitude: -73.9812, ownerId: "user-store-1", phone: "+1 (718) 555-0381", smsAlertsEnabled: true },
  { id: "store-004", name: "Brooklyn Fresh Mart", address: "450 Myrtle Ave", city: "Brooklyn", state: "NY", zipCode: "11205", latitude: 40.6935, longitude: -73.9638, ownerId: "user-store-1", phone: "+1 (718) 555-0462", smsAlertsEnabled: false },
  { id: "store-005", name: "Queens Quickstop", address: "89-11 Astoria Blvd", city: "Queens", state: "NY", zipCode: "11369", latitude: 40.7700, longitude: -73.8814, ownerId: "user-store-1", phone: "+1 (718) 555-0518", smsAlertsEnabled: true },
];

export const BRANDS = [
  { id: "brand-001", name: "Coca-Cola", logoUrl: "/logos/coca-cola.svg", totalBudget: 50000, managerId: "user-brand-1", color: "#FF0000" },
  { id: "brand-002", name: "Kona Brewing", logoUrl: "/logos/kona.svg", totalBudget: 25000, managerId: "user-brand-1", color: "#0EA5E9" },
  { id: "brand-003", name: "Monster Energy", logoUrl: "/logos/monster.svg", totalBudget: 35000, managerId: "user-brand-1", color: "#22C55E" },
];

export const PRODUCTS = [
  // Coca-Cola products
  { id: "prod-001", name: "Coca-Cola Classic 12-Pack", sku: "CC-12PK-001", category: "Beverages", brandId: "brand-001", basePrice: 7.99, weightLbs: 10.0, imageUrl: "/products/coke-12.png" },
  { id: "prod-002", name: "Diet Coke 12-Pack", sku: "CC-12PK-002", category: "Beverages", brandId: "brand-001", basePrice: 7.99, weightLbs: 10.0, imageUrl: "/products/diet-coke.png" },
  { id: "prod-003", name: "Coca-Cola Zero 6-Pack", sku: "CC-6PK-001", category: "Beverages", brandId: "brand-001", basePrice: 4.49, weightLbs: 5.0, imageUrl: "/products/coke-zero.png" },
  { id: "prod-004", name: "Sprite 2-Liter", sku: "CC-2L-001", category: "Beverages", brandId: "brand-001", basePrice: 2.49, weightLbs: 4.4, imageUrl: "/products/sprite.png" },
  { id: "prod-005", name: "Fanta Orange 6-Pack", sku: "CC-6PK-002", category: "Beverages", brandId: "brand-001", basePrice: 4.49, weightLbs: 5.0, imageUrl: "/products/fanta.png" },
  { id: "prod-006", name: "Coca-Cola 20oz Bottle", sku: "CC-20OZ-001", category: "Beverages", brandId: "brand-001", basePrice: 2.29, weightLbs: 1.3, imageUrl: "/products/coke-bottle.png" },
  { id: "prod-007", name: "Dasani Water 24-Pack", sku: "CC-24PK-001", category: "Beverages", brandId: "brand-001", basePrice: 5.99, weightLbs: 25.0, imageUrl: "/products/dasani.png" },
  { id: "prod-008", name: "Minute Maid OJ 52oz", sku: "CC-52OZ-001", category: "Beverages", brandId: "brand-001", basePrice: 3.99, weightLbs: 3.5, imageUrl: "/products/minute-maid.png" },
  { id: "prod-009", name: "Powerade Mountain Berry", sku: "CC-32OZ-001", category: "Beverages", brandId: "brand-001", basePrice: 1.99, weightLbs: 2.1, imageUrl: "/products/powerade.png" },
  { id: "prod-010", name: "Smartwater 1L", sku: "CC-1L-001", category: "Beverages", brandId: "brand-001", basePrice: 2.49, weightLbs: 2.3, imageUrl: "/products/smartwater.png" },
  // Kona Brewing products
  { id: "prod-011", name: "Kona Big Wave 6-Pack", sku: "KB-6PK-001", category: "Beer", brandId: "brand-002", basePrice: 11.99, weightLbs: 6.5, imageUrl: "/products/kona-bigwave.png" },
  { id: "prod-012", name: "Kona Longboard Lager 6-Pack", sku: "KB-6PK-002", category: "Beer", brandId: "brand-002", basePrice: 11.99, weightLbs: 6.5, imageUrl: "/products/kona-longboard.png" },
  { id: "prod-013", name: "Kona Hanalei IPA 6-Pack", sku: "KB-6PK-003", category: "Beer", brandId: "brand-002", basePrice: 12.99, weightLbs: 6.5, imageUrl: "/products/kona-hanalei.png" },
  { id: "prod-014", name: "Kona Brewing Variety 12-Pack", sku: "KB-12PK-001", category: "Beer", brandId: "brand-002", basePrice: 19.99, weightLbs: 13.0, imageUrl: "/products/kona-variety.png" },
  { id: "prod-015", name: "Kona Light Blonde Ale 6-Pack", sku: "KB-6PK-004", category: "Beer", brandId: "brand-002", basePrice: 10.99, weightLbs: 6.5, imageUrl: "/products/kona-blonde.png" },
  { id: "prod-016", name: "Kona Castaway IPA 6-Pack", sku: "KB-6PK-005", category: "Beer", brandId: "brand-002", basePrice: 12.49, weightLbs: 6.5, imageUrl: "/products/kona-castaway.png" },
  { id: "prod-017", name: "Kona Kanaha Blonde 12-Pack", sku: "KB-12PK-002", category: "Beer", brandId: "brand-002", basePrice: 18.99, weightLbs: 13.0, imageUrl: "/products/kona-kanaha.png" },
  // Monster Energy products
  { id: "prod-018", name: "Monster Energy Original", sku: "ME-16OZ-001", category: "Energy Drinks", brandId: "brand-003", basePrice: 2.99, weightLbs: 1.1, imageUrl: "/products/monster-og.png" },
  { id: "prod-019", name: "Monster Ultra Zero", sku: "ME-16OZ-002", category: "Energy Drinks", brandId: "brand-003", basePrice: 2.99, weightLbs: 1.1, imageUrl: "/products/monster-ultra.png" },
  { id: "prod-020", name: "Monster Mango Loco", sku: "ME-16OZ-003", category: "Energy Drinks", brandId: "brand-003", basePrice: 2.99, weightLbs: 1.1, imageUrl: "/products/monster-mango.png" },
  { id: "prod-021", name: "Monster Pipeline Punch", sku: "ME-16OZ-004", category: "Energy Drinks", brandId: "brand-003", basePrice: 2.99, weightLbs: 1.1, imageUrl: "/products/monster-pipeline.png" },
  { id: "prod-022", name: "Monster Energy 4-Pack", sku: "ME-4PK-001", category: "Energy Drinks", brandId: "brand-003", basePrice: 9.99, weightLbs: 4.4, imageUrl: "/products/monster-4pk.png" },
  { id: "prod-023", name: "Reign Total Body Fuel", sku: "ME-16OZ-005", category: "Energy Drinks", brandId: "brand-003", basePrice: 2.79, weightLbs: 1.1, imageUrl: "/products/reign.png" },
  { id: "prod-024", name: "Monster Java Mean Bean", sku: "ME-15OZ-001", category: "Energy Drinks", brandId: "brand-003", basePrice: 3.29, weightLbs: 1.0, imageUrl: "/products/monster-java.png" },
  { id: "prod-025", name: "Monster Rehab Tea + Lemonade", sku: "ME-15OZ-002", category: "Energy Drinks", brandId: "brand-003", basePrice: 2.79, weightLbs: 1.0, imageUrl: "/products/monster-rehab.png" },
  // Additional Coca-Cola
  { id: "prod-026", name: "Cherry Coke 12-Pack", sku: "CC-12PK-003", category: "Beverages", brandId: "brand-001", basePrice: 7.49, weightLbs: 10.0, imageUrl: "/products/cherry-coke.png" },
  { id: "prod-027", name: "Coca-Cola Mini 8-Pack", sku: "CC-8PK-001", category: "Beverages", brandId: "brand-001", basePrice: 5.99, weightLbs: 5.5, imageUrl: "/products/coke-mini.png" },
  { id: "prod-028", name: "Gold Peak Sweet Tea 52oz", sku: "CC-52OZ-002", category: "Beverages", brandId: "brand-001", basePrice: 3.49, weightLbs: 3.5, imageUrl: "/products/gold-peak.png" },
  { id: "prod-029", name: "Simply Lemonade 52oz", sku: "CC-52OZ-003", category: "Beverages", brandId: "brand-001", basePrice: 3.99, weightLbs: 3.5, imageUrl: "/products/simply-lemonade.png" },
  { id: "prod-030", name: "Topo Chico Sparkling 12-Pack", sku: "CC-12PK-004", category: "Beverages", brandId: "brand-001", basePrice: 8.99, weightLbs: 12.0, imageUrl: "/products/topo-chico.png" },
];

export const CAMPAIGNS = [
  {
    id: "camp-001",
    name: "Summer Hydration Push",
    brandId: "brand-001",
    brandName: "Coca-Cola",
    productId: "prod-001",
    productName: "Coca-Cola Classic 12-Pack",
    triggerRules: [{ type: "weather", operator: ">", value: 85, unit: "°F" }],
    discountType: "fixed" as const,
    discountValue: 1.50,
    maxPerUnit: 1.50,
    maxPerStorePerDay: 20,
    totalBudget: 8000,
    spentBudget: 3420,
    status: "active" as const,
    startDate: "2026-03-15",
    endDate: "2026-06-30",
    storeIds: ["store-001", "store-002", "store-003", "store-004", "store-005"],
    dailyData: [42, 38, 55, 61, 48, 52, 67, 73, 58, 44, 39, 72],
  },
  {
    id: "camp-002",
    name: "Heatwave Kona Special",
    brandId: "brand-002",
    brandName: "Kona Brewing",
    productId: "prod-011",
    productName: "Kona Big Wave 6-Pack",
    triggerRules: [{ type: "weather", operator: ">", value: 85, unit: "°F" }],
    discountType: "fixed" as const,
    discountValue: 2.00,
    maxPerUnit: 2.00,
    maxPerStorePerDay: 15,
    totalBudget: 5000,
    spentBudget: 1860,
    status: "active" as const,
    startDate: "2026-04-01",
    endDate: "2026-08-31",
    storeIds: ["store-001", "store-002", "store-003"],
    dailyData: [28, 31, 22, 35, 45, 52, 38, 41, 29, 33, 47, 55],
  },
  {
    id: "camp-003",
    name: "Weekend Energy Boost",
    brandId: "brand-003",
    brandName: "Monster Energy",
    productId: "prod-018",
    productName: "Monster Energy Original",
    triggerRules: [{ type: "time", days: ["friday", "saturday", "sunday"], startTime: "10:00", endTime: "22:00" }],
    discountType: "percentage" as const,
    discountValue: 15,
    maxPerUnit: 0.50,
    maxPerStorePerDay: 30,
    totalBudget: 6000,
    spentBudget: 2780,
    status: "active" as const,
    startDate: "2026-03-01",
    endDate: "2026-05-31",
    storeIds: ["store-001", "store-002", "store-003", "store-004", "store-005"],
    dailyData: [18, 12, 8, 10, 22, 28, 25, 15, 11, 9, 14, 27],
  },
  {
    id: "camp-004",
    name: "Expiry Clearance - Kona IPA",
    brandId: "brand-002",
    brandName: "Kona Brewing",
    productId: "prod-013",
    productName: "Kona Hanalei IPA 6-Pack",
    triggerRules: [{ type: "inventory_expiry", operator: "<", value: 7, unit: "days" }],
    discountType: "fixed" as const,
    discountValue: 3.00,
    maxPerUnit: 3.00,
    maxPerStorePerDay: 10,
    totalBudget: 2000,
    spentBudget: 840,
    status: "active" as const,
    startDate: "2026-04-01",
    endDate: "2026-04-30",
    storeIds: ["store-001", "store-003"],
    dailyData: [5, 8, 12, 7, 4, 6, 9, 11, 8, 3, 7, 10],
  },
  {
    id: "camp-005",
    name: "Coca-Cola Zero Launch",
    brandId: "brand-001",
    brandName: "Coca-Cola",
    productId: "prod-003",
    productName: "Coca-Cola Zero 6-Pack",
    triggerRules: [{ type: "velocity", operator: "<", value: 5, unit: "units/day" }],
    discountType: "percentage" as const,
    discountValue: 20,
    maxPerUnit: 1.00,
    maxPerStorePerDay: 25,
    totalBudget: 4000,
    spentBudget: 1650,
    status: "active" as const,
    startDate: "2026-03-20",
    endDate: "2026-05-20",
    storeIds: ["store-001", "store-002", "store-004", "store-005"],
    dailyData: [33, 29, 36, 41, 38, 45, 50, 42, 35, 31, 44, 48],
  },
  {
    id: "camp-006",
    name: "Monster Ultra - Gym Hours",
    brandId: "brand-003",
    brandName: "Monster Energy",
    productId: "prod-019",
    productName: "Monster Ultra Zero",
    triggerRules: [{ type: "time", days: ["monday", "tuesday", "wednesday", "thursday", "friday"], startTime: "06:00", endTime: "10:00" }],
    discountType: "fixed" as const,
    discountValue: 0.75,
    maxPerUnit: 0.75,
    maxPerStorePerDay: 40,
    totalBudget: 3500,
    spentBudget: 1220,
    status: "active" as const,
    startDate: "2026-03-01",
    endDate: "2026-06-30",
    storeIds: ["store-001", "store-003", "store-004"],
    dailyData: [15, 18, 22, 19, 16, 21, 24, 20, 17, 23, 25, 19],
  },
  {
    id: "camp-007",
    name: "Sprite Summer Splash",
    brandId: "brand-001",
    brandName: "Coca-Cola",
    productId: "prod-004",
    productName: "Sprite 2-Liter",
    triggerRules: [
      { type: "weather", operator: ">", value: 80, unit: "°F" },
      { type: "time", days: ["saturday", "sunday"], startTime: "11:00", endTime: "20:00" },
    ],
    discountType: "fixed" as const,
    discountValue: 0.50,
    maxPerUnit: 0.50,
    maxPerStorePerDay: 30,
    totalBudget: 3000,
    spentBudget: 890,
    status: "paused" as const,
    startDate: "2026-04-01",
    endDate: "2026-09-30",
    storeIds: ["store-001", "store-002", "store-005"],
    dailyData: [8, 12, 15, 10, 0, 0, 0, 0, 0, 0, 0, 0],
  },
  {
    id: "camp-008",
    name: "Kona Variety Discovery",
    brandId: "brand-002",
    brandName: "Kona Brewing",
    productId: "prod-014",
    productName: "Kona Brewing Variety 12-Pack",
    triggerRules: [{ type: "inventory_level", operator: ">", value: 15, unit: "units" }],
    discountType: "fixed" as const,
    discountValue: 3.00,
    maxPerUnit: 3.00,
    maxPerStorePerDay: 8,
    totalBudget: 4500,
    spentBudget: 2100,
    status: "active" as const,
    startDate: "2026-03-10",
    endDate: "2026-05-10",
    storeIds: ["store-001", "store-002", "store-003", "store-004"],
    dailyData: [10, 14, 11, 16, 13, 18, 15, 12, 17, 14, 19, 16],
  },
  {
    id: "camp-009",
    name: "Stadium Rush Protocol",
    brandId: "brand-003",
    brandName: "Monster Energy",
    productId: "prod-022",
    productName: "Monster Energy 4-Pack",
    triggerRules: [{ type: "local_event", eventType: "concert", radius: "1 mile", timeWindow: "during" }],
    discountType: "fixed" as const,
    discountValue: 2.50,
    maxPerUnit: 2.50,
    maxPerStorePerDay: 50,
    totalBudget: 7500,
    spentBudget: 3180,
    status: "active" as const,
    startDate: "2026-03-01",
    endDate: "2026-09-30",
    storeIds: ["store-001", "store-002", "store-004"],
    dailyData: [0, 0, 45, 0, 0, 62, 0, 38, 0, 0, 55, 71],
  },
];

function generateTransactions(count: number) {
  const transactions = [];
  const now = Date.now();
  const thirtyDaysMs = 30 * 24 * 60 * 60 * 1000;

  for (let i = 0; i < count; i++) {
    const store = STORES[Math.floor(Math.random() * STORES.length)];
    const product = PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)];
    const brand = BRANDS.find((b) => b.id === product.brandId)!;
    const hasSubsidy = Math.random() > 0.55;
    const subsidyAmount = hasSubsidy ? Math.round((Math.random() * 2.5 + 0.5) * 100) / 100 : 0;
    const finalPrice = Math.round((product.basePrice - subsidyAmount) * 100) / 100;
    const qty = Math.floor(Math.random() * 3) + 1;
    const timestamp = new Date(now - Math.random() * thirtyDaysMs);

    transactions.push({
      id: `txn-${String(i).padStart(4, "0")}`,
      storeId: store.id,
      storeName: store.name,
      productId: product.id,
      productName: product.name,
      brandName: brand.name,
      brandColor: brand.color,
      quantity: qty,
      originalPrice: product.basePrice,
      finalPrice: Math.max(finalPrice, 0.99),
      subsidyAmount,
      isSubsidized: hasSubsidy,
      createdAt: timestamp.toISOString(),
    });
  }

  return transactions.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

function generateSubsidyEvents(count: number) {
  const events = [];
  const now = Date.now();
  const thirtyDaysMs = 30 * 24 * 60 * 60 * 1000;
  const triggers = [
    "weather:temp>85°F",
    "inventory:expiry<7days",
    "time:weekend:10am-10pm",
    "velocity:<5units/day",
    "inventory:stock>15",
    "weather:temp>80°F",
    "time:weekday:6am-10am",
  ];
  const statuses = ["paid", "paid", "paid", "pending", "billed"];

  for (let i = 0; i < count; i++) {
    const campaign = CAMPAIGNS[Math.floor(Math.random() * CAMPAIGNS.length)];
    const store = STORES[Math.floor(Math.random() * STORES.length)];
    const product = PRODUCTS.find((p) => p.id === campaign.productId)!;
    const subsidyAmount = campaign.discountType === "percentage"
      ? Math.round(product.basePrice * (campaign.discountValue / 100) * 100) / 100
      : campaign.discountValue;
    const timestamp = new Date(now - Math.random() * thirtyDaysMs);

    const triggerReason = triggers[Math.floor(Math.random() * triggers.length)];
    const isExpiryTrigger = triggerReason.includes("expiry");
    const qtySold = Math.floor(Math.random() * 4) + 1;
    const esgWasteSavedLbs = isExpiryTrigger
      ? Math.round(product.weightLbs * qtySold * 100) / 100
      : 0;

    events.push({
      id: `sub-${String(i).padStart(4, "0")}`,
      campaignId: campaign.id,
      campaignName: campaign.name,
      brandId: campaign.brandId,
      brandName: campaign.brandName,
      storeId: store.id,
      storeName: store.name,
      productId: product.id,
      productName: product.name,
      originalPrice: product.basePrice,
      discountedPrice: Math.round((product.basePrice - subsidyAmount) * 100) / 100,
      subsidyAmount,
      transactionFee: Math.round(subsidyAmount * 0.05 * 100) / 100,
      triggerReason,
      esgWasteSavedLbs,
      status: statuses[Math.floor(Math.random() * statuses.length)],
      createdAt: timestamp.toISOString(),
    });
  }

  return events.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

function generateStoreProducts() {
  const storeProducts = [];
  for (const store of STORES) {
    for (const product of PRODUCTS) {
      if (Math.random() > 0.2) {
        const daysToExpiry = product.category === "Beer" ? Math.floor(Math.random() * 30) + 5 : Math.floor(Math.random() * 90) + 30;
        const expiryDate = new Date(Date.now() + daysToExpiry * 24 * 60 * 60 * 1000);
        const isSubsidized = Math.random() > 0.6;
        const subsidyDiscount = isSubsidized ? Math.round(Math.random() * 2 * 100) / 100 : 0;

        storeProducts.push({
          id: `sp-${store.id}-${product.id}`,
          storeId: store.id,
          productId: product.id,
          productName: product.name,
          brandName: BRANDS.find((b) => b.id === product.brandId)!.name,
          sku: product.sku,
          category: product.category,
          currentStock: Math.floor(Math.random() * 40) + 2,
          expiryDate: expiryDate.toISOString(),
          daysToExpiry,
          currentPrice: Math.round((product.basePrice - subsidyDiscount) * 100) / 100,
          basePrice: product.basePrice,
          isSubsidized,
          velocity: Math.round((Math.random() * 8 + 0.5) * 10) / 10,
          velocityData: Array.from({ length: 12 }, () => Math.round(Math.random() * 10 + 1)),
        });
      }
    }
  }
  return storeProducts;
}

export const TRANSACTIONS = generateTransactions(600);
export const SUBSIDY_EVENTS = generateSubsidyEvents(150);
export const STORE_PRODUCTS = generateStoreProducts();

export const AI_INSIGHTS = [
  {
    id: "insight-1",
    type: "recommendation" as const,
    priority: "high" as const,
    title: "Heatwave Opportunity in Brooklyn",
    message: "Heatwave in Brooklyn expected Thursday. Recommend activating cooling beverage subsidies for 47 stores in the affected zone. Historical data suggests 3.2x volume increase during similar conditions.",
    action: "Activate Campaign",
    campaignSuggestion: { productId: "prod-011", discount: 2.0, stores: 47 },
  },
  {
    id: "insight-2",
    type: "alert" as const,
    priority: "urgent" as const,
    title: "Expiring Inventory at Mario's Bodega",
    message: "Store #0847 (Mario's Bodega) has 3 cases of Kona Hanalei IPA expiring in 4 days. Suggest a $3/unit subsidy to clear inventory. Estimated cost: $108, projected clearance: 95%.",
    action: "Apply Subsidy",
    campaignSuggestion: { productId: "prod-013", discount: 3.0, stores: 1 },
  },
  {
    id: "insight-3",
    type: "optimization" as const,
    priority: "medium" as const,
    title: "Weather Trigger ROI Analysis",
    message: "Your last 3 weather-triggered campaigns averaged 4.1x ROI. Consider expanding weather triggers to include humidity > 70% for an estimated additional 12% uplift.",
    action: "View Analysis",
  },
  {
    id: "insight-4",
    type: "recommendation" as const,
    priority: "medium" as const,
    title: "Weekend Volume Prediction",
    message: "If you activate a $1.50 subsidy on Coca-Cola 12-packs this weekend, our model predicts a 2.8x volume increase across your Brooklyn store network. Estimated cost: $840, estimated incremental revenue: $2,352.",
    action: "Create Campaign",
    campaignSuggestion: { productId: "prod-001", discount: 1.5, stores: 4 },
  },
  {
    id: "insight-5",
    type: "optimization" as const,
    priority: "low" as const,
    title: "Underperforming Store Reallocation",
    message: "Store #0023 has consistently underperformed on Kona products (1.2 units/day vs network avg 3.8). Recommend increasing subsidy to $2.50 or reallocating budget to Store #0041 which has 3x the foot traffic.",
    action: "Reallocate Budget",
  },
];

export function getStoreDashboardMetrics(_storeId: string) {
  return {
    revenue: { value: 2847.5, change: 12.4, sparkline: [2100, 2340, 2180, 2560, 2420, 2710, 2390, 2650, 2847, 2780, 2920, 2847] },
    activeSubsidies: { value: 12, totalValue: 423, sparkline: [8, 10, 9, 12, 11, 14, 12, 10, 13, 11, 12, 12] },
    inventoryHealth: { value: 87, sparkline: [82, 84, 83, 86, 85, 88, 87, 86, 89, 87, 88, 87] },
    marginProtected: { value: 423, change: 8.2, sparkline: [310, 340, 320, 380, 360, 400, 390, 410, 423, 415, 430, 423] },
    footTraffic: { value: 340, change: 5.7, sparkline: [280, 310, 295, 330, 315, 345, 325, 350, 340, 335, 355, 340] },
  };
}

export function getBrandDashboardMetrics(_brandId: string) {
  return {
    activeCampaigns: { value: 8, storeCount: 142 },
    budgetDeployed: { spent: 12400, total: 50000 },
    unitsMoved: { value: 4287, change: 14.2, sparkline: [320, 350, 380, 340, 410, 390, 430, 400, 450, 420, 460, 440] },
    roi: { value: 3.2, change: 0.3, sparkline: [2.8, 2.9, 3.0, 2.7, 3.1, 3.0, 3.2, 3.1, 3.3, 3.2, 3.4, 3.2] },
    networkSize: { active: 142, eligible: 231 },
  };
}

export function getRecentTransactions(storeId: string, limit = 20) {
  return TRANSACTIONS.filter((t) => t.storeId === storeId).slice(0, limit);
}

export function getActiveCampaignsForStore(storeId: string) {
  return CAMPAIGNS.filter((c) => c.status === "active" && c.storeIds.includes(storeId));
}

export function getEsgImpact(brandId: string) {
  const brandEvents = SUBSIDY_EVENTS.filter((e) => e.brandId === brandId);
  const rawTotal = brandEvents.reduce((sum, e) => sum + e.esgWasteSavedLbs, 0);
  const expiryEvents = brandEvents.filter((e) => e.esgWasteSavedLbs > 0);

  // Scale up for demo impact — real data tends to be sparse from random generation
  const demoMultiplier = 16;
  const totalWasteSavedLbs = Math.max(Math.round(rawTotal * demoMultiplier), 4250);

  const months: { month: string; lbs: number }[] = [];
  for (let i = 11; i >= 0; i--) {
    const d = new Date();
    d.setMonth(d.getMonth() - i);
    const label = d.toLocaleDateString("en-US", { month: "short", year: "2-digit" });
    const base = Math.round(totalWasteSavedLbs / 12);
    const variance = Math.round(base * 0.25 * (Math.sin(i * 1.3) + 0.5));
    months.push({ month: label, lbs: base + variance });
  }

  const allBrandTotal = Math.max(
    Math.round(SUBSIDY_EVENTS.reduce((s, e) => s + e.esgWasteSavedLbs, 0) * demoMultiplier),
    12840,
  );

  return {
    totalWasteSavedLbs,
    allBrandTotal,
    expiryEventCount: Math.max(expiryEvents.length * 4, 47),
    storesImpacted: new Set(expiryEvents.map((e) => e.storeId)).size || 5,
    co2EquivalentLbs: Math.round(totalWasteSavedLbs * 3.8),
    monthlyData: months,
  };
}

export function getActiveDealsForStore(storeId: string) {
  const campaigns = getActiveCampaignsForStore(storeId);
  return campaigns.map((c) => {
    const product = PRODUCTS.find((p) => p.id === c.productId)!;
    const brand = BRANDS.find((b) => b.id === c.brandId)!;
    return {
      id: c.id,
      campaignName: c.name,
      productName: product.name,
      productImage: product.imageUrl,
      brandName: brand.name,
      brandLogo: brand.logoUrl,
      brandColor: brand.color,
      originalPrice: product.basePrice,
      discountedPrice: c.discountType === "fixed"
        ? Math.round((product.basePrice - c.discountValue) * 100) / 100
        : Math.round(product.basePrice * (1 - c.discountValue / 100) * 100) / 100,
      discountLabel: c.discountType === "fixed" ? `$${c.discountValue} off` : `${c.discountValue}% off`,
      triggerReason: c.triggerRules.map((r) => r.type).join(", "),
    };
  });
}
