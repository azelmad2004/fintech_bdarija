import React from "react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { DemoNoticeBanner } from "@/components/shared/DemoNoticeBanner";
import { isSanityConfigured } from "@/sanity/env";
import {
  getAllCategories,
  getBreakingNewsArticles,
  getSiteSettings,
} from "@/sanity/fetch";

export default async function WebsiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings, categories, breakingArticles] = await Promise.all([
    getSiteSettings(),
    getAllCategories(),
    getBreakingNewsArticles(3),
  ]);

  const showDemoBanner = !isSanityConfigured();

  return (
    <div className="flex min-h-screen flex-col">
      <AnnouncementBar settings={settings} breakingArticles={breakingArticles} />
      {showDemoBanner && <DemoNoticeBanner />}
      <SiteHeader settings={settings} categories={categories} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter settings={settings} categories={categories} />
    </div>
  );
}
