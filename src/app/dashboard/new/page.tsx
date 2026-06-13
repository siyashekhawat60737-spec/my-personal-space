"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { createClient } from "@/lib/supabase/client";

// Dynamic import for MD Editor (client-only, no SSR)
const MDEditor = dynamic(
  () => import("@uiw/react-md-editor").then((mod) => mod.default),
  { ssr: false }
);

const LOCAL_STORAGE_KEY = "mps_draft_post";

interface DraftData {
  title: string;
  content: string;
  excerpt: string;
  slug: string;
  categories: string[];
}

interface Category {
  id: string;
  name: string;
  slug: string;
  color: string | null;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

export default function NewPostPage() {
  const router = useRouter();
  const supabase = createClient();
  const [categories, setCategories] = useState<Category[]>([]);
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [savedIndicator, setSavedIndicator] = useState<string | null>(null);
  const [user, setUser] = useState<string | null>(null);

  // Form state
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [slugEdited, setSlugEdited] = useState(false);
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const autoSaveTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  // Load draft from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const draft: DraftData = JSON.parse(saved);
        setTitle(draft.title ?? "");
        setSlug(draft.slug ?? "");
        setExcerpt(draft.excerpt ?? "");
        setContent(draft.content ?? "");
        setSelectedCategories(draft.categories ?? []);
        if (draft.slug) setSlugEdited(true);
      }
    } catch { /* ignore */ }

    // Fetch categories
    const load = async () => {
      const { data: { user: u } } = await supabase.auth.getUser();
      if (u) setUser(u.id);
      const { data: cats } = await supabase.from("categories").select("*");
      if (cats) setCategories(cats);
    };
    load();
  }, []);

  // Auto-generate slug from title
  useEffect(() => {
    if (!slugEdited && title) {
      setSlug(slugify(title));
    }
  }, [title, slugEdited]);

  // Auto-save to localStorage every 30s
  useEffect(() => {
    if (autoSaveTimer.current) clearInterval(autoSaveTimer.current);
    autoSaveTimer.current = setInterval(() => {
      const draft: DraftData = { title, content, excerpt, slug, categories: selectedCategories };
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(draft));
      setSavedIndicator("Draft saved");
      setTimeout(() => setSavedIndicator(null), 2000);
    }, 30000);
    return () => {
      if (autoSaveTimer.current) clearInterval(autoSaveTimer.current);
    };
  }, [title, content, excerpt, slug, selectedCategories]);

  const savePost = useCallback(
    async (publish: boolean) => {
      if (!user) return;
      if (publish) setPublishing(true);
      else setSaving(true);

      try {
        const postData = {
          title,
          slug: slug || slugify(title),
          excerpt,
          content,
          author_id: user,
          read_time: Math.max(1, Math.ceil(content.split(" ").length / 200)),
          published_at: publish ? new Date().toISOString() : null,
        };

        const { data: post, error } = await supabase
          .from("posts")
          .insert(postData as never)
          .select("id")
          .single();

        if (error) throw error;

        const postResult = post as unknown as { id: string } | null;

        // Insert category associations
        if (postResult && selectedCategories.length > 0) {
          await supabase.from("post_categories").insert(
            selectedCategories.map((catId) => ({
              post_id: postResult.id,
              category_id: catId,
            })) as never
          );
        }

        // Clear draft
        localStorage.removeItem(LOCAL_STORAGE_KEY);

        router.push("/dashboard");
        router.refresh();
      } catch (err: any) {
        alert(err.message || "Failed to save post");
      } finally {
        setSaving(false);
        setPublishing(false);
      }
    },
    [title, slug, excerpt, content, user, selectedCategories, supabase, router]
  );

  const toggleCategory = (catId: string) => {
    setSelectedCategories((prev) =>
      prev.includes(catId)
        ? prev.filter((id) => id !== catId)
        : [...prev, catId]
    );
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-text-primary">
            New Post
          </h1>
          {savedIndicator && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-1 font-mono text-xs text-accent-green"
            >
              {savedIndicator}
            </motion.p>
          )}
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => savePost(false)}
            disabled={saving || !title}
            className="rounded-full border border-white/10 px-5 py-2 text-sm font-medium text-text-muted transition-all duration-300 hover:border-white/20 hover:text-text-primary disabled:opacity-40"
          >
            {saving ? "Saving..." : "Save Draft"}
          </button>
          <button
            onClick={() => savePost(true)}
            disabled={publishing || !title}
            className="group relative overflow-hidden rounded-full px-5 py-2 text-sm font-medium text-bg-primary disabled:opacity-40"
          >
            <span className="absolute inset-0 bg-accent-gradient" />
            <span className="relative z-10">
              {publishing ? "Publishing..." : "Publish"}
            </span>
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row">
        {/* Editor left */}
        <div className="flex-1 space-y-5">
          {/* Title */}
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Post title..."
            className="w-full border-0 bg-transparent font-display text-3xl font-bold text-text-primary outline-none placeholder-text-muted"
          />

          {/* Slug */}
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-text-muted">Slug:</span>
            <input
              type="text"
              value={slug}
              onChange={(e) => {
                setSlug(e.target.value);
                setSlugEdited(true);
              }}
              placeholder="post-slug"
              className="flex-1 border-0 bg-transparent font-mono text-xs text-text-muted outline-none placeholder-text-muted"
            />
          </div>

          {/* Excerpt */}
          <textarea
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder="Brief excerpt for the card preview..."
            rows={2}
            className="w-full rounded-xl border border-white/10 bg-bg-primary px-4 py-3 text-sm text-text-primary placeholder-text-muted outline-none transition-all duration-300 focus:border-accent-yellow/30"
          />

          {/* Categories */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => toggleCategory(cat.id)}
                className={`rounded-full px-3 py-1 font-mono text-xs transition-all duration-300 ${
                  selectedCategories.includes(cat.id)
                    ? "text-bg-primary"
                    : "text-text-muted border border-white/10 hover:border-white/20"
                }`}
                style={
                  selectedCategories.includes(cat.id)
                    ? {
                        background: `linear-gradient(135deg, ${cat.color || "#D4E84A"}CC, ${cat.color || "#D4E84A"}66)`,
                      }
                    : {}
                }
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* MD Editor */}
          <div data-color-mode="dark" className="min-h-[400px]">
            <MDEditor
              value={content}
              onChange={(val) => setContent(val ?? "")}
              height={500}
              preview="edit"
              visibleDragbar={false}
              hideToolbar={false}
            />
          </div>
        </div>

        {/* Preview right (desktop) */}
        <div className="hidden w-96 shrink-0 lg:block">
          <div className="sticky top-28">
            <h3 className="mb-4 font-mono text-xs tracking-[0.2em] text-accent-yellow">
              PREVIEW
            </h3>
            <div className="rounded-xl border border-white/5 bg-bg-secondary p-6">
              <div className="space-y-4">
                {selectedCategories.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {selectedCategories.map((catId) => {
                      const cat = categories.find((c) => c.id === catId);
                      if (!cat) return null;
                      return (
                        <span
                          key={cat.id}
                          className="rounded-full px-2.5 py-0.5 font-mono text-[11px]"
                          style={{
                            backgroundColor: `${cat.color || "#D4E84A"}15`,
                            color: cat.color || "#D4E84A",
                          }}
                        >
                          {cat.name}
                        </span>
                      );
                    })}
                  </div>
                )}
                <h2 className="font-display text-xl font-bold text-text-primary">
                  {title || "Post Title"}
                </h2>
                {excerpt && (
                  <p className="text-sm text-text-muted">{excerpt}</p>
                )}
                {content ? (
                  <div
                    className="prose-custom text-sm"
                    dangerouslySetInnerHTML={{
                      __html: (
                        content
                          .split("\n")
                          .slice(0, 20)
                          .join("\n")
                      ),
                    }}
                  />
                ) : (
                  <p className="text-sm text-text-muted/50">
                    Start writing to see a preview...
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
