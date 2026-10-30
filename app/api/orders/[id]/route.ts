import { NextRequest, NextResponse } from "next/server";
import { getOrderById } from "@/lib/orders-store";

export const dynamic = "force-dynamic";

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const order = await getOrderById(params.id);
    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }
    return NextResponse.json(order);
  } catch (error: any) {
    console.error(`GET /api/orders/${params.id} error:`, error);
    return NextResponse.json({ error: "Failed to fetch order" }, { status: 500 });
  }
}

