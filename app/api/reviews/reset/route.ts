import { NextResponse } from "next/server";
import { resetReviews } from "@/lib/reviews-store";

export const dynamic = "force-dynamic";

export async function POST() {
  try {
    const reviews = await resetReviews();
    return NextResponse.json({
      success: true,
      message: "Customer reviews reset to default verified feedback",
      count: reviews.length,
      reviews,
    });
  } catch (error) {
    console.error("POST /api/reviews/reset error:", error);
    return NextResponse.json({ error: "Failed to reset reviews" }, { status: 500 });
  }
}
