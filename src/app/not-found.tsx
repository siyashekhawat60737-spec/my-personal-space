"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/* ─── Floating decorative shapes ─── */

function FloatingShape({
  className = "",
  delay = 0,
  duration = 8,
}: {
  className?: string;
  delay?: number;
  duration?: number;
}) {
  return (
    <motion.div
      className={`absolute border border-white/10 rounded-lg ${className}`}
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: [0, 0.5, 0.3, 0.6, 0.2, 0.5, 0],
        scale: [0, 1, 0.9, 1.05, 0.85, 1, 0],
        rotate: [0, 20, -15, 25, -10, 15, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

/* ─── Helpful links ─── */

const helpfulLinks = [
  { label: "Home", href: "/" },
  { label: "Articles", href: "/articles" },
  { label: "Categories", href: "/categories" },
  { label: "About", href: "/about" },
];

/* ─── 404 Page ─── */

export default function NotFound() {
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (q) {
      router.push(`/search?q=${encodeURIComponent(q)}`);
    }
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-bg-primary px-6" />
    );
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-bg-primary px-6">
      {/* Animated gradient blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 60, -40, 80, 0],
            y: [0, -50, 60, -30, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-1/4 -left-1/4 h-[500px] w-[500px] rounded-full opacity-30 blur-[120px]"
          style={{
            background:
              "radial-gradient(circle, rgba(212,232,74,0.25) 0%, transparent 70%)",
          }}
        />
        <motion.div
          animate={{
            x: [0, -50, 70, -40, 0],
            y: [0, 60, -40, 50, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-1/4 right-1/4 h-[400px] w-[400px] rounded-full opacity-20 blur-[120px]"
          style={{
            background:
              "radial-gradient(circle, rgba(74,184,232,0.25) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Floating shapes */}
      <FloatingShape
        className="left-[15%] top-[20%] h-10 w-10 border-accent-yellow/20"
        delay={0}
        duration={9}
      />
      <FloatingShape
        className="right-[18%] top-[15%] h-6 w-6 border-accent-green/20 rounded-full"
        delay={1.5}
        duration={7}
      />
      <FloatingShape
        className="left-[10%] bottom-[25%] h-8 w-8 border-accent-blue/20"
        delay={0.8}
        duration={8}
      />
      <FloatingShape
        className="right-[12%] bottom-[20%] h-5 w-5 border-accent-yellow/20 rounded-full"
        delay={2}
        duration={6}
      />

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-lg text-center"
      >
        {/* Eyebrow */}
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mb-6 inline-block rounded-full border border-accent-yellow/20 bg-accent-yellow/5 px-4 py-1.5 font-mono text-xs tracking-[0.2em] text-accent-yellow"
        >
          — ERROR 404 —
        </motion.span>

        {/* Large 404 */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.8, filter: "blur(8px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 font-display text-8xl font-bold leading-none tracking-tighter md:text-9xl"
        >
          <span className="text-gradient bg-[length:200%_auto] animate-shimmer">
            404
          </span>
        </motion.h1>

        {/* Message */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mb-2 text-xl text-text-primary"
        >
          This page wandered off the map
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mx-auto mb-10 max-w-md leading-relaxed text-text-muted"
        >
          The link you followed may be broken, or the page has been removed.
          Either way, you&apos;re in uncharted territory.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <Link
            href="/"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-8 py-3.5 font-medium text-bg-primary transition-all duration-300 hover:shadow-[0_0_30px_rgba(212,232,74,0.2)]"
          >
            <span className="absolute inset-0 bg-accent-gradient transition-transform duration-500 group-hover:scale-105" />
            <span className="relative z-10 flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
              Back to Home
            </span>
          </Link>
        </motion.div>

        {/* Search input */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.85 }}
          className="mt-10 w-full max-w-md"
        >
          <form onSubmit={handleSearchSubmit} className="relative">
            <div
              className={cn(
                "flex items-center rounded-2xl border bg-bg-secondary transition-all duration-300",
                searchFocused
                  ? "border-accent-yellow/40 shadow-[0_0_20px_rgba(212,232,74,0.08)]"
                  : "border-white/5 hover:border-white/10"
              )}
            >
              {/* Search icon */}
              <div className="flex items-center justify-center pl-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-text-muted transition-colors duration-300"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
              </div>

              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                placeholder="Search articles..."
                aria-label="Search articles"
                className="flex-1 border-0 bg-transparent px-3 py-3.5 text-sm text-text-primary outline-none placeholder-text-muted"
              />

              {searchQuery.trim() && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="mr-2 flex h-6 w-6 items-center justify-center rounded-full text-text-muted transition-colors hover:bg-white/5 hover:text-text-primary"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </button>
              )}

              <motion.button
                type="submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                disabled={!searchQuery.trim()}
                className={cn(
                  "mr-1.5 rounded-xl px-4 py-2 text-xs font-medium transition-all duration-300",
                  searchQuery.trim()
                    ? "bg-accent-yellow/15 text-accent-yellow hover:bg-accent-yellow/25"
                    : "bg-white/5 text-text-muted cursor-not-allowed"
                )}
              >
                Search
              </motion.button>
            </div>
          </form>

          <p className="mt-2.5 text-center font-mono text-[11px] text-text-muted">
            Can&apos;t find what you&apos;re looking for? Try searching above.
          </p>
        </motion.div>
      </motion.div>

      {/* Divider */}
      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.6, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto mt-10 h-px w-32 bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      {/* Helpful links */}
      <motion.nav
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1.2 }}
        className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-6"
      >
        {helpfulLinks.map((link, i) => (
          <motion.a
            key={link.label}
            href={link.href}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3 + i * 0.1, duration: 0.4 }}
            className="group relative text-sm text-text-muted transition-colors duration-300 hover:text-text-primary"
          >
            {link.label}
            <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent-gradient transition-all duration-300 group-hover:w-full" />
          </motion.a>
        ))}
      </motion.nav>
    </div>
  );
}
