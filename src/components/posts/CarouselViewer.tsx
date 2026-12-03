"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface ViewerSlide {
  key: string;
  imageUrl: string;
  title?: string;
  description?: string;
}

interface CarouselViewerProps {
  slides: ViewerSlide[];
  postTitle: string;
}

export function CarouselViewer({ slides, postTitle }: CarouselViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const total = slides.length;

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : total - 1));
  }, [total]);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev < total - 1 ? prev + 1 : 0));
  }, [total]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        goPrev();
      } else if (e.key === "ArrowRight") {
        goNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goNext, goPrev]);

  if (total === 0) {
    return (
      <div className="rounded-2xl border border-[#E5E5E5] bg-[#F6F6F7] p-8 text-center text-sm text-[#666666]">
        لا توجد شرائح متاحة لهذا المنشور.
      </div>
    );
  }

  const currentSlide = slides[currentIndex];
  const formattedCurrent = String(currentIndex + 1).padStart(2, "0");
  const formattedTotal = String(total).padStart(2, "0");

  return (
    <div className="space-y-4">
      <div
        className="relative overflow-hidden rounded-2xl border border-[#E5E5E5] bg-[#F6F6F7]"
        onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchStartX === null) return;
          const diff = e.changedTouches[0].clientX - touchStartX;
          if (Math.abs(diff) > 40) {
            if (diff > 0) goPrev();
            else goNext();
          }
          setTouchStartX(null);
        }}
      >
        {/* Slide Counter */}
        <div
          dir="ltr"
          className="absolute top-4 right-4 z-10 rounded-full bg-black/75 px-3 py-1 font-mono text-xs font-bold text-white"
        >
          {formattedCurrent} / {formattedTotal}
        </div>

        {/* Image Container (Full visibility without cropping) */}
        <div className="relative aspect-[4/5] sm:aspect-square max-h-[680px] w-full bg-[#111111]">
          <Image
            src={currentSlide.imageUrl}
            alt={currentSlide.title || `${postTitle} — Slide ${currentIndex + 1}`}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 680px"
            className="object-contain transition-opacity duration-300"
          />
        </div>

        {/* Prev / Next Arrows */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#111111] shadow hover:bg-[#D71920] hover:text-white transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#111111] shadow hover:bg-[#D71920] hover:text-white transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {/* Pagination Dots */}
      {total > 1 && (
        <div className="flex items-center justify-center gap-2" dir="ltr">
          {slides.map((slide, idx) => (
            <button
              key={slide.key}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                idx === currentIndex ? "w-6 bg-[#D71920]" : "w-2.5 bg-[#D4D4D4] hover:bg-[#999999]"
              }`}
            />
          ))}
        </div>
      )}

      {/* Optional Slide Title / Description */}
      {(currentSlide.title || currentSlide.description) && (
        <div className="rounded-xl border border-[#E5E5E5] bg-[#F6F6F7] p-4 space-y-1">
          {currentSlide.title && (
            <h3 className="text-sm font-bold text-[#111111]">{currentSlide.title}</h3>
          )}
          {currentSlide.description && (
            <p className="text-xs leading-relaxed text-[#555555]">{currentSlide.description}</p>
          )}
        </div>
      )}
    </div>
  );
}
