"use client";

import { useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import PostCard from "@/components/blog/PostCard";
import CategoriesBar from "@/components/blog/CategoriesBar";
import SearchBar from "@/components/blog/SearchBar";
import Pagination from "@/components/blog/Pagination";

interface PostCategory {
  name: string;
  slug: string;
  color: string | null;
}

interface PostAuthor {
  username: string;
  avatar_url: string | null;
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
  categories: PostCategory[];
  author: PostAuthor;
}

interface Category {
  id: string;
  name: string;
  slug: string;
  color: string | null;
}

interface ArticlesPageClientProps {
  posts: Post[];
  categories: Category[];
  currentPage: number;
  totalPages: number;
  totalCount: number;
  activeCategory: string | null;
}

export default function ArticlesPageClient({
  posts,
  categories,
  currentPage,
  totalPages,
  totalCount,
  activeCategory,
}: ArticlesPageClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Map categories to the shape CategoriesBar expects
  const barCategories = categories.map((cat) => ({
    name: cat.name,
    slug: cat.slug,
    count: 0, // count would need a separate query
    color: cat.color,
  }));

  const updateParams = useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString());
      Object.entries(updates).forEach(([key, value]) => {
        if (value === null || value === "") {
          params.delete(key);
        } else {
          params.set(key, value);
        }
      });
      router.push(`/articles?${params.toString()}`);
    },
    [router, searchParams]
  );

  const handleCategorySelect = useCallback(
    (slug: string | null) => {
      updateParams({ category: slug, page: null });
    },
    [updateParams]
  );

  const handlePageChange = useCallback(
    (page: number) => {
      updateParams({ page: page > 1 ? String(page) : null });
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [updateParams]
  );

  const handleSearch = useCallback(
    (query: string) => {
      updateParams({ q: query || null, page: null });
    },
    [updateParams]
  );

  return (
    <div className="min-h-screen bg-bg-primary pt-28">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <h1 className="font-display text-4xl font-bold text-text-primary md:text-5xl">
            <span className="text-gradient">Articles</span>
          </h1>
          <p className="mt-3 text-text-muted">
            {totalCount > 0
              ? `Showing ${posts.length} of ${totalCount} articles`
              : "No articles found"}
          </p>
        </motion.div>

        {/* Search + Categories */}
        <div className="mb-8 space-y-4">
          <SearchBar onSearch={handleSearch} />

          <CategoriesBar
            categories={barCategories}
            activeSlug={activeCategory ?? undefined}
            onSelect={handleCategorySelect}
          />
        </div>

        {/* Posts Grid */}
        {posts.length > 0 ? (
          <motion.div
            layout
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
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
                  categories={post.categories ?? []}
                  author={{
                    username: post.author?.username ?? "Anonymous",
                    avatar_url: post.author?.avatar_url ?? null,
                  }}
                  publishedAt={post.published_at}
                  readTime={post.read_time}
                  viewCount={post.view_count}
                />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="py-20 text-center">
            <div className="mb-4 text-4xl opacity-20">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mx-auto text-accent-yellow"
              >
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
              </svg>
            </div>
            <p className="text-text-muted">
              No articles match your search. Try a different query.
            </p>
          </div>
        )}

        {/* Pagination */}
        <div className="py-12">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      </div>
    </div>
  );
}
