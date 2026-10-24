export interface Review {
  id: string;
  platform: "google" | "facebook";
  name: string;
  avatar: string;
  badge: string;
  timeAgo: string;
  rating?: number;
  location: string;
  text: string;
  helpfulCount?: number;
  reactions?: string;
  isFeatured?: boolean;
  createdAt?: string;
  updatedAt?: string;
}
