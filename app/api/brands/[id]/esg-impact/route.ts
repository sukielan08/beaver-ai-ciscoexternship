import { NextRequest, NextResponse } from "next/server";
import { getEsgImpact } from "@/lib/mock-data";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const data = getEsgImpact(id);
  return NextResponse.json(data);
}
