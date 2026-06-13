"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

const RECENT_SEARCHES_KEY = "mps_recent_searches";
const MAX_RECENT = 5;

interface SearchResult {
  type: "article" | "category";
  title: string;
  slug: string;
  excerpt?: string;
  color?: string | null;
}

export default function SearchModal() {
  const router = useRouter();
  const supabase = createClient();
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [loading, setLoading] = useState(false);

  // Load recent searches
  useEffect(() => {
    try {
      const saved = localStorage.getItem(RECENT_SEARCHES_KEY);
      if (saved) setRecentSearches(JSON.parse(saved));
    } catch { /* ignore */ }
  }, []);

  // Save recent searches
  const saveRecent = useCallback((q: string) => {
    setRecentSearches((prev) => {
      const next = [q, ...prev.filter((s) => s !== q)].slice(0, MAX_RECENT);
      localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  // CMD+K listener
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // Focus input when modal opens
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // Debounced search
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setSelectedIndex(0);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);

      // Search articles
      const { data: posts } = await supabase
        .from("posts")
        .select("title, slug, excerpt")
        .not("published_at", "is", null)
        .or(`title.ilike.%${query}%,excerpt.ilike.%${query}%`)
        .limit(5);

      // Search categories
      const { data: cats } = await supabase
        .from("categories")
        .select("name, slug, color")
        .ilike("name", `%${query}%`)
        .limit(3);

      const combined: SearchResult[] = [
        ...((posts ?? []) as any[]).map((p: any) => ({
          type: "article" as const,
          title: p.title,
          slug: p.slug,
          excerpt: p.excerpt,
        })),
        ...((cats ?? []) as any[]).map((c: any) => ({
          type: "category" as const,
          title: c.name,
          slug: c.slug,
          color: c.color,
        })),
      ];

      setResults(combined);
      setSelectedIndex(0);
      setLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  const navigateTo = useCallback(
    (result: SearchResult) => {
      saveRecent(query);
      setOpen(false);
      setQuery("");
      if (result.type === "article") {
        router.push(`/articles/${result.slug}`);
      } else {
        router.push(`/categories/${result.slug}`);
      }
    },
    [query, router, saveRecent]
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => Math.min(prev + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === "Enter" && results[selectedIndex]) {
      navigateTo(results[selectedIndex]);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] flex items-start justify-center bg-bg-primary/80 backdrop-blur-xl pt-[15vh] px-4"
          onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-xl"
          >
            {/* Search input */}
            <div className="glow-border-active glow-border relative overflow-hidden rounded-2xl p-0.5">
              <div className="relative flex items-center rounded-xl bg-bg-secondary">
                <div className="pl-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-text-muted"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" />
                  </svg>
                </div>
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Search articles and categories..."
                  className="flex-1 border-0 bg-transparent px-4 py-4 text-base text-text-primary outline-none placeholder-text-muted"
                />
                <kbd className="mr-4 hidden rounded-md border border-white/10 bg-bg-primary px-2 py-1 font-mono text-xs text-text-muted md:inline-block">
                  ESC
                </kbd>
              </div>
            </div>

            {/* Results */}
            <div className="mt-4 max-h-[50vh] overflow-y-auto rounded-xl border border-white/5 bg-bg-secondary">
              {loading ? (
                <div className="space-y-2 p-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-12 animate-pulse rounded-lg bg-white/5" />
                  ))}
                </div>
              ) : query.trim() && results.length > 0 ? (
                <div className="p-2">
                  {results.map((result, i) => (
                    <button
                      key={`${result.type}-${result.slug}`}
                      onClick={() => navigateTo(result)}
                      onMouseEnter={() => setSelectedIndex(i)}
                      className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left transition-colors duration-200 ${
                        i === selectedIndex
                          ? "bg-accent-yellow/10"
                          : "hover:bg-white/5"
                      }`}
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                          result.type === "article"
                            ? "bg-accent-yellow/10 text-accent-yellow"
                            : "bg-accent-green/10 text-accent-green"
                        }`}
                        style={
                          result.type === "category" && result.color
                            ? { backgroundColor: `${result.color}15`, color: result.color }
                            : {}
                        }
                      >
                        {result.type === "article" ? "A" : "C"}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-text-primary">
                          {result.title}
                        </p>
                        {result.excerpt && (
                          <p className="truncate text-xs text-text-muted">
                            {result.excerpt}
                          </p>
                        )}
                      </div>
                      <span className="shrink-0 font-mono text-[10px] uppercase text-text-muted">
                        {result.type}
                      </span>
                    </button>
                  ))}
                </div>
              ) : query.trim() && results.length === 0 ? (
                <div className="p-8 text-center text-sm text-text-muted">
                  No results found for &ldquo;{query}&rdquo;
                </div>
              ) : recentSearches.length > 0 ? (
                <div className="p-4">
                  <h3 className="mb-3 font-mono text-xs tracking-[0.2em] text-accent-yellow">
                    RECENT SEARCHES
                  </h3>
                  <div className="space-y-1">
                    {recentSearches.map((s) => (
                      <button
                        key={s}
                        onClick={() => setQuery(s)}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-text-muted transition-colors hover:bg-white/5 hover:text-text-primary"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <circle cx="12" cy="12" r="10" />
                          <polyline points="12 6 12 12 16 14" />
                        </svg>
                        {s}
                      </button>
                    ))}
                    <button
                      onClick={() => {
                        localStorage.removeItem(RECENT_SEARCHES_KEY);
                        setRecentSearches([]);
                      }}
                      className="mt-2 w-full rounded-lg px-3 py-2 text-xs text-text-muted transition-colors hover:text-red-400"
                    >
                      Clear recent searches
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-8 text-center text-sm text-text-muted">
                  Press <kbd className="rounded border border-white/10 bg-bg-primary px-1.5 py-0.5 font-mono text-xs">CMD+K</kbd> to search
                </div>
              )}
            </div>

            {/* Footer hint */}
            <p className="mt-3 text-center font-mono text-xs text-text-muted">
              <span className="inline-flex items-center gap-2">
                <kbd className="rounded border border-white/10 px-1.5 py-0.5">↑↓</kbd> Navigate
                <kbd className="rounded border border-white/10 px-1.5 py-0.5">↵</kbd> Open
                <kbd className="rounded border border-white/10 px-1.5 py-0.5">ESC</kbd> Close
              </span>
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
