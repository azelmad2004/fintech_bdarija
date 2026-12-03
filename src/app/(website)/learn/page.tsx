import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { BookOpen, Clock, Layers } from "lucide-react";
import { FinancialWaveBg } from "@/components/shared/FinancialVisuals";
import { getAcademyCategories, getAcademyCourses } from "@/sanity/fetch";
import { urlForImage } from "@/sanity/image";

export const metadata: Metadata = {
  title: "Fintech Academy — تعلم التكنولوجيا المالية",
  description:
    "أكاديمية تفاعلية لتعلم التكنولوجيا المالية، الأسواق المالية، الأبناك الرقمية والذكاء المالي.",
};

export default async function LearnAcademyPage() {
  const [categories, courses] = await Promise.all([
    getAcademyCategories(),
    getAcademyCourses(),
  ]);

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      {/* Academy Welcome Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-[#E5E5E5] bg-editorial-grid-soft p-8 sm:p-10 text-center">
        <FinancialWaveBg variant="markets" />
        <div className="relative z-10 max-w-2xl mx-auto space-y-3">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#D71920]">
            FINTECH BDARIJA ACADEMY
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#111111]">
            أكاديمية فينتك بالدارجة للتعليم المالي التفاعلي
          </h1>
          <p className="text-sm text-[#555555]">
            مسارات تعليمية متدرجة لفهم الأسواق المالية، الأبناك الرقمية، الذكاء الاصطناعي المالي، وإدارة المخاطر.
          </p>
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-[#111111] editorial-section-title">
            المسارات والتصنيفات · Categories
          </h2>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <span
                key={cat._id}
                className="rounded-xl border border-[#E5E5E5] bg-white px-4 py-2 text-xs font-semibold text-[#111111]"
              >
                {cat.titleAr || cat.title}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Courses Grid */}
      <section className="space-y-5">
        <h2 className="text-xl font-bold text-[#111111] editorial-section-title">
          الدورات التعليمية · Courses
        </h2>

        {courses.length === 0 ? (
          <div className="rounded-2xl border border-[#E5E5E5] bg-[#F6F6F7] p-8 text-center">
            <p className="text-sm text-[#555555]">
              قريباً: دورات تعليمية تفاعلية في التكنولوجيا المالية والأسواق.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => {
              const coverUrl = course.coverImage
                ? urlForImage(course.coverImage, { width: 800, height: 500 })
                : null;
              return (
                <Link
                  key={course._id}
                  href={`/learn/${course.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white editorial-card-hover"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F6F6F7]">
                    {coverUrl ? (
                      <Image
                        src={coverUrl}
                        alt={course.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-xs text-[#888888]">
                        Fintech Academy
                      </div>
                    )}
                  </div>
                  <div className="p-5 space-y-2.5 flex-1 flex flex-col">
                    <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#D71920]">
                      <span>{course.category?.title || "Fintech"}</span>
                      <span className="text-[#666666]">{course.difficulty || "Beginner"}</span>
                    </div>
                    <h3 className="text-base font-bold text-[#111111] group-hover:text-[#D71920] transition-colors">
                      {course.title}
                    </h3>
                    {course.shortDescription && (
                      <p className="line-clamp-2 text-xs text-[#666666]">
                        {course.shortDescription}
                      </p>
                    )}
                    <div className="mt-auto pt-3 border-t border-[#E5E5E5] flex items-center gap-4 text-[11px] text-[#666666]">
                      {course.estimatedDuration && (
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {course.estimatedDuration}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <Layers className="h-3.5 w-3.5" />
                        {course.moduleCount || 0} modules
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <BookOpen className="h-3.5 w-3.5" />
                        {course.lessonCount || 0} lessons
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
