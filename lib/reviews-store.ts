import fs from "fs";
import path from "path";
import { Review } from "@/lib/types/review";
import { prisma } from "@/lib/prisma";

const DATA_DIR = path.join(process.cwd(), "data");
const REVIEWS_FILE = path.join(DATA_DIR, "reviews.json");
const INITIAL_REVIEWS_FILE = path.join(DATA_DIR, "initial-reviews.json");

function hasValidDbUrl(): boolean {
  const url = process.env.DATABASE_URL;
  return Boolean(
    url &&
    !url.includes("placeholder") &&
    !url.includes("npg_placeholder") &&
    url.startsWith("postgresql://")
  );
}

function ensureLocalFileExists(): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }

    if (!fs.existsSync(REVIEWS_FILE)) {
      if (fs.existsSync(INITIAL_REVIEWS_FILE)) {
        const initialData = fs.readFileSync(INITIAL_REVIEWS_FILE, "utf-8");
        fs.writeFileSync(REVIEWS_FILE, initialData, "utf-8");
      } else {
        fs.writeFileSync(REVIEWS_FILE, JSON.stringify([], null, 2), "utf-8");
      }
    }
  } catch (err) {
    console.error("Error ensuring reviews file exists:", err);
  }
}

function formatPrismaReview(item: any): Review {
  return {
    id: item.id,
    platform: item.platform as "google" | "facebook",
    name: item.name,
    avatar: item.avatar,
    badge: item.badge,
    timeAgo: item.timeAgo,
    rating: item.rating ?? 5,
    location: item.location,
    text: item.text,
    helpfulCount: item.helpfulCount ?? 0,
    reactions: item.reactions ?? undefined,
    isFeatured: item.isFeatured ?? true,
    createdAt: item.createdAt ? new Date(item.createdAt).toISOString() : undefined,
    updatedAt: item.updatedAt ? new Date(item.updatedAt).toISOString() : undefined,
  };
}

export async function getReviews(): Promise<Review[]> {
  if (hasValidDbUrl()) {
    try {
      const items = await (prisma as any).review.findMany({
        orderBy: { createdAt: "desc" },
      });
      if (items && items.length > 0) {
        return items.map(formatPrismaReview);
      }
    } catch (err) {
      console.warn("Neon PostgreSQL reviews fetch failed, using local fallback:", err);
    }
  }

  // Local JSON fallback
  try {
    ensureLocalFileExists();
    const rawData = fs.readFileSync(REVIEWS_FILE, "utf-8");
    return JSON.parse(rawData);
  } catch (err) {
    console.error("Error reading local reviews:", err);
    return [];
  }
}

export async function getReviewById(id: string): Promise<Review | null> {
  if (hasValidDbUrl()) {
    try {
      const item = await (prisma as any).review.findUnique({
        where: { id },
      });
      if (item) return formatPrismaReview(item);
    } catch (err) {
      console.warn("Prisma getReviewById failed, using local file:", err);
    }
  }

  const reviews = await getReviews();
  return reviews.find((r) => r.id === id) || null;
}

