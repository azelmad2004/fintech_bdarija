import { draftMode } from "next/headers";
import { getPreviewSanityClient, getSanityClient } from "./client";
import { isSanityConfigured } from "./env";
import {
  ADJACENT_ARTICLES_QUERY,
  ALL_AUTHORS_QUERY,
  ALL_CATEGORIES_QUERY,
  ARTICLE_BY_SLUG_PREVIEW_QUERY,
  ARTICLE_BY_SLUG_PUBLIC_QUERY,
  ARTICLES_BY_CATEGORY_QUERY,
  AUTHOR_BY_SLUG_QUERY,
  BREAKING_ARTICLES_QUERY,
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
  ARTICLE_CARD_FIELDS,
} from "./queries";
import {
  DEMO_ARTICLES,
  DEMO_AUTHORS,
  DEMO_CATEGORIES,
  DEMO_SITE_SETTINGS,
  getDemoArticleSummaries,
} from "@/lib/demo-content";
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

  if (!settings) return DEMO_SITE_SETTINGS;

  return {
    ...DEMO_SITE_SETTINGS,
    ...settings,
    headerAnnouncement: {
      ...DEMO_SITE_SETTINGS.headerAnnouncement,
      ...settings.headerAnnouncement,
    },
    newsletterInfo: {
      ...DEMO_SITE_SETTINGS.newsletterInfo,
      ...settings.newsletterInfo,
    },
    footerContent: {
      ...DEMO_SITE_SETTINGS.footerContent,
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

  if (categories && categories.length > 0) return categories;

  const summaries = getDemoArticleSummaries();
  return DEMO_CATEGORIES.map((cat) => ({
    ...cat,
    articleCount: summaries.filter((a) => a.category?.slug === cat.slug).length,
  }));
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  if (isSanityConfigured()) {
    const category = await runSanityQuery<Category>(
      CATEGORY_BY_SLUG_QUERY,
      { slug },
      { revalidate: 120, tags: ["category", "article"] },
    );
    if (category) return category;
  }

  const found = DEMO_CATEGORIES.find((c) => c.slug === slug);
  if (!found) return null;
  const summaries = getDemoArticleSummaries();
  return {
    ...found,
    articleCount: summaries.filter((a) => a.category?.slug === found.slug).length,
  };
}

export async function getLatestArticles(limit = 12): Promise<ArticleSummary[]> {
  const articles = await runSanityQuery<ArticleSummary[]>(
    LATEST_ARTICLES_QUERY,
    { limit },
    { revalidate: 60, tags: ["article"] },
  );
  if (articles && articles.length > 0) return articles;
  return getDemoArticleSummaries().slice(0, limit);
}

export async function getFeaturedArticles(limit = 5): Promise<ArticleSummary[]> {
  const articles = await runSanityQuery<ArticleSummary[]>(
    FEATURED_ARTICLES_QUERY,
    { limit },
    { revalidate: 60, tags: ["article"] },
  );
  if (articles && articles.length > 0) return articles;
  return getDemoArticleSummaries()
    .filter((a) => a.featured)
    .slice(0, limit);
}

export async function getTrendingArticles(limit = 5): Promise<ArticleSummary[]> {
  const articles = await runSanityQuery<ArticleSummary[]>(
    TRENDING_ARTICLES_QUERY,
    { limit },
    { revalidate: 60, tags: ["article"] },
  );
  if (articles && articles.length > 0) return articles;
  return getDemoArticleSummaries()
    .filter((a) => a.trending)
    .slice(0, limit);
}

export async function getBreakingNewsArticles(limit = 5): Promise<ArticleSummary[]> {
  const articles = await runSanityQuery<ArticleSummary[]>(
    BREAKING_ARTICLES_QUERY,
    { limit },
    { revalidate: 60, tags: ["article"] },
  );
  if (articles && articles.length > 0) return articles;
  return getDemoArticleSummaries()
    .filter((a) => a.breakingNews)
    .slice(0, limit);
}

export async function getEditorsPickArticles(limit = 4): Promise<ArticleSummary[]> {
  const articles = await runSanityQuery<ArticleSummary[]>(
    EDITORS_PICK_ARTICLES_QUERY,
    { limit },
    { revalidate: 60, tags: ["article"] },
  );
  if (articles && articles.length > 0) return articles;
  return getDemoArticleSummaries()
    .filter((a) => a.editorsPick)
    .slice(0, limit);
}

export async function getExplainerArticles(limit = 4): Promise<ArticleSummary[]> {
  const articles = await runSanityQuery<ArticleSummary[]>(
    EXPLAINER_ARTICLES_QUERY,
    { limit },
    { revalidate: 60, tags: ["article"] },
  );
  if (articles && articles.length > 0) return articles;
  return getDemoArticleSummaries()
    .filter((a) => a.isExplainer)
    .slice(0, limit);
}

export async function getArticleBySlug(
  slug: string,
): Promise<{ article: ArticleDetail | null; isPreview: boolean }> {
  const isDraft = await safeIsDraftMode();

  if (isSanityConfigured()) {
    const query = isDraft ? ARTICLE_BY_SLUG_PREVIEW_QUERY : ARTICLE_BY_SLUG_PUBLIC_QUERY;
    const article = await runSanityQuery<ArticleDetail>(
      query,
      { slug },
      { revalidate: 60, tags: ["article", `article:${slug}`], allowPreview: true },
    );
    if (article) {
      return { article, isPreview: isDraft && article.status !== "published" };
    }
  }

  const demo = DEMO_ARTICLES.find((a) => a.slug === slug) || null;
  return { article: demo, isPreview: false };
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
  if (articles) return articles;
  return getDemoArticleSummaries()
    .filter((a) => a.category?.slug === categorySlug)
    .slice(0, limit);
}

export async function getRelatedArticles(
  slug: string,
  categorySlug?: string,
  tagSlugs: string[] = [],
  limit = 3,
): Promise<ArticleSummary[]> {
  if (isSanityConfigured()) {
    const related = await runSanityQuery<ArticleSummary[]>(
      RELATED_ARTICLES_QUERY,
      { slug, categorySlug: categorySlug || "", tagSlugs, limit },
      { revalidate: 60, tags: ["article"] },
    );
    if (related) return related;
  }

  return getDemoArticleSummaries()
    .filter(
      (a) =>
        a.slug !== slug &&
        (a.category?.slug === categorySlug ||
          a.tags?.some((t) => tagSlugs.includes(t.slug))),
    )
    .slice(0, limit);
}

export async function getAdjacentArticles(publishedAt: string): Promise<{
  previous: Pick<ArticleSummary, "title" | "slug" | "category"> | null;
  next: Pick<ArticleSummary, "title" | "slug" | "category"> | null;
}> {
  if (isSanityConfigured()) {
    const adjacent = await runSanityQuery<{
      previous: Pick<ArticleSummary, "title" | "slug" | "category"> | null;
      next: Pick<ArticleSummary, "title" | "slug" | "category"> | null;
    }>(ADJACENT_ARTICLES_QUERY, { publishedAt }, { revalidate: 60, tags: ["article"] });
    if (adjacent) return adjacent;
  }

  const sorted = [...getDemoArticleSummaries()].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
  const idx = sorted.findIndex((a) => a.publishedAt === publishedAt);
  if (idx === -1) return { previous: null, next: null };

  return {
    previous: sorted[idx + 1]
      ? { title: sorted[idx + 1].title, slug: sorted[idx + 1].slug, category: sorted[idx + 1].category }
      : null,
    next: sorted[idx - 1]
      ? { title: sorted[idx - 1].title, slug: sorted[idx - 1].slug, category: sorted[idx - 1].category }
      : null,
  };
}

export async function getAllAuthors(): Promise<Author[]> {
  const authors = await runSanityQuery<Author[]>(
    ALL_AUTHORS_QUERY,
    {},
    { revalidate: 120, tags: ["author", "article"] },
  );
  if (authors && authors.length > 0) return authors;

  const summaries = getDemoArticleSummaries();
  return DEMO_AUTHORS.map((author) => ({
    ...author,
    articleCount: summaries.filter((a) => a.author?.slug === author.slug).length,
  }));
}

export async function getAuthorBySlug(
  slug: string,
): Promise<(Author & { articles: ArticleSummary[] }) | null> {
  if (isSanityConfigured()) {
    const author = await runSanityQuery<Author & { articles: ArticleSummary[] }>(
      AUTHOR_BY_SLUG_QUERY,
      { slug },
      { revalidate: 120, tags: ["author", "article"] },
    );
    if (author) return author;
  }

  const demoAuthor = DEMO_AUTHORS.find((a) => a.slug === slug);
  if (!demoAuthor) return null;
  const articles = getDemoArticleSummaries().filter((a) => a.author?.slug === slug);
  return {
    ...demoAuthor,
    articleCount: articles.length,
    articles,
  };
}

export async function searchArticles(term: string, limit = 24): Promise<ArticleSummary[]> {
  const cleaned = term.trim();
  if (!cleaned) return [];

  if (isSanityConfigured()) {
    const pattern = `*${cleaned}*`;
    const results = await runSanityQuery<ArticleSummary[]>(
      SEARCH_ARTICLES_QUERY,
      { term: pattern, limit },
      { revalidate: 30, tags: ["article"] },
    );
    if (results) return results;
  }

  const lower = cleaned.toLowerCase();
  return DEMO_ARTICLES.filter((a) => {
    const bodyText = a.body
      .map((block) => block.children?.map((c) => c.text).join(" ") || block.text || "")
      .join(" ");
    const haystack = [
      a.title,
      a.subtitle || "",
      a.excerpt,
      bodyText,
      a.category?.name || "",
      a.category?.nameAr || "",
      ...(a.tags?.map((t) => t.name) || []),
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(lower);
  })
    .map(({ body: _b, sourceReferences: _s, ...summary }) => summary)
    .slice(0, limit);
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

  if (isSanityConfigured()) {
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

    if (data) {
      return {
        articles: data.articles,
        total: data.total,
        page,
        pageSize,
        totalPages: Math.max(1, Math.ceil(data.total / pageSize)),
      };
    }
  }

  let items = getDemoArticleSummaries();
  if (category) {
    items = items.filter((a) => a.category?.slug === category);
  }
  if (featuredOnly) {
    items = items.filter((a) => a.featured);
  }
  if (query) {
    const qLower = query.toLowerCase();
    items = items.filter((a) =>
      [
        a.title,
        a.subtitle || "",
        a.excerpt,
        a.category?.name || "",
        a.category?.nameAr || "",
        ...(a.tags?.map((t) => t.name) || []),
      ]
        .join(" ")
        .toLowerCase()
        .includes(qLower),
    );
  }

  items.sort((a, b) => {
    const diff = new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime();
    return sortDir === "asc" ? diff : -diff;
  });

  const total = items.length;
  const start = (page - 1) * pageSize;
  const paged = items.slice(start, start + pageSize);

  return {
    articles: paged,
    total,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
  };
}

export async function getSitemapData(): Promise<{
  articles: Array<{ slug: string; publishedAt: string; updatedAt?: string }>;
  categories: Array<{ slug: string }>;
  authors: Array<{ slug: string }>;
}> {
  if (isSanityConfigured()) {
    const data = await runSanityQuery<{
      articles: Array<{ slug: string; publishedAt: string; updatedAt?: string }>;
      categories: Array<{ slug: string }>;
      authors: Array<{ slug: string }>;
    }>(SITEMAP_DATA_QUERY, {}, { revalidate: 300, tags: ["article", "category", "author"] });
    if (data) return data;
  }

  return {
    articles: DEMO_ARTICLES.map((a) => ({
      slug: a.slug,
      publishedAt: a.publishedAt,
      updatedAt: a.updatedAt,
    })),
    categories: DEMO_CATEGORIES.map((c) => ({ slug: c.slug })),
    authors: DEMO_AUTHORS.map((a) => ({ slug: a.slug })),
  };
}
