import fs from "fs";
import path from "path";
import { BlogPost } from "@/lib/types/blog";

const DATA_DIR = path.join(process.cwd(), "data");
const BLOGS_FILE = path.join(DATA_DIR, "blogs.json");
const INITIAL_BLOGS_FILE = path.join(DATA_DIR, "initial-blogs.json");

function ensureLocalFileExists(): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }

    if (!fs.existsSync(BLOGS_FILE)) {
      if (fs.existsSync(INITIAL_BLOGS_FILE)) {
        const initialData = fs.readFileSync(INITIAL_BLOGS_FILE, "utf-8");
        fs.writeFileSync(BLOGS_FILE, initialData, "utf-8");
      } else {
        fs.writeFileSync(BLOGS_FILE, JSON.stringify([], null, 2), "utf-8");
      }
    }
  } catch (err) {
    console.error("Error ensuring local blogs file exists:", err);
  }
}

export async function getBlogs(): Promise<BlogPost[]> {
  try {
    ensureLocalFileExists();
    if (fs.existsSync(BLOGS_FILE)) {
      const data = fs.readFileSync(BLOGS_FILE, "utf-8");
      return JSON.parse(data);
    }
    return [];
  } catch (error) {
    console.error("getBlogs error:", error);
    return [];
  }
}

export async function getBlogBySlug(slug: string): Promise<BlogPost | null> {
  const blogs = await getBlogs();
  return blogs.find((b) => b.slug === slug) || null;
}

export async function getBlogById(id: string): Promise<BlogPost | null> {
  const blogs = await getBlogs();
  return blogs.find((b) => b.id === id) || null;
}

function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function createBlog(data: Partial<BlogPost>): Promise<BlogPost> {
  ensureLocalFileExists();
  const blogs = await getBlogs();
  
  const id = `blog_${Date.now()}`;
  let slug = data.slug?.trim() || generateSlug(data.title || "untitled-blog");
  
  // Ensure unique slug
  let uniqueSlug = slug;
  let counter = 1;
  while (blogs.some((b) => b.slug === uniqueSlug)) {
    uniqueSlug = `${slug}-${counter}`;
    counter++;
  }

  const now = new Date();
  const formattedDate = now.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const newBlog: BlogPost = {
    id,
    slug: uniqueSlug,
    title: data.title || "Untitled Blog Post",
    category: data.category || "Development",
    desc: data.desc || (data.content ? data.content.slice(0, 160) + "..." : ""),
    content: data.content || "",
    date: data.date || formattedDate,
    author: data.author || "DreamSkates Team",
    readTime: data.readTime || "5 min read",
    image: data.image || "/b1.avif",
    isPublished: data.isPublished !== undefined ? data.isPublished : true,
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
  };

  blogs.unshift(newBlog);
  fs.writeFileSync(BLOGS_FILE, JSON.stringify(blogs, null, 2), "utf-8");
  return newBlog;
}

export async function updateBlog(id: string, updates: Partial<BlogPost>): Promise<BlogPost | null> {
  ensureLocalFileExists();
  const blogs = await getBlogs();
  const index = blogs.findIndex((b) => b.id === id);

  if (index === -1) {
    return null;
  }

  const existing = blogs[index];
  let slug = updates.slug?.trim() || existing.slug;
  
  // If slug changed, ensure uniqueness
  if (slug !== existing.slug) {
    let uniqueSlug = slug;
    let counter = 1;
    while (blogs.some((b) => b.id !== id && b.slug === uniqueSlug)) {
      uniqueSlug = `${slug}-${counter}`;
      counter++;
    }
    slug = uniqueSlug;
  }

  const updatedBlog: BlogPost = {
    ...existing,
    ...updates,
    slug,
    updatedAt: new Date().toISOString(),
  };

  blogs[index] = updatedBlog;
  fs.writeFileSync(BLOGS_FILE, JSON.stringify(blogs, null, 2), "utf-8");
  return updatedBlog;
}

export async function deleteBlog(id: string): Promise<boolean> {
  ensureLocalFileExists();
  const blogs = await getBlogs();
  const filtered = blogs.filter((b) => b.id !== id);

  if (filtered.length === blogs.length) {
    return false;
  }

  fs.writeFileSync(BLOGS_FILE, JSON.stringify(filtered, null, 2), "utf-8");
  return true;
}
