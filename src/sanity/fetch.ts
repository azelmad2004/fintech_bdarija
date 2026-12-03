import { draftMode } from "next/headers";
import { getPreviewSanityClient, getSanityClient } from "./client";
import { isSanityConfigured } from "./env";
import {
  ADJACENT_ARTICLES_QUERY,
  ALL_AUTHORS_QUERY,
  ALL_CATEGORIES_QUERY,
  ARTICLE_BY_SLUG_PREVIEW_QUERY,
  ARTICLE_BY_SLUG_PUBLIC_QUERY,
  ARTICLE_CARD_FIELDS,
  ARTICLES_BY_CATEGORY_QUERY,
  AUTHOR_BY_SLUG_QUERY,
  ACADEMY_CATEGORIES_QUERY,
  ACADEMY_COURSE_BY_SLUG_QUERY,
  ACADEMY_COURSES_QUERY,
  ACADEMY_LESSON_BY_SLUG_QUERY,
  BREAKING_ARTICLES_QUERY,
  CAROUSEL_POST_BY_SLUG_QUERY,
  CAROUSEL_POSTS_QUERY,
  CATEGORY_BY_SLUG_QUERY,
  EDITORS_PICK_ARTICLES_QUERY,
  EXPLAINER_ARTICLES_QUERY,
  FEATURED_ARTICLES_QUERY,
  LATEST_ARTICLES_QUERY,
  PUBLIC_ARTICLE_FILTER,
  RELATED_ARTICLES_QUERY,
  SEARCH_ARTICLES_QUERY,
  SITE_SETTINGS_QUERY,
  SITEMAP_DATA_QUERY,
  TRENDING_ARTICLES_QUERY,
} from "./queries";
import { DEFAULT_SITE_SETTINGS } from "@/lib/demo-content";
import type {
  ArticleDetail,
  ArticleSummary,
  Author,
  Category,
  PaginatedArticlesResult,
  SiteSettings,
} from "./types";

async function safeIsDraftMode(): Promise<boolean> {
  try {
    const dm = await draftMode();
    return dm.isEnabled;
  } catch {
    return false;
  }
}

async function runSanityQuery<T>(
  query: string,
  params: Record<string, unknown> = {},
  options: { revalidate?: number; tags?: string[]; allowPreview?: boolean } = {},
): Promise<T | null> {
  if (!isSanityConfigured()) return null;

  const isDraft = options.allowPreview ? await safeIsDraftMode() : false;
  const client = isDraft ? getPreviewSanityClient() : getSanityClient();
  if (!client) return null;

  try {
    const result = await client.fetch<T>(query, params, {
      next: isDraft
        ? { revalidate: 0 }
        : {
            revalidate: options.revalidate ?? 60,
            tags: options.tags,
          },
    });
    return result;
  } catch (error) {
    console.error("[Sanity fetch error]", error);
    return null;
  }
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const settings = await runSanityQuery<SiteSettings>(
    SITE_SETTINGS_QUERY,
    {},
    { revalidate: 120, tags: ["siteSettings"] },
  );

  if (!settings) return DEFAULT_SITE_SETTINGS;

  return {
    ...DEFAULT_SITE_SETTINGS,
    ...settings,
    headerAnnouncement: {
      ...DEFAULT_SITE_SETTINGS.headerAnnouncement,
      ...settings.headerAnnouncement,
    },
    newsletterInfo: {
      ...DEFAULT_SITE_SETTINGS.newsletterInfo,
      ...settings.newsletterInfo,
    },
    footerContent: {
      ...DEFAULT_SITE_SETTINGS.footerContent,
      ...settings.footerContent,
    },
  };
}

export async function getAllCategories(): Promise<Category[]> {
  const categories = await runSanityQuery<Category[]>(
    ALL_CATEGORIES_QUERY,
    {},
    { revalidate: 120, tags: ["category", "article"] },
  );
  return categories ?? [];
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const category = await runSanityQuery<Category>(
    CATEGORY_BY_SLUG_QUERY,
    { slug },
    { revalidate: 120, tags: ["category", "article"] },
  );
  return category ?? null;
}

export async function getLatestArticles(limit = 12): Promise<ArticleSummary[]> {
  const articles = await runSanityQuery<ArticleSummary[]>(
    LATEST_ARTICLES_QUERY,
    { limit },
    { revalidate: 60, tags: ["article"] },
  );
  return articles ?? [];
}

export async function getFeaturedArticles(limit = 5): Promise<ArticleSummary[]> {
  const articles = await runSanityQuery<ArticleSummary[]>(
    FEATURED_ARTICLES_QUERY,
    { limit },
    { revalidate: 60, tags: ["article"] },
  );
  return articles ?? [];
}

