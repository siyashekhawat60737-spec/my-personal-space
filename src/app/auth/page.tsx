"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type AuthMode = "signin" | "signup";

export default function AuthPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") ?? "dashboard";
  const supabase = createClient();

  const [mode, setMode] = useState<AuthMode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleEmailAuth = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setLoading(true);
      setError(null);

      try {
        if (mode === "signup") {
          const { error: signUpError } = await supabase.auth.signUp({
            email,
            password,
            options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
          });
          if (signUpError) throw signUpError;
          // Show success message
          setError("Check your email to confirm your account!");
        } else {
          const { error: signInError } = await supabase.auth.signInWithPassword({
            email,
            password,
          });
          if (signInError) throw signInError;
          router.push(`/${redirect}`);
          router.refresh();
        }
      } catch (err: any) {
        setError(err.message || "An error occurred");
      } finally {
        setLoading(false);
      }
    },
    [mode, email, password, supabase, router, redirect]
  );

  const handleGoogleAuth = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { error: oAuthError } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: `${window.location.origin}/api/auth/callback` },
      });
      if (oAuthError) throw oAuthError;
    } catch (err: any) {
      setError(err.message || "An error occurred");
      setLoading(false);
    }
  }, [supabase]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-bg-primary px-6">
      {/* Background glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-yellow/5 blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glow-border-active glow-border relative w-full max-w-md overflow-hidden rounded-2xl p-1"
      >
        <div className="rounded-xl bg-bg-secondary p-8">
          {/* Logo */}
          <div className="mb-8 text-center">
            <a href="/" className="font-display text-xl font-bold tracking-wide">
              <span className="text-gradient">MY PERSONAL SPACE</span>
            </a>
          </div>

          {/* Tab toggle */}
          <div className="relative mb-8 flex rounded-full border border-white/10 p-1">
            {(["signin", "signup"] as AuthMode[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setMode(tab)}
                className="relative flex-1 rounded-full py-2.5 text-sm font-medium transition-colors duration-300"
              >
                {mode === tab && (
                  <motion.span
                    layoutId="authTab"
                    className="absolute inset-0 rounded-full bg-accent-gradient"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span
                  className={`relative z-10 ${
                    mode === tab ? "text-bg-primary" : "text-text-muted"
                  }`}
                >
                  {tab === "signin" ? "Sign In" : "Sign Up"}
                </span>
              </button>
            ))}
          </div>

          {/* Error / Success */}
          <AnimatePresence>
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className={`mb-4 text-center text-sm ${
                  error.includes("Check your email")
                    ? "text-accent-green"
                    : "text-red-400"
                }`}
              >
                {error}
              </motion.p>
            )}
          </AnimatePresence>

          {/* Form */}
          <form onSubmit={handleEmailAuth} className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-medium text-text-muted"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full rounded-xl border border-white/10 bg-bg-primary px-4 py-3 text-sm text-text-primary placeholder-text-muted outline-none transition-all duration-300 focus:border-accent-yellow/30 focus:shadow-[0_0_20px_rgba(212,232,74,0.08)]"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-sm font-medium text-text-muted"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                minLength={6}
                className="w-full rounded-xl border border-white/10 bg-bg-primary px-4 py-3 text-sm text-text-primary placeholder-text-muted outline-none transition-all duration-300 focus:border-accent-yellow/30 focus:shadow-[0_0_20px_rgba(212,232,74,0.08)]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="group relative w-full overflow-hidden rounded-xl py-3 text-sm font-medium text-bg-primary transition-all duration-300 disabled:opacity-60"
            >
              <span className="absolute inset-0 bg-accent-gradient" />
              <span className="relative z-10">
                {loading
                  ? "Loading..."
                  : mode === "signin"
                  ? "Sign In"
                  : "Create Account"}
              </span>
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-white/10" />
            <span className="text-xs text-text-muted">or</span>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          {/* Google OAuth */}
          <button
            onClick={handleGoogleAuth}
            disabled={loading}
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-white/10 px-4 py-3 text-sm font-medium text-text-primary transition-all duration-300 hover:border-white/20 hover:bg-white/5 disabled:opacity-60"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            Continue with Google
          </button>

          {/* Toggle hint */}
          <p className="mt-6 text-center text-xs text-text-muted">
            {mode === "signin" ? (
              <>
                Don&apos;t have an account?{" "}
                <button
                  onClick={() => setMode("signup")}
                  className="text-accent-yellow transition-colors hover:text-accent-green"
                >
                  Sign up
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button
                  onClick={() => setMode("signin")}
                  className="text-accent-yellow transition-colors hover:text-accent-green"
                >
                  Sign in
                </button>
              </>
            )}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
