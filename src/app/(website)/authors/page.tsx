import React from "react";
import type { Metadata } from "next";
import { AuthorCard } from "@/components/authors/AuthorCard";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { getAllAuthors } from "@/sanity/fetch";

export const metadata: Metadata = {
  title: "فريق التحرير والكتّاب",
  description:
    "تعرّف على صحفيي ومحللي وكتّاب منصة فينتك بالدارجة المتخصصين في التكنولوجيا المالية والاقتصاد الرقمي.",
};

export default async function AuthorsPage() {
  const authors = await getAllAuthors();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      <Breadcrumbs items={[{ label: "الكتّاب" }]} />

      <header className="border-b-2 border-[var(--text-primary)] pb-5 space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-[var(--accent-primary)]">
          غرفة التحرير · Editorial Team
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
          فريق التحرير والكتّاب
        </h1>
        <p className="max-w-2xl text-sm sm:text-base text-[var(--text-secondary)]">
          صحفيون، مهندسو برمجيات مالية، ومحللو اقتصاد رقمي يكتبون بلغة قريبة ودقيقة.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {authors.map((author) => (
          <AuthorCard key={author._id} author={author} />
        ))}
      </div>
    </div>
  );
}
