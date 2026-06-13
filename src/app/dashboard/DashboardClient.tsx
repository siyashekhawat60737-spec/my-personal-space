"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  published_at: string | null;
  is_featured: boolean;
  read_time: number;
  view_count: number;
  created_at: string;
  status: "published" | "draft";
}

interface DashboardClientProps {
  username: string;
  stats: {
    totalPosts: number;
    totalViews: number;
    publishedPosts: number;
    draftPosts: number;
  };
  posts: Post[];
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

const statCards = [
  { key: "totalPosts", label: "Total Posts", gradient: "from-accent-yellow/20 to-accent-yellow/5" },
  { key: "totalViews", label: "Total Views", gradient: "from-accent-green/20 to-accent-green/5" },
  { key: "publishedPosts", label: "Published", gradient: "from-accent-blue/20 to-accent-blue/5" },
  { key: "draftPosts", label: "Drafts", gradient: "from-white/10 to-white/5" },
];

export default function DashboardClient({ username, stats, posts }: DashboardClientProps) {
  const router = useRouter();
  const supabase = createClient();

  const handleDelete = async (postId: string) => {
    if (!confirm("Delete this post permanently?")) return;
    const { error } = await supabase.from("posts").delete().eq("id", postId);
    if (!error) router.refresh();
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-text-primary">
            Welcome back, {username}
          </h1>
          <p className="mt-1 text-sm text-text-muted">
            Here&apos;s what&apos;s happening with your space.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/new"
            className="group relative overflow-hidden rounded-full px-5 py-2 text-sm font-medium text-bg-primary"
          >
            <span className="absolute inset-0 bg-accent-gradient" />
            <span className="relative z-10">New Post</span>
          </Link>
          <button
            onClick={handleSignOut}
            className="rounded-full border border-white/10 px-4 py-2 text-sm text-text-muted transition-all duration-300 hover:border-white/20 hover:text-text-primary"
          >
            Sign Out
          </button>
        </div>
      </div>

      {/* Stats cards */}
      <div className="mb-10 grid gap-4 md:grid-cols-4">
        {statCards.map((card, i) => (
          <motion.div
            key={card.key}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`rounded-xl border border-white/5 bg-gradient-to-br ${card.gradient} p-5`}
          >
            <p className="font-display text-3xl font-bold text-text-primary">
              {stats[card.key as keyof typeof stats]}
            </p>
            <p className="mt-1 text-xs text-text-muted">{card.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Posts table */}
      <div className="rounded-xl border border-white/5 bg-bg-secondary">
        <div className="border-b border-white/5 px-6 py-4">
          <h2 className="font-display text-lg font-semibold text-text-primary">
            My Posts
          </h2>
        </div>

        {posts.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5 text-left text-xs text-text-muted">
                  <th className="px-6 py-3 font-medium">Title</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Views</th>
                  <th className="px-4 py-3 font-medium">Date</th>
                  <th className="px-4 py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {posts.map((post) => (
                  <tr
                    key={post.id}
                    className="border-b border-white/5 transition-colors hover:bg-white/[0.02]"
                  >
                    <td className="px-6 py-4">
                      <Link
                        href={`/dashboard/edit/${post.slug}`}
                        className="font-medium text-text-primary transition-colors hover:text-accent-yellow"
                      >
                        {post.title}
                      </Link>
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 font-mono text-[11px] ${
                          post.status === "published"
                            ? "bg-accent-green/10 text-accent-green"
                            : "bg-accent-yellow/10 text-accent-yellow"
                        }`}
                      >
                        {post.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 font-mono text-xs text-text-muted">
                      {post.view_count}
                    </td>
                    <td className="px-4 py-4 font-mono text-xs text-text-muted">
                      {formatDate(post.created_at)}
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex gap-2">
                        <Link
                          href={`/dashboard/edit/${post.slug}`}
                          className="rounded-full border border-white/10 px-3 py-1 text-xs text-text-muted transition-colors hover:border-white/20 hover:text-text-primary"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(post.id)}
                          className="rounded-full border border-red-500/20 px-3 py-1 text-xs text-red-400 transition-colors hover:border-red-500/40"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-12 text-center">
            <p className="text-sm text-text-muted">
              No posts yet.{" "}
              <Link
                href="/dashboard/new"
                className="text-accent-yellow transition-colors hover:text-accent-green"
              >
                Write your first post
              </Link>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
