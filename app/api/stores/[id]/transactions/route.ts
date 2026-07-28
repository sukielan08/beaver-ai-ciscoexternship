import { NextResponse } from "next/server";
import { getRecentTransactions } from "@/lib/mock-data";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const url = new URL(req.url);
  const limit = parseInt(url.searchParams.get("limit") || "30");
  const transactions = getRecentTransactions(id, limit);
  return NextResponse.json(transactions);
}
