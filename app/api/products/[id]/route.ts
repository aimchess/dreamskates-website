import { NextResponse } from "next/server";
import { getProductById, updateProduct, deleteProduct } from "@/lib/products-store";

export const dynamic = "force-dynamic";

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const product = await getProductById(params.id);
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    return NextResponse.json(product);
  } catch (error) {
    console.error(`GET /api/products/${params.id} error:`, error);
    return NextResponse.json({ error: "Failed to fetch product" }, { status: 500 });
  }
}

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();
    const updated = await updateProduct(params.id, {
      ...(body.name && { name: body.name }),
      ...(body.category && { category: body.category }),
      ...(body.price !== undefined && { price: Number(body.price) }),
      ...(body.originalPrice !== undefined && { 
        originalPrice: body.originalPrice ? Number(body.originalPrice) : undefined 
      }),
      ...(body.image && { image: body.image }),
      ...(body.badge !== undefined && { badge: body.badge || undefined }),
      ...(body.stock !== undefined && { stock: Number(body.stock) }),
      ...(body.description !== undefined && { description: body.description }),
      ...(body.features && { features: body.features }),
      ...(body.sizes && { sizes: body.sizes }),
      ...(body.colors && { colors: body.colors }),
      ...(body.specs && { specs: body.specs }),
    });

    if (!updated) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json(updated);
  } catch (error) {
    console.error(`PUT /api/products/${params.id} error:`, error);
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const success = await deleteProduct(params.id);
    if (!success) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true, message: "Product deleted successfully" });
  } catch (error) {
    console.error(`DELETE /api/products/${params.id} error:`, error);
    return NextResponse.json({ error: "Failed to delete product" }, { status: 500 });
  }
}
