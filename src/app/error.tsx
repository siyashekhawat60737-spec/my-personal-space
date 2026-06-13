"use client";

import { motion } from "framer-motion";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-bg-primary px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="mb-6 text-6xl">⚠️</div>
        <h1 className="mb-4 font-display text-4xl font-bold text-text-primary">
          Something went wrong
        </h1>
        <p className="mx-auto mb-8 max-w-md text-text-muted">
          An unexpected error occurred. Please try again, or head back to the
          homepage.
        </p>
        <div className="flex items-center justify-center gap-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={reset}
            className="group relative overflow-hidden rounded-full px-8 py-3 font-medium text-bg-primary"
          >
            <span className="absolute inset-0 bg-accent-gradient" />
            <span className="relative z-10">Try Again</span>
          </motion.button>
          <a
            href="/"
            className="rounded-full border border-white/10 px-8 py-3 font-medium text-text-muted transition-all duration-300 hover:border-white/20 hover:text-text-primary"
          >
            Go Home
          </a>
        </div>
        {error.digest && (
          <p className="mt-8 font-mono text-xs text-text-muted">
            Error ID: {error.digest}
          </p>
        )}
      </motion.div>
    </div>
  );
}
