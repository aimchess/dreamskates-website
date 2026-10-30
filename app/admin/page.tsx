"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Eye, 
  ArrowLeft, 
  ShoppingBag, 
  RefreshCw, 
  Check, 
  X, 
  AlertCircle, 
  SlidersHorizontal,
  Package,
  Layers,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  TrendingUp,
  Tag,
  Star,
  ThumbsUp,
  MessageSquare,
  MapPin,
  Heart,
  Award,
  Newspaper,
  BookOpen,
  Calendar,
  Clock,
  User,
  UploadCloud,
  FileText,
  Lock,
  LogOut
} from "lucide-react";
import { Product, ProductCategory, Order, OrderStatus } from "@/lib/types/product";
import { Review } from "@/lib/types/review";
import { BlogPost, BlogCategory } from "@/lib/types/blog";
import CloudinaryUploader from "@/components/admin/CloudinaryUploader";
import { CLOUDINARY_CONFIG } from "@/lib/cloudinary";
import AdminLogin from "@/components/admin/AdminLogin";
import OrdersTab from "@/components/admin/OrdersTab";

const BLOG_CATEGORIES: BlogCategory[] = [
  "Development",
  "Health",
  "Training",
  "Academy",
  "Tips & Safety",
  "Events & News"
];

const getCategoryBadgeClass = (category: string) => {
  switch ((category || "").toLowerCase()) {
    case "development":
      return "bg-blue-50 text-blue-700 border-blue-200";
    case "health":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "training":
      return "bg-amber-50 text-amber-700 border-amber-200";
    case "academy":
      return "bg-purple-50 text-purple-700 border-purple-200";
    case "tips & safety":
      return "bg-cyan-50 text-cyan-700 border-cyan-200";
    case "events & news":
      return "bg-rose-50 text-rose-700 border-rose-200";
    default:
      return "bg-slate-50 text-slate-700 border-slate-200";
  }
};

// Google 4-Color SVG Icon
function GoogleIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
        fill="#EA4335"
      />
    </svg>
  );
}

// Facebook Blue SVG Icon
function FacebookIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="#1877F2">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

const AVAILABLE_IMAGES = Array.from({ length: 24 }, (_, i) => `/${i + 1}.webp`);

