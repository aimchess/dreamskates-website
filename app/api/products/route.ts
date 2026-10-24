import { NextResponse } from "next/server";
import { getProducts, createProduct } from "@/lib/products-store";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const products = await getProducts();
    return NextResponse.json(products);
  } catch (error) {
    console.error("GET /api/products error:", error);
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (!body.name || !body.price || !body.category) {
      return NextResponse.json(
        { error: "Missing required fields (name, price, category)" },
        { status: 400 }
      );
    }

    const created = await createProduct({
      name: body.name,
      slug: body.slug,
      category: body.category,
      price: Number(body.price),
      originalPrice: body.originalPrice ? Number(body.originalPrice) : undefined,
      rating: body.rating ? Number(body.rating) : 5.0,
      reviewCount: body.reviewCount ? Number(body.reviewCount) : 1,
      image: body.image || "/2.webp",
      badge: body.badge || undefined,
      inStock: body.stock !== undefined ? Number(body.stock) > 0 : true,
      stock: body.stock !== undefined ? Number(body.stock) : 10,
      description: body.description || "",
      features: Array.isArray(body.features) ? body.features : [],
      sizes: Array.isArray(body.sizes) ? body.sizes : ["Standard"],
      colors: Array.isArray(body.colors) ? body.colors : [],
      specs: body.specs || {},
    });

    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    console.error("POST /api/products error:", error);
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
  }
}
