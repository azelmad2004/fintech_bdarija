import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Clock, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { estimateReadingTime, formatEditorialDate } from "@/lib/utils";
import { urlForImage } from "@/sanity/image";
import type { ArticleSummary } from "@/sanity/types";

interface ArticleCardProps {
  article: ArticleSummary;
  rank?: number;
  priority?: boolean;
}

function ArticleMeta({
  article,
  showAuthor = true,
}: {
  article: ArticleSummary;
  showAuthor?: boolean;
}) {
  const readingMinutes = estimateReadingTime(article.readingTime);
  const formattedDate = formatEditorialDate(article.publishedAt);

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--text-secondary)]">
      {showAuthor && article.author && (
        <Link
          href={`/author/${article.author.slug}`}
          className="font-semibold text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors"
        >
          {article.author.name}
        </Link>
      )}
      {formattedDate && (
        <time dateTime={article.publishedAt}>{formattedDate}</time>
      )}
      <span className="inline-flex items-center gap-1">
        <Clock className="h-3 w-3" />
        <span>{readingMinutes} د قراءة</span>
      </span>
    </div>
  );
}

/**
 * 1. Hero Card — Visually dominant lead story
 */
export function HeroCard({ article, priority = true }: ArticleCardProps) {
  const imageUrl = urlForImage(article.coverImage, { width: 1400, height: 820 });

  return (
    <article className="group grid gap-6 lg:grid-cols-12 lg:items-stretch border-b border-[var(--border-subtle)] pb-8">
      <div className="lg:col-span-7 relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
        <Link href={`/articles/${article.slug}`} className="block h-full w-full">
          <Image
            src={imageUrl}
            alt={article.imageAlt || article.title}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </Link>
      </div>

      <div className="lg:col-span-5 flex flex-col justify-between gap-5 py-1">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {article.category && (
              <Link href={`/category/${article.category.slug}`}>
                <Badge variant="burgundy">
                  {article.category.nameAr || article.category.name}
                </Badge>
              </Link>
            )}
            {article.breakingNews && (
              <Badge variant="dark">عاجل · Breaking</Badge>
            )}
            {article.isDemo && (
              <Badge variant="demo">
                <Sparkles className="h-3 w-3" />
                <span>محتوى تجريبي</span>
              </Badge>
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-bold leading-[1.3] tracking-tight text-[var(--text-primary)] bidi-auto">
            <Link
              href={`/articles/${article.slug}`}
              className="hover:text-[var(--accent-primary)] transition-colors"
            >
              {article.title}
            </Link>
          </h1>

          {article.subtitle && (
            <p className="text-base font-medium leading-relaxed text-[var(--text-primary)]/85 bidi-auto">
              {article.subtitle}
            </p>
          )}

          <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] line-clamp-4 bidi-auto">
            {article.excerpt}
          </p>
        </div>

        <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
          <ArticleMeta article={article} />
          <Link
            href={`/articles/${article.slug}`}
            className="text-xs font-bold text-[var(--accent-primary)] hover:text-[var(--accent-deep)] transition-colors"
          >
            اقرأ المقال ←
          </Link>
        </div>
      </div>
    </article>
  );
}

/**
 * 2. Featured Article Card — Secondary prominent story
 */
export function FeaturedArticleCard({ article }: ArticleCardProps) {
  const imageUrl = urlForImage(article.coverImage, { width: 900, height: 520 });

  return (
    <article className="group flex flex-col gap-3 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 transition-colors hover:border-[var(--accent-primary)]/50">
      <Link
        href={`/articles/${article.slug}`}
        className="relative aspect-[16/9] w-full overflow-hidden rounded-sm bg-[var(--bg-secondary)]"
      >
        <Image
          src={imageUrl}
          alt={article.imageAlt || article.title}
          fill
          sizes="(min-width: 1024px) 30vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex items-center justify-between gap-2 pt-1">
        {article.category && (
          <Link href={`/category/${article.category.slug}`}>
            <Badge variant="outline">
              {article.category.nameAr || article.category.name}
            </Badge>
          </Link>
        )}
        {article.isDemo && <Badge variant="demo">Demo</Badge>}
      </div>

      <h3 className="text-lg font-bold leading-snug text-[var(--text-primary)] bidi-auto">
        <Link
          href={`/articles/${article.slug}`}
          className="hover:text-[var(--accent-primary)] transition-colors"
        >
          {article.title}
        </Link>
      </h3>

      <p className="text-sm leading-relaxed text-[var(--text-secondary)] line-clamp-2 bidi-auto">
        {article.excerpt}
      </p>

      <div className="mt-auto pt-3 border-t border-[var(--border-subtle)]">
        <ArticleMeta article={article} />
      </div>
    </article>
  );
}

/**
 * 3. Standard Article Card — Main editorial grid card
 */
export function StandardArticleCard({ article }: ArticleCardProps) {
  const imageUrl = urlForImage(article.coverImage, { width: 800, height: 460 });

  return (
    <article className="group flex flex-col gap-3 border-b border-[var(--border-subtle)] pb-5">
      <Link
        href={`/articles/${article.slug}`}
        className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-[var(--bg-secondary)] border border-[var(--border-subtle)]"
      >
        <Image
          src={imageUrl}
          alt={article.imageAlt || article.title}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 48vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex items-center justify-between gap-2">
        {article.category && (
          <Link
            href={`/category/${article.category.slug}`}
            className="text-xs font-bold text-[var(--accent-primary)] hover:underline underline-offset-4"
          >
            {article.category.nameAr || article.category.name}
          </Link>
        )}
        {article.isDemo && (
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
            Demo
          </span>
        )}
      </div>

      <h3 className="text-lg font-bold leading-snug text-[var(--text-primary)] bidi-auto">
        <Link
          href={`/articles/${article.slug}`}
          className="hover:text-[var(--accent-primary)] transition-colors"
        >
          {article.title}
        </Link>
      </h3>

      <p className="text-sm leading-relaxed text-[var(--text-secondary)] line-clamp-3 bidi-auto">
        {article.excerpt}
      </p>

      <div className="mt-auto pt-2">
        <ArticleMeta article={article} />
      </div>
    </article>
  );
}

/**
 * 4. Compact Article Card — Clean text-forward editorial block
 */
export function CompactArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="group flex flex-col gap-2 border-b border-[var(--border-subtle)] py-4 last:border-b-0">
      <div className="flex items-center justify-between gap-2">
        {article.category && (
          <Link
            href={`/category/${article.category.slug}`}
            className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent-primary)]"
          >
            {article.category.nameAr || article.category.name}
          </Link>
        )}
        <span className="text-[11px] text-[var(--text-secondary)]">
          {estimateReadingTime(article.readingTime)} د
        </span>
      </div>

      <h3 className="text-base font-bold leading-snug text-[var(--text-primary)] bidi-auto">
        <Link
          href={`/articles/${article.slug}`}
          className="hover:text-[var(--accent-primary)] transition-colors"
        >
          {article.title}
        </Link>
      </h3>

      <p className="text-xs leading-relaxed text-[var(--text-secondary)] line-clamp-2 bidi-auto">
        {article.excerpt}
      </p>

      <ArticleMeta article={article} showAuthor={true} />
    </article>
  );
}

