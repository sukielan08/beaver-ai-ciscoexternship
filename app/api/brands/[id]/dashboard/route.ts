import { NextResponse } from "next/server";
import { getBrandDashboardMetrics } from "@/lib/mock-data";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const metrics = getBrandDashboardMetrics(id);
  return NextResponse.json(metrics);
}
