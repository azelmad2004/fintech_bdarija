import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/utils";
import {
  getAcademyCourses,
  getLatestCarouselPosts,
  getSitemapData,
} from "@/sanity/fetch";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const [data, carouselPosts, courses] = await Promise.all([
    getSitemapData(),
    getLatestCarouselPosts(100),
    getAcademyCourses(),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/articles",
    "/posts",
    "/learn",
    "/markets",
    "/markets/stocks",
    "/markets/indices",
    "/markets/sectors",
    "/markets/dividends",
    "/markets/ipo",
    "/categories",
    "/authors",
    "/search",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/editorial-policy",
    "/corrections",
    "/advertise",
    "/partnerships",
    "/contribute",
  ].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency:
      route === "" || route === "/articles" || route === "/posts" || route === "/learn"
        ? "daily"
        : "monthly",
    priority: route === "" ? 1.0 : route === "/articles" || route === "/learn" ? 0.9 : 0.7,
  }));

  const articleRoutes: MetadataRoute.Sitemap = data.articles.map((article) => ({
    url: `${siteUrl}/articles/${article.slug}`,
    lastModified: new Date(article.updatedAt || article.publishedAt || Date.now()),
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const postRoutes: MetadataRoute.Sitemap = carouselPosts.map((post) => ({
    url: `${siteUrl}/posts/${post.slug}`,
    lastModified: new Date(post.publishedAt || Date.now()),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const courseRoutes: MetadataRoute.Sitemap = courses.map((course) => ({
    url: `${siteUrl}/learn/${course.slug}`,
    lastModified: new Date(),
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

  return [
    ...staticRoutes,
    ...articleRoutes,
    ...postRoutes,
    ...courseRoutes,
    ...categoryRoutes,
    ...authorRoutes,
  ];
}
