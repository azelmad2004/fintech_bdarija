import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Globe } from "lucide-react";
import {
  GitHubBrandIcon,
  InstagramBrandIcon,
  LinkedInBrandIcon,
  XBrandIcon,
} from "@/components/ui/BrandSocialIcons";
import { StandardArticleCard } from "@/components/articles/ArticleCards";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Badge } from "@/components/ui/Badge";
import { getSiteUrl } from "@/lib/utils";
import { getAuthorBySlug } from "@/sanity/fetch";
import { urlForImage } from "@/sanity/image";

interface AuthorDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: AuthorDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const author = await getAuthorBySlug(slug);
  if (!author) return { title: "الكاتب غير موجود" };

  return {
    title: `${author.name} — ${author.position}`,
    description: author.bio,
    alternates: {
      canonical: `${getSiteUrl()}/author/${author.slug}`,
    },
  };
}

export default async function AuthorDetailPage({ params }: AuthorDetailProps) {
  const { slug } = await params;
  const author = await getAuthorBySlug(slug);

  if (!author) {
    notFound();
  }

  const avatarUrl = urlForImage(author.profilePhoto, { width: 320, height: 320 });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      <Breadcrumbs
        items={[
          { label: "الكتّاب", href: "/authors" },
          { label: author.name },
        ]}
      />

      <header className="flex flex-col sm:flex-row items-start sm:items-center gap-6 rounded-sm border border-[var(--border-subtle)] border-t-4 border-t-[var(--accent-primary)] bg-[var(--bg-secondary)]/65 p-6 sm:p-8">
        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-2 border-[var(--accent-primary)] bg-[var(--bg-elevated)]">
          <Image
            src={avatarUrl}
            alt={author.profilePhotoAlt || author.name}
            fill
            sizes="96px"
            className="object-cover"
          />
        </div>

        <div className="flex-1 space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              {author.name}
            </h1>
            {author.featuredAuthor && <Badge variant="burgundy">محرر رئيسي</Badge>}
          </div>

          <p className="text-sm font-semibold text-[var(--accent-primary)]">
            {author.position}
          </p>

          <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
            {author.bio}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-[var(--text-secondary)]">
            {author.socialLinks?.twitter && (
              <a
                href={author.socialLinks.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--accent-primary)]"
              >
                <XBrandIcon className="h-3.5 w-3.5" />
                <span>X / Twitter</span>
              </a>
            )}
            {author.socialLinks?.linkedin && (
              <a
                href={author.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--accent-primary)]"
              >
                <LinkedInBrandIcon className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
            )}
            {author.socialLinks?.instagram && (
              <a
                href={author.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--accent-primary)]"
              >
                <InstagramBrandIcon className="h-3.5 w-3.5" />
                <span>Instagram</span>
              </a>
            )}
            {author.socialLinks?.github && (
              <a
                href={author.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--accent-primary)]"
              >
                <GitHubBrandIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            )}
            {author.socialLinks?.website && (
              <a
                href={author.socialLinks.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--accent-primary)]"
              >
                <Globe className="h-3.5 w-3.5" />
                <span>الموقع الشخصي</span>
              </a>
            )}
          </div>
        </div>
      </header>

      <section className="space-y-6">
        <div className="flex items-center justify-between border-b-2 border-[var(--text-primary)] pb-2.5">
          <h2 className="text-xl font-bold text-[var(--text-primary)]">
            المقالات المنشورة ({author.articles.length})
          </h2>
        </div>

        {author.articles.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {author.articles.map((article) => (
              <StandardArticleCard key={article._id} article={article} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-[var(--text-secondary)]">
            لا توجد مقالات منشورة لهذا الكاتب حالياً.
          </p>
        )}
      </section>
    </div>
  );
}
