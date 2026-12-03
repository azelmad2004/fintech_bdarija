import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, CheckCircle2, Clock } from "lucide-react";
import { getAcademyCourseBySlug } from "@/sanity/fetch";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ courseSlug: string }>;
}): Promise<Metadata> {
  const { courseSlug } = await params;
  const course = await getAcademyCourseBySlug(courseSlug);
  if (!course) return { title: "Course Not Found" };
  return {
    title: `${course.title} — Fintech Academy`,
    description: course.shortDescription || course.detailedDescription,
  };
}

export default async function CourseOverviewPage({
  params,
}: {
  params: Promise<{ courseSlug: string }>;
}) {
  const { courseSlug } = await params;
  const course = await getAcademyCourseBySlug(courseSlug);
  if (!course) notFound();

  const firstLesson = course.modules?.[0]?.lessons?.[0];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="rounded-2xl border border-[#E5E5E5] bg-editorial-grid-soft p-6 sm:p-8 space-y-4">
        <Link
          href="/learn"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#666666] hover:text-[#111111]"
        >
          <ArrowRight className="h-3.5 w-3.5" />
          <span>العودة إلى الأكاديمية</span>
        </Link>

        <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider text-[#D71920]">
          <span>{course.category?.title || "Fintech Academy"}</span>
          <span className="text-[#666666]">· {course.difficulty || "Beginner"}</span>
          {course.estimatedDuration && (
            <span className="inline-flex items-center gap-1 text-[#666666]">
              <Clock className="h-3.5 w-3.5" />
              {course.estimatedDuration}
            </span>
          )}
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-[#111111]">{course.title}</h1>

        {(course.detailedDescription || course.shortDescription) && (
          <p className="text-sm leading-relaxed text-[#444444]">
            {course.detailedDescription || course.shortDescription}
          </p>
        )}

        {firstLesson && (
          <div className="pt-2">
            <Link
              href={`/learn/${course.slug}/${firstLesson.slug}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[#D71920] px-6 py-3 text-xs font-bold text-white hover:bg-[#A80F17] transition-colors"
            >
              <BookOpen className="h-4 w-4" />
              <span>ابدأ التعلم · Start Learning</span>
            </Link>
          </div>
        )}
      </div>

      {course.learningObjectives && course.learningObjectives.length > 0 && (
        <div className="rounded-2xl border border-[#E5E5E5] bg-white p-6 space-y-3">
          <h2 className="text-base font-bold text-[#111111]">أهداف الدورة · Learning Objectives</h2>
          <ul className="grid gap-2 sm:grid-cols-2 text-xs text-[#444444]">
            {course.learningObjectives.map((obj, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D71920]" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="space-y-4">
        <h2 className="text-lg font-bold text-[#111111] editorial-section-title">
          محتوى الدورة · Curriculum
        </h2>
        <div className="space-y-4">
          {(course.modules || []).map((mod, mIdx) => (
            <div key={mod._id} className="rounded-2xl border border-[#E5E5E5] bg-white p-5 space-y-3">
              <div>
                <h3 className="text-sm font-bold text-[#111111]">
                  {mIdx + 1}. {mod.title}
                </h3>
                {mod.description && (
                  <p className="mt-1 text-xs text-[#666666]">{mod.description}</p>
                )}
              </div>
              <ul className="divide-y divide-[#E5E5E5]">
                {(mod.lessons || []).map((lesson) => (
                  <li key={lesson._id} className="py-2.5 flex items-center justify-between text-xs">
                    <Link
                      href={`/learn/${course.slug}/${lesson.slug}`}
                      className="font-semibold text-[#111111] hover:text-[#D71920] transition-colors"
                    >
                      {lesson.title}
                    </Link>
                    {lesson.durationMinutes && (
                      <span className="font-mono text-[#666666]" dir="ltr">
                        {lesson.durationMinutes} min
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
