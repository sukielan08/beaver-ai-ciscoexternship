import { NextResponse } from "next/server";
import { SUBSIDY_EVENTS } from "@/lib/mock-data";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const subsidies = SUBSIDY_EVENTS.filter((e) => e.storeId === id);
  return NextResponse.json(subsidies);
}