export async function createReview(
  reviewData: Omit<Review, "id"> & { id?: string }
): Promise<Review> {
  const id = reviewData.id || `rev-${Date.now()}`;
  const newReview: Review = {
    ...reviewData,
    id,
    rating: reviewData.rating ?? 5,
    helpfulCount: reviewData.helpfulCount ?? 0,
    isFeatured: reviewData.isFeatured !== undefined ? reviewData.isFeatured : true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  if (hasValidDbUrl()) {
    try {
      const created = await (prisma as any).review.create({
        data: {
          id: newReview.id,
          platform: newReview.platform,
          name: newReview.name,
          avatar: newReview.avatar,
          badge: newReview.badge,
          timeAgo: newReview.timeAgo,
          rating: newReview.rating,
          location: newReview.location,
          text: newReview.text,
          helpfulCount: newReview.helpfulCount,
          reactions: newReview.reactions || null,
          isFeatured: newReview.isFeatured,
        },
      });
      return formatPrismaReview(created);
    } catch (err) {
      console.warn("Prisma create review failed, saving to local file:", err);
    }
  }

  // Local JSON fallback
  ensureLocalFileExists();
  const reviews = await getReviews();
  reviews.unshift(newReview);
  fs.writeFileSync(REVIEWS_FILE, JSON.stringify(reviews, null, 2), "utf-8");
  return newReview;
}

export async function updateReview(
  id: string,
  updates: Partial<Review>
): Promise<Review | null> {
  if (hasValidDbUrl()) {
    try {
      const updated = await (prisma as any).review.update({
        where: { id },
        data: {
          ...(updates.platform && { platform: updates.platform }),
          ...(updates.name && { name: updates.name }),
          ...(updates.avatar && { avatar: updates.avatar }),
          ...(updates.badge && { badge: updates.badge }),
          ...(updates.timeAgo && { timeAgo: updates.timeAgo }),
          ...(updates.rating !== undefined && { rating: updates.rating }),
          ...(updates.location && { location: updates.location }),
          ...(updates.text && { text: updates.text }),
          ...(updates.helpfulCount !== undefined && { helpfulCount: updates.helpfulCount }),
          ...(updates.reactions !== undefined && { reactions: updates.reactions }),
          ...(updates.isFeatured !== undefined && { isFeatured: updates.isFeatured }),
        },
      });
      return formatPrismaReview(updated);
    } catch (err) {
      console.warn("Prisma update review failed, falling back to local file:", err);
    }
  }

  // Local fallback
  ensureLocalFileExists();
  const reviews = await getReviews();
  const index = reviews.findIndex((r) => r.id === id);

  if (index === -1) {
    return null;
  }

  const updated: Review = {
    ...reviews[index],
    ...updates,
    id: reviews[index].id,
    updatedAt: new Date().toISOString(),
  };

  reviews[index] = updated;
  fs.writeFileSync(REVIEWS_FILE, JSON.stringify(reviews, null, 2), "utf-8");
  return updated;
}

export async function deleteReview(id: string): Promise<boolean> {
  if (hasValidDbUrl()) {
    try {
      await (prisma as any).review.delete({
        where: { id },
      });
      return true;
    } catch (err) {
      console.warn("Prisma delete review failed, using local fallback:", err);
    }
  }

  ensureLocalFileExists();
  const reviews = await getReviews();
  const filtered = reviews.filter((r) => r.id !== id);

  if (filtered.length === reviews.length) {
    return false;
  }

  fs.writeFileSync(REVIEWS_FILE, JSON.stringify(filtered, null, 2), "utf-8");
  return true;
}

export async function resetReviews(): Promise<Review[]> {
  ensureLocalFileExists();
  let defaultItems: Review[] = [];
  if (fs.existsSync(INITIAL_REVIEWS_FILE)) {
    const initialData = fs.readFileSync(INITIAL_REVIEWS_FILE, "utf-8");
    defaultItems = JSON.parse(initialData);
  }

  if (hasValidDbUrl()) {
    try {
      await (prisma as any).review.deleteMany({});
      for (const item of defaultItems) {
        await (prisma as any).review.create({
          data: {
            id: item.id,
            platform: item.platform,
            name: item.name,
            avatar: item.avatar,
            badge: item.badge,
            timeAgo: item.timeAgo,
            rating: item.rating,
            location: item.location,
            text: item.text,
            helpfulCount: item.helpfulCount,
            reactions: item.reactions || null,
            isFeatured: item.isFeatured ?? true,
          },
        });
      }
    } catch (err) {
      console.warn("Prisma reset reviews failed:", err);
    }
  }

  fs.writeFileSync(REVIEWS_FILE, JSON.stringify(defaultItems, null, 2), "utf-8");
  return defaultItems;
}
