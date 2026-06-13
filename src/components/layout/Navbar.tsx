"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import SearchModal from "@/components/ui/SearchModal";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Articles", href: "/articles" },
  { label: "Categories", href: "/categories" },
  { label: "About", href: "/about" },
];

const mockUsernames = ["Jane", "Bob", "Alice", "Dave", "Luna", "Finn", "Nova", "Kai"];

function getRandomUsername() {
  return mockUsernames[Math.floor(Math.random() * mockUsernames.length)];
}

function DropdownIcon({ type }: { type: string }) {
  const iconProps = {
    xmlns: "http://www.w3.org/2000/svg" as const,
    width: 15,
    height: 15,
    viewBox: "0 0 24 24" as const,
    fill: "none" as const,
    stroke: "currentColor" as const,
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (type) {
    case "user":
      return (
        <svg {...iconProps}>
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      );
    case "grid":
      return (
        <svg {...iconProps}>
          <rect width="7" height="7" x="3" y="3" rx="1" />
          <rect width="7" height="7" x="14" y="3" rx="1" />
          <rect width="7" height="7" x="3" y="14" rx="1" />
          <rect width="7" height="7" x="14" y="14" rx="1" />
        </svg>
      );
    case "logout":
      return (
        <svg {...iconProps}>
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <polyline points="16 17 21 12 16 7" />
          <line x1="21" x2="9" y1="12" y2="12" />
        </svg>
      );
    default:
      return null;
  }
}

const dropdownItems = [
  { label: "Profile", href: "/profile", icon: "user" },
  { label: "Dashboard", href: "/dashboard", icon: "grid" },
  { label: "Sign Out", href: null, icon: "logout" },
] as const;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [mockUsername, setMockUsername] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleToggleLogin = () => {
    if (isLoggedIn) {
      setIsLoggedIn(false);
      setMockUsername("");
    } else {
      setIsLoggedIn(true);
      setMockUsername(getRandomUsername());
    }
  };

  const handleAvatarClick = () => {
    if (isLoggedIn) {
      setDropdownOpen((prev) => !prev);
    } else {
      handleToggleLogin();
    }
  };

  /* Close dropdown on outside click */
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    if (dropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [dropdownOpen]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <SearchModal />
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-bg-primary/70 backdrop-blur-xl border-b border-white/5 py-3"
            : "bg-transparent py-5"
        )}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6">
          {/* Logo */}
          <a
            href="/"
            className="group relative font-display text-lg font-bold tracking-wide"
          >
            <span className="text-gradient bg-[length:200%_100%] animate-shimmer">
              MY PERSONAL SPACE
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
              className="group relative text-sm text-text-muted transition-colors duration-300 hover:text-text-primary"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent-gradient transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Desktop Right */}
          <div className="hidden items-center gap-3 md:flex">
            {/* Search */}
            <button
              aria-label="Search"
              className="flex h-9 w-9 items-center justify-center rounded-full text-text-muted transition-colors duration-300 hover:text-text-primary hover:bg-white/5"
            >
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
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </button>

            {/* ── Login / Avatar Button ── */}
            <div ref={dropdownRef} className="relative">
              <motion.button
                onClick={handleAvatarClick}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                aria-label={isLoggedIn ? "Open user menu" : "Sign in"}
                aria-expanded={isLoggedIn ? dropdownOpen : undefined}
                className={cn(
                  "group relative overflow-hidden rounded-full px-4 py-2 text-sm font-medium transition-all duration-500",
                  isLoggedIn
                    ? "border border-white/10 text-text-muted hover:border-white/20 hover:text-text-primary"
                    : "border border-accent-yellow/20 text-accent-yellow hover:border-accent-yellow/40 hover:shadow-[0_0_20px_rgba(212,232,74,0.1)]"
                )}
              >
                {/* Background glow on hover */}
                <span
                  className={cn(
                    "absolute inset-0 rounded-full opacity-0 transition-opacity duration-500",
                    isLoggedIn
                      ? "bg-gradient-to-r from-white/5 to-transparent group-hover:opacity-100"
                      : "bg-gradient-to-r from-accent-yellow/5 to-transparent group-hover:opacity-100"
                  )}
                />

                {/* Content */}
                <AnimatePresence mode="wait">
                  <span key={isLoggedIn ? "signed-in" : "signed-out"} className="relative z-10 flex items-center gap-2">
                    {/* Icon */}
                    <motion.span
                      key={isLoggedIn ? "avatar-icon" : "login-icon"}
                      initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                      animate={{ rotate: 0, opacity: 1, scale: 1 }}
                      exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="flex"
                    >
                      {isLoggedIn ? (
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent-yellow/20 text-[11px] font-bold text-accent-yellow ring-1 ring-accent-yellow/30">
                          {mockUsername.charAt(0)}
                        </span>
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
                          <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                          <polyline points="10 17 15 12 10 7" />
                          <line x1="15" x2="3" y1="12" y2="12" />
                        </svg>
                      )}
                    </motion.span>

                    {/* Text */}
                    <motion.span
                      key={isLoggedIn ? "user-text" : "signin-text"}
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -10, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      {isLoggedIn ? mockUsername : "Sign In"}
                    </motion.span>

                    {/* Chevron when logged in */}
                    {isLoggedIn && (
                      <motion.svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        animate={{ rotate: dropdownOpen ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="text-text-muted"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </motion.svg>
                    )}
                  </span>
                </AnimatePresence>
              </motion.button>

              {/* ── Dropdown Menu ── */}
              <AnimatePresence>
                {dropdownOpen && isLoggedIn && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.96 }}
                    transition={{ duration: 0.15, ease: "easeOut" }}
                    className="absolute right-0 top-full mt-2 w-44 overflow-hidden rounded-xl border border-white/10 bg-bg-secondary/95 backdrop-blur-xl shadow-2xl"
                  >
                    {/* User info header */}
                    <div className="border-b border-white/5 px-4 py-3">
                      <p className="text-sm font-medium text-text-primary">{mockUsername}</p>
                      <p className="font-mono text-[11px] text-text-muted">{mockUsername.toLowerCase()}@example.com</p>
                    </div>

                    {/* Menu items */}
                    {dropdownItems.map((item, i) => (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.05 * i, duration: 0.15 }}
                      >
                        {item.href ? (
                          <a
                            href={item.href}
                            onClick={() => setDropdownOpen(false)}
                            className="group flex items-center gap-3 px-4 py-2.5 text-sm text-text-muted transition-all duration-200 hover:bg-white/5 hover:text-text-primary"
                          >
                            <DropdownIcon type={item.icon} />
                            {item.label}
                          </a>
                        ) : (
                          <button
                            onClick={() => {
                              handleToggleLogin();
                              setDropdownOpen(false);
                            }}
                            className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-red-400 transition-all duration-200 hover:bg-red-500/10"
                          >
                            <DropdownIcon type="logout" />
                            Sign Out
                          </button>
                        )}
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Write button */}
            <a
              href="/write"
              className="group relative overflow-hidden rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 hover:shadow-[0_0_20px_rgba(212,232,74,0.15)]"
            >
              <span className="absolute inset-0 rounded-full bg-accent-gradient opacity-30 transition-opacity duration-300 group-hover:opacity-60" />
              <span className="absolute inset-[1px] rounded-full bg-bg-primary transition-colors duration-300 group-hover:bg-bg-secondary" />
              <span className="relative z-10 text-accent-yellow">Write</span>
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            aria-label="Toggle menu"
            onClick={() => setMobileOpen(true)}
            className="flex flex-col items-center justify-center gap-1.5 md:hidden"
          >
            <span
              className={cn(
                "block h-px w-6 bg-text-primary transition-all duration-300"
              )}
            />
            <span
              className={cn(
                "block h-px w-6 bg-text-primary transition-all duration-300"
              )}
            />
          </button>
        </nav>
      </motion.header>

      {/* ─── Full-Screen Mobile Overlay ─── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] flex flex-col bg-bg-primary/95 backdrop-blur-2xl md:hidden"
          >
            {/* Close button */}
            <div className="flex justify-end px-6 pt-5 pb-8">
              <button
                aria-label="Close menu"
                onClick={() => setMobileOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full text-text-primary transition-colors hover:bg-white/5"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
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
            </div>

            {/* Nav links */}
            <nav className="flex flex-1 flex-col items-center justify-center gap-10">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  onClick={() => setMobileOpen(false)}
                  className="font-display text-4xl font-bold tracking-tight text-text-primary transition-colors duration-300 hover:text-accent-yellow"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            {/* Bottom CTAs */}
            <div className="flex flex-col items-center gap-4 px-6 pb-12">
              {/* Mobile login button */}                <motion.button
                onClick={() => {
                  handleToggleLogin();
                  setMobileOpen(false);
                }}
                whileTap={{ scale: 0.97 }}
                aria-label={isLoggedIn ? "Sign out" : "Sign in"}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-8 py-3 font-medium transition-all duration-300",
                  isLoggedIn
                    ? "border-white/10 text-text-muted hover:border-red-500/40 hover:text-red-400"
                    : "border-accent-yellow/30 text-accent-yellow hover:border-accent-yellow/60 hover:bg-accent-yellow/10"
                )}
              >
                {isLoggedIn ? (
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-yellow/20 text-xs font-bold text-accent-yellow ring-1 ring-accent-yellow/30">
                    {mockUsername.charAt(0)}
                  </span>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                    <polyline points="10 17 15 12 10 7" />
                    <line x1="15" x2="3" y1="12" y2="12" />
                  </svg>
                )}
                {isLoggedIn ? "Sign Out" : "Sign In"}
              </motion.button>

              <a
                href="/write"
                className="inline-block rounded-full border border-accent-yellow/30 px-8 py-3 font-medium text-accent-yellow transition-all duration-300 hover:border-accent-yellow/60 hover:bg-accent-yellow/10"
              >
                Start Writing
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
