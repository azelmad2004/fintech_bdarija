import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Filter, Search, Star } from "lucide-react";
import { StandardArticleCard } from "@/components/articles/ArticleCards";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { getAllArticlesPaginated, getAllCategories } from "@/sanity/fetch";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "جميع المقالات والتحليلات",
  description:
    "تصفح أرشيف مقالات فينتك بالدارجة: أخبار التكنولوجيا المالية، الذكاء الاصطناعي، الشركات الناشئة، والشروحات المبسطة.",
};

interface ArticlesPageProps {
  searchParams: Promise<{
    page?: string;
    category?: string;
    q?: string;
    sort?: string;
    featured?: string;
  }>;
}

export default async function ArticlesPage({ searchParams }: ArticlesPageProps) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page) || 1);
  const category = params.category || "";
  const query = params.q || "";
  const sort = params.sort === "oldest" ? "oldest" : "newest";
  const featuredOnly = params.featured === "1" || params.featured === "true";

  const [result, categories] = await Promise.all([
    getAllArticlesPaginated({
      page,
      pageSize: 9,
      category,
      query,
      sort,
      featuredOnly,
    }),
    getAllCategories(),
  ]);

  const buildUrl = (overrides: Record<string, string | number | undefined>) => {
    const sp = new URLSearchParams();
    const merged: Record<string, string | number | undefined> = {
      category,
      q: query,
      sort,
      featured: featuredOnly ? "1" : undefined,
      page,
      ...overrides,
    };
    for (const [k, v] of Object.entries(merged)) {
      if (v !== undefined && v !== "" && !(k === "page" && Number(v) === 1) && !(k === "sort" && v === "newest")) {
        sp.set(k, String(v));
      }
    }
    const qs = sp.toString();
    return qs ? `/articles?${qs}` : "/articles";
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <Breadcrumbs items={[{ label: "جميع المقالات" }]} />

      <header className="border-b-2 border-[var(--text-primary)] pb-5 space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-[var(--accent-primary)]">
          الأرشيف التحريري · Editorial Archive
        </span>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h1 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
            جميع المقالات
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            إجمالي النتائج: <strong className="text-[var(--text-primary)]">{result.total}</strong> مقال
          </p>
        </div>
      </header>

      {/* Filters & Search Toolbar */}
      <section
        aria-label="فلاتر البحث والترتيب"
        className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 p-4 sm:p-5 space-y-4"
      >
        <form action="/articles" method="get" className="grid gap-3 md:grid-cols-12">
          <div className="md:col-span-5 relative">
            <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]" />
            <input
              type="search"
              name="q"
              defaultValue={query}
              placeholder="ابحث بالعنوان أو الكلمة المفتاحية..."
              className="w-full rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] ps-9 pe-3 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[var(--accent-primary)] focus:outline-none"
            />
          </div>

          <div className="md:col-span-3">
            <select
              name="category"
              defaultValue={category}
              aria-label="تصفية حسب التصنيف"
              className="w-full rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
            >
              <option value="">كل التصنيفات</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat.slug}>
                  {cat.nameAr || cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              name="sort"
              defaultValue={sort}
              aria-label="ترتيب المقالات"
              className="w-full rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
            >
              <option value="newest">الأحدث أولاً</option>
              <option value="oldest">الأقدم أولاً</option>
            </select>
          </div>

          <div className="md:col-span-2 flex items-center gap-2">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-sm bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-bold text-white hover:bg-[var(--accent-deep)] transition-colors cursor-pointer"
            >
              <Filter className="h-4 w-4" />
              <span>تطبيق</span>
            </button>
          </div>

          <div className="md:col-span-12 flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-[var(--border-subtle)]/70">
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)] cursor-pointer">
              <input
                type="checkbox"
                name="featured"
                value="1"
                defaultChecked={featuredOnly}
                className="h-4 w-4 accent-[var(--accent-primary)]"
              />
              <Star className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
              <span>المقالات المختارة (Featured) فقط</span>
            </label>

            {(category || query || featuredOnly || sort === "oldest") && (
              <Link
                href="/articles"
                className="text-xs font-semibold text-[var(--accent-primary)] hover:underline underline-offset-4"
              >
                إعادة تعيين الفلاتر
              </Link>
            )}
          </div>
        </form>

        {/* Quick Category Chips */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          <Link
            href={buildUrl({ category: "", page: 1 })}
            className={cn(
              "rounded-sm px-2.5 py-1 text-xs font-medium transition-colors",
              !category
                ? "bg-[var(--accent-primary)] text-white"
                : "bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
            )}
          >
            الكل
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat._id}
              href={buildUrl({ category: cat.slug, page: 1 })}
              className={cn(
                "rounded-sm px-2.5 py-1 text-xs font-medium transition-colors",
                category === cat.slug
                  ? "bg-[var(--accent-primary)] text-white"
                  : "bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
              )}
            >
              {cat.nameAr || cat.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Results Grid */}
      {result.articles.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {result.articles.map((article) => (
            <StandardArticleCard key={article._id} article={article} />
          ))}
        </div>
      ) : (
        <div className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 p-12 text-center space-y-3">
          <h2 className="text-xl font-bold text-[var(--text-primary)]">
            ما لقيناش مقالات مطابقة لهاد البحث
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            جرب تبدل الكلمة المفتاحية أو تحيد الفلتر باش تشوف جميع المقالات المنشورة.
          </p>
          <Link
            href="/articles"
            className="inline-block rounded-sm bg-[var(--accent-primary)] px-5 py-2.5 text-xs font-bold text-white hover:bg-[var(--accent-deep)]"
          >
            عرض جميع المقالات
          </Link>
        </div>
      )}

      {/* Pagination */}
      {result.totalPages > 1 && (
        <nav
          aria-label="تصفح الصفحات"
          className="flex items-center justify-center gap-2 pt-4 border-t border-[var(--border-subtle)]"
        >
          {result.page > 1 && (
            <Link
              href={buildUrl({ page: result.page - 1 })}
              className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-semibold hover:border-[var(--accent-primary)]"
            >
              السابق
            </Link>
          )}
          {Array.from({ length: result.totalPages }, (_, i) => i + 1).map((p) => (
            <Link
              key={p}
              href={buildUrl({ page: p })}
              aria-current={p === result.page ? "page" : undefined}
              className={cn(
                "rounded-sm px-3.5 py-2 text-xs font-bold transition-colors",
                p === result.page
                  ? "bg-[var(--accent-primary)] text-white"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]",
              )}
            >
              {p}
            </Link>
          ))}
          {result.page < result.totalPages && (
            <Link
              href={buildUrl({ page: result.page + 1 })}
              className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-semibold hover:border-[var(--accent-primary)]"
            >
              التالي
            </Link>
          )}
        </nav>
      )}
    </div>
  );
}
