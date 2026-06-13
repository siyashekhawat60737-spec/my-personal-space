"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import JsonLd from "@/components/ui/JsonLd";
import ReadingProgressBar from "@/components/ui/ReadingProgressBar";
import BackToTop from "@/components/ui/BackToTop";

interface Category {
  name: string;
  slug: string;
  color: string | null;
}

interface RelatedPost {
  title: string;
  slug: string;
  excerpt: string | null;
  coverImage: string | null;
  readTime: number;
}

interface ArticleDetailClientProps {
  title: string;
  slug: string;
  content: string;
  coverImage: string | null;
  authorName: string;
  publishedAt: string | null;
  readTime: number;
  viewCount: number;
  categories: Category[];
  relatedPosts: RelatedPost[];
}

function formatDate(dateStr: string | null): string {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

/** Extract headings from HTML content for the ToC */
function extractHeadings(html: string): { level: number; text: string; id: string }[] {
  const headings: { level: number; text: string; id: string }[] = [];
  const regex = /<h([23])\b[^>]*>(.*?)<\/h\1>/gi;
  let match;
  while ((match = regex.exec(html)) !== null) {
    const level = parseInt(match[1], 10);
    // Strip any HTML tags inside the heading
    const text = match[2].replace(/<[^>]*>/g, "").trim();
    const id = text
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-");
    headings.push({ level, text, id });
  }
  return headings;
}

export default function ArticleDetailClient({
  title,
  slug,
  content,
  coverImage,
  authorName,
  publishedAt,
  readTime,
  viewCount,
  categories,
  relatedPosts,
}: ArticleDetailClientProps) {
  const [activeHeading, setActiveHeading] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const [pageUrl, setPageUrl] = useState("");
  const [animatedViews, setAnimatedViews] = useState(viewCount);
  const contentRef = useRef<HTMLDivElement>(null);

  const headings = extractHeadings(content);

  // Add IDs to headings in the rendered HTML
  const contentWithIds = content.replace(
    /<h([23])\b([^>]*)>(.*?)<\/h\1>/gi,
    (_match: string, level: string, attrs: string, text: string) => {
      const cleanText = text.replace(/<[^>]*>/g, "").trim();
      const id = cleanText
        .toLowerCase()
        .replace(/[^\w\s-]/g, "")
        .replace(/\s+/g, "-");
      return `<h${level}${attrs} id="${id}">${text}</h${level}>`;
    }
  );

  // Increment view count once
  useEffect(() => {
    const incrementView = async () => {
      try {
        const res = await fetch(`/api/posts/${slug}/view`, { method: "POST" });
        if (res.ok) {
          // Animate the counter up by 1
          setAnimatedViews((v) => v + 1);
        }
      } catch {
        // Silently fail
      }
    };
    incrementView();
  }, [slug]);

  // Set page URL for social share
  useEffect(() => {
    setPageUrl(window.location.href);
  }, []);

  // Intersection Observer for ToC active state
  useEffect(() => {
    if (!contentRef.current || headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHeading(entry.target.id);
          }
        }
      },
      { rootMargin: "-80px 0px -60% 0px" }
    );

    headings.forEach((h) => {
      const el = contentRef.current?.querySelector(`#${CSS.escape(h.id)}`);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [headings]);

  const twitterShareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(pageUrl)}`;
  const linkedinShareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`;

  const copyLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(pageUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  }, [pageUrl]);

  return (
    <>
      {/* JSON-LD structured data */}
      <JsonLd
        title={title}
        description={content.replace(/<[^>]*>/g, "").slice(0, 200)}
        url={pageUrl}
        imageUrl={coverImage}
        publishedAt={publishedAt ?? new Date().toISOString()}
        authorName={authorName}
      />

      {/* Reading progress bar */}
      <ReadingProgressBar />

      {/* Back to top button */}
      <BackToTop />

      <article className="min-h-screen bg-bg-primary pt-24">
      {/* ─── Hero: Full-bleed cover image ─── */}
      <div className="relative h-[50vh] min-h-[400px] overflow-hidden md:h-[60vh]">
        {coverImage ? (
          <div
            className="h-full w-full bg-cover bg-center"
            style={{ backgroundImage: `url(${coverImage})` }}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-bg-secondary">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="80"
              height="80"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-accent-yellow/15"
            >
              <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
            </svg>
          </div>
        )}
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/50 to-transparent" />
      </div>

      <div className="mx-auto max-w-6xl px-6">
        <div className="relative -mt-32 mb-12">
          {/* Title block */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            {/* Category pills */}
            <div className="mb-4 flex flex-wrap gap-2">
              {categories.map((cat) => (
                <span
                  key={cat.slug}
                  className="rounded-full px-3 py-1 font-mono text-xs"
                  style={{
                    backgroundColor: `${cat.color || "#D4E84A"}15`,
                    color: cat.color || "#D4E84A",
                  }}
                >
                  {cat.name}
                </span>
              ))}
            </div>

            <h1 className="mb-4 font-display text-4xl font-bold leading-tight text-text-primary md:text-5xl lg:text-6xl">
              {title}
            </h1>

            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-text-muted">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-yellow/10 text-xs font-bold text-accent-yellow">
                  {authorName.charAt(0).toUpperCase()}
                </div>
                <span className="font-medium text-text-primary">
                  {authorName}
                </span>
              </div>
              <span className="hidden md:inline">&middot;</span>
              <span className="font-mono text-xs">
                {formatDate(publishedAt)}
              </span>
              <span className="hidden md:inline">&middot;</span>
              <span className="font-mono text-xs">{readTime} min read</span>
              <span className="hidden md:inline">&middot;</span>
              <span className="flex items-center gap-1 font-mono text-xs">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
                <motion.span
                  key={animatedViews}
                  initial={{ scale: 1.3, opacity: 0.5 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  {animatedViews}
                </motion.span>
              </span>
            </div>
          </motion.div>
        </div>

        {/* ─── Content + Sidebar layout ─── */}
        <div className="relative flex gap-12 pb-24">
          {/* Sidebar (desktop) */}
          {headings.length > 0 && (
            <aside className="hidden w-64 shrink-0 lg:block">
              <div className="sticky top-28 space-y-4">
                <h4 className="font-mono text-xs tracking-[0.2em] text-accent-yellow">
                  ON THIS PAGE
                </h4>
                <nav className="space-y-1.5 border-l border-white/10">
                  {headings.map((h) => (
                    <a
                      key={h.id}
                      href={`#${h.id}`}
                      className={`block pl-4 text-sm transition-all duration-300 border-l-2 -ml-px ${
                        activeHeading === h.id
                          ? "border-accent-yellow text-text-primary"
                          : "border-transparent text-text-muted hover:text-text-primary hover:border-white/30"
                      }`}
                      style={{ paddingLeft: h.level === 3 ? "1.75rem" : "1rem" }}
                    >
                      {h.text}
                    </a>
                  ))}
                </nav>

                {/* Social share */}
                <div className="border-t border-white/5 pt-4">
                  <h4 className="mb-3 font-mono text-xs tracking-[0.2em] text-accent-yellow">
                    SHARE
                  </h4>
                  <div className="flex gap-2">
                    <a
                      href={twitterShareUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-text-muted transition-all duration-300 hover:border-accent-yellow/30 hover:text-accent-yellow"
                      aria-label="Share on Twitter"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                      </svg>
                    </a>
                    <a
                      href={linkedinShareUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-text-muted transition-all duration-300 hover:border-accent-yellow/30 hover:text-accent-yellow"
                      aria-label="Share on LinkedIn"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                        <rect width="4" height="12" x="2" y="9" />
                        <circle cx="4" cy="4" r="2" />
                      </svg>
                    </a>
                    <button
                      onClick={copyLink}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-text-muted transition-all duration-300 hover:border-accent-yellow/30 hover:text-accent-yellow"
                      aria-label="Copy link"
                    >
                      {copied ? (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      ) : (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </aside>
          )}

          {/* Main content */}
          <div className="min-w-0 flex-1" ref={contentRef}>
            <div
              className="prose-custom"
              dangerouslySetInnerHTML={{ __html: contentWithIds }}
            />

            {/* Mobile social share */}
            <div className="mt-12 border-t border-white/5 pt-8 lg:hidden">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs tracking-[0.2em] text-accent-yellow">
                  SHARE
                </span>
                <div className="flex gap-2">
                  <a
                    href={twitterShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-text-muted transition-all duration-300 hover:border-accent-yellow/30 hover:text-accent-yellow"
                    aria-label="Share on Twitter"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                    </svg>
                  </a>
                  <a
                    href={linkedinShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-text-muted transition-all duration-300 hover:border-accent-yellow/30 hover:text-accent-yellow"
                    aria-label="Share on LinkedIn"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect width="4" height="12" x="2" y="9" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </a>
                  <button
                    onClick={copyLink}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-text-muted transition-all duration-300 hover:border-accent-yellow/30 hover:text-accent-yellow"
                    aria-label="Copy link"
                  >
                    {copied ? (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ─── Related Posts ─── */}
        {relatedPosts.length > 0 && (
          <section className="border-t border-white/5 py-20">
            <h2 className="mb-8 font-display text-2xl font-bold text-text-primary">
              Related articles
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {relatedPosts.map((post, i) => (
                <Link key={post.slug} href={`/articles/${post.slug}`}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="group rounded-xl border border-white/5 bg-bg-secondary p-5 transition-all duration-300 hover:border-white/10"
                  >
                    {post.coverImage && (
                      <div
                        className="mb-4 h-36 w-full rounded-lg bg-cover bg-center transition-transform duration-500 group-hover:scale-[1.02]"
                        style={{ backgroundImage: `url(${post.coverImage})` }}
                      />
                    )}
                    <h3 className="mb-2 font-display text-base font-semibold text-text-primary transition-colors duration-300 group-hover:text-accent-yellow">
                      {post.title}
                    </h3>
                    {post.excerpt && (
                      <p className="mb-3 line-clamp-2 text-sm text-text-muted">
                        {post.excerpt}
                      </p>
                    )}
                    <span className="font-mono text-xs text-text-muted">
                      {post.readTime} min read
                    </span>
                  </motion.div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
    </>
  );
}
