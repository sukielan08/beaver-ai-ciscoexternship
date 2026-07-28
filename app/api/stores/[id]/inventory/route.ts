import { NextResponse } from "next/server";
import { STORE_PRODUCTS } from "@/lib/mock-data";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const products = STORE_PRODUCTS.filter((p) => p.storeId === id);
  return NextResponse.json(products);
}
