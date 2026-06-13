# MY PERSONAL SPACE ✦

A personal blog built with **Next.js 14 (App Router)**, **Supabase**, **Tailwind CSS**, and **Framer Motion**.

> A dark, glowing digital space for exploring ideas at the intersection of code, design, and mindful living.

---

## ✨ Features

- **Design System** — Deep black background (#0A0A0A), bio-gradient accents (lime yellow → green → cyan), Syne/Inter/JetBrains Mono typography, animated glow effects
- **Blog** — Full CRUD for posts, categories, comments, rich text editing, SEO metadata
- **Auth** — Supabase authentication with email/password + Google OAuth, protected dashboard routes
- **Dashboard** — Post management, stats, markdown editor with live preview and auto-save
- **Global Search** — CMD+K modal with Supabase full-text search, keyboard navigation, recent searches
- **Comments** — Threaded 1-level deep replies, real-time via Supabase Realtime, optimistic UI
- **Performance** — ISR (revalidate: 3600), React `cache()`, loading skeletons, error boundaries
- **SEO** — Dynamic OG metadata, sitemap.xml, robots.txt, JSON-LD structured data (BlogPosting schema)

---

## 🚀 Tech Stack

| Layer          | Technology |
| -------------- | ---------- |
| Framework      | Next.js 14 (App Router) |
| Language       | TypeScript |
| Styling        | Tailwind CSS + CSS Variables |
| Animations     | Framer Motion |
| Database       | Supabase (PostgreSQL) |
| Auth           | Supabase Auth (email/password + Google OAuth) |
| Editor         | @uiw/react-md-editor |
| Deployment     | Vercel (recommended) |

---

## 📋 Prerequisites

- Node.js 18+
- A [Supabase](https://supabase.com) project
- A [Google OAuth](https://console.cloud.google.com/apis/credentials) client (optional, for social login)

---

## 🔧 Environment Variables

Copy the example env file and fill in your values:

```bash
cp .env.local.example .env.local
```

| Variable | Description |
| -------- | ----------- |
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL (find in Settings → API) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon/public key (Settings → API) |

### Optional OAuth

For Google OAuth to work, configure the following in your Supabase Dashboard → Authentication → Providers:

1. Enable Google provider
2. Set the Client ID and Client Secret from Google Cloud Console
3. Add the redirect URL: `https://your-domain.com/api/auth/callback`

---

## 🗄️ Database Setup

1. Go to your Supabase project → **SQL Editor**
2. Open `schema.sql` from the project root
3. Run the entire file — it creates all tables, indexes, RLS policies, and the auto-profile trigger

The schema includes:

- `profiles` — Extends auth.users with username, avatar, bio
- `posts` — Full blog posts with metadata (slug, read time, view count, featured flag)
- `categories` — Taxonomy with name, slug, color
- `post_categories` — Many-to-many join table
- `comments` — Threaded comments with parent_id for replies

### Row Level Security

All tables have RLS enabled with sensible policies:
- Posts are visible to everyone when published
- Authors can only edit/delete their own posts
- Comments are public, but only the author can edit/delete
- Profiles auto-create on user signup via a database trigger

---

## 🏗️ Local Development

```bash
# Install dependencies
npm install

# Copy env vars (fill in your Supabase credentials)
cp .env.local.example .env.local

# Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🏗️ Project Structure

```
src/
├── app/
│   ├── articles/          # Article listing & detail pages
│   │   └── [slug]/        # Dynamic article route (ISR: 3600s)
│   ├── articles/loading.tsx
│   ├── auth/              # Sign in / Sign up page
│   ├── dashboard/         # Protected dashboard (posts table, editor)
│   │   ├── new/           # New post editor
│   │   └── DashboardClient.tsx
│   ├── profile/[username] # User profile pages
│   ├── categories/[slug]  # Category listing pages
│   ├── search/            # Search results page
│   ├── about/             # About page
│   ├── layout.tsx         # Root layout (Navbar, Footer, noise overlay)
│   ├── sitemap.ts         # Auto-generated sitemap
│   ├── robots.ts          # Robots.txt
│   ├── loading.tsx        # Global loading skeleton
│   ├── error.tsx          # Error boundary
│   └── not-found.tsx      # Custom 404 page
├── components/
│   ├── blog/              # PostCard, CategoriesBar, Comments, etc.
│   ├── layout/            # Navbar, Footer
│   └── ui/                # SearchModal, ReadingProgressBar, BackToTop, JsonLd
├── hooks/                 # useUser (auth context)
└── lib/
    └── supabase/          # Client, Server, Middleware, Types, cache helpers
```

---

## 🚢 Deploy to Vercel

1. Push your repo to GitHub
2. Go to [vercel.com](https://vercel.com) and import the repository
3. Set the following environment variables in Vercel:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy! Vercel will auto-detect the Next.js config

> **Note:** If using Google OAuth, you'll need to add your Vercel production domain to:
> - Supabase Auth → Settings → Additional Redirect URLs
> - Google Cloud Console → OAuth redirect URIs

---

## 📝 Scripts

```bash
npm run dev      # Start development server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

---

## 🎨 Design Tokens

| Token | Value |
| ----- | ----- |
| `--color-bg-primary` | `#0A0A0A` |
| `--color-bg-secondary` | `#111111` |
| `--color-accent-yellow` | `#D4E84A` |
| `--color-accent-green` | `#4AE88A` |
| `--color-accent-blue` | `#4AB8E8` |
| `--color-accent-gradient` | `linear-gradient(135deg, #D4E84A, #4AE88A, #4AB8E8)` |
| `--color-text-primary` | `#F5F5F0` |
| `--color-text-muted` | `#888880` |

---

## 📄 License

MIT — feel free to use this as a starting point for your own personal space.

---

_Built with [Next.js](https://nextjs.org) & ☕_
