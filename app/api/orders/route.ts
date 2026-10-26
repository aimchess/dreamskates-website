import { NextRequest, NextResponse } from "next/server";
import { getOrders, updateOrderStatus, deleteOrder } from "@/lib/orders-store";
import { verifyAdminRequest } from "@/lib/admin-auth";
import { OrderStatus } from "@/lib/types/product";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const orders = await getOrders();
    return NextResponse.json(orders);
  } catch (error: any) {
    console.error("GET /api/orders error:", error);
    return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    if (!verifyAdminRequest(req)) {
      return NextResponse.json({ error: "Unauthorized: Admin access required" }, { status: 401 });
    }

    const body = await req.json();
    const { id, status, trackingNumber } = body as {
      id: string;
      status: OrderStatus;
      trackingNumber?: string;
    };

    if (!id || !status) {
      return NextResponse.json({ error: "Missing required fields (id, status)" }, { status: 400 });
    }

    const updated = await updateOrderStatus(id, status, trackingNumber);

    if (!updated) {
      return NextResponse.json({ error: "Order not found or update failed" }, { status: 404 });
    }

    return NextResponse.json(updated);
  } catch (error: any) {
    console.error("PATCH /api/orders error:", error);
    return NextResponse.json({ error: "Failed to update order status" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    if (!verifyAdminRequest(req)) {
      return NextResponse.json({ error: "Unauthorized: Admin access required" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Missing order id parameter" }, { status: 400 });
    }

    const success = await deleteOrder(id);

    if (!success) {
      return NextResponse.json({ error: "Order not found or failed to delete" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Order removed successfully" });
  } catch (error: any) {
    console.error("DELETE /api/orders error:", error);
    return NextResponse.json({ error: "Failed to delete order" }, { status: 500 });
  }
}
