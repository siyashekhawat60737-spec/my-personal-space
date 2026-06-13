"use client";

import { motion } from "framer-motion";
import PostCard from "@/components/blog/PostCard";

interface Category {
  id: string;
  name: string;
  slug: string;
  color: string | null;
}

interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  cover_image: string | null;
  published_at: string | null;
  read_time: number;
  view_count: number;
  author: { username: string; avatar_url: string | null };
  categories: { name: string; slug: string; color: string | null }[];
}

interface CategoryClientProps {
  category: Category;
  posts: Post[];
}

export default function CategoryClient({ category, posts }: CategoryClientProps) {
  const color = category.color || "#D4E84A";

  return (
    <div className="min-h-screen bg-bg-primary pt-28">
      {/* Category hero */}
      <section className="relative overflow-hidden border-b border-white/5">
        <div
          className="pointer-events-none absolute inset-0 opacity-5"
          style={{
            background: `radial-gradient(ellipse at 50% 0%, ${color} 0%, transparent 70%)`,
          }}
        />
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span
              className="inline-block rounded-full px-4 py-1.5 font-mono text-xs tracking-[0.2em]"
              style={{
                backgroundColor: `${color}15`,
                color: color,
              }}
            >
              CATEGORY
            </span>
            <h1
              className="mt-4 font-display text-5xl font-bold md:text-6xl"
              style={{ color: color }}
            >
              {category.name}
            </h1>
            <p className="mt-3 text-text-muted">
              {posts.length} article{posts.length !== 1 ? "s" : ""} in this
              category
            </p>
          </motion.div>
        </div>
      </section>

      {/* Posts */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        {posts.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
              >
                <PostCard
                  title={post.title}
                  slug={post.slug}
                  excerpt={post.excerpt}
                  coverImage={post.cover_image}
                  categories={post.categories}
                  author={post.author}
                  publishedAt={post.published_at}
                  readTime={post.read_time}
                  viewCount={post.view_count}
                />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <p className="text-text-muted">No articles in this category yet.</p>
          </div>
        )}
      </section>
    </div>
  );
}
