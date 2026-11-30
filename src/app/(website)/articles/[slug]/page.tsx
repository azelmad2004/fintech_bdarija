import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookMarked, Clock, ExternalLink, RefreshCw } from "lucide-react";
import { StandardArticleCard } from "@/components/articles/ArticleCards";
import { PortableTextRenderer } from "@/components/articles/PortableTextRenderer";
import { PreviewBanner } from "@/components/articles/PreviewBanner";
import { SocialShareBar } from "@/components/articles/SocialShareBar";
import { TableOfContents } from "@/components/articles/TableOfContents";
import { NewsletterBox } from "@/components/newsletter/NewsletterBox";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { JsonLd } from "@/components/shared/JsonLd";
import { Badge } from "@/components/ui/Badge";
import { estimateReadingTime, formatEditorialDate, getSiteUrl } from "@/lib/utils";
import {
  getAdjacentArticles,
  getArticleBySlug,
  getRelatedArticles,
  getSiteSettings,
} from "@/sanity/fetch";
import { urlForImage } from "@/sanity/image";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const { article } = await getArticleBySlug(slug);

  if (!article) {
    return {
      title: "المقال غير موجود",
    };
  }

  const siteUrl = getSiteUrl();
  const canonicalUrl = `${siteUrl}/articles/${article.slug}`;
  const ogImageUrl = urlForImage(article.socialImage || article.coverImage, {
    width: 1200,
    height: 630,
  });
  const absoluteOgUrl = ogImageUrl.startsWith("http")
    ? ogImageUrl
    : `${siteUrl}${ogImageUrl}`;

  return {
    title: article.seoTitle || article.title,
    description: article.seoDescription || article.excerpt,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "article",
      url: canonicalUrl,
      title: article.seoTitle || article.title,
      description: article.seoDescription || article.excerpt,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt || article.publishedAt,
      authors: article.author ? [article.author.name] : undefined,
      images: [
        {
          url: absoluteOgUrl,
          width: 1200,
          height: 630,
          alt: article.imageAlt || article.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.seoTitle || article.title,
      description: article.seoDescription || article.excerpt,
      images: [absoluteOgUrl],
    },
  };
}

