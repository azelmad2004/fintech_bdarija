import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Search as SearchIcon } from "lucide-react";
import { HorizontalArticleCard } from "@/components/articles/ArticleCards";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { getAllCategories, searchArticles } from "@/sanity/fetch";

export const metadata: Metadata = {
  title: "البحث في المنصة",
  description:
    "ابحث في مقالات فينتك بالدارجة عبر العنوان، الملخص، المحتوى، الوسوم، أو التصنيفات.",
};

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
}

const SUGGESTED_TERMS = [
  "التحويل الفوري",
  "Open Banking",
  "الذكاء الاصطناعي",
  "Seed",
  "CBDC",
  "KYC",
];

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q } = await searchParams;
  const query = (q || "").trim();

  const [results, categories] = await Promise.all([
    query ? searchArticles(query, 24) : Promise.resolve([]),
    getAllCategories(),
  ]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <Breadcrumbs items={[{ label: "البحث" }]} />

      <header className="space-y-4 border-b-2 border-[var(--text-primary)] pb-6">
        <span className="text-xs font-bold uppercase tracking-widest text-[var(--accent-primary)]">
          البحث التحريري · Editorial Search
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
          ابحث في فينتك بالدارجة
        </h1>

        <form action="/search" method="get" className="flex flex-col sm:flex-row gap-3 pt-2">
          <div className="relative flex-1">
            <SearchIcon className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]" />
            <input
              type="search"
              name="q"
              defaultValue={query}
              placeholder="اكتب كلمة مفتاحية، عنوان مقال، تقنية، أو تصنيف..."
              className="w-full rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] ps-10 pe-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[var(--accent-primary)] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="rounded-sm bg-[var(--accent-primary)] px-6 py-3 text-sm font-bold text-white hover:bg-[var(--accent-deep)] transition-colors cursor-pointer"
          >
            بحث
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
          <span className="text-[var(--text-secondary)] font-semibold">مواضيع مقترحة:</span>
          {SUGGESTED_TERMS.map((term) => (
            <Link
              key={term}
              href={`/search?q=${encodeURIComponent(term)}`}
              className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors"
            >
              {term}
            </Link>
          ))}
        </div>
      </header>

      {query ? (
        <section aria-label="نتائج البحث" className="space-y-4">
          <p className="text-sm text-[var(--text-secondary)]">
            نتائج البحث عن{" "}
            <strong className="text-[var(--text-primary)]">&laquo;{query}&raquo;</strong>:{" "}
            <strong className="text-[var(--accent-primary)]">{results.length}</strong> مقال
          </p>

          {results.length > 0 ? (
            <div>
              {results.map((article) => (
                <HorizontalArticleCard key={article._id} article={article} />
              ))}
            </div>
          ) : (
            <div className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 p-10 text-center space-y-4">
              <h2 className="text-xl font-bold text-[var(--text-primary)]">
                لا توجد نتائج مطابقة لـ &laquo;{query}&raquo;
              </h2>
              <p className="mx-auto max-w-md text-sm text-[var(--text-secondary)]">
                جرب البحث بكلمات أقصر أو بمصطلحات فرنسية/إنجليزية بحال Fintech أو Open Banking، أو تصفح الأقسام أسفله.
              </p>
              <div className="flex flex-wrap justify-center gap-2 pt-2">
                {categories.slice(0, 6).map((cat) => (
                  <Link
                    key={cat._id}
                    href={`/category/${cat.slug}`}
                    className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-semibold hover:border-[var(--accent-primary)]"
                  >
                    {cat.nameAr || cat.name}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>
      ) : (
        <section aria-label="تصفح الأقسام" className="space-y-4">
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            أو تصفح المقالات حسب التصنيف
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {categories.map((cat) => (
              <Link
                key={cat._id}
                href={`/category/${cat.slug}`}
                className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 hover:border-[var(--accent-primary)] transition-colors"
              >
                <p className="font-bold text-[var(--text-primary)]">
                  {cat.nameAr || cat.name}
                </p>
                <p dir="ltr" className="text-xs text-[var(--text-secondary)]">
                  {cat.name} · {cat.articleCount ?? 0} articles
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
