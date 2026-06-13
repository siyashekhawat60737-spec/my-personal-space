"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface PostCardCategory {
  name: string;
  slug: string;
  color: string | null;
}

interface PostCardAuthor {
  username: string;
  avatar_url: string | null;
}

interface PostCardProps {
  title: string;
  slug: string;
  excerpt: string | null;
  coverImage: string | null;
  categories: PostCardCategory[];
  author: PostCardAuthor;
  publishedAt: string | null;
  readTime: number;
  viewCount: number;
}

/**
 * Formats a date string into a human-readable format.
 */
function formatDate(dateStr: string | null): string {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function PostCard({
  title,
  slug,
  excerpt,
  coverImage,
  categories,
  author,
  publishedAt,
  readTime,
  viewCount,
}: PostCardProps) {
  return (
    <Link href={`/articles/${slug}`}>
      <motion.article
        whileHover={{ y: -4 }}
        className="group relative overflow-hidden rounded-xl border border-white/5 bg-bg-secondary transition-all duration-500 hover:border-white/10 hover:shadow-[0_8px_30px_rgba(0,0,0,0.3)]"
      >
        {/* Glow overlay on hover */}
        <div className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            boxShadow: "0 0 15px rgba(212,232,74,0.08), 0 0 30px rgba(74,232,138,0.05), inset 0 0 30px rgba(74,184,232,0.03)",
          }}
        />

        {/* Cover Image */}
        {coverImage ? (
          <div className="relative h-48 overflow-hidden md:h-56">
            <div
              className="h-full w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url(${coverImage})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg-secondary via-transparent to-transparent" />
          </div>
        ) : (
          <div className="flex h-48 items-center justify-center bg-bg-primary md:h-56">
            <div className="text-4xl opacity-20">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-accent-yellow">
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
              </svg>
            </div>
          </div>
        )}

        {/* Content */}
        <div className="relative z-10 p-5">
          {/* Category Pills */}
          {categories.length > 0 && (
            <div className="mb-3 flex flex-wrap gap-2">
              {categories.map((cat) => (
                <span
                  key={cat.slug}
                  className="inline-block rounded-full px-2.5 py-0.5 font-mono text-[11px] tracking-wider"
                  style={{
                    backgroundColor: `${cat.color || "#D4E84A"}15`,
                    color: cat.color || "#D4E84A",
                  }}
                >
                  {cat.name}
                </span>
              ))}
            </div>
          )}

          {/* Title */}
          <h3 className="mb-2 font-display text-lg font-semibold leading-tight text-text-primary transition-colors duration-300 group-hover:text-accent-yellow">
            {title}
          </h3>

          {/* Excerpt */}
          {excerpt && (
            <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-text-muted">
              {excerpt}
            </p>
          )}

          {/* Meta Row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              {/* Author avatar */}
              <div
                className="h-7 w-7 rounded-full bg-bg-primary ring-1 ring-white/10"
                style={
                  author.avatar_url
                    ? { backgroundImage: `url(${author.avatar_url})`, backgroundSize: "cover" }
                    : {}
                }
              >
                {!author.avatar_url && (
                  <div className="flex h-full w-full items-center justify-center">
                    <span className="text-[10px] font-bold text-text-muted">
                      {author.username.charAt(0).toUpperCase()}
                    </span>
                  </div>
                )}
              </div>
              <div>
                <p className="text-xs font-medium text-text-primary">
                  {author.username}
                </p>
                <p className="font-mono text-[11px] text-text-muted">
                  {formatDate(publishedAt)} · {readTime} min read
                </p>
              </div>
            </div>

            {/* View count */}
            <div className="flex items-center gap-1 text-xs text-text-muted">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              <span className="font-mono text-[11px]">{viewCount}</span>
            </div>
          </div>
        </div>
      </motion.article>
    </Link>
  );
}
