import { NextResponse } from "next/server";
import { getStoreDashboardMetrics } from "@/lib/mock-data";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const metrics = getStoreDashboardMetrics(id);
  return NextResponse.json(metrics);
}
