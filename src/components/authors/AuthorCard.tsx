import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Globe } from "lucide-react";
import {
  LinkedInBrandIcon,
  XBrandIcon,
} from "@/components/ui/BrandSocialIcons";
import { urlForImage } from "@/sanity/image";
import type { Author } from "@/sanity/types";

export function AuthorCard({ author }: { author: Author }) {
  const avatarUrl = urlForImage(author.profilePhoto, { width: 320, height: 320 });

  return (
    <article className="flex flex-col justify-between gap-4 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 transition-colors hover:border-[var(--accent-primary)]/40">
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <Link
            href={`/author/${author.slug}`}
            className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-[var(--accent-primary)]/30 bg-[var(--bg-secondary)]"
          >
            <Image
              src={avatarUrl}
              alt={author.profilePhotoAlt || author.name}
              fill
              sizes="64px"
              className="object-cover"
            />
          </Link>
          <div className="min-w-0">
            <h2 className="text-lg font-bold text-[var(--text-primary)]">
              <Link
                href={`/author/${author.slug}`}
                className="hover:text-[var(--accent-primary)] transition-colors"
              >
                {author.name}
              </Link>
            </h2>
            <p className="text-xs font-semibold text-[var(--accent-primary)]">
              {author.position}
            </p>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-[var(--text-secondary)] line-clamp-3 bidi-auto">
          {author.bio}
        </p>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-[var(--border-subtle)] text-xs">
        <Link
          href={`/author/${author.slug}`}
          className="font-bold text-[var(--accent-primary)] hover:underline underline-offset-4"
        >
          {typeof author.articleCount === "number"
            ? `${author.articleCount} مقالات منشورة ←`
            : "عرض المقالات ←"}
        </Link>

        <div className="flex items-center gap-2 text-[var(--text-secondary)]">
          {author.socialLinks?.twitter && (
            <a
              href={author.socialLinks.twitter}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${author.name} على X`}
              className="hover:text-[var(--accent-primary)]"
            >
              <XBrandIcon className="h-4 w-4" />
            </a>
          )}
          {author.socialLinks?.linkedin && (
            <a
              href={author.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${author.name} على LinkedIn`}
              className="hover:text-[var(--accent-primary)]"
            >
              <LinkedInBrandIcon className="h-4 w-4" />
            </a>
          )}
          {author.socialLinks?.website && (
            <a
              href={author.socialLinks.website}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`موقع ${author.name}`}
              className="hover:text-[var(--accent-primary)]"
            >
              <Globe className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
