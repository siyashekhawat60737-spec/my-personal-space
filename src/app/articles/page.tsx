import { createClient } from "@/lib/supabase/server";
import ArticlesPageClient from "./ArticlesPageClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Articles",
  description: "Browse all articles on My Personal Space.",
};

const POSTS_PER_PAGE = 9;

export const revalidate = 300;

export default async function ArticlesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; page?: string; q?: string }>;
}) {
  const supabase = await createClient();
  const params = await searchParams;

  const activeCategory = params.category ?? null;
  const searchQuery = params.q ?? "";
  const currentPage = Math.max(1, parseInt(params.page ?? "1", 10) || 1);

  // Build the base query
  let query = supabase
    .from("posts")
    .select(
      `
      id,
      title,
      slug,
      excerpt,
      cover_image,
      published_at,
      read_time,
      view_count,
      author:profiles!posts_author_id_fkey (
        username,
        avatar_url
      ),
      categories:post_categories!inner (
        category:categories (
          id,
          name,
          slug,
          color
        )
      )
    `,
      { count: "exact" }
    )
    .eq("categories.category.slug", activeCategory ?? "");

  // Only show published posts
  query = query.not("published_at", "is", null);

  // Filter by category
  if (activeCategory) {
    query = query.eq("categories.category.slug", activeCategory);
  }

  // Full-text search on title + excerpt
  if (searchQuery) {
    query = query.or(
      `title.ilike.%${searchQuery}%,excerpt.ilike.%${searchQuery}%`
    );
  }

  // Pagination
  const from = (currentPage - 1) * POSTS_PER_PAGE;
  const to = from + POSTS_PER_PAGE - 1;

  const { data: postsData, count: totalCount } = await query
    .order("published_at", { ascending: false })
    .range(from, to);

  // Fetch all categories for the filter bar
  const { data: categories } = await supabase
    .from("categories")
    .select("id, name, slug, color")
    .order("name");

  // Transform posts into the shape expected by the client
  const posts = (postsData ?? []).map((p: any) => ({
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
  }));

  const totalPages = Math.ceil((totalCount ?? 0) / POSTS_PER_PAGE);

  return (
    <ArticlesPageClient
      posts={posts}
      categories={categories ?? []}
      currentPage={currentPage}
      totalPages={totalPages}
      totalCount={totalCount ?? 0}
      activeCategory={activeCategory}
    />
  );
}
