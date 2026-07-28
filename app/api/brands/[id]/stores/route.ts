import { NextResponse } from "next/server";
import { STORES, CAMPAIGNS, SUBSIDY_EVENTS } from "@/lib/mock-data";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const brandCampaigns = CAMPAIGNS.filter((c) => c.brandId === id);
  const storeIds = new Set(brandCampaigns.flatMap((c) => c.storeIds));

  const stores = STORES.filter((s) => storeIds.has(s.id)).map((store) => {
    const storeSubsidies = SUBSIDY_EVENTS.filter((e) => e.storeId === store.id);
    const activeCampaigns = brandCampaigns.filter((c) => c.storeIds.includes(store.id) && c.status === "active");
    return {
      ...store,
      activeCampaigns: activeCampaigns.length,
      totalSubsidies: storeSubsidies.reduce((s, e) => s + e.subsidyAmount, 0),
      unitsMoved: Math.floor(Math.random() * 200) + 50,
      reliabilityScore: Math.floor(Math.random() * 15) + 85,
    };
  });

  return NextResponse.json(stores);
}
