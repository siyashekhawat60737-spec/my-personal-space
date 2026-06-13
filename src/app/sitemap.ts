import { createClient } from "@/lib/supabase/server";
import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://my-personal-space.vercel.app";

  const supabase = await createClient();
  const { data: posts } = await supabase
    .from("posts")
    .select("slug, published_at, updated_at")
    .not("published_at", "is", null)
    .order("published_at", { ascending: false });

  const { data: categories } = await supabase
    .from("categories")
    .select("slug");

  const postEntries: MetadataRoute.Sitemap = (posts ?? []).map((p: any) => ({
    url: `${baseUrl}/articles/${p.slug}`,
    lastModified: p.updated_at ?? p.published_at,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const categoryEntries: MetadataRoute.Sitemap = (categories ?? []).map(
    (c: any) => ({
      url: `${baseUrl}/categories/${c.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })
  );

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/articles`,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    ...postEntries,
    ...categoryEntries,
  ];
}
