import React from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, User, Clock, Share2, ShieldCheck, Zap, ChevronRight } from "lucide-react";
import { getBlogBySlug, getBlogs } from "@/lib/blogs-store";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  const blogs = await getBlogs();
  return blogs.map((p) => ({
    slug: p.slug,
  }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="bg-white min-h-screen font-sans pb-20 pt-32">
      <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/blogs" className="group flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors">
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="text-xs font-black uppercase tracking-widest text-slate-900">Back to Blogs</span>
          </Link>
          <div className="hidden md:flex items-center gap-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Reading:</span>
            <span className="text-[10px] font-black text-slate-900 uppercase italic truncate max-w-[200px]">{post.title}</span>
          </div>
          <Link href="/contact" className="text-xs font-extrabold uppercase tracking-wider text-blue-600 hover:underline">
            Book Trial
          </Link>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 text-center space-y-5">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-600 shadow-xs">
          <Zap size={14} className="fill-current" />
          <span className="text-[10px] font-black uppercase tracking-[0.2em]">{post.category}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 uppercase italic tracking-tight leading-[1.05]">
          {post.title}
        </h1>
        <div className="flex justify-center items-center gap-6 text-[11px] font-bold uppercase tracking-widest text-slate-400 pt-2">
          <div className="flex items-center gap-2"><User size={14} className="text-blue-600" /> {post.author}</div>
          <div className="flex items-center gap-2"><Calendar size={14} className="text-blue-600" /> {post.date}</div>
          <div className="flex items-center gap-2"><Clock size={14} className="text-blue-600" /> {post.readTime}</div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 mt-10">
        <div className="relative aspect-[21/9] rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl bg-slate-100 border border-slate-100">
          <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-14">
        <article className="prose prose-slate prose-lg max-w-none">
          <div className="text-base sm:text-lg leading-relaxed text-slate-700 font-normal whitespace-pre-line space-y-4">
            {post.content}
          </div>
        </article>

        <div className="mt-16 p-8 sm:p-10 rounded-[2.5rem] bg-gradient-to-br from-slate-950 via-[#0c1527] to-slate-950 text-white shadow-2xl border border-blue-500/30">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-cyan-300 block mb-1">
                DreamSkates Academy Singapore
              </span>
              <h4 className="text-2xl font-black uppercase italic">Ready to Roll?</h4>
              <p className="text-xs sm:text-sm text-slate-300">
                Join Coach Viv &amp; Coach Leo at Jurong Lake Gardens, East Coast Park or Bishan.
              </p>
            </div>
            <Link href="/bookdemo">
              <button className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3.5 rounded-full font-black uppercase text-xs flex items-center gap-2 shadow-lg transition-all cursor-pointer">
                <span>Book Trial Session</span>
                <ChevronRight size={16} />
              </button>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}