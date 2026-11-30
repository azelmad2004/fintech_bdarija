import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, Compass, ShieldCheck, Sparkles } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { NewsletterBox } from "@/components/newsletter/NewsletterBox";
import { getSiteSettings } from "@/sanity/fetch";

export const metadata: Metadata = {
  title: "من نحن — عن فينتك بالدارجة",
  description:
    "تعرّف على رسالة ورؤية منصة فينتك بالدارجة (Fintech Bdarija) لنشر المعرفة المالية والتكنولوجية بالدارجة المغربية.",
};

export default async function AboutPage() {
  const settings = await getSiteSettings();

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 space-y-12">
      <Breadcrumbs items={[{ label: "من نحن" }]} />

      <section className="grid gap-8 md:grid-cols-12 items-center border-b border-[var(--border-subtle)] pb-10">
        <div className="md:col-span-8 space-y-4">
          <span
            dir="ltr"
            className="inline-block text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-primary)]"
          >
            FINTECH BDARIJA — Innovation f&apos; Darija
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold leading-snug text-[var(--text-primary)]">
            صحافة اقتصادية وتكنولوجية مستقلة، قريبة من الواقع المغربي.
          </h1>
          <p className="text-base leading-relaxed text-[var(--text-secondary)]">
            {settings.websiteDescription}
          </p>
        </div>

        <div className="md:col-span-4 flex justify-center">
          <div className="relative h-48 w-48 overflow-hidden rounded-sm border-2 border-[var(--accent-primary)] bg-[#8F010F] shadow-md">
            <Image
              src="/brand/logo-clean.png"
              alt="Fintech Bdarija Logo"
              fill
              sizes="192px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="grid gap-6 sm:grid-cols-2">
        <div className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 space-y-3">
          <BookOpen className="h-6 w-6 text-[var(--accent-primary)]" />
          <h2 className="text-xl font-bold text-[var(--text-primary)]">علاش الدارجة المغربية؟</h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            بزاف ديال المفاهيم الحيوية بحال الأداء الرقمي، تمويل الشركات الناشئة، والذكاء الاصطناعي كيبقاو محصورين فلغة أكاديمية أو تقنية صعيبة. هدفنا نكسروا هاد الحاجز ونوصلوا التحليل الدقيق بلغة طبيعية ومفهومة.
          </p>
        </div>

        <div className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 space-y-3">
          <Compass className="h-6 w-6 text-[var(--accent-primary)]" />
          <h2 className="text-xl font-bold text-[var(--text-primary)]">رؤيتنا التحريرية</h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            نكونو المرجع الرقمي الأول في المغرب وشمال إفريقيا لمتابعة تطورات Fintech، الأبناك الرقمية، والابتكار التكنولوجي، مع ربط المطورين، رواد الأعمال، والمواطنين بأحدث التغيرات.
          </p>
        </div>

        <div className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 space-y-3">
          <ShieldCheck className="h-6 w-6 text-[var(--accent-primary)]" />
          <h2 className="text-xl font-bold text-[var(--text-primary)]">الدقة قبل السرعة</h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            كل تحليل أو خبر كيتبنى على مصادر رسمية وتقارير موثوقة، مع فصل واضح بين الخبر، الشرح التعليمي، والرأي التحليلي.
          </p>
        </div>

        <div className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 space-y-3">
          <Sparkles className="h-6 w-6 text-[var(--accent-primary)]" />
          <h2 className="text-xl font-bold text-[var(--text-primary)]">مواكبة الجيل الجديد</h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            كنسلطوا الضوء على المؤسسين الشباب، المبادرات المفتوحة، والفرص الحقيقية لبناء منتجات مالية وتكنولوجية مغربية قادرة تنافس عالمياً.
          </p>
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-4">
        <Link
          href="/editorial-policy"
          className="rounded-sm bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-bold text-white hover:bg-[var(--accent-deep)] transition-colors"
        >
          اقرأ السياسة التحريرية
        </Link>
        <Link
          href="/contact"
          className="rounded-sm border border-[var(--border-subtle)] px-5 py-2.5 text-sm font-semibold hover:border-[var(--accent-primary)] transition-colors"
        >
          تواصل مع فريق التحرير
        </Link>
      </div>

      <NewsletterBox settings={settings} source="about" />
    </div>
  );
}
