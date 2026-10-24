import { NextResponse } from "next/server";
import { resetProducts } from "@/lib/products-store";

export const dynamic = "force-dynamic";

export async function POST() {
  try {
    const products = await resetProducts();
    return NextResponse.json({
      success: true,
      message: "Products catalog reset to default inventory",
      count: products.length,
      products,
    });
  } catch (error) {
    console.error("POST /api/products/reset error:", error);
    return NextResponse.json({ error: "Failed to reset products" }, { status: 500 });
  }
}
