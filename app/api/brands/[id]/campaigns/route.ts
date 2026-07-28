import { NextResponse } from "next/server";
import { CAMPAIGNS } from "@/lib/mock-data";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const campaigns = CAMPAIGNS.filter((c) => c.brandId === id);
  return NextResponse.json(campaigns);
}
