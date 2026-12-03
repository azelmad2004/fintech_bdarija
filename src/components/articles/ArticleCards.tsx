import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Clock } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { estimateReadingTime, formatEditorialDate } from "@/lib/utils";
import { urlForImage } from "@/sanity/image";
import type { ArticleSummary } from "@/sanity/types";

interface ArticleCardProps {
  article: ArticleSummary;
  priority?: boolean;
}

function getCoverImageUrl(
  coverImage: ArticleSummary["coverImage"],
  width: number,
  height: number,
): string | null {
  if (!coverImage) return null;
  if (typeof coverImage === "string") return coverImage;
  if (coverImage.asset?.url || coverImage.asset?._ref) {
    return urlForImage(coverImage, { width, height });
  }
  return null;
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
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#A3A3A3]">
      {showAuthor && article.author && (
        <Link
          href={`/author/${article.author.slug}`}
          className="font-semibold text-white hover:text-[#D71920] transition-colors"
        >
          {article.author.name}
        </Link>
      )}
      {formattedDate && (
        <time dateTime={article.publishedAt} className="font-mono text-[11px]">
          {formattedDate}
        </time>
      )}
      <span className="inline-flex items-center gap-1 font-mono text-[11px]">
        <Clock className="h-3 w-3" />
        <span>{readingMinutes} د قراءة</span>
      </span>
    </div>
  );
}

/**
 * Hero / Cover Story — Bloomberg-style lead dispatch
 */
export function HeroCard({ article, priority = true }: ArticleCardProps) {
  const imageUrl = getCoverImageUrl(article.coverImage, 1400, 820);

  return (
    <article className="group grid gap-6 lg:grid-cols-12 lg:items-stretch border-b border-[#303030] pb-8">
      {imageUrl && (
        <div className="lg:col-span-7 relative aspect-[16/10] w-full overflow-hidden bg-[#151515] border border-[#303030]">
          <Link href={`/articles/${article.slug}`} className="block h-full w-full">
            <Image
              src={imageUrl}
              alt={article.imageAlt || article.title}
              fill
              priority={priority}
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover"
            />
          </Link>
        </div>
      )}

      <div
        className={`${
          imageUrl ? "lg:col-span-5" : "lg:col-span-12"
        } flex flex-col justify-between gap-5 py-1`}
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {article.category && (
              <Link href={`/category/${article.category.slug}`}>
                <Badge variant="burgundy">
                  {article.category.nameAr || article.category.name}
                </Badge>
              </Link>
            )}
            {article.breakingNews && <Badge variant="dark">BREAKING</Badge>}
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-bold leading-[1.25] tracking-tight text-white bidi-auto">
            <Link
              href={`/articles/${article.slug}`}
              className="hover:text-[#D71920] transition-colors"
            >
              {article.title}
            </Link>
          </h1>

          {article.subtitle && (
            <p className="text-base font-medium leading-relaxed text-[#E5E5E5] bidi-auto">
              {article.subtitle}
            </p>
          )}

          <p className="text-sm sm:text-base leading-relaxed text-[#A3A3A3] line-clamp-4 bidi-auto">
            {article.excerpt}
          </p>
        </div>

        <div className="pt-4 border-t border-[#303030] flex flex-wrap items-center justify-between gap-3">
          <ArticleMeta article={article} />
          <Link
            href={`/articles/${article.slug}`}
            className="bg-[#D71920] px-4 py-2 text-xs font-bold text-white hover:bg-[#A80F17] transition-colors"
          >
            اقرأ المقال ←
          </Link>
        </div>
      </div>
    </article>
  );
}

/**
 * Standard Article Card — Clean editorial grid item
 */
export function StandardArticleCard({ article }: ArticleCardProps) {
  const imageUrl = getCoverImageUrl(article.coverImage, 800, 460);

  return (
    <article className="group flex flex-col gap-3 border-b border-[#303030] pb-5">
      {imageUrl && (
        <Link
          href={`/articles/${article.slug}`}
          className="relative aspect-[16/10] w-full overflow-hidden bg-[#151515] border border-[#303030]"
        >
          <Image
            src={imageUrl}
            alt={article.imageAlt || article.title}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 48vw, 100vw"
            className="object-cover"
          />
        </Link>
      )}

      {article.category && (
        <Link
          href={`/category/${article.category.slug}`}
          className="text-[11px] font-bold uppercase tracking-wider text-[#D71920] hover:underline underline-offset-4"
        >
          {article.category.nameAr || article.category.name}
        </Link>
      )}

      <h3 className="text-lg font-bold leading-snug text-white bidi-auto">
        <Link
          href={`/articles/${article.slug}`}
          className="hover:text-[#D71920] transition-colors"
        >
          {article.title}
        </Link>
      </h3>

      <p className="text-sm leading-relaxed text-[#A3A3A3] line-clamp-3 bidi-auto">
        {article.excerpt}
      </p>

      <div className="mt-auto pt-2">
        <ArticleMeta article={article} />
      </div>
    </article>
  );
}

/**
 * Horizontal Article Card — Archive & search listing
 */
export function HorizontalArticleCard({ article }: ArticleCardProps) {
  const imageUrl = getCoverImageUrl(article.coverImage, 540, 360);

  return (
    <article className="group grid grid-cols-1 sm:grid-cols-12 gap-4 border-b border-[#303030] py-5">
      {imageUrl && (
        <Link
          href={`/articles/${article.slug}`}
          className="sm:col-span-4 relative aspect-[16/10] overflow-hidden bg-[#151515] border border-[#303030]"
        >
          <Image
            src={imageUrl}
            alt={article.imageAlt || article.title}
            fill
            sizes="(min-width: 640px) 280px, 100vw"
            className="object-cover"
          />
        </Link>
      )}

      <div
        className={`${
          imageUrl ? "sm:col-span-8" : "sm:col-span-12"
        } flex flex-col justify-between gap-2.5`}
      >
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            {article.category && (
              <Link href={`/category/${article.category.slug}`}>
                <Badge variant="outline">
                  {article.category.nameAr || article.category.name}
                </Badge>
              </Link>
            )}
            {article.featured && <Badge variant="burgundy">Cover</Badge>}
          </div>

          <h3 className="text-lg sm:text-xl font-bold leading-snug text-white bidi-auto">
            <Link
              href={`/articles/${article.slug}`}
              className="hover:text-[#D71920] transition-colors"
            >
              {article.title}
            </Link>
          </h3>

          <p className="text-sm leading-relaxed text-[#A3A3A3] line-clamp-2 bidi-auto">
            {article.excerpt}
          </p>
        </div>

        <ArticleMeta article={article} />
      </div>
    </article>
  );
}
