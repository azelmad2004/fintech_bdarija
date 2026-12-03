"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { SiteSettings } from "@/sanity/types";
import { FOUNDER_PROFILE } from "@/lib/demo-content";
import { useLanguage } from "@/lib/i18n";

interface SiteFooterProps {
  settings: SiteSettings;
}

const SOCIAL_LINKS = [
  { label: "Facebook", href: "https://www.facebook.com/FintehBdarija" },
  { label: "Instagram", href: "https://www.instagram.com/fintech_bdarija/" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/fintech-bdarija/posts/?feedView=all",
  },
  { label: "Founder LinkedIn", href: FOUNDER_PROFILE.linkedin },
];

export function SiteFooter({ settings }: SiteFooterProps) {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-2 border-t-[#D71920] border-b border-[#E5E5E5] bg-editorial-grid-soft text-[#111111]">
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {/* 1. Fintech bDarija */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5 shrink-0">
              <div className="relative h-8 w-8 overflow-hidden rounded-lg border border-[#E5E5E5] bg-[#A80F17]">
                <Image
                  src="/brand/logo-clean.png"
                  alt={settings.websiteName}
                  fill
                  sizes="32px"
                  className="object-cover"
                />
              </div>
              <span dir="ltr" className="text-sm font-bold tracking-tight text-[#111111]">
                Fintech <span className="text-[#D71920]">bDarija</span>
              </span>
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-[#666666]">
              منصة إعلامية مالية مغربية متخصصة في التكنولوجيا المالية، الأبناك، والأسواق.
            </p>
            <p dir="ltr" className="mt-2 font-mono text-[11px] font-semibold text-[#D71920]">
              Finance. Technology. B Darija.
            </p>
          </div>

          {/* 2. Business & Finance */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#111111]">
              Business &amp; Finance
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-[#666666]">
              <li>
                <Link href="/articles" className="hover:text-[#D71920] transition-colors">
                  الأخبار · News
                </Link>
              </li>
              <li>
                <Link href="/category/banking-payments" className="hover:text-[#D71920] transition-colors">
                  الأبناك والأداء · Banking
                </Link>
              </li>
              <li>
                <Link href="/category/opinion-analysis" className="hover:text-[#D71920] transition-colors">
                  تحليلات · Analysis
                </Link>
              </li>
            </ul>
          </div>

          {/* 3. Technology */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#111111]">
              Technology
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-[#666666]">
              <li>
                <Link href="/category/fintech" className="hover:text-[#D71920] transition-colors">
                  فينتك · Fintech
                </Link>
              </li>
              <li>
                <Link href="/category/startups" className="hover:text-[#D71920] transition-colors">
                  الشركات الناشئة · Startups
                </Link>
              </li>
              <li>
                <Link href="/search" className="hover:text-[#D71920] transition-colors">
                  بحث · Search
                </Link>
              </li>
            </ul>
          </div>

          {/* 4. Bourse & Markets */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#111111]">
              Bourse &amp; Markets
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-[#666666]">
              <li>
                <Link href="/markets" className="hover:text-[#D71920] transition-colors">
                  نظرة عامة · Overview
                </Link>
              </li>
              <li>
                <Link href="/markets/stocks" className="hover:text-[#D71920] transition-colors">
                  الشركات المدرجة · Stocks
                </Link>
              </li>
              <li>
                <Link href="/markets/indices" className="hover:text-[#D71920] transition-colors">
                  المؤشرات · Indices
                </Link>
              </li>
              <li>
                <Link href="/markets/sectors" className="hover:text-[#D71920] transition-colors">
                  القطاعات · Sectors
                </Link>
              </li>
            </ul>
          </div>

          {/* 5. About & Editorial */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#111111]">
              About &amp; Editorial
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-[#666666]">
              <li>
                <Link href="/about" className="hover:text-[#D71920] transition-colors">
                  {t("footerAbout")}
                </Link>
              </li>
              <li>
                <Link href="/editorial-policy" className="hover:text-[#D71920] transition-colors">
                  {t("footerEditorial")}
                </Link>
              </li>
              <li>
                <Link href="/corrections" className="hover:text-[#D71920] transition-colors">
                  {t("footerCorrections")}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[#D71920] transition-colors">
                  {t("footerPrivacy")}
                </Link>
              </li>
            </ul>
          </div>

          {/* 6. Contact & Social Media */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#111111]">
              Contact &amp; Social
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-[#666666]" dir="ltr">
              {SOCIAL_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#D71920] transition-colors"
                  >
                    {item.label} ↗
                  </a>
                </li>
              ))}
              <li>
                <Link href="/contact" className="hover:text-[#D71920] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/advertise" className="hover:text-[#D71920] transition-colors">
                  Advertise With Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-[#E5E5E5] pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p dir="ltr" className="font-mono text-xs text-[#666666]">
            © {year} Fintech bDarija · Founded by Mohamed Azelmad
          </p>
          <p className="text-[11px] text-[#666666]">
            {t("footerRights")}
          </p>
        </div>
      </div>
    </footer>
  );
}
