import { MetadataRoute } from "next";
import { CATEGORY_TO_SLUG, getAllPosts, SITE_URL } from "@/lib/blog";

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "hourly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/top-10`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/hot-deals`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    ...Object.values(CATEGORY_TO_SLUG).map((catSlug) => ({
      url: `${SITE_URL}/category/${catSlug}`,
      lastModified: now,
      changeFrequency: "daily" as const,
      priority: 0.8,
    })),
  ];

  const posts = await getAllPosts();
  const postRoutes: MetadataRoute.Sitemap = posts
    .filter((p) => p && (p.slug || p.id))
    .map((post) => ({
      url: `${SITE_URL}/review/${encodeURIComponent(String(post.slug || post.id))}`,
      lastModified: post.created_at ? new Date(post.created_at) : now,
      changeFrequency: "weekly" as const,
      priority: 0.75,
    }));

  return [...staticRoutes, ...postRoutes];
}
