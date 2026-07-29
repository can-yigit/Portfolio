import type { Metadata } from "next";
import { getBlogPosts, getCategories } from "@/lib/api";
import BlogClient from "./BlogClient";
import "@/styles/blog/blog-list.scss";

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: "Blog",
  description: "Thoughts, insights and tutorials by Can Yigit about web development, design and technology.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Blog | Can Yigit",
    description: "Thoughts, insights and tutorials by Can Yigit about web development, design and technology.",
    url: "/blog",
    type: "website",
  },
};

export default async function BlogPage() {
  const [allPosts, categories] = await Promise.all([
    getBlogPosts(),
    getCategories()
  ]);

  return (
    <main className="blog-page">
      <div className="blog-container">
        <div className="blog-header">
          <h1 className="blog-header__title">Blog</h1>
          <p className="blog-header__description">
            Thoughts, insights and tutorials about web development, design and technology.
          </p>
        </div>
        <BlogClient posts={allPosts} categories={categories} />
      </div>
    </main>
  );
}
