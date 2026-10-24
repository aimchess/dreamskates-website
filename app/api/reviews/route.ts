import { NextResponse } from "next/server";
import { getReviews, createReview } from "@/lib/reviews-store";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const reviews = await getReviews();
    return NextResponse.json(reviews);
  } catch (error) {
    console.error("GET /api/reviews error:", error);
    return NextResponse.json({ error: "Failed to fetch reviews" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (!body.name || !body.text || !body.platform) {
      return NextResponse.json(
        { error: "Missing required fields (name, text, platform)" },
        { status: 400 }
      );
    }

    const created = await createReview({
      platform: body.platform === "facebook" ? "facebook" : "google",
      name: body.name,
      avatar: body.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
      badge: body.badge || "Verified Parent",
      timeAgo: body.timeAgo || "Just now",
      rating: body.rating !== undefined ? Number(body.rating) : 5,
      location: body.location || "East Coast Park Hub",
      text: body.text,
      helpfulCount: body.helpfulCount !== undefined ? Number(body.helpfulCount) : 0,
      reactions: body.reactions || undefined,
      isFeatured: body.isFeatured !== undefined ? body.isFeatured : true,
    });

    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    console.error("POST /api/reviews error:", error);
    return NextResponse.json({ error: "Failed to create review" }, { status: 500 });
  }
}
