import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import CategoryClient from "./CategoryClient";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const supabase = await createClient();
  const { slug } = await params;

  const { data: categoryRaw } = await supabase
    .from("categories")
    .select("name")
    .eq("slug", slug)
    .single();

  const category = categoryRaw as unknown as { name: string } | null;

  if (!category) return { title: "Not Found" };

  return {
    title: `${category.name} Articles`,
    description: `Browse all articles in the ${category.name} category.`,
  };
}

export default async function CategoryPage({ params }: Props) {
  const supabase = await createClient();
  const { slug } = await params;

  // Fetch category
  const { data: categoryData } = await supabase
    .from("categories")
    .select("*")
    .eq("slug", slug)
    .single();

  const category = categoryData as unknown as {
    id: string;
    name: string;
    slug: string;
    color: string | null;
  } | null;

  if (!category) notFound();

  // Fetch posts in this category
  const { data: postsData } = await supabase
    .from("posts")
    .select(
      `
      id, title, slug, excerpt, cover_image, published_at, read_time, view_count,
      author:profiles!posts_author_id_fkey (username, avatar_url),
      categories:post_categories!inner (
        category:categories (id, name, slug, color)
      )
    `
    )
    .eq("categories.category.slug", slug)
    .not("published_at", "is", null)
    .order("published_at", { ascending: false });

  const posts = ((postsData ?? []) as any[]).map((p: any) => ({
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

  return <CategoryClient category={category} posts={posts} />;
}
