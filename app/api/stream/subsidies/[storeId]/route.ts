import { CAMPAIGNS, PRODUCTS, BRANDS } from "@/lib/mock-data";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ storeId: string }> }
) {
  const { storeId } = await params;
  const encoder = new TextEncoder();
  const activeCampaigns = CAMPAIGNS.filter((c) => c.status === "active" && c.storeIds.includes(storeId));

  const stream = new ReadableStream({
    start(controller) {
      let counter = 0;

      const interval = setInterval(() => {
        if (activeCampaigns.length === 0) return;
        const campaign = activeCampaigns[Math.floor(Math.random() * activeCampaigns.length)];
        const product = PRODUCTS.find((p) => p.id === campaign.productId)!;
        const brand = BRANDS.find((b) => b.id === campaign.brandId)!;

        const event = {
          id: `live-sub-${Date.now()}-${counter++}`,
          campaignId: campaign.id,
          campaignName: campaign.name,
          brandName: brand.name,
          storeId,
          productName: product.name,
          originalPrice: product.basePrice,
          discountedPrice: Math.round((product.basePrice - campaign.discountValue) * 100) / 100,
          subsidyAmount: campaign.discountValue,
          triggerReason: campaign.triggerRules[0]?.type || "manual",
          createdAt: new Date().toISOString(),
        };

        controller.enqueue(encoder.encode(`data: ${JSON.stringify(event)}\n\n`));
      }, 8000 + Math.random() * 12000);

      _req.signal.addEventListener("abort", () => {
        clearInterval(interval);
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
