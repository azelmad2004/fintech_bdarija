"use client";

import React, { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clock,
  Menu,
  X,
} from "lucide-react";
import { PortableText } from "@portabletext/react";
import type { CourseDetail, LessonDetail } from "@/sanity/types";

interface LessonViewerClientProps {
  course: CourseDetail;
  lesson: LessonDetail;
}

function QuizBlock({
  question,
  options = [],
  correctIndex = 0,
  explanation,
}: {
  question?: string;
  options?: string[];
  correctIndex?: number;
  explanation?: string;
}) {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div className="my-6 rounded-2xl border border-[#E5E5E5] bg-[#F6F6F7] p-5 space-y-3">
      <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#D71920]">
        Knowledge Check
      </div>
      {question && <h4 className="text-sm font-bold text-[#111111]">{question}</h4>}
      <div className="space-y-2">
        {options.map((opt, idx) => {
          const isSelected = selected === idx;
          const isCorrect = idx === correctIndex;
          let style = "border-[#E5E5E5] bg-white text-[#111111] hover:border-[#D71920]";
          if (selected !== null) {
            if (isCorrect) style = "border-emerald-600 bg-emerald-50 text-emerald-900";
            else if (isSelected) style = "border-red-600 bg-red-50 text-red-900";
          }
          return (
            <button
              key={idx}
              type="button"
              onClick={() => setSelected(idx)}
              className={`w-full rounded-xl border px-4 py-2.5 text-start text-xs font-medium transition-colors ${style}`}
            >
              {opt}
            </button>
          );
        })}
      </div>
      {selected !== null && explanation && (
        <p className="text-xs text-[#555555] pt-1 border-t border-[#E5E5E5]">
          {explanation}
        </p>
      )}
    </div>
  );
}

const EMPTY_IDS: string[] = [];
const progressCache = new Map<string, { raw: string | null; parsed: string[] }>();

function subscribeProgress(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("fb_academy_progress_change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("fb_academy_progress_change", callback);
  };
}

function readProgressSnapshot(storageKey: string): string[] {
  try {
    const raw = window.localStorage.getItem(storageKey);
    const cached = progressCache.get(storageKey);
    if (cached && cached.raw === raw) return cached.parsed;
    const parsed = raw ? (JSON.parse(raw) as string[]) : EMPTY_IDS;
    progressCache.set(storageKey, { raw, parsed });
    return parsed;
  } catch {
    return EMPTY_IDS;
  }
}

