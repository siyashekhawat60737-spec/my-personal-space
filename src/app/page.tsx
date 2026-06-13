"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import FeaturedPost from "@/components/blog/FeaturedPost";
import PostCard from "@/components/blog/PostCard";

/* ─── Data ─── */

const featuredPosts: Array<{
  title: string;
  excerpt: string;
  readTime: string;
  tag: string;
  tagColor: string;
  slug: string;
  viewCount: number;
}> = [
  {
    title: "Building with Intent",
    slug: "building-with-intent",
    excerpt: "Thoughts on crafting digital spaces that feel like home.",
    readTime: "5 min read",
    tag: "Design",
    tagColor: "#D4E84A",
    viewCount: 92,
  },
  {
    title: "The Art of Systems Thinking",
    slug: "the-art-of-systems-thinking",
    excerpt: "How interconnected ideas shape better architecture.",
    readTime: "8 min read",
    tag: "Engineering",
    tagColor: "#4AE88A",
    viewCount: 29,
  },
  {
    title: "Quiet Code, Loud Impact",
    slug: "quiet-code-loud-impact",
    excerpt: "Why minimalism in software creates lasting value.",
    readTime: "4 min read",
    tag: "Philosophy",
    tagColor: "#4AB8E8",
    viewCount: 43,
  },
];

const categories = [
  { name: "Design", count: 12, color: "#D4E84A" },
  { name: "Engineering", count: 24, color: "#4AE88A" },
  { name: "Philosophy", count: 8, color: "#4AB8E8" },
  { name: "Life", count: 16, color: "#E8A84A" },
];

const headlineWords = ["Thoughts,", "Ideas", "&", "Everything", "In", "Between"];

/* ─── Floating Geometry ─── */

function FloatingSquare({ className = "", delay = 0, duration = 8 }: { className?: string; delay?: number; duration?: number }) {
  return (
    <motion.div
      className={`absolute border border-white/10 rounded-lg ${className}`}
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: [0, 0.6, 0.4, 0.7, 0.3, 0.6, 0],
        scale: [0, 1, 0.95, 1.05, 0.9, 1, 0],
        rotate: [0, 15, -10, 20, -5, 10, 0],
      }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

function FloatingCube({ className = "", delay = 0, duration = 10 }: { className?: string; delay?: number; duration?: number }) {
  return (
    <motion.div
      className={`absolute border border-white/10 rounded-sm ${className}`}
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: [0, 0.5, 0.3, 0.6, 0.2, 0.5, 0],
        scale: [0, 1, 0.9, 1.1, 0.85, 1, 0],
        rotateX: [0, 20, -15, 30, -10, 15, 0],
        rotateY: [0, -15, 25, -10, 20, -5, 0],
      }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

/* ─── Scroll Arrow ─── */

function ScrollArrow() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY < 100);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 0.4 }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2"
    >
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="flex flex-col items-center gap-2"
      >
        <span className="text-xs tracking-widest text-text-muted">SCROLL</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-text-muted">
          <path d="M12 5v14" /><path d="m19 12-7 7-7-7" />
        </svg>
      </motion.div>
    </motion.div>
  );
}

/* ─── Homepage ─── */

