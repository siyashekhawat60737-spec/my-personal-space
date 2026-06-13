"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface Category {
  name: string;
  slug: string;
  count: number;
  color: string | null;
}

interface CategoriesBarProps {
  categories: Category[];
  activeSlug?: string;
  onSelect?: (slug: string | null) => void;
}

export default function CategoriesBar({
  categories,
  activeSlug,
  onSelect,
}: CategoriesBarProps) {
  return (
    <div className="overflow-x-auto scrollbar-none">
      <div className="flex gap-2 pb-2">
        {/* "All" pill */}
        <button
          onClick={() => onSelect?.(null)}
          className="relative shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300"
        >
          {!activeSlug && (
            <motion.span
              layoutId="activeCategory"
              className="absolute inset-0 rounded-full bg-accent-gradient"
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          )}
          <span
            className={cn(
              "relative z-10",
              !activeSlug
                ? "text-bg-primary"
                : "text-text-muted hover:text-text-primary"
            )}
          >
            All
          </span>
          <span
            className={cn(
              "relative z-10 ml-1.5 text-xs",
              !activeSlug ? "text-bg-primary/70" : "text-text-muted"
            )}
          >
            {categories.reduce((sum, c) => sum + c.count, 0)}
          </span>
        </button>

        {categories.map((cat) => (
          <button
            key={cat.slug}
            onClick={() => onSelect?.(cat.slug)}
            className="relative shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300"
          >
            {activeSlug === cat.slug && (
              <motion.span
                layoutId="activeCategory"
                className="absolute inset-0 rounded-full"
                style={{
                  background: `linear-gradient(135deg, ${cat.color || "#D4E84A"}CC, ${cat.color || "#D4E84A"}66)`,
                }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span
              className={cn(
                "relative z-10",
                activeSlug === cat.slug
                  ? "text-bg-primary"
                  : "text-text-muted hover:text-text-primary"
              )}
            >
              {cat.name}
            </span>
            <span
              className={cn(
                "relative z-10 ml-1.5 text-xs",
                activeSlug === cat.slug ? "text-bg-primary/70" : "text-text-muted"
              )}
            >
              {cat.count}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
