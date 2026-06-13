import { cache } from "react";
import { createClient } from "@/lib/supabase/server";

/**
 * Cached fetch of all published posts (for listings).
 * Revalidates every 300 seconds via next: { revalidate: 300 }.
 */
export const getPublishedPosts = cache(async () => {
  const supabase = await createClient();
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
    .order("published_at", { ascending: false });

  return data ?? [];
});

/**
 * Cached fetch of a single post by slug.
 * Revalidates every 3600 seconds via next: { revalidate: 3600 }.
 */
export const getPostBySlug = cache(async (slug: string) => {
  const supabase = await createClient();
  const { data } = await supabase
    .from("posts")
    .select(
      `
      id, title, slug, excerpt, content, cover_image, published_at, read_time, view_count,
      author:profiles!posts_author_id_fkey (username, avatar_url),
      categories:post_categories (
        category:categories (id, name, slug, color)
      )
    `
    )
    .eq("slug", slug)
    .not("published_at", "is", null)
    .single();

  return data;
});

/**
 * Cached fetch of all categories.
 */
export const getCategories = cache(async () => {
  const supabase = await createClient();
  const { data } = await supabase.from("categories").select("*").order("name");
  return data ?? [];
});

/**
 * Cached fetch of related posts (same categories, excluding current post).
 */
export const getRelatedPosts = cache(async (postId: string, categoryIds: string[], currentSlug: string) => {
  const supabase = await createClient();

  if (categoryIds.length === 0) {
    const { data } = await supabase
      .from("posts")
      .select("title, slug, excerpt, cover_image, read_time")
      .not("published_at", "is", null)
      .neq("slug", currentSlug)
      .limit(3);
    return data ?? [];
  }

  const { data: relatedIds } = await supabase
    .from("post_categories")
    .select("post_id")
    .in("category_id", categoryIds)
    .neq("post_id", postId);

  const ids = Array.from(new Set((relatedIds ?? []).map((r: any) => r.post_id)));

  if (ids.length === 0) {
    const { data } = await supabase
      .from("posts")
      .select("title, slug, excerpt, cover_image, read_time")
      .not("published_at", "is", null)
      .neq("slug", currentSlug)
      .limit(3);
    return data ?? [];
  }

  const { data } = await supabase
    .from("posts")
    .select("title, slug, excerpt, cover_image, read_time")
    .in("id", ids)
    .not("published_at", "is", null)
    .limit(3);

  return data ?? [];
});
