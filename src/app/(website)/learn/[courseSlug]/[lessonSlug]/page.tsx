import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonViewerClient } from "@/components/academy/LessonViewerClient";
import { getAcademyCourseBySlug, getAcademyLessonBySlug } from "@/sanity/fetch";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ courseSlug: string; lessonSlug: string }>;
}): Promise<Metadata> {
  const { courseSlug, lessonSlug } = await params;
  const [course, lesson] = await Promise.all([
    getAcademyCourseBySlug(courseSlug),
    getAcademyLessonBySlug(lessonSlug),
  ]);
  if (!course || !lesson) return { title: "Lesson Not Found" };
  return {
    title: `${lesson.title} — ${course.title}`,
    description: lesson.description || course.shortDescription,
  };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ courseSlug: string; lessonSlug: string }>;
}) {
  const { courseSlug, lessonSlug } = await params;
  const [course, lesson] = await Promise.all([
    getAcademyCourseBySlug(courseSlug),
    getAcademyLessonBySlug(lessonSlug),
  ]);

  if (!course || !lesson) notFound();

  return <LessonViewerClient course={course} lesson={lesson} />;
}
