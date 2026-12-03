import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { CarouselViewer, type ViewerSlide } from "@/components/posts/CarouselViewer";
import { getCarouselPostBySlug } from "@/sanity/fetch";
import { urlForImage } from "@/sanity/image";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getCarouselPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: `${post.title} — Fintech bDarija`,
    description: post.shortDescription || post.caption || post.title,
  };
}

export default async function CarouselPostDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getCarouselPostBySlug(slug);
  if (!post) notFound();

  const slides: ViewerSlide[] = (post.slides || [])
    .map((s, idx) => {
      const imageUrl = s.image ? urlForImage(s.image, { width: 1200 }) : "";
      if (!imageUrl) return null;
      return {
        key: s._key || `slide-${idx}`,
        imageUrl,
        title: s.title,
        description: s.description,
      };
    })
    .filter(Boolean) as ViewerSlide[];

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="space-y-3 border-b border-[#E5E5E5] pb-5">
        <Link
          href="/posts"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#666666] hover:text-[#111111]"
        >
          <ArrowRight className="h-3.5 w-3.5" />
          <span>العودة إلى المنشورات</span>
        </Link>

        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D71920]">
          <span>{post.category}</span>
          {post.publishedAt && (
            <span className="text-[#666666] font-normal">
              · {new Date(post.publishedAt).toLocaleDateString("fr-MA")}
            </span>
          )}
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold leading-snug text-[#111111]">
          {post.title}
        </h1>

        {post.author?.name && (
          <p className="text-xs text-[#666666]">
            By <span className="font-semibold text-[#111111]">{post.author.name}</span>
          </p>
        )}
      </div>

      <CarouselViewer slides={slides} postTitle={post.title} />

      {post.caption && (
        <div className="rounded-2xl border border-[#E5E5E5] bg-[#F6F6F7] p-6 space-y-2">
          <h2 className="text-sm font-bold text-[#111111]">ملخص المنشور · Caption</h2>
          <p className="whitespace-pre-line text-sm leading-relaxed text-[#444444]">
            {post.caption}
          </p>
        </div>
      )}
    </div>
  );
}
