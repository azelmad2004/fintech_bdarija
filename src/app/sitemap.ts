import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/utils";
import { getSitemapData } from "@/sanity/fetch";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const data = await getSitemapData();

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/articles",
    "/categories",
    "/authors",
    "/search",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/editorial-policy",
  ].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/articles" ? "daily" : "monthly",
    priority: route === "" ? 1.0 : route === "/articles" ? 0.9 : 0.7,
  }));

  const articleRoutes: MetadataRoute.Sitemap = data.articles.map((article) => ({
    url: `${siteUrl}/articles/${article.slug}`,
    lastModified: new Date(article.updatedAt || article.publishedAt || Date.now()),
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const categoryRoutes: MetadataRoute.Sitemap = data.categories.map((cat) => ({
    url: `${siteUrl}/category/${cat.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.75,
  }));

  const authorRoutes: MetadataRoute.Sitemap = data.authors.map((author) => ({
    url: `${siteUrl}/author/${author.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.65,
  }));

  return [...staticRoutes, ...articleRoutes, ...categoryRoutes, ...authorRoutes];
}
