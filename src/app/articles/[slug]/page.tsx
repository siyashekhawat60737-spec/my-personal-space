import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import ArticleDetailClient from "./ArticleDetailClient";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  try {
    const supabase = await createClient();
    const { data: posts } = await supabase
      .from("posts")
      .select("slug")
      .not("published_at", "is", null);

    const typedPosts = (posts ?? []) as unknown as Array<{ slug: string }>;
    return typedPosts.map((post) => ({ slug: post.slug }));
  } catch {
    // Fallback during static build when cookies() is unavailable
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const supabase = await createClient();
  const { slug } = await params;

  const { data: postRaw } = await supabase
    .from("posts")
    .select("title, excerpt, cover_image")
    .eq("slug", slug)
    .single();

  const post = postRaw as unknown as {
    title: string;
    excerpt: string | null;
    cover_image: string | null;
  } | null;

  if (!post) return { title: "Not Found" };

  return {
    title: post.title,
    description: post.excerpt ?? "",
    openGraph: post.cover_image
      ? { images: [{ url: post.cover_image }] }
      : undefined,
  };
}

// ISR: revalidate every hour for fresh content without rebuilding everything
export const revalidate = 3600;

export default async function ArticlePage({ params }: Props) {
  const supabase = await createClient();
  const { slug } = await params;

  // Fetch the post
  const { data: postRaw } = await supabase
    .from("posts")
    .select(
      `
      id,
      title,
      slug,
      excerpt,
      content,
      cover_image,
      published_at,
      read_time,
      view_count,
      author:profiles!posts_author_id_fkey (
        username,
        avatar_url
      ),
      categories:post_categories (
        category:categories (
          id,
          name,
          slug,
          color
        )
      )
    `
    )
    .eq("slug", slug)
    .not("published_at", "is", null)
    .single();

  if (!postRaw) notFound();

  const typedPost = postRaw as any;

  // Fetch related posts (same category, excluding current)
  const categoryIds = (typedPost.categories ?? []).map(
    (pc: any) => pc.category?.id
  );

  if (categoryIds.length > 0) {
    const { data: relatedPosts } = await supabase
      .from("posts")
      .select(
        `
        title,
        slug,
        excerpt,
        cover_image,
        read_time
      `
      )
      .not("published_at", "is", null)
      .neq("slug", slug)
      .in(
        "id",
        (
          await supabase
            .from("post_categories")
            .select("post_id")
            .in("category_id", categoryIds)
            .neq("post_id", typedPost.id)
        ).data?.map((pc: any) => pc.post_id) ?? []
      )
      .limit(3);

    const related = (relatedPosts ?? []).map((rp: any) => ({
      title: rp.title,
      slug: rp.slug,
      excerpt: rp.excerpt,
      coverImage: rp.cover_image,
      readTime: rp.read_time,
    }));

    return (
      <ArticleDetailClient
        title={typedPost.title}
        slug={typedPost.slug}
        content={typedPost.content}
        coverImage={typedPost.cover_image}
        authorName={typedPost.author?.username ?? "Anonymous"}
        publishedAt={typedPost.published_at}
        readTime={typedPost.read_time}
        viewCount={typedPost.view_count}
        categories={(typedPost.categories ?? []).map((pc: any) => ({
          name: pc.category?.name ?? "Uncategorized",
          slug: pc.category?.slug ?? "uncategorized",
          color: pc.category?.color ?? "#D4E84A",
        }))}
        relatedPosts={related}
      />
    );
  }

  // No categories — fetch any recent posts
  const { data: fallbackRelated } = await supabase
    .from("posts")
    .select("title, slug, excerpt, cover_image, read_time")
    .not("published_at", "is", null)
    .neq("slug", slug)
    .limit(3);

  const related = (fallbackRelated ?? []).map((rp: any) => ({
    title: rp.title,
    slug: rp.slug,
    excerpt: rp.excerpt,
    coverImage: rp.cover_image,
    readTime: rp.read_time,
  }));

  return (
    <ArticleDetailClient
      title={typedPost.title}
      slug={typedPost.slug}
      content={typedPost.content}
      coverImage={typedPost.cover_image}
      authorName={typedPost.author?.username ?? "Anonymous"}
      publishedAt={typedPost.published_at}
      readTime={typedPost.read_time}
      viewCount={typedPost.view_count}
      categories={(typedPost.categories ?? []).map((pc: any) => ({
        name: pc.category?.name ?? "Uncategorized",
        slug: pc.category?.slug ?? "uncategorized",
        color: pc.category?.color ?? "#D4E84A",
      }))}
      relatedPosts={related}
    />
  );
}
