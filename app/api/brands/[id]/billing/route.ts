import { NextResponse } from "next/server";
import { SUBSIDY_EVENTS, CAMPAIGNS } from "@/lib/mock-data";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const brandCampaignIds = CAMPAIGNS.filter((c) => c.brandId === id).map((c) => c.id);
  const events = SUBSIDY_EVENTS.filter((e) => brandCampaignIds.includes(e.campaignId));
  const totalSpent = events.reduce((s, e) => s + e.subsidyAmount, 0);
  const totalFees = events.reduce((s, e) => s + e.transactionFee, 0);

  return NextResponse.json({
    events,
    summary: { totalSpent: Math.round(totalSpent * 100) / 100, totalFees: Math.round(totalFees * 100) / 100, eventCount: events.length },
  });
}
