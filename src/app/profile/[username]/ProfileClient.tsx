"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PostCard from "@/components/blog/PostCard";

interface Category {
  name: string;
  slug: string;
  color: string | null;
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
  categories: Category[];
}

interface ProfileClientProps {
  username: string;
  avatarUrl: string | null;
  bio: string | null;
  joinedDate: string;
  postsCount: number;
  totalViews: number;
  posts: Post[];
}

type Tab = "articles" | "comments";

export default function ProfileClient({
  username,
  avatarUrl,
  bio,
  joinedDate,
  postsCount,
  totalViews,
  posts,
}: ProfileClientProps) {
  const [activeTab, setActiveTab] = useState<Tab>("articles");

  const tabs: { key: Tab; label: string }[] = [
    { key: "articles", label: "Articles" },
    { key: "comments", label: "Comments" },
  ];

  return (
    <div className="min-h-screen bg-bg-primary pt-28">
      <div className="mx-auto max-w-6xl px-6">
        {/* Profile hero */}
        <div className="mb-12 text-center">
          {/* Avatar with gradient ring */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mx-auto mb-6 h-28 w-28 overflow-hidden rounded-full p-[3px]"
            style={{
              background: "var(--color-accent-gradient)",
            }}
          >
            <div className="h-full w-full rounded-full bg-bg-primary p-[3px]">
              {avatarUrl ? (
                <div
                  className="h-full w-full rounded-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${avatarUrl})` }}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center rounded-full bg-bg-secondary">
                  <span className="font-display text-3xl font-bold text-accent-yellow">
                    {username.charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
            </div>
          </motion.div>

          <h1 className="font-display text-3xl font-bold text-text-primary">
            {username}
          </h1>

          {bio && (
            <p className="mx-auto mt-3 max-w-lg text-text-muted">{bio}</p>
          )}

          <p className="mt-2 font-mono text-xs text-text-muted">
            Joined {joinedDate}
          </p>

          {/* Stats row */}
          <div className="mx-auto mt-8 flex max-w-md justify-center gap-10">
            <div className="text-center">
              <p className="font-display text-2xl font-bold text-text-primary">
                {postsCount}
              </p>
              <p className="font-mono text-xs text-text-muted">Articles</p>
            </div>
            <div className="text-center">
              <p className="font-display text-2xl font-bold text-text-primary">
                {totalViews}
              </p>
              <p className="font-mono text-xs text-text-muted">Views</p>
            </div>
            <div className="text-center">
              <p className="font-display text-2xl font-bold text-text-primary">
                {joinedDate}
              </p>
              <p className="font-mono text-xs text-text-muted">Joined</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="relative mb-8 flex justify-center border-b border-white/5">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className="relative px-6 py-3 text-sm font-medium transition-colors duration-300"
            >
              {activeTab === tab.key && (
                <motion.span
                  layoutId="profileTab"
                  className="absolute inset-x-0 bottom-0 h-0.5 bg-accent-gradient"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span
                className={
                  activeTab === tab.key
                    ? "text-text-primary"
                    : "text-text-muted hover:text-text-primary"
                }
              >
                {tab.label}
              </span>
            </button>
          ))}
        </div>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          {activeTab === "articles" && (
            <motion.div
              key="articles"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="pb-20"
            >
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
                      author={{ username, avatar_url: avatarUrl }}
                      publishedAt={post.published_at}
                      readTime={post.read_time}
                      viewCount={post.view_count}
                    />
                  ))}
                </div>
              ) : (
                <div className="py-16 text-center">
                  <p className="text-text-muted">No articles published yet.</p>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === "comments" && (
            <motion.div
              key="comments"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="pb-20 text-center"
            >
              <p className="text-text-muted">Comments coming soon.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
