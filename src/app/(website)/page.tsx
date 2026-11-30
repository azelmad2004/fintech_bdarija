import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpen, Compass, Flame, Sparkles } from "lucide-react";
import {
  CompactArticleCard,
  FeaturedArticleCard,
  HeroCard,
  StandardArticleCard,
  TrendingArticleCard,
} from "@/components/articles/ArticleCards";
import { NewsletterBox } from "@/components/newsletter/NewsletterBox";
import { Badge } from "@/components/ui/Badge";
import {
  getAllCategories,
  getArticlesByCategory,
  getEditorsPickArticles,
  getExplainerArticles,
  getFeaturedArticles,
  getLatestArticles,
  getSiteSettings,
  getTrendingArticles,
} from "@/sanity/fetch";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return {
    title:
      settings.homepageSeo?.title ||
      `${settings.websiteName} — ${settings.tagline}`,
    description:
      settings.homepageSeo?.description || settings.websiteDescription,
  };
}

export default async function HomePage() {
  const [
    settings,
    categories,
    featuredArticles,
    latestArticles,
    trendingArticles,
    editorsPicks,
    explainers,
  ] = await Promise.all([
    getSiteSettings(),
    getAllCategories(),
    getFeaturedArticles(4),
    getLatestArticles(9),
    getTrendingArticles(5),
    getEditorsPickArticles(4),
    getExplainerArticles(3),
  ]);

  const heroArticle = featuredArticles[0] || latestArticles[0];
  const secondaryFeatured = featuredArticles
    .filter((a) => a._id !== heroArticle?._id)
    .slice(0, 3);

  const latestFiltered = latestArticles
    .filter((a) => a._id !== heroArticle?._id)
    .slice(0, 6);

  // Pick top 2 active categories for homepage category spotlights
  const spotlightCategories = categories.slice(0, 2);
  const spotlightData = await Promise.all(
    spotlightCategories.map(async (cat) => ({
      category: cat,
      articles: await getArticlesByCategory(cat.slug, 3),
    })),
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-14">
      {/* 1. Featured Hero Article */}
      {heroArticle && (
        <section aria-label="المقال الرئيسي">
          <div className="mb-4 flex items-center justify-between border-b-2 border-[var(--accent-primary)] pb-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[var(--accent-primary)]">
              ملف اليوم · Lead Story
            </span>
            <span dir="ltr" className="text-xs font-medium text-[var(--text-secondary)]">
              {settings.tagline}
            </span>
          </div>
          <HeroCard article={heroArticle} priority />
        </section>
      )}

      {/* 2. Secondary Featured + Trending Stories Split */}
      <section aria-label="أبرز القصص والأكثر قراءة" className="grid gap-8 lg:grid-cols-12">
        {/* Secondary Featured Articles (8 cols) */}
        <div className="lg:col-span-8 space-y-5">
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              مختارات الواجهة
            </h2>
            <Link
              href="/articles?featured=1"
              className="text-xs font-bold text-[var(--accent-primary)] hover:underline underline-offset-4"
            >
              عرض الكل ←
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {(secondaryFeatured.length > 0 ? secondaryFeatured : latestFiltered.slice(0, 2)).map(
              (article) => (
                <FeaturedArticleCard key={article._id} article={article} />
              ),
            )}
          </div>
        </div>

        {/* Trending Stories Rail (4 cols) */}
        <aside className="lg:col-span-4 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/65 p-5">
          <div className="mb-3 flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
            <h2 className="flex items-center gap-2 text-lg font-bold text-[var(--text-primary)]">
              <Flame className="h-4 w-4 text-[var(--accent-primary)]" />
              <span>الأكثر قراءة · Trending</span>
            </h2>
          </div>

          <div>
            {(trendingArticles.length > 0 ? trendingArticles : latestArticles.slice(0, 5)).map(
              (article, index) => (
                <TrendingArticleCard
                  key={article._id}
                  article={article}
                  rank={index + 1}
                />
              ),
            )}
          </div>
        </aside>
      </section>

      {/* 3. Latest Articles Grid */}
      <section aria-labelledby="latest-heading" className="space-y-6">
        <div className="flex items-center justify-between border-b-2 border-[var(--text-primary)] pb-2.5">
          <h2 id="latest-heading" className="text-2xl font-bold text-[var(--text-primary)]">
            أحدث المقالات والتحليلات
          </h2>
          <Link
            href="/articles"
            className="inline-flex items-center gap-1 text-xs font-bold text-[var(--accent-primary)] hover:underline underline-offset-4"
          >
            <span>تصفح جميع المقالات</span>
            <ArrowLeft className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latestFiltered.map((article) => (
            <StandardArticleCard key={article._id} article={article} />
          ))}
        </div>
      </section>

      {/* 4. Featured Explainers Band (Burgundy Editorial Showcase) */}
      {explainers.length > 0 && (
        <section
          aria-labelledby="explainers-heading"
          className="rounded-sm bg-[#65000A] text-[#FAF8F5] p-6 sm:p-10 border border-[#8F010F]"
        >
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-white/15 pb-4">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F2EDE7]/80">
                <BookOpen className="h-4 w-4" />
                <span>شروحات مبسطة · Explainers</span>
              </span>
              <h2 id="explainers-heading" className="text-2xl sm:text-3xl font-bold">
                مفاهيم مالية وتقنية مشروحة بالدارجة
              </h2>
            </div>
            <Link
              href="/category/education-explainers"
              className="rounded-sm border border-white/25 px-4 py-2 text-xs font-bold text-white hover:bg-white hover:text-[#65000A] transition-colors"
            >
              كل الشروحات ←
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {explainers.map((article) => (
              <article
                key={article._id}
                className="flex flex-col justify-between gap-4 rounded-sm border border-white/15 bg-black/20 p-5 hover:bg-black/30 transition-colors"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#E8C5C8]">
                    <span>{article.category?.nameAr || article.category?.name}</span>
                    <span>{article.readingTime} د</span>
                  </div>
                  <h3 className="text-lg font-bold leading-snug text-white bidi-auto">
                    <Link
                      href={`/articles/${article.slug}`}
                      className="hover:underline underline-offset-4"
                    >
                      {article.title}
                    </Link>
                  </h3>
                  <p className="text-sm leading-relaxed text-[#F2EDE7]/85 line-clamp-3 bidi-auto">
                    {article.excerpt}
                  </p>
                </div>

                <Link
                  href={`/articles/${article.slug}`}
                  className="text-xs font-bold text-[#F2EDE7] hover:text-white"
                >
                  افهم الموضوع ←
                </Link>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 5. Category Sections + Editor's Picks */}
      <section className="grid gap-8 lg:grid-cols-12">
        {/* Dynamic Category Spotlights (8 cols) */}
        <div className="lg:col-span-8 space-y-8">
          <div className="flex items-center justify-between border-b-2 border-[var(--text-primary)] pb-2.5">
            <h2 className="flex items-center gap-2 text-2xl font-bold text-[var(--text-primary)]">
              <Compass className="h-5 w-5 text-[var(--accent-primary)]" />
              <span>أقسام وتغطيات متخصصة</span>
            </h2>
            <Link
              href="/categories"
              className="text-xs font-bold text-[var(--accent-primary)] hover:underline underline-offset-4"
            >
              كل التصنيفات ({categories.length}) ←
            </Link>
          </div>

          {/* Dynamic Category Directory Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {categories.map((cat) => (
              <Link
                key={cat._id}
                href={`/category/${cat.slug}`}
                className="group flex items-center justify-between rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-3 hover:border-[var(--accent-primary)] transition-colors"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)]">
                    {cat.nameAr || cat.name}
                  </p>
                  <p dir="ltr" className="truncate text-[11px] text-[var(--text-secondary)]">
                    {cat.name}
                  </p>
                </div>
                <Badge variant="cream">{cat.articleCount ?? 0}</Badge>
              </Link>
            ))}
          </div>

          {/* Highlighted Category Feeds */}
          <div className="grid gap-6 sm:grid-cols-2">
            {spotlightData.map(({ category, articles }) => (
              <div
                key={category._id}
                className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5"
              >
                <div className="mb-3 flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
                  <h3 className="text-base font-bold text-[var(--accent-primary)]">
                    {category.nameAr || category.name}
                  </h3>
                  <Link
                    href={`/category/${category.slug}`}
                    className="text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
                  >
                    المزيد ←
                  </Link>
                </div>
                {articles.length > 0 ? (
                  <div>
                    {articles.map((article) => (
                      <CompactArticleCard key={article._id} article={article} />
                    ))}
                  </div>
                ) : (
                  <p className="py-6 text-xs text-[var(--text-secondary)]">
                    سيتم نشر مقالات جديدة في هذا القسم قريباً.
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Editor's Picks Sidebar (4 cols) */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5">
            <div className="mb-3 flex items-center justify-between border-b-2 border-[var(--accent-primary)] pb-2.5">
              <h2 className="flex items-center gap-2 text-lg font-bold text-[var(--text-primary)]">
                <Sparkles className="h-4 w-4 text-[var(--accent-primary)]" />
                <span>اختيارات هيئة التحرير</span>
              </h2>
            </div>

            <div>
              {(editorsPicks.length > 0 ? editorsPicks : latestArticles.slice(0, 4)).map(
                (article) => (
                  <CompactArticleCard key={article._id} article={article} />
                ),
              )}
            </div>
          </div>
        </aside>
      </section>

      {/* 6. Newsletter Subscription */}
      <NewsletterBox settings={settings} source="homepage" />
    </div>
  );
}
