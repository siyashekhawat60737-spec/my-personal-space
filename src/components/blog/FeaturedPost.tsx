"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface FeaturedPostCategory {
  name: string;
  slug: string;
  color: string | null;
}

interface FeaturedPostProps {
  title: string;
  slug: string;
  excerpt: string | null;
  coverImage: string | null;
  categories: FeaturedPostCategory[];
  authorName: string;
  publishedAt: string | null;
  readTime: number;
}

function formatDate(dateStr: string | null): string {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function FeaturedPost({
  title,
  slug,
  excerpt,
  coverImage,
  categories,
  authorName,
  publishedAt,
  readTime,
}: FeaturedPostProps) {
  return (
    <Link href={`/articles/${slug}`}>
      <motion.article
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="group relative overflow-hidden rounded-3xl border border-white/5 bg-bg-secondary transition-all duration-500 hover:shadow-[0_0_30px_rgba(212,232,74,0.08)]"
      >
        {/* Gradient glow border on hover */}
        <div
          className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            boxShadow:
              "0 0 20px rgba(212,232,74,0.12), 0 0 40px rgba(74,232,138,0.08), 0 0 60px rgba(74,184,232,0.05)",
          }}
        />

        <div className="grid gap-0 md:grid-cols-2">
          {/* Text side */}
          <div className="flex flex-col justify-center p-8 md:p-12 lg:p-16">
            {/* Eyebrow */}
            <div className="mb-4 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-accent-yellow" />
              <span className="font-mono text-xs tracking-[0.2em] text-accent-yellow">
                FEATURED
              </span>
            </div>

            {/* Title */}
            <h2 className="mb-4 font-display text-3xl font-bold leading-tight text-text-primary transition-colors duration-300 group-hover:text-accent-yellow md:text-4xl">
              {title}
            </h2>

            {/* Excerpt */}
            {excerpt && (
              <p className="mb-6 text-base leading-relaxed text-text-muted">
                {excerpt}
              </p>
            )}

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Category pill */}
              {categories.length > 0 && (
                <span
                  className="rounded-full px-3 py-1 font-mono text-xs"
                  style={{
                    backgroundColor: `${categories[0].color || "#D4E84A"}15`,
                    color: categories[0].color || "#D4E84A",
                  }}
                >
                  {categories[0].name}
                </span>
              )}
              <span className="font-mono text-xs text-text-muted">
                {formatDate(publishedAt)}
              </span>
              <span className="font-mono text-xs text-text-muted">
                &middot; {readTime} min read
              </span>
            </div>

            {/* Author */}
            <div className="mt-6 flex items-center gap-3 border-t border-white/5 pt-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-yellow/10 text-sm font-bold text-accent-yellow">
                {authorName.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="text-sm font-medium text-text-primary">
                  {authorName}
                </p>
                <p className="font-mono text-xs text-text-muted">Author</p>
              </div>
            </div>
          </div>

          {/* Image side */}
          <div className="relative min-h-[280px] overflow-hidden md:min-h-full">
            {coverImage ? (
              <div
                className="h-full w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url(${coverImage})` }}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-bg-primary">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="64"
                  height="64"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-accent-yellow/20"
                >
                  <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
                </svg>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-bg-secondary via-transparent to-transparent md:bg-gradient-to-r md:from-bg-secondary md:via-bg-secondary/50 md:to-transparent" />
          </div>
        </div>
      </motion.article>
    </Link>
  );
}
