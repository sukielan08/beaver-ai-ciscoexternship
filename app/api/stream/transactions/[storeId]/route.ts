import { PRODUCTS, BRANDS, STORES, CAMPAIGNS } from "@/lib/mock-data";

const subsidizedProductIds = new Set(
  CAMPAIGNS.filter((c) => c.status === "active").map((c) => c.productId)
);

const subsidizedProducts = PRODUCTS.filter((p) => subsidizedProductIds.has(p.id));
const regularProducts = PRODUCTS.filter((p) => !subsidizedProductIds.has(p.id));

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ storeId: string }> }
) {
  const { storeId } = await params;
  const store = STORES.find((s) => s.id === storeId);

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    start(controller) {
      let counter = 0;

      function emit() {
        // 70% chance of subsidized product, 30% regular — makes the feed feel active
        const isSubsidizedPick = Math.random() < 0.7 && subsidizedProducts.length > 0;
        const pool = isSubsidizedPick ? subsidizedProducts : regularProducts;
        const product = pool[Math.floor(Math.random() * pool.length)];
        const brand = BRANDS.find((b) => b.id === product.brandId)!;

        const campaign = isSubsidizedPick
          ? CAMPAIGNS.find((c) => c.productId === product.id && c.status === "active")
          : null;

        const hasSubsidy = !!campaign;
        const subsidyAmount = campaign
          ? campaign.discountType === "fixed"
            ? campaign.discountValue
            : Math.round((product.basePrice * campaign.discountValue) / 100 * 100) / 100
          : 0;

        // Realistic quantity: 80% single item, 15% two, 5% three
        const qtyRoll = Math.random();
        const qty = qtyRoll < 0.8 ? 1 : qtyRoll < 0.95 ? 2 : 3;

        const txn = {
          id: `live-txn-${Date.now()}-${counter++}`,
          storeId,
          storeName: store?.name || "Store",
          productId: product.id,
          productName: product.name,
          brandName: brand.name,
          brandLogo: brand.logoUrl,
          brandColor: brand.color,
          quantity: qty,
          originalPrice: product.basePrice,
          finalPrice: Math.round((product.basePrice - subsidyAmount) * 100) / 100,
          subsidyAmount,
          isSubsidized: hasSubsidy,
          campaignName: campaign?.name || null,
          createdAt: new Date().toISOString(),
        };

        controller.enqueue(encoder.encode(`data: ${JSON.stringify(txn)}\n\n`));

        // Variable interval: 2-6s, faster during "rush" periods
        const hour = new Date().getHours();
        const isRush = (hour >= 11 && hour <= 14) || (hour >= 17 && hour <= 19);
        const baseDelay = isRush ? 1500 : 3000;
        const jitter = Math.random() * 3000;
        setTimeout(emit, baseDelay + jitter);
      }

      const startDelay = 1000 + Math.random() * 2000;
      const timer = setTimeout(emit, startDelay);

      _req.signal.addEventListener("abort", () => {
        clearTimeout(timer);
        controller.close();
      });
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