const PRESET_AVATARS = [
  { name: "Rachel", url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80" },
  { name: "Marcus", url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80" },
  { name: "Cheryl", url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80" },
  { name: "David", url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80" },
  { name: "Wei Ling", url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80" },
  { name: "Kenji", url: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80" },
];

const PRESET_LOCATIONS = [
  "East Coast Park Hub",
  "Bishan Park Hub",
  "Clementi Sports Hall",
  "Jurong Lake Gardens",
  "Marina Bay Rink",
  "National Stadium Hub",
];

const PRESET_BADGES = [
  "Local Guide · 18 reviews",
  "Verified Parent",
  "Parent of 2 Skaters",
  "Adult Beginner Graduate",
  "Junior Rollers Academy",
];

const SIZE_PRESETS: { name: string; sizes: string[] }[] = [
  {
    name: "Kids Adjustable Skates",
    sizes: ["EU 28-31 (Small)", "EU 32-35 (Medium)", "EU 36-39 (Large)"]
  },
  {
    name: "Adult Pro Skates",
    sizes: ["EU 38", "EU 39", "EU 40", "EU 41", "EU 42", "EU 43", "EU 44"]
  },
  {
    name: "Triple-Pads & Guards",
    sizes: ["Kids Small (3-6 yrs)", "Junior Medium (7-12 yrs)", "Adult Large (13+ yrs)"]
  },
  {
    name: "Skate Helmets",
    sizes: ["S (48-54cm)", "M (54-58cm)", "L (58-62cm)"]
  },
  {
    name: "Apparel & Jersey",
    sizes: ["Kids S", "Kids M", "Kids L", "Adult S", "Adult M", "Adult L", "Adult XL"]
  },
  {
    name: "Standard One-Size",
    sizes: ["One Size Fits All"]
  }
];

const CATEGORIES: ProductCategory[] = [
  "Inline Skates",
  "Protective Gear",
  "Wheels & Bearings",
  "Bags & Accessories",
  "Academy Apparel"
];

export default function AdminPage() {
  // Authentication State
  const [authChecked, setAuthChecked] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Navigation Tabs: Products vs Orders vs Reviews vs Blogs
  const [activeTab, setActiveTab] = useState<"products" | "orders" | "reviews" | "blogs">("products");

  // Orders State
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);

  // Products State
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Reviews State
  const [reviews, setReviews] = useState<Review[]>([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [reviewSearchQuery, setReviewSearchQuery] = useState("");
  const [reviewPlatformFilter, setReviewPlatformFilter] = useState<"all" | "google" | "facebook">("all");
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [editingReview, setEditingReview] = useState<Review | null>(null);

  // Blogs State
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [blogsLoading, setBlogsLoading] = useState(true);
  const [blogSearchQuery, setBlogSearchQuery] = useState("");
  const [selectedBlogCategory, setSelectedBlogCategory] = useState<string>("All");
  const [isBlogModalOpen, setIsBlogModalOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
  const [blogSaving, setBlogSaving] = useState(false);

  // Toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Blog Form State
  const [blogFormData, setBlogFormData] = useState({
    title: "",
    slug: "",
    category: "Development" as BlogCategory,
    desc: "",
    content: "",
    image: "/b1.avif",
    author: "DreamSkates Team",
    readTime: "5 min read",
    date: "Oct 24, 2024",
    isPublished: true,
  });

  // Product Form State
  const [formData, setFormData] = useState({
    name: "",
    category: "Inline Skates" as ProductCategory,
    price: 149,
    originalPrice: "",
    stock: 20,
    image: "/2.webp",
    badge: "None",
    description: "",
    featuresText: "",
    sizesText: "",
    specsText: "",
  });

  // Review Form State
  const [reviewFormData, setReviewFormData] = useState({
    platform: "google" as "google" | "facebook",
    name: "",
    avatar: PRESET_AVATARS[0].url,
    badge: "Verified Parent",
    timeAgo: "1 week ago",
    rating: 5,
    location: "East Coast Park Hub",
    text: "",
    helpfulCount: 12,
    reactions: "👍 ❤️ 24",
    isFeatured: true,
  });

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Load Products
  const loadProducts = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/products", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setProducts(data);
      }
    } catch (err) {
      console.error("Failed to load products:", err);
      showToast("Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  // Load Reviews
  const loadReviews = async () => {
    try {
      setReviewsLoading(true);
      const res = await fetch("/api/reviews", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setReviews(data);
      }
    } catch (err) {
      console.error("Failed to load reviews:", err);
      showToast("Failed to fetch reviews");
    } finally {
      setReviewsLoading(false);
    }
  };

  // Load Blogs
  const loadBlogs = async () => {
    try {
      setBlogsLoading(true);
      const res = await fetch("/api/blogs", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setBlogs(data);
      }
    } catch (err) {
      console.error("Failed to load blogs:", err);
      showToast("Failed to fetch blogs");
    } finally {
      setBlogsLoading(false);
    }
  };

  // Load Orders
  const loadOrders = async () => {
    try {
      setOrdersLoading(true);
      const res = await fetch("/api/orders", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setOrders(data);
      }
    } catch (err) {
      console.error("Failed to load orders:", err);
      showToast("Failed to fetch customer orders");
    } finally {
      setOrdersLoading(false);
    }
  };

  const handleUpdateOrderStatus = async (orderId: string, status: OrderStatus, trackingNumber?: string) => {
    const res = await fetch("/api/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: orderId, status, trackingNumber }),
    });
    if (!res.ok) {
      throw new Error("Failed to update order status");
    }
    const updated = await res.json();
    setOrders((prev) => prev.map((o) => (o.id === orderId ? updated : o)));
  };

  const handleDeleteOrder = async (orderId: string) => {
    try {
      const res = await fetch(`/api/orders?id=${orderId}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setOrders((prev) => prev.filter((o) => o.id !== orderId));
        showToast(`Order #${orderId} deleted successfully`);
      } else {
        showToast("Failed to delete order");
      }
    } catch (err) {
      console.error("Delete order error:", err);
      showToast("Error deleting order");
    }
  };

  // Check Admin Authentication
  const checkAuth = async () => {
    try {
      const res = await fetch("/api/admin/auth");
      const data = await res.json();
      if (data.authenticated) {
        setIsAuthenticated(true);
        loadProducts();
        loadOrders();
        loadReviews();
        loadBlogs();
      } else {
        setIsAuthenticated(false);
      }
    } catch (err) {
      setIsAuthenticated(false);
    } finally {
      setAuthChecked(true);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/auth", { method: "DELETE" });
      setIsAuthenticated(false);
      showToast("Admin session locked successfully");
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  // PRODUCT HANDLERS
  const openCreateModal = () => {
    setEditingProduct(null);
    setFormData({
      name: "",
      category: "Inline Skates",
      price: 149,
      originalPrice: "",
      stock: 25,
      image: "/2.webp",
      badge: "None",
      description: "Designed for comfort, speed, and safety on Singapore park asphalt.",
      featuresText: "CNC Aircraft Aluminum frame\nSmooth 82A high-rebound wheels\nABEC-7 precision bearings\nBreathable memory foam liner",
      sizesText: "EU 28-31 (Small), EU 32-35 (Medium), EU 36-39 (Large)",
      specsText: "Frame: CNC Aluminum\nWheels: 76mm 82A Polyurethane\nBearings: ABEC-7 Chrome",
    });
    setIsModalOpen(true);
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      category: product.category,
      price: product.price,
      originalPrice: product.originalPrice ? String(product.originalPrice) : "",
      stock: product.stock,
      image: product.image,
      badge: product.badge || "None",
      description: product.description,
      featuresText: (product.features || []).join("\n"),
      sizesText: (product.sizes || []).join(", "),
      specsText: product.specs
        ? Object.entries(product.specs)
            .map(([k, v]) => `${k}: ${v}`)
            .join("\n")
        : "",
    });
    setIsModalOpen(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();

    const features = formData.featuresText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    const sizes = formData.sizesText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const specs: Record<string, string> = {};
    formData.specsText.split("\n").forEach((line) => {
      const parts = line.split(":");
      if (parts.length >= 2) {
        const key = parts[0].trim();
        const val = parts.slice(1).join(":").trim();
        if (key && val) specs[key] = val;
      }
    });

    const payload = {
      name: formData.name,
      category: formData.category,
      price: Number(formData.price),
      originalPrice: formData.originalPrice ? Number(formData.originalPrice) : undefined,
      stock: Number(formData.stock),
      image: formData.image,
      badge: formData.badge === "None" ? undefined : formData.badge,
      description: formData.description,
      features,
      sizes: sizes.length > 0 ? sizes : ["Standard"],
      specs,
    };

    try {
      if (editingProduct) {
        const res = await fetch(`/api/products/${editingProduct.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        if (!res.ok) throw new Error("Failed to update product");
        showToast("Product updated successfully!");
      } else {
        const res = await fetch("/api/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        if (!res.ok) throw new Error("Failed to create product");
        showToast("Product created successfully!");
      }

      setIsModalOpen(false);
      loadProducts();
    } catch (err: any) {
      console.error(err);
      showToast(err.message || "Failed to save product");
    }
  };

  const handleDeleteProduct = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete "${name}"?`)) return;

    try {
      const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      showToast(`Deleted "${name}"`);
      loadProducts();
    } catch (err) {
      console.error(err);
      showToast("Failed to delete product");
    }
  };

  const handleResetCatalog = async () => {
    if (!confirm("Reset products inventory to initial sample catalog? Any custom edits will be replaced.")) return;

    try {
      const res = await fetch("/api/products/reset", { method: "POST" });
      if (!res.ok) throw new Error("Reset failed");
      showToast("Catalog reset to default skating inventory!");
      loadProducts();
    } catch (err) {
      console.error(err);
      showToast("Failed to reset inventory");
    }
  };

  // REVIEW HANDLERS
  const openCreateReviewModal = () => {
    setEditingReview(null);
    setReviewFormData({
      platform: "google",
      name: "",
      avatar: PRESET_AVATARS[0].url,
      badge: "Verified Parent",
      timeAgo: "Just now",
      rating: 5,
      location: "East Coast Park Hub",
      text: "Our experience at DreamSkates Academy has been phenomenal. The coaches are extremely patient, encouraging, and ensure top-notch safety at all times!",
      helpfulCount: 8,
      reactions: "👍 ❤️ 16",
      isFeatured: true,
    });
    setIsReviewModalOpen(true);
  };

  const openEditReviewModal = (review: Review) => {
    setEditingReview(review);
    setReviewFormData({
      platform: review.platform,
      name: review.name,
      avatar: review.avatar,
      badge: review.badge,
      timeAgo: review.timeAgo,
      rating: review.rating || 5,
      location: review.location,
      text: review.text,
      helpfulCount: review.helpfulCount || 0,
      reactions: review.reactions || "👍 ❤️ 12",
      isFeatured: review.isFeatured !== false,
    });
    setIsReviewModalOpen(true);
  };

  const handleSaveReview = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      platform: reviewFormData.platform,
      name: reviewFormData.name.trim(),
      avatar: reviewFormData.avatar.trim(),
      badge: reviewFormData.badge.trim(),
      timeAgo: reviewFormData.timeAgo.trim(),
      rating: Number(reviewFormData.rating) || 5,
      location: reviewFormData.location.trim(),
      text: reviewFormData.text.trim(),
      helpfulCount: Number(reviewFormData.helpfulCount) || 0,
      reactions: reviewFormData.reactions.trim(),
      isFeatured: Boolean(reviewFormData.isFeatured),
    };

    if (!payload.name) {
      showToast("Please enter a reviewer name");
      return;
    }
    if (!payload.text) {
      showToast("Please enter review comments");
      return;
    }

    try {
      if (editingReview) {
        const res = await fetch(`/api/reviews/${editingReview.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        if (!res.ok) throw new Error("Failed to update review");
        showToast("Review updated successfully!");
      } else {
        const res = await fetch("/api/reviews", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        if (!res.ok) throw new Error("Failed to create review");
        showToast("Review added to database!");
      }

      setIsReviewModalOpen(false);
      loadReviews();
    } catch (err: any) {
      console.error(err);
      showToast(err.message || "Failed to save review");
    }
  };

  const handleDeleteReview = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete the review from "${name}"?`)) return;

    try {
      const res = await fetch(`/api/reviews/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      showToast(`Deleted review from "${name}"`);
      loadReviews();
    } catch (err) {
      console.error(err);
      showToast("Failed to delete review");
    }
  };

  const handleResetReviews = async () => {
    if (!confirm("Reset all reviews to default verified Google & Facebook testimonials? Any custom reviews will be replaced.")) return;

    try {
      const res = await fetch("/api/reviews/reset", { method: "POST" });
      if (!res.ok) throw new Error("Reset failed");
      showToast("Reviews reset to default testimonials!");
      loadReviews();
    } catch (err) {
      console.error(err);
      showToast("Failed to reset reviews");
    }
  };

  // Filtered Products
  const filteredProducts = products.filter((p) => {
    if (selectedCategory !== "All" && p.category !== selectedCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }
    return true;
  });

  // Filtered Reviews
  const filteredReviews = reviews.filter((r) => {
    if (reviewPlatformFilter !== "all" && r.platform !== reviewPlatformFilter) return false;
    if (reviewSearchQuery.trim()) {
      const q = reviewSearchQuery.toLowerCase();
      return (
        r.name.toLowerCase().includes(q) ||
        r.badge.toLowerCase().includes(q) ||
        r.location.toLowerCase().includes(q) ||
        r.text.toLowerCase().includes(q)
      );
    }
    return true;
  });

  // Filtered Blogs
  const filteredBlogs = blogs.filter((b) => {
    if (selectedBlogCategory !== "All" && b.category !== selectedBlogCategory) return false;
    if (blogSearchQuery.trim()) {
      const q = blogSearchQuery.toLowerCase();
      return (
        b.title.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.desc.toLowerCase().includes(q) ||
        b.content.toLowerCase().includes(q)
      );
    }
    return true;
  });

  // BLOG HANDLERS
  const openCreateBlogModal = () => {
    setEditingBlog(null);
    const today = new Date();
    const dateStr = today.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
    setBlogFormData({
      title: "",
      slug: "",
      category: "Development",
      desc: "",
      content: "",
      image: "https://images.unsplash.com/photo-1547483238-f400e65ccd56?w=1200&auto=format&fit=crop&q=80",
      author: "DreamSkates Team",
      readTime: "5 min read",
      date: dateStr,
      isPublished: true,
    });
    setIsBlogModalOpen(true);
  };

  const openEditBlogModal = (blog: BlogPost) => {
    setEditingBlog(blog);
    setBlogFormData({
      title: blog.title,
      slug: blog.slug,
      category: (blog.category as BlogCategory) || "Development",
      desc: blog.desc || "",
      content: blog.content || "",
      image: blog.image || "/b1.avif",
      author: blog.author || "DreamSkates Team",
      readTime: blog.readTime || "5 min read",
      date: blog.date || "",
      isPublished: blog.isPublished !== undefined ? blog.isPublished : true,
    });
    setIsBlogModalOpen(true);
  };

  const handleTitleChange = (val: string) => {
    if (!editingBlog) {
      const slugified = val
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, "")
        .replace(/[\s_-]+/g, "-")
        .replace(/^-+|-+$/g, "");
      setBlogFormData((prev) => ({
        ...prev,
        title: val,
        slug: slugified,
      }));
    } else {
      setBlogFormData((prev) => ({
        ...prev,
        title: val,
      }));
    }
  };

  const handleSaveBlog = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!blogFormData.title.trim()) {
      showToast("Please enter an article title.");
      return;
    }
    if (!blogFormData.content.trim()) {
      showToast("Please enter article content.");
      return;
    }

    try {
      setBlogSaving(true);
      const url = editingBlog ? `/api/blogs/${editingBlog.id}` : "/api/blogs";
      const method = editingBlog ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(blogFormData),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || "Failed to save blog post");
      }

      showToast(editingBlog ? `Updated "${blogFormData.title}"` : `Published "${blogFormData.title}"!`);
      setIsBlogModalOpen(false);
      loadBlogs();
    } catch (err: any) {
      console.error(err);
      showToast(err.message || "Failed to save blog post");
    } finally {
      setBlogSaving(false);
    }
  };

  const handleDeleteBlog = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to permanently delete "${title}"?`)) return;

    try {
      const res = await fetch(`/api/blogs/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      showToast(`Deleted "${title}"`);
      loadBlogs();
    } catch (err) {
      console.error(err);
      showToast("Failed to delete blog");
    }
  };

  // Stats
  const totalStock = products.reduce((acc, p) => acc + (p.stock || 0), 0);
  const outOfStockCount = products.filter((p) => !p.inStock || p.stock <= 0).length;

  const googleReviews = reviews.filter((r) => r.platform === "google");
  const fbReviews = reviews.filter((r) => r.platform === "facebook");
  const googleAvgRating = googleReviews.length > 0
    ? (googleReviews.reduce((acc, r) => acc + (r.rating || 5), 0) / googleReviews.length).toFixed(1)
    : "5.0";

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#070b14] flex flex-col items-center justify-center text-white font-sans">
        <div className="w-9 h-9 border-3 border-blue-500/20 border-t-cyan-400 rounded-full animate-spin mb-4" />
        <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">
          Verifying Admin Authorization...
        </span>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <AdminLogin
        onLoginSuccess={() => {
          setIsAuthenticated(true);
          loadProducts();
          loadOrders();
          loadReviews();
          loadBlogs();
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 font-sans pt-6 sm:pt-8 pb-20 selection:bg-blue-600 selection:text-white">
      
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-[250] bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-2 text-xs font-bold border border-slate-700 animate-slide-in">
          <Check size={16} className="text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        
        {/* Top Header Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Link href="/shop" className="text-xs font-bold text-slate-500 hover:text-blue-600 flex items-center gap-1">
                <ArrowLeft size={13} />
                <span>Storefront</span>
              </Link>
              <span className="text-slate-300">/</span>
              <span className="text-blue-600 text-xs font-black uppercase tracking-wider">
                Prisma PostgreSQL (Neon DB) Active
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 uppercase italic tracking-tight">
              Control Center <span className="text-blue-600">Admin Panel</span>
            </h1>
          </div>

          {/* Quick External Links & Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Admin Security Indicator & Logout */}
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-black uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Session Active</span>
            </div>

            <button
              onClick={handleLogout}
              className="px-3 py-2 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer"
              title="End Admin Session"
            >
              <LogOut size={13} />
              <span>Lock Panel</span>
            </button>

            {activeTab === "orders" ? (
              <>
                <button
                  onClick={loadOrders}
                  disabled={ordersLoading}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer shadow-xs disabled:opacity-50"
                  title="Refresh Orders from database"
                >
                  <RefreshCw size={14} className={ordersLoading ? "animate-spin text-blue-600" : ""} />
                  <span>Refresh Orders</span>
                </button>

                <Link
                  href="/shop"
                  target="_blank"
                  className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-sm"
                >
                  <span>View Storefront</span>
                  <ExternalLink size={13} />
                </Link>
              </>
            ) : activeTab === "products" ? (
              <>
                <button
                  onClick={handleResetCatalog}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
                  title="Reset inventory to default sample catalog"
                >
                  <RefreshCw size={14} />
                  <span>Reset Inventory</span>
                </button>

                <Link
                  href="/shop"
                  target="_blank"
                  className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-sm"
                >
                  <span>View Storefront</span>
                  <ExternalLink size={13} />
                </Link>

                <button
                  onClick={openCreateModal}
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-md shadow-blue-500/25 active:scale-95 transition-all cursor-pointer"
                >
                  <Plus size={16} />
                  <span>Add New Product</span>
                </button>
              </>
            ) : activeTab === "reviews" ? (
              <>
                <button
                  onClick={handleResetReviews}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
                  title="Reset customer reviews to verified presets"
                >
                  <RefreshCw size={14} />
                  <span>Reset Reviews</span>
                </button>

                <Link
                  href="/#testimonials"
                  target="_blank"
                  className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-sm"
                >
                  <span>View Testimonials</span>
                  <ExternalLink size={13} />
                </Link>

                <button
                  onClick={openCreateReviewModal}
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-md shadow-blue-500/25 active:scale-95 transition-all cursor-pointer"
                >
                  <Plus size={16} />
                  <span>Add New Review</span>
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={loadBlogs}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
                  title="Refresh articles"
                >
                  <RefreshCw size={14} />
                  <span>Refresh Articles</span>
                </button>

                <Link
                  href="/blogs"
                  target="_blank"
                  className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-sm"
                >
                  <span>View Public Blogs</span>
                  <ExternalLink size={13} />
                </Link>

                <button
                  onClick={openCreateBlogModal}
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-md shadow-blue-500/25 active:scale-95 transition-all cursor-pointer"
                >
                  <Plus size={16} />
                  <span>Add New Article</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* ADMIN SECTION TABS */}
        <div className="flex items-center gap-2 mb-8 bg-slate-200/80 p-1.5 rounded-2xl w-fit flex-wrap">
          <button
            onClick={() => setActiveTab("products")}
            className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-2.5 transition-all cursor-pointer ${
              activeTab === "products"
                ? "bg-white text-blue-600 shadow-md shadow-slate-200"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <ShoppingBag size={15} />
            <span>Skate Shop Inventory</span>
            <span className={`px-2 py-0.5 rounded-full text-[10px] ${
              activeTab === "products" ? "bg-blue-100 text-blue-700" : "bg-slate-300 text-slate-700"
            }`}>
              {products.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab("orders")}
            className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-2.5 transition-all cursor-pointer ${
              activeTab === "orders"
                ? "bg-white text-blue-600 shadow-md shadow-slate-200"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Package size={15} />
            <span>Customer Orders &amp; Fulfillment</span>
            <span className={`px-2 py-0.5 rounded-full text-[10px] ${
              activeTab === "orders" ? "bg-blue-100 text-blue-700" : "bg-slate-300 text-slate-700"
            }`}>
              {orders.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab("reviews")}
            className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-2.5 transition-all cursor-pointer ${
              activeTab === "reviews"
                ? "bg-white text-blue-600 shadow-md shadow-slate-200"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <div className="flex items-center -space-x-1">
              <GoogleIcon className="w-3.5 h-3.5" />
              <FacebookIcon className="w-3.5 h-3.5" />
            </div>
            <span>Google &amp; Facebook Reviews</span>
            <span className={`px-2 py-0.5 rounded-full text-[10px] ${
              activeTab === "reviews" ? "bg-blue-100 text-blue-700" : "bg-slate-300 text-slate-700"
            }`}>
              {reviews.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab("blogs")}
            className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-2.5 transition-all cursor-pointer ${
              activeTab === "blogs"
                ? "bg-white text-blue-600 shadow-md shadow-slate-200"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Newspaper size={15} />
            <span>Academy Blogs &amp; Articles</span>
            <span className={`px-2 py-0.5 rounded-full text-[10px] ${
              activeTab === "blogs" ? "bg-blue-100 text-blue-700" : "bg-slate-300 text-slate-700"
            }`}>
              {blogs.length}
            </span>
          </button>
        </div>

        {/* TAB 1: PRODUCTS INVENTORY */}
        {activeTab === "products" && (
          <div>
            {/* METRICS ROW */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-1">
                  Total Products
                </span>
                <span className="text-2xl font-black text-slate-900">{products.length}</span>
                <span className="text-[11px] text-blue-600 font-bold block mt-1">Active in store</span>
              </div>

              <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-1">
                  Total Units In Stock
                </span>
                <span className="text-2xl font-black text-emerald-600">{totalStock}</span>
                <span className="text-[11px] text-slate-500 font-medium block mt-1">Ready to ship SG</span>
              </div>

              <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-1">
                  Stock Status
                </span>
                <span className={`text-2xl font-black ${outOfStockCount > 0 ? "text-rose-600" : "text-slate-900"}`}>
                  {outOfStockCount}
                </span>
                <span className="text-[11px] text-slate-500 font-medium block mt-1">Out of stock items</span>
              </div>

              <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-1">
                  Payment Gateway
                </span>
                <span className="text-base font-black text-blue-600 uppercase">Stripe Active</span>
                <span className="text-[11px] text-slate-500 font-medium block mt-1">SGD Currency enabled</span>
              </div>
            </div>

            {/* FILTER & SEARCH BAR */}
            <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm mb-6 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="relative w-full md:w-96">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by product name, category..."
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600 outline-none"
                />
              </div>

              <div className="flex items-center gap-2 w-full md:w-auto">
                <span className="text-xs font-black uppercase text-slate-400">Category:</span>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 outline-none cursor-pointer"
                >
                  <option value="All">All Categories ({products.length})</option>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* PRODUCTS MANAGEMENT TABLE */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-md overflow-hidden">
              {loading ? (
                <div className="p-12 text-center text-slate-500 text-xs font-bold">
                  Loading inventory from database...
                </div>
              ) : filteredProducts.length === 0 ? (
                <div className="p-12 text-center text-slate-500 space-y-3">
                  <Package className="mx-auto text-slate-300 w-12 h-12" />
                  <p className="text-sm font-bold">No products match your filter.</p>
                  <button
                    onClick={openCreateModal}
                    className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold"
                  >
                    Create your first product
                  </button>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider font-extrabold text-[10px]">
                      <tr>
                        <th className="py-4 px-6">Product</th>
                        <th className="py-4 px-4">Category</th>
                        <th className="py-4 px-4">Price</th>
                        <th className="py-4 px-4">Stock</th>
                        <th className="py-4 px-4">Sizes</th>
                        <th className="py-4 px-4">Badge</th>
                        <th className="py-4 px-6 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredProducts.map((p) => (
                        <tr key={p.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-3.5 px-6">
                            <div className="flex items-center gap-3">
                              <img
                                src={p.image}
                                alt={p.name}
                                className="w-12 h-12 rounded-xl object-cover border border-slate-200 bg-slate-50 shrink-0"
                              />
                              <div>
                                <span className="font-black text-slate-900 block line-clamp-1 max-w-xs text-xs">
                                  {p.name}
                                </span>
                                <span className="text-[10px] text-slate-400 font-mono">
                                  ID: {p.id}
                                </span>
                              </div>
                            </div>
                          </td>

                          <td className="py-3.5 px-4 font-bold text-slate-700">
                            <span className="px-2 py-0.5 rounded-md bg-slate-100 text-[10px] font-black uppercase text-slate-700">
                              {p.category}
                            </span>
                          </td>

                          <td className="py-3.5 px-4">
                            <span className="font-black text-slate-900 text-xs">
                              SGD ${p.price}
                            </span>
                            {p.originalPrice && (
                              <span className="text-[10px] text-slate-400 line-through block">
                                ${p.originalPrice}
                              </span>
                            )}
                          </td>

                          <td className="py-3.5 px-4">
                            <span
                              className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                                p.stock > 0
                                  ? "bg-emerald-50 text-emerald-700"
                                  : "bg-rose-50 text-rose-700"
                              }`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${
                                  p.stock > 0 ? "bg-emerald-500" : "bg-rose-500"
                                }`}
                              />
                              <span>{p.stock} in stock</span>
                            </span>
                          </td>

                          <td className="py-3.5 px-4 text-slate-500 text-[10px] max-w-[140px] truncate">
                            {p.sizes?.join(", ") || "Standard"}
                          </td>

                          <td className="py-3.5 px-4">
                            {p.badge ? (
                              <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded bg-blue-100 text-blue-800">
                                {p.badge}
                              </span>
                            ) : (
                              <span className="text-slate-300 text-[10px]">-</span>
                            )}
                          </td>

                          <td className="py-3.5 px-6 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => openEditModal(p)}
                                className="p-2 rounded-lg bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-600 transition-colors cursor-pointer"
                                title="Edit Product"
                              >
                                <Edit size={14} />
                              </button>
                              <button
                                onClick={() => handleDeleteProduct(p.id, p.name)}
                                className="p-2 rounded-lg bg-slate-100 hover:bg-rose-600 hover:text-white text-slate-600 transition-colors cursor-pointer"
                                title="Delete Product"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB: CUSTOMER ORDERS & FULFILLMENT */}
        {activeTab === "orders" && (
          <OrdersTab
            orders={orders}
            loading={ordersLoading}
            onRefresh={loadOrders}
            onUpdateStatus={handleUpdateOrderStatus}
            onDeleteOrder={handleDeleteOrder}
            showToast={showToast}
          />
        )}

        {/* TAB 2: GOOGLE & FACEBOOK REVIEWS MANAGEMENT */}
        {activeTab === "reviews" && (
          <div>
            {/* REVIEWS METRICS ROW */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-1">
                  Total Reviews
                </span>
                <span className="text-2xl font-black text-slate-900">{reviews.length}</span>
                <span className="text-[11px] text-blue-600 font-bold block mt-1">Live in Database</span>
              </div>

              <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
                <div className="flex items-center gap-1.5 mb-1">
                  <GoogleIcon className="w-3.5 h-3.5" />
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                    Google Rating
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-2xl font-black text-slate-900">{googleAvgRating}</span>
                  <div className="flex text-amber-400">
                    <Star size={14} className="fill-amber-400" />
                  </div>
                </div>
                <span className="text-[11px] text-slate-500 font-medium block mt-1">
                  {googleReviews.length} Verified Reviews
                </span>
              </div>

              <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
                <div className="flex items-center gap-1.5 mb-1">
                  <FacebookIcon className="w-3.5 h-3.5" />
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                    Facebook Score
                  </span>
                </div>
                <span className="text-2xl font-black text-[#1877F2]">100%</span>
                <span className="text-[11px] text-slate-500 font-medium block mt-1">
                  {fbReviews.length} Recommendations
                </span>
              </div>

              <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-1">
                  Training Hubs
                </span>
                <span className="text-base font-black text-slate-900">4 Active Hubs</span>
                <span className="text-[11px] text-emerald-600 font-bold block mt-1">
                  ECP, Bishan, Clementi, Jurong
                </span>
              </div>
            </div>

            {/* REVIEW FILTER & SEARCH BAR */}
            <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm mb-6 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="relative w-full md:w-96">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  value={reviewSearchQuery}
                  onChange={(e) => setReviewSearchQuery(e.target.value)}
                  placeholder="Search by parent name, location, content..."
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600 outline-none"
                />
              </div>

              {/* Platform Switcher Buttons */}
              <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
                <button
                  onClick={() => setReviewPlatformFilter("all")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                    reviewPlatformFilter === "all"
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  All ({reviews.length})
                </button>

                <button
                  onClick={() => setReviewPlatformFilter("google")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all flex items-center gap-1.5 ${
                    reviewPlatformFilter === "google"
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  <GoogleIcon className="w-3.5 h-3.5" />
                  <span>Google ({googleReviews.length})</span>
                </button>

                <button
                  onClick={() => setReviewPlatformFilter("facebook")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all flex items-center gap-1.5 ${
                    reviewPlatformFilter === "facebook"
                      ? "bg-white text-[#1877F2] shadow-xs"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  <FacebookIcon className="w-3.5 h-3.5" />
                  <span>Facebook ({fbReviews.length})</span>
                </button>
              </div>
            </div>

            {/* REVIEWS TABLE */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-md overflow-hidden">
              {reviewsLoading ? (
                <div className="p-12 text-center text-slate-500 text-xs font-bold">
                  Loading reviews from database...
                </div>
              ) : filteredReviews.length === 0 ? (
                <div className="p-12 text-center text-slate-500 space-y-3">
                  <MessageSquare className="mx-auto text-slate-300 w-12 h-12" />
                  <p className="text-sm font-bold">No reviews match your filter.</p>
                  <button
                    onClick={openCreateReviewModal}
                    className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold cursor-pointer"
                  >
                    Create a new review
                  </button>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider font-extrabold text-[10px]">
                      <tr>
                        <th className="py-4 px-6">Reviewer</th>
                        <th className="py-4 px-4">Platform</th>
                        <th className="py-4 px-4">Rating / Endorsement</th>
                        <th className="py-4 px-4">Training Location</th>
                        <th className="py-4 px-4">Engagement</th>
                        <th className="py-4 px-4">Time</th>
                        <th className="py-4 px-6 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredReviews.map((r) => (
                        <tr key={r.id} className="hover:bg-slate-50/80 transition-colors">
                          
                          {/* Reviewer Name, Avatar, and Badge */}
                          <td className="py-3.5 px-6 max-w-xs">
                            <div className="flex items-start gap-3">
                              <img
                                src={r.avatar}
                                alt={r.name}
                                className="w-10 h-10 rounded-full object-cover border border-slate-200 shrink-0"
                              />
                              <div>
                                <span className="font-black text-slate-900 block text-xs">
                                  {r.name}
                                </span>
                                <span className="text-[10px] text-slate-500 font-medium block">
                                  {r.badge}
                                </span>
                                <p className="text-[11px] text-slate-600 line-clamp-2 mt-1 italic">
                                  &ldquo;{r.text}&rdquo;
                                </p>
                              </div>
                            </div>
                          </td>

                          {/* Platform */}
                          <td className="py-3.5 px-4 font-bold">
                            {r.platform === "google" ? (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 text-slate-800 text-[10px] font-black uppercase">
                                <GoogleIcon className="w-3.5 h-3.5" />
                                <span>Google</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E7F3FF] text-[#1877F2] text-[10px] font-black uppercase">
                                <FacebookIcon className="w-3.5 h-3.5" />
                                <span>Facebook</span>
                              </span>
                            )}
                          </td>

                          {/* Rating / Endorsement */}
                          <td className="py-3.5 px-4">
                            {r.platform === "google" ? (
                              <div className="flex items-center gap-1">
                                <div className="flex text-amber-400">
                                  {Array.from({ length: r.rating || 5 }).map((_, i) => (
                                    <Star key={i} size={12} className="fill-amber-400" />
                                  ))}
                                </div>
                                <span className="text-[11px] font-black text-slate-700 ml-1">
                                  {r.rating || 5}.0
                                </span>
                              </div>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E7F3FF] text-[#1877F2] text-[10px] font-bold">
                                <ThumbsUp className="w-3 h-3 fill-[#1877F2]" />
                                <span>Recommends</span>
                              </span>
                            )}
                          </td>

                          {/* Location */}
                          <td className="py-3.5 px-4">
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-700">
                              <MapPin size={12} className="text-blue-600 shrink-0" />
                              <span className="truncate max-w-[150px]">{r.location}</span>
                            </span>
                          </td>

                          {/* Engagement */}
                          <td className="py-3.5 px-4">
                            {r.platform === "google" ? (
                              <span className="text-[11px] text-slate-500 font-medium">
                                👍 {r.helpfulCount || 0} helpful
                              </span>
                            ) : (
                              <span className="text-[11px] text-slate-700 font-medium">
                                {r.reactions || "👍 12"}
                              </span>
                            )}
                          </td>

                          {/* Time */}
                          <td className="py-3.5 px-4 text-slate-400 text-[10px]">
                            {r.timeAgo}
                          </td>

                          {/* Actions */}
                          <td className="py-3.5 px-6 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => openEditReviewModal(r)}
                                className="p-2 rounded-lg bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-600 transition-colors cursor-pointer"
                                title="Edit Review"
                              >
                                <Edit size={14} />
                              </button>
                              <button
                                onClick={() => handleDeleteReview(r.id, r.name)}
                                className="p-2 rounded-lg bg-slate-100 hover:bg-rose-600 hover:text-white text-slate-600 transition-colors cursor-pointer"
                                title="Delete Review"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: ACADEMY BLOGS & ARTICLES */}
        {activeTab === "blogs" && (
          <div>
            {/* METRICS ROW */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-1">
                  Total Articles
                </span>
                <span className="text-2xl font-black text-slate-900">{blogs.length}</span>
                <span className="text-[11px] text-blue-600 font-bold block mt-1">Skating Academy Blog</span>
              </div>

              <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-1">
                  Published Live
                </span>
                <span className="text-2xl font-black text-emerald-600">
                  {blogs.filter((b) => b.isPublished !== false).length}
                </span>
                <span className="text-[11px] text-slate-500 font-medium block mt-1">Visible on website</span>
              </div>

              <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-1">
                  Content Topics
                </span>
                <span className="text-2xl font-black text-slate-900">
                  {new Set(blogs.map((b) => b.category)).size}
                </span>
                <span className="text-[11px] text-slate-500 font-medium block mt-1">Active categories</span>
              </div>

              <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-1">
                  Cloudinary Image CDN
                </span>
                <span className="text-sm font-black text-blue-600 flex items-center gap-1.5 mt-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>{CLOUDINARY_CONFIG.cloudName}</span>
                </span>
                <span className="text-[11px] text-slate-500 font-medium block mt-0.5">
                  Preset: <strong className="text-slate-700">{CLOUDINARY_CONFIG.uploadPreset}</strong> (Unsigned)
                </span>
              </div>
            </div>

            {/* FILTER & SEARCH BAR */}
            <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm mb-6 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="relative w-full md:w-96">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search articles by title, author, keyword..."
                  value={blogSearchQuery}
                  onChange={(e) => setBlogSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-600"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 w-full md:w-auto justify-start md:justify-end">
                <span className="text-xs font-bold text-slate-500 mr-1 flex items-center gap-1">
                  <SlidersHorizontal size={13} />
                  <span>Topic:</span>
                </span>
                <button
                  onClick={() => setSelectedBlogCategory("All")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    selectedBlogCategory === "All"
                      ? "bg-blue-600 text-white shadow-xs"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  All ({blogs.length})
                </button>
                {BLOG_CATEGORIES.map((cat) => {
                  const count = blogs.filter((b) => b.category === cat).length;
                  return (
                    <button
                      key={cat}
                      onClick={() => setSelectedBlogCategory(cat)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        selectedBlogCategory === cat
                          ? "bg-blue-600 text-white shadow-xs"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {cat} {count > 0 && `(${count})`}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ARTICLES TABLE */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between flex-wrap gap-3">
                <div>
                  <h3 className="font-black text-slate-900 text-sm uppercase tracking-wider">
                    Academy Journal &amp; Articles ({filteredBlogs.length})
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Create and publish guides, training advice, and news. Direct Cloudinary upload enabled.
                  </p>
                </div>
                <button
                  onClick={openCreateBlogModal}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black uppercase tracking-wider flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  <Plus size={14} />
                  <span>Add Article</span>
                </button>
              </div>

              {blogsLoading ? (
                <div className="py-20 text-center">
                  <RefreshCw className="w-8 h-8 text-blue-600 animate-spin mx-auto mb-2" />
                  <p className="text-xs font-bold text-slate-500">Loading articles...</p>
                </div>
              ) : filteredBlogs.length === 0 ? (
                <div className="py-20 text-center px-4">
                  <div className="w-16 h-16 rounded-3xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-3">
                    <Newspaper size={28} />
                  </div>
                  <h4 className="font-black text-slate-800 text-base mb-1">No articles found</h4>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto mb-4">
                    {blogSearchQuery || selectedBlogCategory !== "All"
                      ? "Try adjusting your search query or topic filter."
                      : "Create your first blog post with direct Cloudinary image uploads."}
                  </p>
                  <button
                    onClick={openCreateBlogModal}
                    className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer shadow-sm"
                  >
                    <Plus size={14} />
                    <span>Create Article Now</span>
                  </button>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 border-b border-slate-100 text-slate-400 uppercase tracking-wider text-[10px] font-black">
                      <tr>
                        <th className="py-3 px-6">Article &amp; Cover</th>
                        <th className="py-3 px-4">Category</th>
                        <th className="py-3 px-4">Author &amp; Read Time</th>
                        <th className="py-3 px-4">Date</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-6 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredBlogs.map((b) => (
                        <tr key={b.id} className="hover:bg-slate-50/70 transition-colors">
                          {/* Article details */}
                          <td className="py-4 px-6">
                            <div className="flex items-start gap-3.5">
                              <div className="relative w-16 h-14 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
                                <img
                                  src={b.image || "/b1.avif"}
                                  alt={b.title}
                                  className="w-full h-full object-cover"
                                />
                                {b.image?.includes("cloudinary.com") && (
                                  <div className="absolute bottom-0 inset-x-0 bg-blue-600 text-[8px] font-black text-white text-center py-0.5 tracking-tighter">
                                    CLOUDINARY
                                  </div>
                                )}
                              </div>
                              <div className="min-w-0 max-w-md">
                                <h4 className="font-black text-slate-900 text-xs line-clamp-1 hover:text-blue-600 transition-colors">
                                  {b.title}
                                </h4>
                                <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                                  {b.desc}
                                </p>
                                <span className="text-[10px] font-mono text-slate-400 mt-1 block truncate">
                                  /blogs/{b.slug}
                                </span>
                              </div>
                            </div>
                          </td>

                          {/* Category */}
                          <td className="py-4 px-4 font-bold">
                            <span
                              className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${getCategoryBadgeClass(
                                b.category
                              )}`}
                            >
                              {b.category}
                            </span>
                          </td>

                          {/* Author & Read Time */}
                          <td className="py-4 px-4">
                            <div className="flex flex-col">
                              <span className="font-bold text-slate-800 text-[11px]">{b.author}</span>
                              <span className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                                <Clock size={10} />
                                <span>{b.readTime || "5 min read"}</span>
                              </span>
                            </div>
                          </td>

                          {/* Date */}
                          <td className="py-4 px-4 text-slate-500 font-medium text-[11px]">
                            {b.date || "Recent"}
                          </td>

                          {/* Status */}
                          <td className="py-4 px-4">
                            {b.isPublished !== false ? (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                <span>Published</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold border border-slate-200">
                                <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                                <span>Draft</span>
                              </span>
                            )}
                          </td>

                          {/* Actions */}
                          <td className="py-4 px-6 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Link
                                href={`/blogs/${b.slug}`}
                                target="_blank"
                                className="p-2 rounded-lg bg-slate-100 hover:bg-slate-900 hover:text-white text-slate-600 transition-colors"
                                title="View Public Article"
                              >
                                <Eye size={14} />
                              </Link>
                              <button
                                onClick={() => openEditBlogModal(b)}
                                className="p-2 rounded-lg bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-600 transition-colors cursor-pointer"
                                title="Edit Article"
                              >
                                <Edit size={14} />
                              </button>
                              <button
                                onClick={() => handleDeleteBlog(b.id, b.title)}
                                className="p-2 rounded-lg bg-slate-100 hover:bg-rose-600 hover:text-white text-slate-600 transition-colors cursor-pointer"
                                title="Delete Article"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

      </div>

      {/* ================= MODAL: ADD / EDIT PRODUCT ================= */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[200] bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-hidden">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            
            {/* Header (Always Visible) */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 shrink-0 bg-white">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-blue-600 block">
                  Inventory Editor
                </span>
                <h3 className="text-lg sm:text-xl font-black text-slate-900 truncate max-w-md sm:max-w-lg">
                  {editingProduct ? `Edit "${editingProduct.name}"` : "Add New Skate Product"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors cursor-pointer"
                title="Close editor"
              >
                <X size={20} />
              </button>
            </div>

            {/* Scrollable Form Body */}
            <form onSubmit={handleSaveProduct} className="flex flex-col flex-1 min-h-0 overflow-hidden">
              <div className="overflow-y-auto px-5 sm:px-6 py-5 flex-1 space-y-4 text-xs">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className="font-black text-slate-700 uppercase tracking-wider block mb-1">
                      Product Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Apex Viper Pro Speed Skates"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 outline-none focus:border-blue-600 focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label className="font-black text-slate-700 uppercase tracking-wider block mb-1">
                      Category *
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value as ProductCategory })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 outline-none focus:border-blue-600 focus:bg-white transition-colors"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                  <div>
                    <label className="font-black text-slate-700 uppercase tracking-wider block mb-1">
                      Price (SGD) *
                    </label>
                    <input
                      type="number"
                      required
                      min={0}
                      step="0.01"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 outline-none focus:border-blue-600 focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label className="font-black text-slate-700 uppercase tracking-wider block mb-1">
                      Original Price ($)
                    </label>
                    <input
                      type="number"
                      min={0}
                      step="0.01"
                      value={formData.originalPrice}
                      onChange={(e) => setFormData({ ...formData, originalPrice: e.target.value })}
                      placeholder="Optional"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 outline-none focus:border-blue-600 focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label className="font-black text-slate-700 uppercase tracking-wider block mb-1">
                      Units Stock *
                    </label>
                    <input
                      type="number"
                      required
                      min={0}
                      value={formData.stock}
                      onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 outline-none focus:border-blue-600 focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                {/* Photo Selector */}
                <div>
                  <label className="font-black text-slate-700 uppercase tracking-wider block mb-1">
                    Selected Product Photo ({formData.image})
                  </label>
                  <div className="flex items-center gap-2 overflow-x-auto pb-2 pt-1">
                    {AVAILABLE_IMAGES.slice(0, 16).map((img) => (
                      <button
                        key={img}
                        type="button"
                        onClick={() => setFormData({ ...formData, image: img })}
                        className={`relative w-12 h-12 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                          formData.image === img ? "border-blue-600 scale-105 shadow-md ring-2 ring-blue-500/20" : "border-slate-200 opacity-60 hover:opacity-100"
                        }`}
                      >
                        <img src={img} alt="Product option" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Badge Selection */}
                <div>
                  <label className="font-black text-slate-700 uppercase tracking-wider block mb-1">
                    Marketing Badge
                  </label>
                  <select
                    value={formData.badge}
                    onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 outline-none focus:border-blue-600 focus:bg-white transition-colors"
                  >
                    <option value="None">None</option>
                    <option value="Best Seller">Best Seller</option>
                    <option value="Top Rated">Top Rated</option>
                    <option value="Pro Choice">Pro Choice</option>
                    <option value="New Release">New Release</option>
                    <option value="Coach Pick">Coach Pick</option>
                  </select>
                </div>

                {/* Size Presets Shortcut */}
                <div>
                  <label className="font-black text-slate-700 uppercase tracking-wider block mb-1">
                    Quick Size Presets
                  </label>
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {SIZE_PRESETS.map((preset) => (
                      <button
                        key={preset.name}
                        type="button"
                        onClick={() => setFormData({ ...formData, sizesText: preset.sizes.join(", ") })}
                        className="px-2.5 py-1 rounded-lg bg-white border border-blue-200 text-blue-700 hover:bg-blue-600 hover:text-white transition-all text-[10px] font-bold cursor-pointer"
                      >
                        {preset.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="font-black text-slate-700 uppercase tracking-wider block mb-1">
                    Sizes (Comma separated)
                  </label>
                  <input
                    type="text"
                    value={formData.sizesText}
                    onChange={(e) => setFormData({ ...formData, sizesText: e.target.value })}
                    placeholder="e.g. EU 28-31, EU 32-35, EU 36-39"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 outline-none focus:border-blue-600 focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label className="font-black text-slate-700 uppercase tracking-wider block mb-1">
                    Description
                  </label>
                  <textarea
                    rows={2}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Detailed product writeup for skaters..."
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-900 outline-none resize-none focus:border-blue-600 focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label className="font-black text-slate-700 uppercase tracking-wider block mb-1">
                    Bullet Points Features (One per line)
                  </label>
                  <textarea
                    rows={2}
                    value={formData.featuresText}
                    onChange={(e) => setFormData({ ...formData, featuresText: e.target.value })}
                    placeholder="Expandable 4-size push-button system&#10;ABEC-7 chrome bearings"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono text-slate-900 outline-none resize-none text-[11px] focus:border-blue-600 focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label className="font-black text-slate-700 uppercase tracking-wider block mb-1">
                    Technical Specs (Key: Value per line)
                  </label>
                  <textarea
                    rows={2}
                    value={formData.specsText}
                    onChange={(e) => setFormData({ ...formData, specsText: e.target.value })}
                    placeholder="Frame: CNC Extruded Aluminum&#10;Wheels: 76mm 82A"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono text-slate-900 outline-none resize-none text-[11px] focus:border-blue-600 focus:bg-white transition-colors"
                  />
                </div>

              </div>

              {/* Fixed Footer with Actions (Always in view) */}
              <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-end gap-3 shrink-0 bg-slate-50/90 backdrop-blur-sm">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black uppercase tracking-wider shadow-md shadow-blue-500/25 active:scale-95 transition-all cursor-pointer"
                >
                  {editingProduct ? "Save Changes" : "Create Product"}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* ================= MODAL: ADD / EDIT CUSTOMER REVIEW ================= */}
      {isReviewModalOpen && (
        <div className="fixed inset-0 z-[200] bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-hidden">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            
            {/* Header (Fixed) */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 shrink-0 bg-white">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-blue-600 block">
                  Reviews &amp; Testimonials
                </span>
                <h3 className="text-lg sm:text-xl font-black text-slate-900 truncate max-w-xs sm:max-w-md">
                  {editingReview ? `Edit Review from "${editingReview.name}"` : "Add Customer Review"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsReviewModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors cursor-pointer"
                title="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            {/* Scrollable Form Body */}
            <form onSubmit={handleSaveReview} className="flex flex-col flex-1 min-h-0 overflow-hidden">
              <div className="overflow-y-auto px-5 sm:px-6 py-5 flex-1 space-y-4 text-xs">
              
              {/* Platform Choice: Google vs Facebook */}
              <div>
                <label className="font-black text-slate-700 uppercase tracking-wider block mb-1.5">
                  Review Platform *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setReviewFormData({ ...reviewFormData, platform: "google" })}
                    className={`py-3 px-4 rounded-xl border flex items-center justify-center gap-2 font-black uppercase text-xs cursor-pointer transition-all ${
                      reviewFormData.platform === "google"
                        ? "border-blue-600 bg-blue-50 text-blue-700 ring-2 ring-blue-600/20"
                        : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    <GoogleIcon className="w-4 h-4" />
                    <span>Google Review</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setReviewFormData({ ...reviewFormData, platform: "facebook" })}
                    className={`py-3 px-4 rounded-xl border flex items-center justify-center gap-2 font-black uppercase text-xs cursor-pointer transition-all ${
                      reviewFormData.platform === "facebook"
                        ? "border-[#1877F2] bg-[#E7F3FF] text-[#1877F2] ring-2 ring-[#1877F2]/20"
                        : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    <FacebookIcon className="w-4 h-4" />
                    <span>Facebook Review</span>
                  </button>
                </div>
              </div>

              {/* Reviewer Name & Badge */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-black text-slate-700 uppercase tracking-wider block mb-1">
                    Reviewer / Parent Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={reviewFormData.name}
                    onChange={(e) => setReviewFormData({ ...reviewFormData, name: e.target.value })}
                    placeholder="e.g. Rachel Tan"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="font-black text-slate-700 uppercase tracking-wider block mb-1">
                    Badge / Credential
                  </label>
                  <input
                    type="text"
                    value={reviewFormData.badge}
                    onChange={(e) => setReviewFormData({ ...reviewFormData, badge: e.target.value })}
                    placeholder="e.g. Local Guide · 18 reviews"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 outline-none"
                  />
                </div>
              </div>

              {/* Quick Badge Suggestions */}
              <div className="flex flex-wrap gap-1.5">
                {PRESET_BADGES.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setReviewFormData({ ...reviewFormData, badge: b })}
                    className="px-2 py-0.5 rounded-md bg-slate-100 hover:bg-blue-100 text-slate-600 hover:text-blue-700 text-[10px] font-bold cursor-pointer transition-colors"
                  >
                    {b}
                  </button>
                ))}
              </div>

              {/* Avatar Quick Selection */}
              <div>
                <label className="font-black text-slate-700 uppercase tracking-wider block mb-1">
                  Avatar Photo
                </label>
                <div className="flex items-center gap-2 mb-2">
                  {PRESET_AVATARS.map((avatar) => (
                    <button
                      key={avatar.name}
                      type="button"
                      onClick={() => setReviewFormData({ ...reviewFormData, avatar: avatar.url })}
                      className={`relative w-9 h-9 rounded-full overflow-hidden border-2 transition-all cursor-pointer ${
                        reviewFormData.avatar === avatar.url
                          ? "border-blue-600 ring-2 ring-blue-600/30 scale-105"
                          : "border-slate-200 opacity-60 hover:opacity-100"
                      }`}
                      title={avatar.name}
                    >
                      <img src={avatar.url} alt={avatar.name} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
                <input
                  type="url"
                  value={reviewFormData.avatar}
                  onChange={(e) => setReviewFormData({ ...reviewFormData, avatar: e.target.value })}
                  placeholder="Or paste custom image URL"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono text-[11px] text-slate-700 outline-none"
                />
              </div>

              {/* Training Location */}
              <div>
                <label className="font-black text-slate-700 uppercase tracking-wider block mb-1">
                  Singapore Training Hub / Location *
                </label>
                <input
                  type="text"
                  required
                  value={reviewFormData.location}
                  onChange={(e) => setReviewFormData({ ...reviewFormData, location: e.target.value })}
                  placeholder="e.g. East Coast Park Hub"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 outline-none mb-1.5"
                />
                <div className="flex flex-wrap gap-1.5">
                  {PRESET_LOCATIONS.map((loc) => (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => setReviewFormData({ ...reviewFormData, location: loc })}
                      className="px-2 py-0.5 rounded-md bg-slate-100 hover:bg-blue-100 text-slate-600 hover:text-blue-700 text-[10px] font-bold cursor-pointer transition-colors"
                    >
                      {loc}
                    </button>
                  ))}
                </div>
              </div>

              {/* Rating and Relative Time */}
              <div className="grid grid-cols-2 gap-4">
                {reviewFormData.platform === "google" ? (
                  <div>
                    <label className="font-black text-slate-700 uppercase tracking-wider block mb-1">
                      Star Rating (1 to 5)
                    </label>
                    <select
                      value={reviewFormData.rating}
                      onChange={(e) => setReviewFormData({ ...reviewFormData, rating: Number(e.target.value) })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 outline-none"
                    >
                      <option value={5}>⭐⭐⭐⭐⭐ (5 Stars)</option>
                      <option value={4}>⭐⭐⭐⭐ (4 Stars)</option>
                      <option value={3}>⭐⭐⭐ (3 Stars)</option>
                      <option value={2}>⭐⭐ (2 Stars)</option>
                      <option value={1}>⭐ (1 Star)</option>
                    </select>
                  </div>
                ) : (
                  <div>
                    <label className="font-black text-slate-700 uppercase tracking-wider block mb-1">
                      Facebook Status
                    </label>
                    <div className="px-3.5 py-2.5 bg-[#E7F3FF] border border-[#1877F2]/20 rounded-xl text-[#1877F2] font-black flex items-center gap-1.5 text-xs">
                      <ThumbsUp size={14} className="fill-[#1877F2]" />
                      <span>Recommends DreamSkates</span>
                    </div>
                  </div>
                )}

                <div>
                  <label className="font-black text-slate-700 uppercase tracking-wider block mb-1">
                    Display Time
                  </label>
                  <input
                    type="text"
                    value={reviewFormData.timeAgo}
                    onChange={(e) => setReviewFormData({ ...reviewFormData, timeAgo: e.target.value })}
                    placeholder="e.g. 2 weeks ago"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 outline-none"
                  />
                </div>
              </div>

              {/* Engagement metrics */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="font-black text-slate-700 uppercase tracking-wider block mb-1">
                    {reviewFormData.platform === "google" ? "Helpful Votes Count" : "Facebook Reactions Text"}
                  </label>
                  {reviewFormData.platform === "google" ? (
                    <input
                      type="number"
                      min={0}
                      value={reviewFormData.helpfulCount}
                      onChange={(e) => setReviewFormData({ ...reviewFormData, helpfulCount: Number(e.target.value) })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 outline-none"
                    />
                  ) : (
                    <input
                      type="text"
                      value={reviewFormData.reactions}
                      onChange={(e) => setReviewFormData({ ...reviewFormData, reactions: e.target.value })}
                      placeholder="e.g. 👍 ❤️ 24"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 outline-none"
                    />
                  )}
                </div>

                <div className="flex flex-col justify-end">
                  <label className="flex items-center gap-2 cursor-pointer pb-2.5">
                    <input
                      type="checkbox"
                      checked={reviewFormData.isFeatured}
                      onChange={(e) => setReviewFormData({ ...reviewFormData, isFeatured: e.target.checked })}
                      className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
                    />
                    <span className="font-bold text-slate-700 text-xs">Featured on Homepage</span>
                  </label>
                </div>
              </div>

              {/* Review Text */}
              <div>
                <label className="font-black text-slate-700 uppercase tracking-wider block mb-1">
                  Customer Review Comment *
                </label>
                <textarea
                  rows={4}
                  required
                  value={reviewFormData.text}
                  onChange={(e) => setReviewFormData({ ...reviewFormData, text: e.target.value })}
                  placeholder="Paste the genuine parent / learner testimonial here..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-900 outline-none resize-none leading-relaxed focus:border-blue-600 focus:bg-white transition-colors"
                />
              </div>

              </div>

              {/* Fixed Footer with Actions */}
              <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-end gap-3 shrink-0 bg-slate-50/90 backdrop-blur-sm">
                <button
                  type="button"
                  onClick={() => setIsReviewModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black uppercase tracking-wider shadow-md shadow-blue-500/25 active:scale-95 transition-all cursor-pointer"
                >
                  {editingReview ? "Save Review" : "Publish Review"}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* ================= MODAL: ADD / EDIT BLOG POST ================= */}
      {isBlogModalOpen && (
        <div className="fixed inset-0 z-[200] bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-hidden">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            
            {/* Header (Fixed) */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 shrink-0 bg-white">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-blue-600 block">
                  Academy Journal Manager
                </span>
                <h3 className="text-lg sm:text-xl font-black text-slate-900 truncate max-w-sm sm:max-w-lg">
                  {editingBlog ? `Edit "${editingBlog.title}"` : "Publish New Article"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsBlogModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors cursor-pointer"
                title="Close editor"
              >
                <X size={20} />
              </button>
            </div>

            {/* Scrollable Form Body */}
            <form onSubmit={handleSaveBlog} className="flex flex-col flex-1 min-h-0 overflow-hidden">
              <div className="overflow-y-auto px-5 sm:px-6 py-5 flex-1 space-y-5 text-xs">
              {/* Cloudinary Image Uploader Component */}
              <CloudinaryUploader
                value={blogFormData.image}
                onChange={(url) => setBlogFormData({ ...blogFormData, image: url })}
                label="Article Cover Image (Cloudinary Direct Upload)"
              />

              {/* Title & Slug */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-black text-slate-700 uppercase tracking-wider block mb-1">
                    Article Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={blogFormData.title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    placeholder="e.g. Master the Parallel Turn in 5 Steps"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="font-black text-slate-700 uppercase tracking-wider block mb-1">
                    URL Slug *
                  </label>
                  <input
                    type="text"
                    required
                    value={blogFormData.slug}
                    onChange={(e) => setBlogFormData({ ...blogFormData, slug: e.target.value })}
                    placeholder="master-parallel-turn-5-steps"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono text-slate-800 outline-none focus:border-blue-600"
                  />
                  <span className="text-[10px] text-slate-400 mt-1 block">
                    Page will be available at /blogs/{blogFormData.slug || "slug"}
                  </span>
                </div>
              </div>

              {/* Category, Author, Date, Read Time */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="font-black text-slate-700 uppercase tracking-wider block mb-1">
                    Category *
                  </label>
                  <select
                    value={blogFormData.category}
                    onChange={(e) =>
                      setBlogFormData({ ...blogFormData, category: e.target.value as BlogCategory })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 outline-none"
                  >
                    {BLOG_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-black text-slate-700 uppercase tracking-wider block mb-1">
                    Author
                  </label>
                  <input
                    type="text"
                    value={blogFormData.author}
                    onChange={(e) => setBlogFormData({ ...blogFormData, author: e.target.value })}
                    placeholder="Coach Viv & Leo"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 outline-none"
                  />
                </div>

                <div>
                  <label className="font-black text-slate-700 uppercase tracking-wider block mb-1">
                    Read Time
                  </label>
                  <input
                    type="text"
                    value={blogFormData.readTime}
                    onChange={(e) => setBlogFormData({ ...blogFormData, readTime: e.target.value })}
                    placeholder="5 min read"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 outline-none"
                  />
                </div>

                <div>
                  <label className="font-black text-slate-700 uppercase tracking-wider block mb-1">
                    Published Date
                  </label>
                  <input
                    type="text"
                    value={blogFormData.date}
                    onChange={(e) => setBlogFormData({ ...blogFormData, date: e.target.value })}
                    placeholder="Oct 24, 2024"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 outline-none"
                  />
                </div>
              </div>

              {/* Excerpt / Summary */}
              <div>
                <label className="font-black text-slate-700 uppercase tracking-wider block mb-1">
                  Short Excerpt / Meta Summary *
                </label>
                <textarea
                  rows={2}
                  required
                  value={blogFormData.desc}
                  onChange={(e) => setBlogFormData({ ...blogFormData, desc: e.target.value })}
                  placeholder="A quick 1-2 sentence preview for cards and social media shares..."
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-900 outline-none resize-none leading-relaxed"
                />
              </div>

              {/* Article Content */}
              <div>
                <label className="font-black text-slate-700 uppercase tracking-wider block mb-1">
                  Full Article Body *
                </label>
                <textarea
                  rows={8}
                  required
                  value={blogFormData.content}
                  onChange={(e) => setBlogFormData({ ...blogFormData, content: e.target.value })}
                  placeholder="Write the full lesson guide, tips, or announcement here..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-900 outline-none resize-y leading-relaxed font-sans"
                />
                <span className="text-[10px] text-slate-400 mt-1 block">
                  Supports multiple paragraphs. Line breaks are rendered naturally.
                </span>
              </div>

              {/* Publish Toggle */}
              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="blog-is-published"
                  checked={blogFormData.isPublished}
                  onChange={(e) =>
                    setBlogFormData({ ...blogFormData, isPublished: e.target.checked })
                  }
                  className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
                />
                <label
                  htmlFor="blog-is-published"
                  className="font-bold text-slate-700 text-xs cursor-pointer select-none"
                >
                  Publish immediately (Visible to website visitors)
                </label>
              </div>

              </div>

              {/* Fixed Footer with Actions */}
              <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-end gap-3 shrink-0 bg-slate-50/90 backdrop-blur-sm">
                <button
                  type="button"
                  onClick={() => setIsBlogModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={blogSaving}
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black uppercase tracking-wider shadow-md shadow-blue-500/25 active:scale-95 transition-all cursor-pointer disabled:opacity-50 flex items-center gap-2"
                >
                  {blogSaving && <RefreshCw size={14} className="animate-spin" />}
                  <span>{editingBlog ? "Save Article" : "Publish Article"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
