import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, Compass, ExternalLink, ShieldCheck, UserCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { NewsletterBox } from "@/components/newsletter/NewsletterBox";
import { FOUNDER_PROFILE } from "@/lib/demo-content";
import { getSiteSettings } from "@/sanity/fetch";

export const metadata: Metadata = {
  title: "من نحن — عن Fintech bDarija ومؤسسها محمد أزلماض",
  description:
    "تعرّف على منصة Fintech bDarija ومؤسسها محمد أزلماض (Mohamed Azelmad)، المتخصصة في أخبار وتحليلات التكنولوجيا المالية والاقتصاد المغربي بالدارجة.",
};

export default async function AboutPage() {
  const settings = await getSiteSettings();

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 space-y-12">
      <Breadcrumbs items={[{ label: "من نحن" }]} />

      {/* Publication Overview */}
      <section className="grid gap-8 md:grid-cols-12 items-center border-b border-[#303030] pb-10">
        <div className="md:col-span-8 space-y-4">
          <span
            dir="ltr"
            className="inline-block font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#D71920]"
          >
            FINTECH BDARIJA — MOROCCAN FINANCIAL NEWS
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold leading-snug text-white">
            صحافة مالية وتكنولوجية مغربية مستقلة، بالدارجة المغربية.
          </h1>
          <p className="text-base leading-relaxed text-[#A3A3A3]">
            {settings.websiteDescription}
          </p>
        </div>

        <div className="md:col-span-4 flex justify-center">
          <div className="relative h-44 w-44 overflow-hidden border border-[#303030] bg-[#A80F17]">
            <Image
              src="/brand/logo-clean.png"
              alt="Fintech bDarija Logo"
              fill
              sizes="176px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Founder & Creator Section */}
      <section
        aria-labelledby="founder-heading"
        className="border border-[#303030] border-s-4 border-s-[#D71920] bg-[#151515] p-6 sm:p-8 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-widest text-[#D71920]">
              <UserCheck className="h-4 w-4" />
              <span>FOUNDER &amp; CREATOR · المؤسس</span>
            </span>
            <h2 id="founder-heading" className="text-2xl font-bold text-white">
              {FOUNDER_PROFILE.nameAr} — <span dir="ltr">{FOUNDER_PROFILE.name}</span>
            </h2>
            <p className="text-xs font-medium text-[#A3A3A3]">
              {FOUNDER_PROFILE.roleAr} · {FOUNDER_PROFILE.role}
            </p>
          </div>

          <a
            href={FOUNDER_PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#D71920] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#A80F17] transition-colors"
          >
            <span>LinkedIn Profile</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <p className="text-sm sm:text-base leading-relaxed text-[#D4D4D4]">
          أسّس <strong className="text-white">محمد أزلماض (Mohamed Azelmad)</strong> منصة{" "}
          <strong className="text-white">Fintech bDarija</strong> لتكون مرجعاً إعلامياً مالياً مغربياً يقرّب أخبار التكنولوجيا المالية، الأبناك، الشركات الناشئة، والسياسات النقدية للقارئ المغربي بلغة واضحة ودقيقة تجمع بين الدارجة المغربية والمصطلحات المالية المعتمدة دولياً.
        </p>
      </section>

      {/* Editorial Pillars */}
      <section className="grid gap-5 sm:grid-cols-3">
        <div className="border border-[#303030] bg-[#151515] p-6 space-y-3">
          <BookOpen className="h-5 w-5 text-[#D71920]" />
          <h3 className="text-lg font-bold text-white">وضوح الدارجة</h3>
          <p className="text-sm leading-relaxed text-[#A3A3A3]">
            تبسيط المفاهيم المالية والتقنية المعقدة بلغة قريبة من الواقع المغربي دون الإخلال بالدقة المهنية.
          </p>
        </div>

        <div className="border border-[#303030] bg-[#151515] p-6 space-y-3">
          <Compass className="h-5 w-5 text-[#D71920]" />
          <h3 className="text-lg font-bold text-white">تغطية السوق المغربي</h3>
          <p className="text-sm leading-relaxed text-[#A3A3A3]">
            متابعة مستمرة للأبناك، وسائل الأداء الرقمي، الشركات الناشئة، وتشريعات بنك المغرب.
          </p>
        </div>

        <div className="border border-[#303030] bg-[#151515] p-6 space-y-3">
          <ShieldCheck className="h-5 w-5 text-[#D71920]" />
          <h3 className="text-lg font-bold text-white">الدقة والمصادر</h3>
          <p className="text-sm leading-relaxed text-[#A3A3A3]">
            كل مقال يستند إلى مصادر موثوقة وبيانات رسمية، مع فصل تام بين الخبر والتحليل.
          </p>
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-4">
        <Link
          href="/editorial-policy"
          className="bg-[#D71920] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#A80F17] transition-colors"
        >
          السياسة التحريرية
        </Link>
        <Link
          href="/contact"
          className="border border-[#303030] px-5 py-2.5 text-sm font-semibold text-white hover:border-[#D71920] transition-colors"
        >
          تواصل معنا
        </Link>
      </div>

      <NewsletterBox settings={settings} source="about" />
    </div>
  );
}
