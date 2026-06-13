import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import DashboardClient from "./DashboardClient";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/auth?redirect=dashboard");

  // Fetch user profile
  const { data: profileData } = await supabase
    .from("profiles")
    .select("id, username, avatar_url")
    .eq("id", user.id)
    .single();

  const profile = profileData as unknown as {
    id: string;
    username: string;
    avatar_url: string | null;
  } | null;

  // Fetch posts by this user
  const { data: postsData } = await supabase
    .from("posts")
    .select(
      `
      id, title, slug, excerpt, published_at, is_featured, read_time, view_count, created_at
    `
    )
    .eq("author_id", user.id)
    .order("created_at", { ascending: false });

  const posts = (postsData ?? []) as unknown as Array<{
    id: string;
    title: string;
    slug: string;
    excerpt: string | null;
    published_at: string | null;
    is_featured: boolean;
    read_time: number;
    view_count: number;
    created_at: string;
  }>;

  // Calculate stats
  const totalPosts = posts.length;
  const totalViews = posts.reduce((sum: number, p) => sum + (p.view_count ?? 0), 0);
  const publishedPosts = posts.filter((p) => p.published_at !== null).length;
  const draftPosts = totalPosts - publishedPosts;

  const serializedPosts = posts.map((p) => ({
    id: p.id,
    title: p.title,
    slug: p.slug,
    excerpt: p.excerpt,
    published_at: p.published_at,
    is_featured: p.is_featured,
    read_time: p.read_time,
    view_count: p.view_count,
    created_at: p.created_at,
    status: p.published_at ? ("published" as const) : ("draft" as const),
  }));

  return (
    <DashboardClient
      username={profile?.username ?? "User"}
      stats={{
        totalPosts,
        totalViews,
        publishedPosts,
        draftPosts,
      }}
      posts={serializedPosts}
    />
  );
}
