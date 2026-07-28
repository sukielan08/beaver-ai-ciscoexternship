import { NextResponse } from "next/server";
import { getActiveDealsForStore } from "@/lib/mock-data";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const deals = getActiveDealsForStore(id);
  return NextResponse.json(deals);
}