export async function getTrendingArticles(limit = 5): Promise<ArticleSummary[]> {
  const articles = await runSanityQuery<ArticleSummary[]>(
    TRENDING_ARTICLES_QUERY,
    { limit },
    { revalidate: 60, tags: ["article"] },
  );
  return articles ?? [];
}

export async function getBreakingNewsArticles(limit = 5): Promise<ArticleSummary[]> {
  const articles = await runSanityQuery<ArticleSummary[]>(
    BREAKING_ARTICLES_QUERY,
    { limit },
    { revalidate: 60, tags: ["article"] },
  );
  return articles ?? [];
}

export async function getEditorsPickArticles(limit = 4): Promise<ArticleSummary[]> {
  const articles = await runSanityQuery<ArticleSummary[]>(
    EDITORS_PICK_ARTICLES_QUERY,
    { limit },
    { revalidate: 60, tags: ["article"] },
  );
  return articles ?? [];
}

export async function getExplainerArticles(limit = 4): Promise<ArticleSummary[]> {
  const articles = await runSanityQuery<ArticleSummary[]>(
    EXPLAINER_ARTICLES_QUERY,
    { limit },
    { revalidate: 60, tags: ["article"] },
  );
  return articles ?? [];
}

export async function getArticleBySlug(
  slug: string,
): Promise<{ article: ArticleDetail | null; isPreview: boolean }> {
  const isDraft = await safeIsDraftMode();
  if (!isSanityConfigured()) {
    return { article: null, isPreview: false };
  }

  const query = isDraft ? ARTICLE_BY_SLUG_PREVIEW_QUERY : ARTICLE_BY_SLUG_PUBLIC_QUERY;
  const article = await runSanityQuery<ArticleDetail>(
    query,
    { slug },
    { revalidate: 60, tags: ["article", `article:${slug}`], allowPreview: true },
  );

  if (!article) {
    return { article: null, isPreview: false };
  }

  return { article, isPreview: isDraft && article.status !== "published" };
}

export async function getArticlesByCategory(
  categorySlug: string,
  limit = 24,
): Promise<ArticleSummary[]> {
  const articles = await runSanityQuery<ArticleSummary[]>(
    ARTICLES_BY_CATEGORY_QUERY,
    { categorySlug, limit },
    { revalidate: 60, tags: ["article", "category"] },
  );
  return articles ?? [];
}

export async function getRelatedArticles(
  slug: string,
  categorySlug?: string,
  tagSlugs: string[] = [],
  limit = 3,
): Promise<ArticleSummary[]> {
  const related = await runSanityQuery<ArticleSummary[]>(
    RELATED_ARTICLES_QUERY,
    { slug, categorySlug: categorySlug || "", tagSlugs, limit },
    { revalidate: 60, tags: ["article"] },
  );
  return related ?? [];
}

export async function getAdjacentArticles(publishedAt: string): Promise<{
  previous: Pick<ArticleSummary, "title" | "slug" | "category"> | null;
  next: Pick<ArticleSummary, "title" | "slug" | "category"> | null;
}> {
  const adjacent = await runSanityQuery<{
    previous: Pick<ArticleSummary, "title" | "slug" | "category"> | null;
    next: Pick<ArticleSummary, "title" | "slug" | "category"> | null;
  }>(ADJACENT_ARTICLES_QUERY, { publishedAt }, { revalidate: 60, tags: ["article"] });

  return adjacent ?? { previous: null, next: null };
}

export async function getAllAuthors(): Promise<Author[]> {
  const authors = await runSanityQuery<Author[]>(
    ALL_AUTHORS_QUERY,
    {},
    { revalidate: 120, tags: ["author", "article"] },
  );
  return authors ?? [];
}

export async function getAuthorBySlug(
  slug: string,
): Promise<(Author & { articles: ArticleSummary[] }) | null> {
  const author = await runSanityQuery<Author & { articles: ArticleSummary[] }>(
    AUTHOR_BY_SLUG_QUERY,
    { slug },
    { revalidate: 120, tags: ["author", "article"] },
  );
  return author ?? null;
}

export async function searchArticles(term: string, limit = 24): Promise<ArticleSummary[]> {
  const cleaned = term.trim();
  if (!cleaned) return [];

  const pattern = `*${cleaned}*`;
  const results = await runSanityQuery<ArticleSummary[]>(
    SEARCH_ARTICLES_QUERY,
    { term: pattern, limit },
    { revalidate: 30, tags: ["article"] },
  );
  return results ?? [];
}

