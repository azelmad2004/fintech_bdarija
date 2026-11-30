"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { useTheme } from "@/components/theme/ThemeProvider";
import type { Category, SiteSettings } from "@/sanity/types";
import { cn } from "@/lib/utils";

interface SiteHeaderProps {
  settings: SiteSettings;
  categories: Category[];
}

const PRIMARY_NAV = [
  { href: "/", label: "الرئيسية" },
  { href: "/articles", label: "المقالات" },
  { href: "/categories", label: "التصنيفات" },
  { href: "/authors", label: "الكتّاب" },
  { href: "/about", label: "من نحن" },
  { href: "/contact", label: "تواصل معنا" },
];

export function SiteHeader({ settings, categories }: SiteHeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme, mounted } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      router.push("/search");
    } else {
      router.push(`/search?q=${encodeURIComponent(trimmed)}`);
    }
    setSearchOpen(false);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/95 backdrop-blur-sm">
      {/* Main Masthead */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Identity (Right side in RTL) */}
        <Link
          href="/"
          className="group flex items-center gap-3 shrink-0"
          aria-label={`${settings.websiteName} — الصفحة الرئيسية`}
        >
          <div className="relative h-11 w-11 overflow-hidden rounded-sm border border-[var(--accent-deep)]/20 bg-[#8F010F] shadow-xs">
            <Image
              src="/brand/logo-clean.png"
              alt={settings.websiteName}
              fill
              sizes="44px"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="text-lg sm:text-xl font-bold tracking-tight text-[var(--text-primary)] leading-tight">
              {settings.websiteNameAr || "فينتك بالدارجة"}
            </span>
            <span
              dir="ltr"
              className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-primary)]"
            >
              {settings.websiteName} · {settings.tagline}
            </span>
          </div>
        </Link>

        {/* Desktop Primary Navigation */}
        <nav aria-label="التنقل الرئيسي" className="hidden lg:flex items-center gap-6">
          {PRIMARY_NAV.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-sm font-semibold transition-colors py-1 border-b-2",
                  active
                    ? "border-[var(--accent-primary)] text-[var(--accent-primary)]"
                    : "border-transparent text-[var(--text-primary)] hover:text-[var(--accent-primary)]",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions: Search, Theme Toggle, Newsletter / Mobile Menu */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="بحث في المقالات"
            aria-expanded={searchOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors"
          >
            {searchOpen ? <X className="h-4 w-4" /> : <Search className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              mounted && theme === "dark"
                ? "تفعيل الوضع النهاري"
                : "تفعيل الوضع الليلي"
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors"
          >
            {mounted && theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <Link
            href="/#newsletter"
            className="hidden sm:inline-flex items-center rounded-sm bg-[var(--accent-primary)] px-3.5 py-2 text-xs font-bold text-white hover:bg-[var(--accent-deep)] transition-colors"
          >
            اشترك فالنشرة
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Expandable Inline Search Bar */}
      {searchOpen && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 sm:px-6 lg:px-8">
          <form
            onSubmit={handleSearchSubmit}
            className="mx-auto flex max-w-3xl items-center gap-2"
          >
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن مقال، موضوع، تقنية، أو وسم (مثال: Open Banking، تمويل، دارجة)..."
              autoFocus
              className="flex-1 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[var(--accent-primary)] focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-sm bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--accent-deep)] transition-colors"
            >
              بحث
            </button>
          </form>
        </div>
      )}

      {/* Dynamic Category Strip (Driven by Sanity Categories) */}
      {categories.length > 0 && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60">
          <div className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4 py-2 sm:px-6 lg:px-8 no-scrollbar">
            <span className="shrink-0 text-[11px] font-bold uppercase tracking-wider text-[var(--accent-primary)] pe-2">
              الأقسام:
            </span>
            {categories.slice(0, 12).map((cat) => {
              const catHref = `/category/${cat.slug}`;
              const isActive = pathname === catHref;
              return (
                <Link
                  key={cat._id}
                  href={catHref}
                  className={cn(
                    "shrink-0 rounded-sm px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap",
                    isActive
                      ? "bg-[var(--accent-primary)] text-white font-semibold"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]",
                  )}
                >
                  {cat.nameAr || cat.name}
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="قائمة الهاتف"
          className="lg:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-4 shadow-lg"
        >
          <div className="flex flex-col gap-2">
            {PRIMARY_NAV.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-sm px-3 py-2.5 text-sm font-semibold transition-colors",
                    active
                      ? "bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                      : "text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-2 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
              <Link
                href="/search"
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center rounded-sm border border-[var(--border-subtle)] py-2 text-xs font-semibold text-[var(--text-primary)]"
              >
                البحث المتقدم
              </Link>
              <Link
                href="/#newsletter"
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center rounded-sm bg-[var(--accent-primary)] py-2 text-xs font-bold text-white"
              >
                اشترك فالنشرة
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
