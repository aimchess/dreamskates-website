import { NextResponse } from "next/server";
import { getBlogs, createBlog } from "@/lib/blogs-store";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const blogs = await getBlogs();
    return NextResponse.json(blogs);
  } catch (error) {
    console.error("GET /api/blogs error:", error);
    return NextResponse.json({ error: "Failed to fetch blogs" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (!body.title || !body.content) {
      return NextResponse.json(
        { error: "Title and content are required fields." },
        { status: 400 }
      );
    }

    const newBlog = await createBlog({
      title: body.title,
      slug: body.slug,
      category: body.category || "Development",
      desc: body.desc,
      content: body.content,
      image: body.image || "/b1.avif",
      author: body.author || "DreamSkates Team",
      readTime: body.readTime || "5 min read",
      date: body.date,
      isPublished: body.isPublished !== undefined ? body.isPublished : true,
    });

    return NextResponse.json(newBlog, { status: 201 });
  } catch (error) {
    console.error("POST /api/blogs error:", error);
    return NextResponse.json({ error: "Failed to create blog post" }, { status: 500 });
  }
}
