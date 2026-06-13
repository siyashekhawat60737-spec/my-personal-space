"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { createClient } from "@/lib/supabase/client";
import { useUser } from "@/hooks/useUser";
import type { RealtimePostgresChangesPayload } from "@supabase/supabase-js";

interface CommentAuthor {
  username: string;
  avatar_url: string | null;
}

interface CommentData {
  id: string;
  content: string;
  created_at: string;
  user_id: string;
  post_id: string;
  parent_id: string | null;
  author: CommentAuthor;
}

interface CommentsProps {
  postId: string;
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function Comments({ postId }: CommentsProps) {
  const { user } = useUser();
  const supabase = createClient();

  const [comments, setComments] = useState<CommentData[]>([]);
  const [loading, setLoading] = useState(true);
  const [newComment, setNewComment] = useState("");
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch comments
  useEffect(() => {
    const fetchComments = async () => {
      const { data } = await supabase
        .from("comments")
        .select(
          `
          id, content, created_at, user_id, post_id, parent_id,
          author:profiles!comments_user_id_fkey (
            username, avatar_url
          )
        `
        )
        .eq("post_id", postId)
        .order("created_at", { ascending: true });

      if (data) setComments(data as unknown as CommentData[]);
      setLoading(false);
    };

    fetchComments();
  }, [postId]);

  // Real-time subscription
  useEffect(() => {
    const channel = supabase
      .channel(`comments:${postId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "comments",
          filter: `post_id=eq.${postId}`,
        },
        async (payload: RealtimePostgresChangesPayload<any>) => {
          // Fetch the full comment with author data
          const { data: newData } = await supabase
            .from("comments")
            .select(
              `
              id, content, created_at, user_id, post_id, parent_id,
              author:profiles!comments_user_id_fkey (
                username, avatar_url
              )
            `
            )
            .eq("id", payload.new.id)
            .single();

          if (newData) {
            setComments((prev) => [...prev, newData as unknown as CommentData]);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [postId]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!user || !newComment.trim()) return;

      setSubmitting(true);
      setError(null);

      const optimisticComment: CommentData = {
        id: `temp-${Date.now()}`,
        content: newComment.trim(),
        created_at: new Date().toISOString(),
        user_id: user.id,
        post_id: postId,
        parent_id: null,
        author: {
          username: user.email?.split("@")[0] ?? "User",
          avatar_url: null,
        },
      };

      // Optimistic update
      setComments((prev) => [...prev, optimisticComment]);
      setNewComment("");

      const { error: submitError } = await supabase.from("comments").insert({
        post_id: postId,
        user_id: user.id,
        content: optimisticComment.content,
      } as never);

      if (submitError) {
        setError(submitError.message);
        // Rollback optimistic update
        setComments((prev) => prev.filter((c) => c.id !== optimisticComment.id));
      }

      setSubmitting(false);
    },
    [user, newComment, postId]
  );

  const handleReply = useCallback(
    async (parentId: string) => {
      if (!user || !replyContent.trim()) return;

      setSubmitting(true);
      setError(null);

      const optimisticReply: CommentData = {
        id: `temp-reply-${Date.now()}`,
        content: replyContent.trim(),
        created_at: new Date().toISOString(),
        user_id: user.id,
        post_id: postId,
        parent_id: parentId,
        author: {
          username: user.email?.split("@")[0] ?? "User",
          avatar_url: null,
        },
      };

      setComments((prev) => [...prev, optimisticReply]);
      setReplyContent("");
      setReplyTo(null);

      const { error: replyError } = await supabase.from("comments").insert({
        post_id: postId,
        user_id: user.id,
        content: optimisticReply.content,
        parent_id: parentId,
      } as never);

      if (replyError) {
        setError(replyError.message);
        setComments((prev) => prev.filter((c) => c.id !== optimisticReply.id));
      }

      setSubmitting(false);
    },
    [user, replyContent, postId]
  );

  // Separate top-level comments and replies
  const topLevelComments = comments.filter((c) => !c.parent_id);
  const repliesByParent = comments.reduce(
    (acc, c) => {
      if (c.parent_id) {
        if (!acc[c.parent_id]) acc[c.parent_id] = [];
        acc[c.parent_id].push(c);
      }
      return acc;
    },
    {} as Record<string, CommentData[]>
  );

  return (
    <section className="mx-auto max-w-3xl border-t border-white/5 pt-12 pb-20">
      <h2 className="mb-8 font-display text-2xl font-bold text-text-primary">
        Comments{" "}
        {comments.length > 0 && (
          <span className="font-mono text-sm text-text-muted">
            ({comments.length})
          </span>
        )}
      </h2>

      {/* New comment form */}
      {user ? (
        <form onSubmit={handleSubmit} className="mb-10">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Share your thoughts..."
            rows={3}
            className="w-full rounded-xl border border-white/10 bg-bg-secondary px-4 py-3 text-sm text-text-primary placeholder-text-muted outline-none transition-all duration-300 focus:border-accent-yellow/30 resize-none"
          />
          <div className="mt-3 flex items-center justify-between">
            <p className="font-mono text-xs text-text-muted">
              Commenting as{" "}
              <span className="text-accent-yellow">
                {user.email?.split("@")[0] ?? "User"}
              </span>
            </p>
            <button
              type="submit"
              disabled={!newComment.trim() || submitting}
              className="group relative overflow-hidden rounded-full px-5 py-2 text-sm font-medium text-bg-primary disabled:opacity-40"
            >
              <span className="absolute inset-0 bg-accent-gradient" />
              <span className="relative z-10">
                {submitting ? "Posting..." : "Post Comment"}
              </span>
            </button>
          </div>
        </form>
      ) : (
        <div className="mb-10 rounded-xl border border-white/5 bg-bg-secondary p-6 text-center">
          <p className="text-sm text-text-muted">
            <a
              href="/auth"
              className="text-accent-yellow transition-colors hover:text-accent-green"
            >
              Sign in
            </a>{" "}
            to join the conversation.
          </p>
        </div>
      )}

      {/* Error */}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mb-4 text-sm text-red-400"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>

      {/* Comments list */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse rounded-xl bg-bg-secondary p-5">
              <div className="mb-3 flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-white/5" />
                <div className="space-y-1.5">
                  <div className="h-3 w-24 rounded bg-white/5" />
                  <div className="h-2.5 w-16 rounded bg-white/5" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="h-3 w-full rounded bg-white/5" />
                <div className="h-3 w-3/4 rounded bg-white/5" />
              </div>
            </div>
          ))}
        </div>
      ) : topLevelComments.length > 0 ? (
        <div className="space-y-6">
          {topLevelComments.map((comment) => (
            <motion.div
              key={comment.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="rounded-xl border border-white/5 bg-bg-secondary p-5">
                {/* Comment header */}
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-yellow/10 text-xs font-bold text-accent-yellow">
                    {comment.author?.username?.charAt(0).toUpperCase() ?? "U"}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-primary">
                      {comment.author?.username ?? "Anonymous"}
                    </p>
                    <p className="font-mono text-xs text-text-muted">
                      {formatDate(comment.created_at)}
                    </p>
                  </div>
                </div>

                {/* Content */}
                <p className="text-sm leading-relaxed text-text-muted">
                  {comment.content}
                </p>

                {/* Reply button */}
                {user && (
                  <button
                    onClick={() =>
                      setReplyTo(replyTo === comment.id ? null : comment.id)
                    }
                    className="mt-3 font-mono text-xs text-text-muted transition-colors hover:text-accent-yellow"
                  >
                    {replyTo === comment.id ? "Cancel" : "Reply"}
                  </button>
                )}

                {/* Reply form */}
                {replyTo === comment.id && (
                  <div className="mt-4 border-l-2 border-accent-yellow/30 pl-4">
                    <textarea
                      value={replyContent}
                      onChange={(e) => setReplyContent(e.target.value)}
                      placeholder="Write a reply..."
                      rows={2}
                      className="w-full rounded-xl border border-white/10 bg-bg-primary px-4 py-3 text-sm text-text-primary placeholder-text-muted outline-none transition-all duration-300 focus:border-accent-yellow/30 resize-none"
                    />
                    <button
                      onClick={() => handleReply(comment.id)}
                      disabled={!replyContent.trim() || submitting}
                      className="mt-2 group relative overflow-hidden rounded-full px-4 py-1.5 text-xs font-medium text-bg-primary disabled:opacity-40"
                    >
                      <span className="absolute inset-0 bg-accent-gradient" />
                      <span className="relative z-10">
                        {submitting ? "Replying..." : "Reply"}
                      </span>
                    </button>
                  </div>
                )}
              </div>

              {/* Nested replies */}
              {repliesByParent[comment.id]?.length > 0 && (
                <div className="ml-6 mt-3 space-y-3 border-l-2 border-white/5 pl-4">
                  {repliesByParent[comment.id].map((reply) => (
                    <motion.div
                      key={reply.id}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-xl bg-bg-secondary/50 p-4"
                    >
                      <div className="mb-2 flex items-center gap-2.5">
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-accent-blue/10 text-[10px] font-bold text-accent-blue">
                          {reply.author?.username?.charAt(0).toUpperCase() ?? "U"}
                        </div>
                        <p className="text-sm font-medium text-text-primary">
                          {reply.author?.username ?? "Anonymous"}
                        </p>
                        <span className="font-mono text-[11px] text-text-muted">
                          {formatDate(reply.created_at)}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-text-muted">
                        {reply.content}
                      </p>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="py-12 text-center">
          <p className="text-sm text-text-muted">
            No comments yet. Be the first to share your thoughts!
          </p>
        </div>
      )}
    </section>
  );
}