export function LessonViewerClient({ course, lesson }: LessonViewerClientProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const storageKey = `fb_academy_progress_${course.slug}`;

  const completedIds = useSyncExternalStore(
    subscribeProgress,
    () => readProgressSnapshot(storageKey),
    () => EMPTY_IDS,
  );

  const allLessons = useMemo(() => {
    return (course.modules || []).flatMap((m) =>
      (m.lessons || []).filter((l) => l && l.slug),
    );
  }, [course.modules]);

  const currentIdx = allLessons.findIndex((l) => l.slug === lesson.slug);
  const prevLesson = currentIdx > 0 ? allLessons[currentIdx - 1] : null;
  const nextLesson =
    currentIdx >= 0 && currentIdx < allLessons.length - 1
      ? allLessons[currentIdx + 1]
      : null;

  const isCompleted = completedIds.includes(lesson._id);
  const progressPercent =
    allLessons.length > 0
      ? Math.round((completedIds.length / allLessons.length) * 100)
      : 0;

  const toggleComplete = () => {
    const next = isCompleted
      ? completedIds.filter((id) => id !== lesson._id)
      : [...completedIds, lesson._id];
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next));
      window.dispatchEvent(new Event("fb_academy_progress_change"));
    } catch {
      // ignore
    }
  };

  const SidebarContent = (
    <div className="space-y-5">
      <div className="border-b border-[#E5E5E5] pb-4">
        <Link
          href={`/learn/${course.slug}`}
          className="text-xs font-bold text-[#D71920] hover:underline"
        >
          ← {course.title}
        </Link>
        <div className="mt-3 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#666666]">
            <span>Course Progress</span>
            <span dir="ltr">{progressPercent}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-[#E5E5E5]">
            <div
              className="h-full bg-[#D71920] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {(course.modules || []).map((mod, mIdx) => (
          <div key={mod._id} className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#111111]">
              {mIdx + 1}. {mod.title}
            </h3>
            <ul className="space-y-1">
              {(mod.lessons || []).map((item) => {
                const active = item.slug === lesson.slug;
                const done = completedIds.includes(item._id);
                return (
                  <li key={item._id}>
                    <Link
                      href={`/learn/${course.slug}/${item.slug}`}
                      onClick={() => setDrawerOpen(false)}
                      className={`flex items-center gap-2 rounded-xl px-3 py-2 text-xs transition-colors ${
                        active
                          ? "bg-[#FDF2F2] font-bold text-[#D71920]"
                          : "text-[#444444] hover:bg-[#F6F6F7]"
                      }`}
                    >
                      {done ? (
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      ) : (
                        <Circle className="h-3.5 w-3.5 shrink-0 text-[#CCCCCC]" />
                      )}
                      <span className="truncate">{item.title}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 lg:px-8">
      {/* Mobile Sidebar Toggle */}
      <div className="mb-4 flex items-center justify-between lg:hidden border-b border-[#E5E5E5] pb-3">
        <button
          type="button"
          onClick={() => setDrawerOpen((prev) => !prev)}
          className="inline-flex items-center gap-2 rounded-xl border border-[#E5E5E5] bg-[#F6F6F7] px-3 py-2 text-xs font-bold text-[#111111]"
        >
          {drawerOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          <span>Course Curriculum</span>
        </button>
        <span className="font-mono text-xs text-[#666666]" dir="ltr">
          {progressPercent}%
        </span>
      </div>

      {drawerOpen && (
        <div className="mb-6 rounded-2xl border border-[#E5E5E5] bg-white p-4 lg:hidden">
          {SidebarContent}
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left Sidebar (Desktop) */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-24 rounded-2xl border border-[#E5E5E5] bg-white p-5">
            {SidebarContent}
          </div>
        </aside>

        {/* Main Lesson Content */}
        <main className="lg:col-span-9 space-y-8">
          <div className="rounded-2xl border border-[#E5E5E5] bg-white p-6 sm:p-10 space-y-6">
            <div className="border-b border-[#E5E5E5] pb-5 space-y-2">
              <div className="flex items-center gap-3 text-xs text-[#666666]">
                {lesson.durationMinutes && (
                  <span className="inline-flex items-center gap-1 font-mono">
                    <Clock className="h-3.5 w-3.5 text-[#D71920]" />
                    {lesson.durationMinutes} min
                  </span>
                )}
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#111111]">
                {lesson.title}
              </h1>
              {lesson.description && (
                <p className="text-sm text-[#555555]">{lesson.description}</p>
              )}
            </div>

            {/* Flexible Content Blocks */}
            <div className="prose prose-sm max-w-none text-[#222222] space-y-4">
              {Array.isArray(lesson.contentBlocks) && lesson.contentBlocks.length > 0 ? (
                <PortableText
                  value={lesson.contentBlocks as never}
                  components={{
                    types: {
                      codeBlock: ({ value }: { value: { language?: string; code?: string; caption?: string } }) => (
                        <div className="my-5 overflow-hidden rounded-xl border border-[#E5E5E5] bg-[#111111] text-white" dir="ltr">
                          <div className="border-b border-[#303030] px-4 py-2 font-mono text-[11px] text-[#A3A3A3]">
                            {value.language || "code"}
                          </div>
                          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed">
                            <code>{value.code}</code>
                          </pre>
                        </div>
                      ),
                      formulaBlock: ({ value }: { value: { label?: string; formula?: string; explanation?: string } }) => (
                        <div className="my-5 rounded-xl border border-[#E5E5E5] bg-[#FDF2F2] p-4 space-y-1">
                          {value.label && (
                            <div className="text-xs font-bold text-[#D71920]">{value.label}</div>
                          )}
                          <div dir="ltr" className="font-mono text-sm font-bold text-[#111111]">
                            {value.formula}
                          </div>
                          {value.explanation && (
                            <p className="text-xs text-[#555555]">{value.explanation}</p>
                          )}
                        </div>
                      ),
                      calloutBlock: ({ value }: { value: { title?: string; body?: string } }) => (
                        <div className="my-5 rounded-xl border-s-4 border-[#D71920] bg-[#F6F6F7] p-4 space-y-1">
                          {value.title && (
                            <div className="text-xs font-bold text-[#111111]">{value.title}</div>
                          )}
                          {value.body && (
                            <p className="text-xs leading-relaxed text-[#444444]">{value.body}</p>
                          )}
                        </div>
                      ),
                      quizBlock: ({ value }: { value: { question?: string; options?: string[]; correctIndex?: number; explanation?: string } }) => (
                        <QuizBlock {...value} />
                      ),
                    },
                  }}
                />
              ) : (
                <p className="text-sm text-[#666666]">
                  محتوى هذا الدرس قيد الإعداد.
                </p>
              )}
            </div>

            {/* Bottom Navigation */}
            <div className="border-t border-[#E5E5E5] pt-6 flex flex-wrap items-center justify-between gap-3">
              {prevLesson ? (
                <Link
                  href={`/learn/${course.slug}/${prevLesson.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E5E5] bg-white px-4 py-2 text-xs font-bold text-[#111111] hover:border-[#D71920] transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous</span>
                </Link>
              ) : (
                <div />
              )}

              <button
                type="button"
                onClick={toggleComplete}
                className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold transition-colors ${
                  isCompleted
                    ? "bg-emerald-600 text-white hover:bg-emerald-700"
                    : "bg-[#D71920] text-white hover:bg-[#A80F17]"
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>{isCompleted ? "Completed" : "Mark as Completed"}</span>
              </button>

              {nextLesson ? (
                <Link
                  href={`/learn/${course.slug}/${nextLesson.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E5E5] bg-white px-4 py-2 text-xs font-bold text-[#111111] hover:border-[#D71920] transition-colors"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </Link>
              ) : (
                <div />
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
