import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import ProfileClient from "./ProfileClient";

interface Props {
  params: Promise<{ username: string }>;
}

export default async function ProfilePage({ params }: Props) {
  const supabase = await createClient();
  const { username } = await params;

  // Fetch the profile
  const { data: profileData } = await supabase
    .from("profiles")
    .select("id, username, avatar_url, bio, created_at")
    .eq("username", username)
    .single();

  const profile = profileData as unknown as {
    id: string;
    username: string;
    avatar_url: string | null;
    bio: string | null;
    created_at: string;
  } | null;

  if (!profile) notFound();

  // Fetch post stats
  const { count: postsCount } = await supabase
    .from("posts")
    .select("*", { count: "exact", head: true })
    .eq("author_id", profile.id)
    .not("published_at", "is", null);

  // Fetch total views
  const { data: viewsRaw } = await supabase
    .from("posts")
    .select("view_count")
    .eq("author_id", profile.id)
    .not("published_at", "is", null);

  const viewsData = (viewsRaw ?? []) as unknown as Array<{ view_count: number }>;
  const totalViews = viewsData.reduce((sum: number, p) => sum + (p.view_count ?? 0), 0);

  // Fetch recent posts
  const { data: posts } = await supabase
    .from("posts")
    .select(
      `
      id, title, slug, excerpt, cover_image, published_at, read_time, view_count,
      categories:post_categories (
        category:categories (id, name, slug, color)
      )
    `
    )
    .eq("author_id", profile.id)
    .not("published_at", "is", null)
    .order("published_at", { ascending: false })
    .limit(20);

  const serializedPosts = (posts ?? []).map((p: any) => ({
    id: p.id,
    title: p.title,
    slug: p.slug,
    excerpt: p.excerpt,
    cover_image: p.cover_image,
    published_at: p.published_at,
    read_time: p.read_time,
    view_count: p.view_count,
    categories: (p.categories ?? []).map((pc: any) => ({
      name: pc.category?.name ?? "Uncategorized",
      slug: pc.category?.slug ?? "uncategorized",
      color: pc.category?.color ?? "#D4E84A",
    })),
  }));

  const joinedDate = new Date(profile.created_at).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <ProfileClient
      username={profile.username}
      avatarUrl={profile.avatar_url}
      bio={profile.bio}
      joinedDate={joinedDate}
      postsCount={postsCount ?? 0}
      totalViews={totalViews}
      posts={serializedPosts}
    />
  );
}
