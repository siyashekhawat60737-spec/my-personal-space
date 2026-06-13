-- ============================================================
-- My Personal Space — Database Schema
-- Supabase SQL (PostgreSQL)
-- ============================================================

-- 0. Extensions
-- ============================================================
create extension if not exists "pgcrypto";

-- 1. Profiles (extends auth.users)
-- ============================================================
create table if not exists public.profiles (
  id          uuid        primary key references auth.users(id) on delete cascade,
  username    text        unique not null,
  avatar_url  text,
  bio         text,
  created_at  timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Profiles are viewable by everyone"
  on public.profiles for select
  using (true);

create policy "Users can insert their own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- 2. Posts
-- ============================================================
create table if not exists public.posts (
  id            uuid        primary key default gen_random_uuid(),
  title         text        not null,
  slug          text        unique not null,
  excerpt       text,
  content       text        not null default '',
  cover_image   text,
  author_id     uuid        not null references public.profiles(id) on delete cascade,
  published_at  timestamptz,
  is_featured   boolean     not null default false,
  read_time     integer     not null default 1, -- minutes
  view_count    integer     not null default 0,
  created_at    timestamptz not null default now()
);

alter table public.posts enable row level security;

create policy "Posts are viewable by everyone (published)"
  on public.posts for select
  using (published_at is not null or auth.uid() = author_id);

create policy "Authors can insert their own posts"
  on public.posts for insert
  with check (auth.uid() = author_id);

create policy "Authors can update their own posts"
  on public.posts for update
  using (auth.uid() = author_id);

create policy "Authors can delete their own posts"
  on public.posts for delete
  using (auth.uid() = author_id);

-- 3. Categories
-- ============================================================
create table if not exists public.categories (
  id    uuid        primary key default gen_random_uuid(),
  name  text        not null,
  slug  text        unique not null,
  color text        -- hex color, e.g. '#D4E84A'
);

alter table public.categories enable row level security;

create policy "Categories are viewable by everyone"
  on public.categories for select
  using (true);

create policy "Authenticated users can insert categories"
  on public.categories for insert
  with check (auth.role() = 'authenticated');

create policy "Authenticated users can update categories"
  on public.categories for update
  using (auth.role() = 'authenticated');

create policy "Authenticated users can delete categories"
  on public.categories for delete
  using (auth.role() = 'authenticated');

-- 4. Post <-> Category (many-to-many)
-- ============================================================
create table if not exists public.post_categories (
  id          uuid primary key default gen_random_uuid(),
  post_id     uuid not null references public.posts(id) on delete cascade,
  category_id uuid not null references public.categories(id) on delete cascade,
  unique(post_id, category_id)
);

alter table public.post_categories enable row level security;

create policy "Post categories are viewable by everyone"
  on public.post_categories for select
  using (true);

create policy "Authors can manage post categories for their posts"
  on public.post_categories for insert
  with check (
    exists (
      select 1 from public.posts
      where posts.id = post_id and posts.author_id = auth.uid()
    )
  );

create policy "Authors can delete post categories for their posts"
  on public.post_categories for delete
  using (
    exists (
      select 1 from public.posts
      where posts.id = post_id and posts.author_id = auth.uid()
    )
  );

-- 5. Comments
-- ============================================================
create table if not exists public.comments (
  id         uuid        primary key default gen_random_uuid(),
  post_id    uuid        not null references public.posts(id) on delete cascade,
  user_id    uuid        not null references public.profiles(id) on delete cascade,
  content    text        not null,
  created_at timestamptz not null default now()
);

alter table public.comments enable row level security;

create policy "Comments are viewable by everyone"
  on public.comments for select
  using (true);

create policy "Authenticated users can comment"
  on public.comments for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own comments"
  on public.comments for update
  using (auth.uid() = user_id);

create policy "Users can delete their own comments"
  on public.comments for delete
  using (auth.uid() = user_id);

-- 6. Indexes
-- ============================================================
create index if not exists idx_posts_author_id     on public.posts(author_id);
create index if not exists idx_posts_slug          on public.posts(slug);
create index if not exists idx_posts_published_at  on public.posts(published_at desc);
create index if not exists idx_posts_featured      on public.posts(is_featured) where is_featured = true;
create index if not exists idx_comments_post_id    on public.comments(post_id);
create index if not exists idx_post_categories_post_id    on public.post_categories(post_id);
create index if not exists idx_post_categories_category_id on public.post_categories(category_id);

-- 7. Triggers
-- ============================================================
-- Auto-create profile on user signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, username, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'username', 'user_' || substr(new.id::text, 1, 8)),
    new.raw_user_meta_data ->> 'avatar_url'
  );
  return new;
end;
$$;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
