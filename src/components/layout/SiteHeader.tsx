"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import type { SiteSettings } from "@/sanity/types";
import { useLanguage, type Language } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface SiteHeaderProps {
  settings: SiteSettings;
}

const PRIMARY_NAV = [
  { href: "/articles", key: "navNews" as const },
  { href: "/category/fintech", key: "navFintech" as const },
  { href: "/category/banking-payments", key: "navBanking" as const },
  { href: "/category/startups", key: "navStartups" as const },
  { href: "/markets", key: "navMarkets" as const },
  { href: "/category/opinion-analysis", key: "navAnalysis" as const },
  { href: "/learn", key: "navLearn" as const },
];

export function SiteHeader({ settings }: SiteHeaderProps) {
  const { lang, setLang, t } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    router.push(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : "/search");
    setSearchOpen(false);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E5E5] bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 shrink-0"
          aria-label={`${settings.websiteName} — الصفحة الرئيسية`}
        >
          <div className="relative h-9 w-9 overflow-hidden rounded-lg border border-[#E5E5E5] bg-[#A80F17]">
            <Image
              src="/brand/logo-clean.png"
              alt={settings.websiteName}
              fill
              sizes="36px"
              className="object-cover"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span
              dir="ltr"
              className="text-base sm:text-lg font-bold tracking-tight text-[#111111] leading-none"
            >
              Fintech <span className="text-[#D71920]">bDarija</span>
            </span>
            <span className="mt-1 text-[11px] font-medium text-[#666666] leading-none">
              {settings.websiteNameAr || "فينتك بالدارجة"}
            </span>
          </div>
        </Link>

        {/* Navigation */}
        <nav aria-label="التنقل الرئيسي" className="hidden lg:flex items-center gap-6">
          {PRIMARY_NAV.map((item) => {
            const active =
              item.href === "/articles"
                ? pathname === "/articles"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "py-1.5 text-sm font-semibold border-b-2 transition-colors",
                  active
                    ? "border-[#D71920] text-[#111111]"
                    : "border-transparent text-[#555555] hover:text-[#111111]",
                )}
              >
                <span>{t(item.key)}</span>
              </Link>
            );
          })}
        </nav>

        {/* Language Switcher, Search & Mobile Menu */}
        <div className="flex items-center gap-2">
          <div
            dir="ltr"
            className="inline-flex items-center rounded-xl border border-[#E5E5E5] bg-[#F6F6F7] p-0.5 text-[11px] font-bold"
            role="group"
            aria-label="Language"
          >
            {(["ar", "fr", "en"] as Language[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={cn(
                  "px-2 py-1 rounded-lg uppercase transition-colors cursor-pointer",
                  lang === code
                    ? "bg-[#D71920] text-white"
                    : "text-[#555555] hover:text-[#111111]",
                )}
              >
                {code === "ar" ? "دارجة" : code.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="بحث"
            aria-expanded={searchOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E5E5E5] bg-[#F6F6F7] text-[#111111] hover:border-[#D71920] hover:text-[#D71920] transition-colors cursor-pointer"
          >
            {searchOpen ? <X className="h-4 w-4" /> : <Search className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center border border-[#303030] bg-[#151515] text-white cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Inline Search Bar */}
      {searchOpen && (
        <div className="border-t border-[#303030] bg-[#151515] px-4 py-3 sm:px-6 lg:px-8">
          <form
            onSubmit={handleSearchSubmit}
            className="mx-auto flex max-w-3xl items-center gap-2"
          >
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن خبر، تحليل، بنك، أو شركة ناشئة..."
              autoFocus
              className="flex-1 border border-[#303030] bg-[#0B0B0B] px-3.5 py-2 text-sm text-white placeholder:text-[#A3A3A3] focus:border-[#D71920] focus:outline-none"
            />
            <button
              type="submit"
              className="bg-[#D71920] px-5 py-2 text-sm font-bold text-white hover:bg-[#A80F17] transition-colors cursor-pointer"
            >
              بحث
            </button>
          </form>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#303030] bg-[#0B0B0B] px-4 py-4 space-y-1">
          {PRIMARY_NAV.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center justify-between border-s-2 px-3 py-2.5 text-sm font-semibold",
                  active
                    ? "border-[#D71920] bg-[#151515] text-white"
                    : "border-transparent text-[#A3A3A3] hover:text-white",
                )}
              >
                <span>{t(item.key)}</span>
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