export default function Home() {
  return (
    <div
      className="relative min-h-screen bg-bg-primary bg-cover bg-center bg-fixed"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1920&q=80')",
      }}>
      {/* Dark overlay for background readability */}
      <div className="pointer-events-none absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* ═══════ HERO SECTION ═══════ */}
      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6">
        {/* Animated gradient blobs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ x: [0, 60, -40, 80, 0], y: [0, -50, 60, -30, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-1/4 -left-1/4 h-[600px] w-[600px] rounded-full opacity-30 blur-[120px]"
            style={{ background: "radial-gradient(circle, rgba(212,232,74,0.3) 0%, transparent 70%)" }}
          />
          <motion.div
            animate={{ x: [0, -50, 70, -40, 0], y: [0, 60, -40, 50, 0] }}
            transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/3 -right-1/4 h-[500px] w-[500px] rounded-full opacity-25 blur-[120px]"
            style={{ background: "radial-gradient(circle, rgba(74,232,138,0.3) 0%, transparent 70%)" }}
          />
          <motion.div
            animate={{ x: [0, 40, -60, 30, 0], y: [0, -30, 50, -60, 0] }}
            transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-1/4 left-1/3 h-[450px] w-[450px] rounded-full opacity-20 blur-[120px]"
            style={{ background: "radial-gradient(circle, rgba(74,184,232,0.3) 0%, transparent 70%)" }}
          />
        </div>

        {/* Floating geometric shapes */}
        <FloatingSquare className="left-[10%] top-[15%] h-12 w-12 border-accent-yellow/20" delay={0} duration={8} />
        <FloatingCube className="right-[12%] top-[20%] h-8 w-8 border-accent-green/20" delay={1} duration={10} />
        <FloatingSquare className="left-[20%] bottom-[25%] h-6 w-6 border-accent-blue/20" delay={2} duration={7} />
        <FloatingCube className="right-[25%] bottom-[20%] h-10 w-10 border-accent-yellow/20" delay={0.5} duration={9} />
        <FloatingSquare className="left-[5%] top-[45%] h-4 w-4 border-accent-green/20" delay={3} duration={6} />
        <FloatingCube className="right-[8%] top-[55%] h-6 w-6 border-accent-blue/20" delay={1.5} duration={8} />

        {/* Hero content */}
        <div className="relative z-10 mx-auto max-w-5xl text-center">
          {/* Eyebrow */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="mb-6">
            <span className="inline-block animate-fade-slide-up rounded-full border border-accent-yellow/20 bg-accent-yellow/5 px-4 py-1.5 font-mono text-xs tracking-[0.2em] text-accent-yellow">— PERSONAL BLOG —</span>
          </motion.div>

          {/* Staggered headline */}
          <h1 className="mb-6 font-display text-5xl font-bold leading-[1.1] tracking-tight md:text-7xl lg:text-8xl">
            {headlineWords.map((word, i) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 40, rotateX: -20, scale: 0.9, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1, filter: "blur(0px)" }}
                transition={{ duration: 0.7, delay: 0.4 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block mr-[0.25em] text-text-primary"
              >
                {word === "Ideas" || word === "Everything" ? (
                  <span className="text-gradient bg-[length:200%_auto] animate-shimmer">{word}</span>
                ) : word}
              </motion.span>
            ))}
          </h1>

          {/* Subtext */}
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 1.4 }} className="mx-auto mb-10 max-w-xl text-lg leading-relaxed text-text-muted">
            Exploring the intersection of code, design, and mindful living. Every post is a conversation — between ideas, between disciplines, between makers.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 1.6 }} className="flex flex-wrap items-center justify-center gap-4">
            <motion.a href="#featured" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="group relative overflow-hidden rounded-full px-8 py-3.5 font-medium text-bg-primary">
              <span className="absolute inset-0 bg-accent-gradient transition-transform duration-500 group-hover:scale-105" />
              <span className="relative z-10">Read Latest</span>
            </motion.a>
            <motion.a href="/about" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="group relative overflow-hidden rounded-full border border-white/10 px-8 py-3.5 font-medium text-text-primary transition-all duration-300 hover:border-white/20">
              <span className="absolute inset-0 bg-white/0 transition-colors duration-300 group-hover:bg-white/5" />
              <span className="relative z-10">About Me</span>
            </motion.a>
          </motion.div>
        </div>

        <ScrollArrow />
      </section>

      {/* ═══════ BENTO GRID: ABOUT & HIGHLIGHTS ═══════ */}
      <section className="relative overflow-hidden border-t border-white/5 bg-bg-primary">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 h-[500px] w-[500px] rounded-full bg-accent-yellow/5 blur-[150px]" />
          <div className="absolute bottom-1/4 right-1/4 h-[400px] w-[400px] rounded-full bg-accent-blue/5 blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-30px" }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="mb-12 text-center">
            <span className="inline-block animate-fade-slide-up rounded-full border border-accent-green/20 bg-accent-green/5 px-4 py-1.5 font-mono text-xs tracking-[0.2em] text-accent-green">— ABOUT & HIGHLIGHTS —</span>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:grid-rows-[300px_160px_100px_130px]">
            {/* Cell 1: Photo / Portrait */}
            <motion.div
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group relative col-span-1 row-span-2 overflow-hidden rounded-2xl border border-white/5 bg-bg-secondary transition-all duration-500 hover:border-white/10 hover:shadow-[0_0_40px_rgba(212,232,74,0.06)] md:col-span-2"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent-yellow/8 via-accent-green/5 to-accent-blue/10 transition-all duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(212,232,74,0.12),transparent_50%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(74,184,232,0.10),transparent_50%)]" />
              <div className="absolute top-6 right-6 h-20 w-20 rounded-full border border-accent-yellow/10 transition-all duration-500 group-hover:scale-150 group-hover:border-accent-yellow/20" />
              <div className="absolute bottom-10 left-10 h-14 w-14 rounded-lg border border-accent-green/10 transition-all duration-500 delay-75 group-hover:scale-125 group-hover:border-accent-green/20" />

              <div className="relative z-10 flex h-full flex-col md:flex-row">
                <div className="flex items-center justify-center p-8 md:w-2/5 md:p-10">
                  <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }} className="relative">
                    <div className="absolute -inset-3 rounded-full bg-accent-gradient opacity-20 blur-xl transition-all duration-500 group-hover:opacity-40 group-hover:blur-2xl" />
                    <div className="absolute -inset-2 rounded-full border border-accent-yellow/20 transition-all duration-500 group-hover:border-accent-yellow/40 group-hover:scale-105" />
                    <div className="relative flex h-36 w-36 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-accent-yellow/30 via-accent-green/20 to-accent-blue/30 md:h-44 md:w-44">
                      <span className="font-display text-5xl font-bold text-white/90 md:text-6xl">AC</span>
                    </div>
                  </motion.div>
                </div>

                <div className="flex flex-1 flex-col justify-center px-6 pb-8 md:px-0 md:pr-10 md:pb-0">
                  <motion.span initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }} className="mb-2 font-mono text-xs tracking-[0.2em] text-accent-yellow/80">CREATOR & DEVELOPER</motion.span>
                  <motion.h3 initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.4 }} className="font-display text-3xl font-bold text-text-primary md:text-4xl lg:text-5xl">Alex Chen</motion.h3>
                  <motion.p initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.5 }} className="mt-3 max-w-md text-sm leading-relaxed text-text-muted md:text-base">
                    Crafting digital experiences at the intersection of <span className="text-accent-yellow">thoughtful design</span> and <span className="text-accent-green">clean code</span>.
                  </motion.p>
                  <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.6 }} className="mt-5 flex flex-wrap gap-4">
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-yellow/10">
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent-yellow"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                      </div>
                      <span className="text-xs text-text-muted">San Francisco, CA</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-green/10">
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent-green"><rect width="18" height="18" x="3" y="4" rx="2" ry="2" /><line x1="16" x2="16" y1="2" y2="6" /><line x1="8" x2="8" y1="2" y2="6" /><line x1="3" x2="21" y1="10" y2="10" /></svg>
                      </div>
                      <span className="text-xs text-text-muted">Joined 2021</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-blue/10">
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent-blue"><path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" /></svg>
                      </div>
                      <span className="text-xs text-text-muted">Writes about design & code</span>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Cell 2: Stat — Experience */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-30px" }} transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }} className="group relative overflow-hidden rounded-2xl border border-white/5 bg-bg-secondary transition-all duration-500 hover:border-accent-yellow/20 hover:shadow-[0_0_40px_rgba(212,232,74,0.06)]">
              <div className="absolute inset-0 bg-gradient-to-br from-accent-yellow/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative z-10 flex h-full flex-col justify-center p-6">
                <span className="font-display text-3xl font-bold text-accent-yellow md:text-4xl">5+</span>
                <span className="mt-1 text-[10px] tracking-[0.15em] text-text-muted uppercase md:text-xs">Years Experience</span>
              </div>
            </motion.div>

            {/* Cell 3: Stat — Articles */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-30px" }} transition={{ duration: 0.5, delay: 0.25, ease: [0.22, 1, 0.36, 1] }} className="group relative overflow-hidden rounded-2xl border border-white/5 bg-bg-secondary transition-all duration-500 hover:border-accent-green/20 hover:shadow-[0_0_40px_rgba(74,232,138,0.06)]">
              <div className="absolute inset-0 bg-gradient-to-br from-accent-green/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative z-10 flex h-full flex-col justify-center p-6">
                <span className="font-display text-3xl font-bold text-accent-green md:text-4xl">40+</span>
                <span className="mt-1 text-[10px] tracking-[0.15em] text-text-muted uppercase md:text-xs">Articles Written</span>
              </div>
            </motion.div>

            {/* Cell 4: Quote */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-30px" }} transition={{ duration: 0.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }} className="group relative col-span-1 overflow-hidden rounded-2xl border border-white/5 bg-bg-secondary transition-all duration-500 hover:border-accent-blue/20 hover:shadow-[0_0_40px_rgba(74,184,232,0.06)] md:col-span-3">
              <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative z-10 flex h-full flex-col justify-center p-6">
                <p className="text-base italic leading-relaxed text-text-muted md:text-lg">
                  &ldquo;I believe the best products emerge when form meets function&mdash; <span className="text-text-primary">where every pixel tells a story.&rdquo;</span>
                </p>
              </div>
            </motion.div>

            {/* Cell 5: Focus — Design */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-30px" }} transition={{ duration: 0.5, delay: 0.35, ease: [0.22, 1, 0.36, 1] }} className="group relative overflow-hidden rounded-2xl border border-white/5 bg-bg-secondary transition-all duration-500 hover:border-accent-yellow/20 hover:shadow-[0_0_40px_rgba(212,232,74,0.06)]">
              <div className="absolute inset-0 bg-gradient-to-tl from-accent-yellow/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative z-10 flex h-full flex-col justify-center p-6">
                <div className="flex items-center gap-2"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent-yellow/10 text-xs text-accent-yellow">✦</span><span className="text-sm font-medium text-text-primary">Design</span></div>
                <p className="mt-1.5 text-xs leading-relaxed text-text-muted">UI/UX, visual systems, interaction design</p>
              </div>
            </motion.div>

            {/* Cell 6: Focus — Engineering */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-30px" }} transition={{ duration: 0.5, delay: 0.4, ease: [0.22, 1, 0.36, 1] }} className="group relative overflow-hidden rounded-2xl border border-white/5 bg-bg-secondary transition-all duration-500 hover:border-accent-green/20 hover:shadow-[0_0_40px_rgba(74,232,138,0.06)]">
              <div className="absolute inset-0 bg-gradient-to-tl from-accent-green/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative z-10 flex h-full flex-col justify-center p-6">
                <div className="flex items-center gap-2"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent-green/10 text-xs text-accent-green">✦</span><span className="text-sm font-medium text-text-primary">Engineering</span></div>
                <p className="mt-1.5 text-xs leading-relaxed text-text-muted">Full-stack, systems architecture, APIs</p>
              </div>
            </motion.div>

            {/* Cell 7: Focus — Life */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-30px" }} transition={{ duration: 0.5, delay: 0.45, ease: [0.22, 1, 0.36, 1] }} className="group relative overflow-hidden rounded-2xl border border-white/5 bg-bg-secondary transition-all duration-500 hover:border-accent-blue/20 hover:shadow-[0_0_40px_rgba(74,184,232,0.06)]">
              <div className="absolute inset-0 bg-gradient-to-tl from-accent-blue/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative z-10 flex h-full flex-col justify-center p-6">
                <div className="flex items-center gap-2"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent-blue/10 text-xs text-accent-blue">✦</span><span className="text-sm font-medium text-text-primary">Life</span></div>
                <p className="mt-1.5 text-xs leading-relaxed text-text-muted">Mindfulness, creativity, philosophy</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════ CATEGORIES STRIP ═══════ */}
      <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-30px" }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="border-y border-white/5">
        <div className="mx-auto max-w-6xl px-6 py-8">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {categories.map((cat, i) => (
              <motion.button key={cat.name} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ scale: 1.05 }} className="group relative rounded-full border border-white/10 px-5 py-2 transition-all duration-300 hover:border-white/20">
                <span className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-10" style={{ backgroundColor: cat.color }} />
                <span className="relative z-10 text-sm text-text-muted transition-colors duration-300 group-hover:text-text-primary">{cat.name}</span>
                <span className="relative z-10 ml-2 text-xs" style={{ color: cat.color }}>{cat.count}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ═══════ MEET THE CREATOR ═══════ */}
      <section className="mx-auto max-w-6xl px-6 pt-16 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-bg-secondary/40 p-8 md:p-12 backdrop-blur-md"
        >
          {/* Dynamic background glow */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-accent-yellow/10 blur-[80px]" />
          <div className="pointer-events-none absolute -left-20 -bottom-20 h-80 w-80 rounded-full bg-accent-blue/10 blur-[80px]" />

          <div className="relative z-10 flex flex-col items-center gap-8 md:flex-row md:gap-12">
            {/* Premium Circular Avatar */}
            <div className="relative h-36 w-36 flex-shrink-0 md:h-44 md:w-44">
              {/* Pulsing gradient glow */}
              <div className="absolute inset-0 -m-1.5 rounded-full bg-accent-gradient opacity-60 blur-md animate-pulse" />
              {/* Spinning dash ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border-2 border-dashed border-accent-yellow/40"
              />
              {/* Profile photo */}
              <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full border-4 border-bg-secondary bg-gradient-to-br from-accent-yellow/30 via-accent-green/20 to-accent-blue/30">
                <img
                  src="/profile.jpg"
                  alt="Jahanvi Shekhawat"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Profile Info */}
            <div className="flex-1 text-center md:text-left">
              <span className="font-mono text-xs tracking-[0.25em] text-accent-yellow uppercase">
                Meet the Creator
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-text-primary md:text-4xl">
                Jahanvi Shekhawat
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-text-muted md:mx-0">
                Hi! I&apos;m Jahanvi. I&apos;m a developer, designer, and writer focused on building intentional digital spaces. I share thoughts on craft, design systems, and programming, exploring the details that make software feel like home.
              </p>

              {/* Social Links & CTA */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start">
                {/* Contact Button */}
                <a
                  href="mailto:shekhawatjahanvi72@gmail.com"
                  className="group relative overflow-hidden rounded-full px-6 py-2.5 text-sm font-medium text-bg-primary"
                >
                  <span className="absolute inset-0 bg-accent-gradient transition-transform duration-300 group-hover:scale-105" />
                  <span className="relative z-10">Get in Touch</span>
                </a>

                {/* Social icons */}
                <div className="flex items-center gap-3">
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-text-muted transition-all duration-300 hover:border-accent-yellow/30 hover:text-accent-yellow hover:bg-accent-yellow/5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
                  </a>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-text-muted transition-all duration-300 hover:border-accent-yellow/30 hover:text-accent-yellow hover:bg-accent-yellow/5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" /></svg>
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-text-muted transition-all duration-300 hover:border-accent-yellow/30 hover:text-accent-yellow hover:bg-accent-yellow/5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ═══════ FEATURED POST & LATEST ARTICLES ═══════ */}
      <section id="featured" className="mx-auto max-w-6xl px-6 py-20">
        <FeaturedPost
          title="The Art of Systems Thinking"
          slug="the-art-of-systems-thinking"
          excerpt="How interconnected ideas shape better architecture — and why understanding the whole is more important than mastering the parts."
          coverImage={null}
          categories={[{ name: "Engineering", slug: "engineering", color: "#4AE88A" }]}
          authorName="Alex Chen"
          publishedAt="2026-06-01"
          readTime={8}
        />

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mt-20 mb-8">
          <h2 className="font-display text-3xl font-bold text-text-primary">Latest articles</h2>
          <p className="mt-2 text-text-muted">Hand-picked reads to spark your curiosity.</p>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredPosts.map((post) => (
            <motion.div key={post.slug} variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
              <PostCard title={post.title} slug={post.slug} excerpt={post.excerpt} coverImage={null} categories={[{ name: post.tag, slug: post.tag.toLowerCase(), color: post.tagColor }]} author={{ username: "Alex Chen", avatar_url: null }} publishedAt="2026-06-01" readTime={parseInt(post.readTime)} viewCount={post.viewCount} />
            </motion.div>
          ))}
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }} className="mt-10 text-center">
          <a href="/articles" className="group inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm font-medium text-text-muted transition-all duration-300 hover:border-accent-yellow/30 hover:text-accent-yellow">
            View all articles
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-1"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
          </a>
        </motion.div>
      </section>

      {/* ═══════ NEWSLETTER ═══════ */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="glow-border-active glow-border relative overflow-hidden rounded-3xl p-1">
          <div className="relative overflow-hidden rounded-2xl bg-bg-secondary p-10 md:p-16">
            <div className="bg-glow pointer-events-none absolute inset-0" />
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } } }} className="relative z-10 mx-auto max-w-2xl text-center">
              <motion.span variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="font-mono text-xs tracking-[0.3em] text-accent-yellow">STAY IN THE LOOP</motion.span>
              <motion.h2 variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="mt-4 font-display text-3xl font-bold text-text-primary md:text-4xl">Thoughts delivered to your inbox</motion.h2>
              <motion.p variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="mx-auto mt-4 max-w-md text-text-muted">No spam, just thoughtful reflections on code, design, and creative living. Once a week, or whenever inspiration strikes.</motion.p>
              <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="mx-auto mt-8 flex max-w-md gap-3">
                <input type="email" placeholder="your@email.com" className="flex-1 rounded-full border border-white/10 bg-bg-primary px-5 py-3 text-sm text-text-primary placeholder-text-muted outline-none transition-all duration-300 focus:border-accent-yellow/40 focus:shadow-[0_0_20px_rgba(212,232,74,0.1)]" />
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="group relative overflow-hidden rounded-full px-6 py-3 font-medium text-sm text-bg-primary">
                  <span className="absolute inset-0 bg-accent-gradient" />
                  <span className="relative z-10">Subscribe</span>
                </motion.button>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