export async function getAllArticlesPaginated(options: {
  page?: number;
  pageSize?: number;
  category?: string;
  query?: string;
  sort?: "newest" | "oldest";
  featuredOnly?: boolean;
}): Promise<PaginatedArticlesResult> {
  const page = Math.max(1, options.page ?? 1);
  const pageSize = Math.max(1, options.pageSize ?? 9);
  const sortDir = options.sort === "oldest" ? "asc" : "desc";
  const category = options.category?.trim() || "";
  const query = options.query?.trim() || "";
  const featuredOnly = Boolean(options.featuredOnly);

  if (!isSanityConfigured()) {
    return { articles: [], total: 0, page, pageSize, totalPages: 1 };
  }

  const filters = [PUBLIC_ARTICLE_FILTER];
  const params: Record<string, unknown> = {};

  if (category) {
    filters.push(`category->slug.current == $category`);
    params.category = category;
  }
  if (featuredOnly) {
    filters.push(`featured == true`);
  }
  if (query) {
    filters.push(
      `(title match $q || subtitle match $q || excerpt match $q || pt::text(body) match $q || category->name match $q || count((tags[]->name)[@ match $q]) > 0)`,
    );
    params.q = `*${query}*`;
  }

  const filterClause = filters.join(" && ");
  const start = (page - 1) * pageSize;
  const end = start + pageSize;

  const groqQuery = `{
    "articles": *[${filterClause}] | order(publishedAt ${sortDir})[${start}...${end}] {
      ${ARTICLE_CARD_FIELDS}
    },
    "total": count(*[${filterClause}])
  }`;

  const data = await runSanityQuery<{ articles: ArticleSummary[]; total: number }>(
    groqQuery,
    params,
    { revalidate: 60, tags: ["article", "category"] },
  );

  if (!data) {
    return { articles: [], total: 0, page, pageSize, totalPages: 1 };
  }

  return {
    articles: data.articles,
    total: data.total,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(data.total / pageSize)),
  };
}

export async function getSitemapData(): Promise<{
  articles: Array<{ slug: string; publishedAt: string; updatedAt?: string }>;
  categories: Array<{ slug: string }>;
  authors: Array<{ slug: string }>;
}> {
  const data = await runSanityQuery<{
    articles: Array<{ slug: string; publishedAt: string; updatedAt?: string }>;
    categories: Array<{ slug: string }>;
    authors: Array<{ slug: string }>;
  }>(SITEMAP_DATA_QUERY, {}, { revalidate: 300, tags: ["article", "category", "author"] });

  return data ?? { articles: [], categories: [], authors: [] };
}

export async function getLatestCarouselPosts(limit = 12): Promise<import("./types").CarouselPost[]> {
  if (!isSanityConfigured()) return [];
  try {
    const res = await getSanityClient()?.fetch<import("./types").CarouselPost[]>(
      CAROUSEL_POSTS_QUERY,
      { limit },
    );
    return res || [];
  } catch {
    return [];
  }
}

export async function getCarouselPostBySlug(slug: string): Promise<import("./types").CarouselPost | null> {
  if (!isSanityConfigured()) return null;
  try {
    const res = await getSanityClient()?.fetch<import("./types").CarouselPost | null>(
      CAROUSEL_POST_BY_SLUG_QUERY,
      { slug },
    );
    return res || null;
  } catch {
    return null;
  }
}

export async function getAcademyCategories(): Promise<import("./types").CourseCategory[]> {
  if (!isSanityConfigured()) return [];
  try {
    const res = await getSanityClient()?.fetch<import("./types").CourseCategory[]>(
      ACADEMY_CATEGORIES_QUERY,
    );
    return res || [];
  } catch {
    return [];
  }
}

export async function getAcademyCourses(): Promise<import("./types").CourseSummary[]> {
  if (!isSanityConfigured()) return [];
  try {
    const res = await getSanityClient()?.fetch<import("./types").CourseSummary[]>(
      ACADEMY_COURSES_QUERY,
    );
    return res || [];
  } catch {
    return [];
  }
}

export async function getAcademyCourseBySlug(slug: string): Promise<import("./types").CourseDetail | null> {
  if (!isSanityConfigured()) return null;
  try {
    const res = await getSanityClient()?.fetch<import("./types").CourseDetail | null>(
      ACADEMY_COURSE_BY_SLUG_QUERY,
      { slug },
    );
    return res || null;
  } catch {
    return null;
  }
}

export async function getAcademyLessonBySlug(slug: string): Promise<import("./types").LessonDetail | null> {
  if (!isSanityConfigured()) return null;
  try {
    const res = await getSanityClient()?.fetch<import("./types").LessonDetail | null>(
      ACADEMY_LESSON_BY_SLUG_QUERY,
      { slug },
    );
    return res || null;
  } catch {
    return null;
  }
}
