import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Category, SiteSettings } from "@/sanity/types";

interface SiteFooterProps {
  settings: SiteSettings;
  categories: Category[];
}

export function SiteFooter({ settings, categories }: SiteFooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-4 border-[var(--accent-primary)] bg-[#191919] text-[#FAF8F5]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="relative h-12 w-12 overflow-hidden rounded-sm bg-[#8F010F] border border-white/15">
                <Image
                  src="/brand/logo-clean.png"
                  alt={settings.websiteName}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-lg font-bold text-[#FAF8F5]">
                  {settings.websiteNameAr || "فينتك بالدارجة"}
                </p>
                <p
                  dir="ltr"
                  className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E8C5C8]"
                >
                  {settings.websiteName} · {settings.tagline}
                </p>
              </div>
            </Link>

            <p className="text-sm leading-relaxed text-[#B4AAA4]">
              {settings.footerContent?.aboutText || settings.websiteDescription}
            </p>

            {settings.footerContent?.editorialNote && (
              <p className="text-xs text-[#9C928C] border-s-2 border-[#8F010F] ps-3">
                {settings.footerContent.editorialNote}
              </p>
            )}
          </div>

          {/* Dynamic Categories */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#E8C5C8] mb-4">
              الأقسام التحريرية
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {categories.slice(0, 12).map((cat) => (
                <li key={cat._id}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="text-[#D4CCC6] hover:text-white hover:underline underline-offset-4 transition-colors"
                  >
                    {cat.nameAr || cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Institutional Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#E8C5C8] mb-4">
              المنصة
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/articles" className="text-[#D4CCC6] hover:text-white transition-colors">
                  جميع المقالات
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-[#D4CCC6] hover:text-white transition-colors">
                  دليل التصنيفات
                </Link>
              </li>
              <li>
                <Link href="/authors" className="text-[#D4CCC6] hover:text-white transition-colors">
                  فريق التحرير والكتّاب
                </Link>
              </li>
              <li>
                <Link href="/search" className="text-[#D4CCC6] hover:text-white transition-colors">
                  البحث
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-[#D4CCC6] hover:text-white transition-colors">
                  عن فينتك بالدارجة
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[#D4CCC6] hover:text-white transition-colors">
                  تواصل معنا
                </Link>
              </li>
            </ul>
          </div>

          {/* Governance & Studio */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#E8C5C8] mb-4">
              السياسات والتحرير
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/editorial-policy"
                  className="text-[#D4CCC6] hover:text-white transition-colors"
                >
                  السياسة التحريرية
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-[#D4CCC6] hover:text-white transition-colors">
                  سياسة الخصوصية
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-[#D4CCC6] hover:text-white transition-colors">
                  شروط الاستخدام
                </Link>
              </li>
              <li>
                <Link href="/studio" className="text-[#E8C5C8] hover:text-white font-medium transition-colors">
                  Sanity Studio
                </Link>
              </li>
            </ul>

            {settings.contactEmail && (
              <div className="mt-5 pt-4 border-t border-white/10">
                <p className="text-xs text-[#9C928C] mb-1">البريد التحريري:</p>
                <a
                  href={`mailto:${settings.contactEmail}`}
                  dir="ltr"
                  className="text-xs font-mono text-[#FAF8F5] hover:underline"
                >
                  {settings.contactEmail}
                </a>
              </div>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#9C928C]">
          <p>
            © {year} {settings.websiteName}. {settings.footerContent?.copyrightText}
          </p>
          <p dir="ltr" className="font-medium text-[#B4AAA4]">
            FINTECH BDARIJA — Innovation f&apos; Darija
          </p>
        </div>
      </div>
    </footer>
  );
}
