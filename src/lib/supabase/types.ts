export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: Omit<Profile, "created_at">;
        Update: Partial<Omit<Profile, "id">>;
      };
      posts: {
        Row: Post;
        Insert: Omit<Post, "id" | "created_at" | "view_count">;
        Update: Partial<Omit<Post, "id">>;
      };
      categories: {
        Row: Category;
        Insert: Omit<Category, "id">;
        Update: Partial<Omit<Category, "id">>;
      };
      post_categories: {
        Row: PostCategory;
        Insert: Omit<PostCategory, "id">;
        Update: Partial<Omit<PostCategory, "id">>;
      };
      comments: {
        Row: Comment;
        Insert: Omit<Comment, "id" | "created_at">;
        Update: Partial<Omit<Comment, "id">>;
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}

export interface Profile {
  id: string; // UUID, references auth.users
  username: string;
  avatar_url: string | null;
  bio: string | null;
  created_at: string;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string; // Rich text (HTML/MDX)
  cover_image: string | null;
  author_id: string; // references profiles.id
  published_at: string | null;
  is_featured: boolean;
  read_time: number; // in minutes
  view_count: number;
  created_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  color: string | null; // hex color
}

export interface PostCategory {
  id: string;
  post_id: string;
  category_id: string;
}

export interface Comment {
  id: string;
  post_id: string;
  user_id: string; // references profiles.id
  content: string;
  created_at: string;
}

/**
 * Extended types for frontend use with relations
 */
export interface PostWithAuthor extends Post {
  author: Profile;
}

export interface PostWithCategories extends Post {
  categories: Category[];
}

export interface PostWithRelations extends Post {
  author: Profile;
  categories: Category[];
  comments?: CommentWithAuthor[];
}

export interface CommentWithAuthor extends Comment {
  author: Profile;
}
