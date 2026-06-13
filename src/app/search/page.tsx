"use client";

import { useState, useEffect, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { createClient } from "@/lib/supabase/client";
import PostCard from "@/components/blog/PostCard";
import SearchBar from "@/components/blog/SearchBar";

export default function SearchPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const supabase = createClient();

  const initialQuery = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(initialQuery);
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const performSearch = useCallback(
    async (q: string) => {
      if (!q.trim()) {
        setPosts([]);
        return;
      }

      setLoading(true);
      const { data } = await supabase
        .from("posts")
        .select(
          `
          id, title, slug, excerpt, cover_image, published_at, read_time, view_count,
          author:profiles!posts_author_id_fkey (username, avatar_url),
          categories:post_categories (
            category:categories (id, name, slug, color)
          )
        `
        )
        .not("published_at", "is", null)
        .or(`title.ilike.%${q}%,excerpt.ilike.%${q}%`)
        .order("published_at", { ascending: false })
        .limit(20);

      const typed = (data ?? []) as any[];
      setPosts(
        typed.map((p: any) => ({
          id: p.id,
          title: p.title,
          slug: p.slug,
          excerpt: p.excerpt,
          cover_image: p.cover_image,
          published_at: p.published_at,
          read_time: p.read_time,
          view_count: p.view_count,
          author: {
            username: p.author?.username ?? "Anonymous",
            avatar_url: p.author?.avatar_url ?? null,
          },
          categories: (p.categories ?? []).map((pc: any) => ({
            name: pc.category?.name ?? "Uncategorized",
            slug: pc.category?.slug ?? "uncategorized",
            color: pc.category?.color ?? "#D4E84A",
          })),
        }))
      );
      setLoading(false);
    },
    [supabase]
  );

  useEffect(() => {
    if (initialQuery) performSearch(initialQuery);
  }, [initialQuery]);

  const handleSearch = (q: string) => {
    setQuery(q);
    router.replace(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
    performSearch(q);
  };

  return (
    <div className="min-h-screen bg-bg-primary pt-28">
      <div className="mx-auto max-w-6xl px-6 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="font-display text-3xl font-bold text-text-primary md:text-4xl">
            Search results
          </h1>
          {query && (
            <p className="mt-2 text-text-muted">
              {loading
                ? "Searching..."
                : `${posts.length} result${posts.length !== 1 ? "s" : ""} for &ldquo;${query}&rdquo;`}
            </p>
          )}
        </motion.div>

        <div className="mb-8 max-w-md">
          <SearchBar onSearch={handleSearch} />
        </div>

        {posts.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard
                key={post.id}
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
            ))}
          </div>
        ) : query && !loading ? (
          <div className="py-16 text-center">
            <p className="text-text-muted">No articles match your search. Try a different query.</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
