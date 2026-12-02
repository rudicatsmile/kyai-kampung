import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getSitemapEntries } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.url.replace(/\/$/, "");
  const { sermons, playlists, articles, hasBooks } = await getSitemapEntries();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, changeFrequency: "daily", priority: 1.0 },
    { url: `${baseUrl}/profil`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/galeri`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${baseUrl}/jadwal`, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/ceramah`, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/playlist`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/artikel`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/undang`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/testimoni`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/kontak`, changeFrequency: "monthly", priority: 0.7 },
  ];

  if (hasBooks) {
    staticRoutes.push({
      url: `${baseUrl}/karya-buku`,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  const sermonRoutes: MetadataRoute.Sitemap = sermons.map((item) => ({
    url: `${baseUrl}/ceramah/${item.slug}`,
    lastModified: item.updatedAt,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const playlistRoutes: MetadataRoute.Sitemap = playlists.map((item) => ({
    url: `${baseUrl}/playlist/${item.slug}`,
    lastModified: item.createdAt,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const articleRoutes: MetadataRoute.Sitemap = articles.map((item) => ({
    url: `${baseUrl}/artikel/${item.slug}`,
    lastModified: item.updatedAt,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    ...staticRoutes,
    ...sermonRoutes,
    ...playlistRoutes,
    ...articleRoutes,
  ];
}