export default async function ArticleDetailPage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const [{ article, isPreview }, settings] = await Promise.all([
    getArticleBySlug(slug),
    getSiteSettings(),
  ]);

  if (!article) {
    notFound();
  }

  const tagSlugs = (article.tags || []).map((t) => t.slug);
  const [relatedArticles, adjacent] = await Promise.all([
    getRelatedArticles(article.slug, article.category?.slug, tagSlugs, 3),
    getAdjacentArticles(article.publishedAt),
  ]);

  const siteUrl = getSiteUrl();
  const articleUrl = `${siteUrl}/articles/${article.slug}`;
  const coverUrl = urlForImage(article.coverImage, { width: 1400, height: 800 });
  const absoluteCover = coverUrl.startsWith("http") ? coverUrl : `${siteUrl}${coverUrl}`;
  const readingMinutes = estimateReadingTime(article.readingTime);
  const dir = article.language === "ar-MA" ? "rtl" : "ltr";

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.excerpt,
    image: [absoluteCover],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    inLanguage: article.language,
    mainEntityOfPage: articleUrl,
    author: article.author
      ? {
          "@type": "Person",
          name: article.author.name,
          url: `${siteUrl}/author/${article.author.slug}`,
        }
      : undefined,
    publisher: {
      "@type": "Organization",
      name: settings.websiteName,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/brand/logo-clean.png`,
      },
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "الرئيسية", item: siteUrl },
      ...(article.category
        ? [
            {
              "@type": "ListItem",
              position: 2,
              name: article.category.nameAr || article.category.name,
              item: `${siteUrl}/category/${article.category.slug}`,
            },
          ]
        : []),
      {
        "@type": "ListItem",
        position: article.category ? 3 : 2,
        name: article.title,
        item: articleUrl,
      },
    ],
  };

  return (
    <article className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd data={articleJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      {isPreview && <PreviewBanner status={article.status} />}

      <Breadcrumbs
        items={[
          ...(article.category
            ? [
                {
                  label: article.category.nameAr || article.category.name,
                  href: `/category/${article.category.slug}`,
                },
              ]
            : []),
          { label: article.title },
        ]}
      />

      {/* Article Header */}
      <header dir={dir} className="mx-auto max-w-4xl space-y-5 pb-8 border-b border-[var(--border-subtle)]">
        <div className="flex flex-wrap items-center gap-2">
          {article.category && (
            <Link href={`/category/${article.category.slug}`}>
              <Badge variant="burgundy">
                {article.category.nameAr || article.category.name}
              </Badge>
            </Link>
          )}
          {article.breakingNews && <Badge variant="dark">عاجل</Badge>}
          {article.isExplainer && <Badge variant="cream">شرح بالدارجة</Badge>}
          {article.isDemo && <Badge variant="demo">محتوى تجريبي · Demo</Badge>}
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-[1.28] tracking-tight text-[var(--text-primary)] bidi-auto">
          {article.title}
        </h1>

        {article.subtitle && (
          <p className="text-lg sm:text-xl leading-relaxed text-[var(--text-primary)]/85 bidi-auto">
            {article.subtitle}
          </p>
        )}

        <p className="text-base leading-relaxed text-[var(--text-secondary)] border-s-2 border-[var(--accent-primary)] ps-4 bidi-auto">
          {article.excerpt}
        </p>

        {/* Author + Dates + Reading Time + Share */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-3">
          {article.author && (
            <Link
              href={`/author/${article.author.slug}`}
              className="group flex items-center gap-3"
            >
              <div className="relative h-12 w-12 overflow-hidden rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                <Image
                  src={urlForImage(article.author.profilePhoto, { width: 120, height: 120 })}
                  alt={article.author.profilePhotoAlt || article.author.name}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                  {article.author.name}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {article.author.position}
                </p>
              </div>
            </Link>
          )}

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[var(--text-secondary)]">
            <time dateTime={article.publishedAt}>
              نُشر: {formatEditorialDate(article.publishedAt)}
            </time>
            {article.updatedAt && (
              <span className="inline-flex items-center gap-1">
                <RefreshCw className="h-3 w-3" />
                <span>تحديث: {formatEditorialDate(article.updatedAt)}</span>
              </span>
            )}
            <span className="inline-flex items-center gap-1 font-semibold text-[var(--text-primary)]">
              <Clock className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
              <span>{readingMinutes} دقائق للقراءة</span>
            </span>
          </div>
        </div>
      </header>

      {/* Cover Image */}
      <figure className="mx-auto my-8 max-w-4xl overflow-hidden rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={coverUrl}
            alt={article.imageAlt || article.title}
            fill
            priority
            sizes="(min-width: 1024px) 896px, 100vw"
            className="object-cover"
          />
        </div>
        {article.imageAlt && (
          <figcaption className="px-4 py-2.5 text-xs text-[var(--text-secondary)]">
            {article.imageAlt}
          </figcaption>
        )}
      </figure>

      {/* Article Body + Optional TOC Sidebar */}
      <div className="mx-auto max-w-5xl grid gap-10 lg:grid-cols-12 items-start">
        <div dir={dir} className="lg:col-span-8 min-w-0">
          <div className="lg:hidden mb-6">
            <TableOfContents body={article.body} />
          </div>

          <PortableTextRenderer value={article.body} />

          {/* Tags */}
          {article.tags && article.tags.length > 0 && (
            <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-6">
              <span className="text-xs font-bold text-[var(--text-secondary)]">الوسوم:</span>
              {article.tags.map((tag) => (
                <Link
                  key={tag._id}
                  href={`/search?q=${encodeURIComponent(tag.name)}`}
                  className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors"
                >
                  #{tag.name}
                </Link>
              ))}
            </div>
          )}

          {/* Source References */}
          {article.sourceReferences && article.sourceReferences.length > 0 && (
            <section
              aria-label="المصادر والمراجع"
              className="mt-8 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 p-5"
            >
              <h2 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--accent-primary)]">
                <BookMarked className="h-4 w-4" />
                <span>المصادر والمراجع</span>
              </h2>
              <ul className="space-y-2 text-xs sm:text-sm">
                {article.sourceReferences.map((ref, idx) => (
                  <li key={ref._key || idx} className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-[var(--text-primary)]">{ref.label}</span>
                    {ref.publisher && (
                      <span className="text-[var(--text-secondary)]">— {ref.publisher}</span>
                    )}
                    {ref.url && (
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[var(--accent-primary)] hover:underline"
                      >
                        <span>المصدر</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Share Bar */}
          <div className="mt-8 border-t border-b border-[var(--border-subtle)] py-5">
            <SocialShareBar title={article.title} url={articleUrl} />
          </div>

          {/* Author Bio Box */}
          {article.author && (
            <section className="mt-8 flex flex-col sm:flex-row items-start gap-4 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5">
              <Link
                href={`/author/${article.author.slug}`}
                className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-[var(--border-subtle)]"
              >
                <Image
                  src={urlForImage(article.author.profilePhoto, { width: 160, height: 160 })}
                  alt={article.author.profilePhotoAlt || article.author.name}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </Link>
              <div className="space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-primary)]">
                  عن الكاتب
                </p>
                <h2 className="text-lg font-bold text-[var(--text-primary)]">
                  <Link href={`/author/${article.author.slug}`} className="hover:underline">
                    {article.author.name}
                  </Link>
                </h2>
                <p className="text-xs font-semibold text-[var(--text-secondary)]">
                  {article.author.position}
                </p>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {article.author.bio}
                </p>
              </div>
            </section>
          )}

          {/* Previous / Next Navigation */}
          {(adjacent.previous || adjacent.next) && (
            <nav
              aria-label="تنقل بين المقالات"
              className="mt-8 grid gap-4 sm:grid-cols-2 border-t border-[var(--border-subtle)] pt-6"
            >
              <div>
                {adjacent.previous && (
                  <Link
                    href={`/articles/${adjacent.previous.slug}`}
                    className="group block rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 hover:border-[var(--accent-primary)] transition-colors"
                  >
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--accent-primary)] mb-1">
                      <ArrowRight className="h-3.5 w-3.5" />
                      <span>المقال السابق</span>
                    </span>
                    <p className="text-sm font-bold text-[var(--text-primary)] line-clamp-2 group-hover:text-[var(--accent-primary)]">
                      {adjacent.previous.title}
                    </p>
                  </Link>
                )}
              </div>
              <div>
                {adjacent.next && (
                  <Link
                    href={`/articles/${adjacent.next.slug}`}
                    className="group block rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 text-end hover:border-[var(--accent-primary)] transition-colors"
                  >
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--accent-primary)] mb-1">
                      <span>المقال التالي</span>
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </span>
                    <p className="text-sm font-bold text-[var(--text-primary)] line-clamp-2 group-hover:text-[var(--accent-primary)]">
                      {adjacent.next.title}
                    </p>
                  </Link>
                )}
              </div>
            </nav>
          )}
        </div>

        {/* Sticky Sidebar: TOC + Newsletter */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
          <div className="hidden lg:block">
            <TableOfContents body={article.body} />
          </div>
          <NewsletterBox settings={settings} compact source={`article-${article.slug}`} />
        </aside>
      </div>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section aria-labelledby="related-heading" className="mt-14 border-t-2 border-[var(--text-primary)] pt-8 space-y-6">
          <h2 id="related-heading" className="text-2xl font-bold text-[var(--text-primary)]">
            مقالات ذات صلة
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedArticles.map((rel) => (
              <StandardArticleCard key={rel._id} article={rel} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
