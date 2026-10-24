import { NextResponse } from "next/server";
import { getReviewById, updateReview, deleteReview } from "@/lib/reviews-store";

export const dynamic = "force-dynamic";

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const review = await getReviewById(params.id);
    if (!review) {
      return NextResponse.json({ error: "Review not found" }, { status: 404 });
    }
    return NextResponse.json(review);
  } catch (error) {
    console.error(`GET /api/reviews/${params.id} error:`, error);
    return NextResponse.json({ error: "Failed to fetch review" }, { status: 500 });
  }
}

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();
    const updated = await updateReview(params.id, {
      ...(body.platform && { platform: body.platform }),
      ...(body.name && { name: body.name }),
      ...(body.avatar && { avatar: body.avatar }),
      ...(body.badge && { badge: body.badge }),
      ...(body.timeAgo && { timeAgo: body.timeAgo }),
      ...(body.rating !== undefined && { rating: Number(body.rating) }),
      ...(body.location && { location: body.location }),
      ...(body.text && { text: body.text }),
      ...(body.helpfulCount !== undefined && { helpfulCount: Number(body.helpfulCount) }),
      ...(body.reactions !== undefined && { reactions: body.reactions }),
      ...(body.isFeatured !== undefined && { isFeatured: Boolean(body.isFeatured) }),
    });

    if (!updated) {
      return NextResponse.json({ error: "Review not found" }, { status: 404 });
    }

    return NextResponse.json(updated);
  } catch (error) {
    console.error(`PUT /api/reviews/${params.id} error:`, error);
    return NextResponse.json({ error: "Failed to update review" }, { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const success = await deleteReview(params.id);
    if (!success) {
      return NextResponse.json({ error: "Review not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true, message: "Review deleted successfully" });
  } catch (error) {
    console.error(`DELETE /api/reviews/${params.id} error:`, error);
    return NextResponse.json({ error: "Failed to delete review" }, { status: 500 });
  }
}
