import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Layers } from "lucide-react";
import { getLatestCarouselPosts } from "@/sanity/fetch";
import { urlForImage } from "@/sanity/image";

export const metadata: Metadata = {
  title: "Learn with Fintech bDarija — تعلم بالدارجة",
  description: "منشورات تعليمية متعددة الصور حول التكنولوجيا المالية، الأبناك، والأسواق بالدارجة.",
};

export default async function CarouselPostsPage() {
  const posts = await getLatestCarouselPosts(24);

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="border-b border-[#E5E5E5] pb-4">
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#D71920]">
          SOCIAL MEDIA CAROUSELS
        </span>
        <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-[#111111]">
          Learn with Fintech bDarija · تعلم بالدارجة
        </h1>
        <p className="mt-1 text-sm text-[#666666]">
          منشورات تعليمية مبسطة متعددة الصور لفهم عالم المال والتكنولوجيا المالية.
        </p>
      </div>

      {posts.length === 0 ? (
        <div className="rounded-2xl border border-[#E5E5E5] bg-[#F6F6F7] p-8 text-center">
          <p className="text-sm text-[#555555]">
            قريباً: منشورات تعليمية جديدة بالدارجة المغربية.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {posts.map((post) => {
            const coverUrl = post.coverImage
              ? urlForImage(post.coverImage, { width: 800, height: 800 })
              : null;
            return (
              <Link
                key={post._id}
                href={`/posts/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white hover:border-[#D71920] transition-colors"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-[#F6F6F7]">
                  {coverUrl && (
                    <Image
                      src={coverUrl}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  )}
                  <div className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/75 px-2.5 py-1 text-[11px] font-bold text-white">
                    <Layers className="h-3 w-3" />
                    <span>{post.slideCount || 0}</span>
                  </div>
                </div>
                <div className="p-4 space-y-1.5 flex-1">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#D71920]">
                    {post.category}
                  </div>
                  <h2 className="text-sm font-bold leading-snug text-[#111111] group-hover:text-[#D71920] transition-colors">
                    {post.title}
                  </h2>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
