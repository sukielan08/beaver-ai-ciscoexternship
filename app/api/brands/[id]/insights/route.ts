import { NextResponse } from "next/server";
import { AI_INSIGHTS } from "@/lib/mock-data";

export async function GET() {
  return NextResponse.json(AI_INSIGHTS);
}