/**
 * 5. Horizontal Article Card — Editorial stream & search listing
 */
export function HorizontalArticleCard({ article }: ArticleCardProps) {
  const imageUrl = urlForImage(article.coverImage, { width: 540, height: 360 });

  return (
    <article className="group grid grid-cols-1 sm:grid-cols-12 gap-4 border-b border-[var(--border-subtle)] py-5">
      <Link
        href={`/articles/${article.slug}`}
        className="sm:col-span-4 relative aspect-[16/10] overflow-hidden rounded-sm bg-[var(--bg-secondary)] border border-[var(--border-subtle)]"
      >
        <Image
          src={imageUrl}
          alt={article.imageAlt || article.title}
          fill
          sizes="(min-width: 640px) 280px, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="sm:col-span-8 flex flex-col justify-between gap-2.5">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            {article.category && (
              <Link href={`/category/${article.category.slug}`}>
                <Badge variant="cream">
                  {article.category.nameAr || article.category.name}
                </Badge>
              </Link>
            )}
            {article.featured && <Badge variant="burgundy">مختار</Badge>}
            {article.isDemo && <Badge variant="demo">Demo</Badge>}
          </div>

          <h3 className="text-lg sm:text-xl font-bold leading-snug text-[var(--text-primary)] bidi-auto">
            <Link
              href={`/articles/${article.slug}`}
              className="hover:text-[var(--accent-primary)] transition-colors"
            >
              {article.title}
            </Link>
          </h3>

          <p className="text-sm leading-relaxed text-[var(--text-secondary)] line-clamp-2 bidi-auto">
            {article.excerpt}
          </p>
        </div>

        <ArticleMeta article={article} />
      </div>
    </article>
  );
}

/**
 * 6. Trending Article Card — Numbered Financial Times / Bloomberg rank rail
 */
export function TrendingArticleCard({ article, rank = 1 }: ArticleCardProps) {
  const rankLabel = String(rank).padStart(2, "0");

  return (
    <article className="group flex items-start gap-3.5 border-b border-[var(--border-subtle)] py-3.5 last:border-b-0">
      <span
        dir="ltr"
        className="font-mono text-2xl font-bold leading-none text-[var(--accent-primary)]/85 tabular-nums pt-0.5"
      >
        {rankLabel}
      </span>
      <div className="min-w-0 flex-1 space-y-1.5">
        {article.category && (
          <Link
            href={`/category/${article.category.slug}`}
            className="block text-[11px] font-bold text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
          >
            {article.category.nameAr || article.category.name}
          </Link>
        )}
        <h3 className="text-sm sm:text-base font-bold leading-snug text-[var(--text-primary)] bidi-auto">
          <Link
            href={`/articles/${article.slug}`}
            className="hover:text-[var(--accent-primary)] transition-colors"
          >
            {article.title}
          </Link>
        </h3>
        <ArticleMeta article={article} showAuthor={false} />
      </div>
    </article>
  );
}
