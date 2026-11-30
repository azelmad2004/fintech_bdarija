import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Badge } from "@/components/ui/Badge";
import { getAllCategories, getArticlesByCategory } from "@/sanity/fetch";
import { urlForImage } from "@/sanity/image";

export const metadata: Metadata = {
  title: "دليل التصنيفات والمواضيع",
  description:
    "استكشف جميع الأقسام التحريرية في فينتك بالدارجة: التكنولوجيا المالية، الذكاء الاصطناعي، الشركات الناشئة، الأبناك والأداء الرقمي.",
};

export default async function CategoriesDirectoryPage() {
  const categories = await getAllCategories();

  const categoriesWithSamples = await Promise.all(
    categories.map(async (cat) => ({
      category: cat,
      featured: await getArticlesByCategory(cat.slug, 2),
    })),
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      <Breadcrumbs items={[{ label: "التصنيفات" }]} />

      <header className="border-b-2 border-[var(--text-primary)] pb-5 space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-[var(--accent-primary)]">
          دليل الأقسام · Editorial Directory
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
          تصفح حسب التصنيف
        </h1>
        <p className="max-w-2xl text-sm sm:text-base text-[var(--text-secondary)]">
          كل قسم كيغطي محور أساسي من منظومة التكنولوجيا المالية، الابتكار، والاقتصاد الرقمي في المغرب وإفريقيا.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {categoriesWithSamples.map(({ category, featured }) => (
          <section
            key={category._id}
            className="flex flex-col justify-between rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] overflow-hidden hover:border-[var(--accent-primary)]/50 transition-colors"
          >
            <div>
              <Link
                href={`/category/${category.slug}`}
                className="relative block aspect-[16/9] w-full bg-[var(--bg-secondary)]"
              >
                <Image
                  src={urlForImage(category.coverImage, { width: 800, height: 450 })}
                  alt={category.coverImageAlt || category.name}
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 100vw"
                  className="object-cover"
                />
              </Link>

              <div className="p-5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="text-xl font-bold text-[var(--text-primary)]">
                      <Link
                        href={`/category/${category.slug}`}
                        className="hover:text-[var(--accent-primary)] transition-colors"
                      >
                        {category.nameAr || category.name}
                      </Link>
                    </h2>
                    <p dir="ltr" className="text-xs font-medium text-[var(--text-secondary)]">
                      {category.name}
                    </p>
                  </div>
                  <Badge variant="cream">{category.articleCount ?? 0} مقالات</Badge>
                </div>

                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {category.description}
                </p>

                {featured.length > 0 && (
                  <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent-primary)]">
                      أبرز المقالات في القسم:
                    </p>
                    <ul className="space-y-1.5 text-xs font-medium">
                      {featured.map((art) => (
                        <li key={art._id}>
                          <Link
                            href={`/articles/${art.slug}`}
                            className="line-clamp-1 text-[var(--text-primary)] hover:text-[var(--accent-primary)] hover:underline underline-offset-4"
                          >
                            • {art.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 px-5 py-3">
              <Link
                href={`/category/${category.slug}`}
                className="text-xs font-bold text-[var(--accent-primary)] hover:underline underline-offset-4"
              >
                استكشف قسم {category.nameAr || category.name} ←
              </Link>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
