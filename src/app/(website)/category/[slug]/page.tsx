import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StandardArticleCard } from "@/components/articles/ArticleCards";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { JsonLd } from "@/components/shared/JsonLd";
import { Badge } from "@/components/ui/Badge";
import { getSiteUrl } from "@/lib/utils";
import { getArticlesByCategory, getCategoryBySlug } from "@/sanity/fetch";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return { title: "التصنيف غير موجود" };

  return {
    title: category.seoTitle || `${category.nameAr || category.name} (${category.name})`,
    description: category.seoDescription || category.description,
    alternates: {
      canonical: `${getSiteUrl()}/category/${category.slug}`,
    },
  };
}

export default async function CategoryDetailPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const [category, articles] = await Promise.all([
    getCategoryBySlug(slug),
    getArticlesByCategory(slug, 30),
  ]);

  if (!category) {
    notFound();
  }

  const siteUrl = getSiteUrl();
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "الرئيسية", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "التصنيفات", item: `${siteUrl}/categories` },
      {
        "@type": "ListItem",
        position: 3,
        name: category.nameAr || category.name,
        item: `${siteUrl}/category/${category.slug}`,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      <JsonLd data={breadcrumbJsonLd} />

      <Breadcrumbs
        items={[
          { label: "التصنيفات", href: "/categories" },
          { label: category.nameAr || category.name },
        ]}
      />

      <header className="rounded-sm border border-[var(--border-subtle)] border-t-4 border-t-[var(--accent-primary)] bg-[var(--bg-secondary)]/65 p-6 sm:p-8 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span dir="ltr" className="text-xs font-bold uppercase tracking-widest text-[var(--accent-primary)]">
            {category.name}
          </span>
          <Badge variant="burgundy">{articles.length} مقالات</Badge>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
          {category.nameAr || category.name}
        </h1>
        <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
          {category.description}
        </p>
      </header>

      {articles.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <StandardArticleCard key={article._id} article={article} />
          ))}
        </div>
      ) : (
        <div className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-12 text-center space-y-4">
          <h2 className="text-xl font-bold text-[var(--text-primary)]">
            مازال ما تنشر حتى مقال فهاد القسم
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            قريباً: مقالات جديدة في هذا القسم. يمكنك العودة إلى الرئيسية أو تصفح باقي الأقسام.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="rounded-xl bg-[var(--accent-primary)] px-5 py-2.5 text-xs font-bold text-white"
            >
              العودة إلى الرئيسية
            </Link>
            <Link
              href="/articles"
              className="rounded-xl border border-[var(--border-subtle)] px-5 py-2.5 text-xs font-semibold"
            >
              جميع المقالات
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
