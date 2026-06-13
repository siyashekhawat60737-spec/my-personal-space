"use client";

import { motion } from "framer-motion";

const skills = [
  { name: "React / Next.js", color: "#D4E84A" },
  { name: "TypeScript", color: "#4AE88A" },
  { name: "Supabase", color: "#4AB8E8" },
  { name: "Tailwind CSS", color: "#D4E84A" },
  { name: "Node.js", color: "#4AE88A" },
  { name: "PostgreSQL", color: "#4AB8E8" },
  { name: "Framer Motion", color: "#E8A84A" },
  { name: "Figma", color: "#E84A8A" },
  { name: "GraphQL", color: "#D4E84A" },
  { name: "Docker", color: "#4AB8E8" },
];

const timeline = [
  {
    year: "2026",
    title: "Building My Personal Space",
    description: "Launched a personal blog exploring code, design, and mindful living.",
  },
  {
    year: "2025",
    title: "Full-Stack Development",
    description: "Deep dive into Next.js, Supabase, and modern full-stack architecture.",
  },
  {
    year: "2024",
    title: "Design Systems",
    description: "Focused on creating cohesive, scalable design systems with Tailwind and Framer Motion.",
  },
  {
    year: "2023",
    title: "The Journey Begins",
    description: "Started exploring the intersection of technology and creative expression.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-bg-primary pt-28">
      <div className="mx-auto max-w-4xl px-6 pb-24">
        {/* Bio section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <span className="mb-4 inline-block font-mono text-xs tracking-[0.2em] text-accent-yellow">
            ABOUT
          </span>
          <h1 className="mb-6 font-display text-4xl font-bold leading-tight text-text-primary md:text-5xl">
            Crafting digital experiences
            <br />
            <span className="text-gradient">with intention</span>
          </h1>
          <div className="max-w-2xl space-y-4 text-base leading-relaxed text-text-muted">
            <p>
              I&apos;m a developer and designer passionate about building
              beautiful, functional digital spaces. This blog is my playground
              — a place where I explore ideas at the intersection of code,
              design, and mindful living.
            </p>
            <p>
              Every project is an opportunity to learn something new, to push
              the boundaries of what&apos;s possible, and to create something
              that resonates. I believe in the power of simplicity, the beauty
              of well-crafted systems, and the importance of spaces that feel
              like home.
            </p>
          </div>
        </motion.div>

        {/* Skills */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="mb-6 font-display text-2xl font-bold text-text-primary">
            Skills &amp; Interests
          </h2>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill, i) => (
              <motion.span
                key={skill.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-full px-4 py-2 font-mono text-xs tracking-wide transition-all duration-300 hover:scale-105"
                style={{
                  backgroundColor: `${skill.color}15`,
                  color: skill.color,
                  border: `1px solid ${skill.color}30`,
                }}
              >
                {skill.name}
              </motion.span>
            ))}
          </div>
        </motion.section>

        {/* Timeline */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="mb-8 font-display text-2xl font-bold text-text-primary">
            Timeline
          </h2>
          <div className="space-y-8">
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative pl-8 before:absolute before:left-0 before:top-2 before:h-3 before:w-3 before:rounded-full before:border-2 before:border-accent-yellow before:bg-bg-primary"
              >
                {/* Vertical line */}
                {i < timeline.length - 1 && (
                  <div className="absolute left-[5px] top-5 bottom-0 w-px bg-white/5" />
                )}
                <span className="font-mono text-xs tracking-wider text-accent-yellow">
                  {item.year}
                </span>
                <h3 className="mt-1 font-display text-lg font-semibold text-text-primary">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-text-muted">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
}
