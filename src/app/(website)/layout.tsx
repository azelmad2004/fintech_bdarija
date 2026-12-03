import React from "react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { LanguageProvider } from "@/lib/i18n";
import { getBreakingNewsArticles, getSiteSettings } from "@/sanity/fetch";

export default async function WebsiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings, breakingArticles] = await Promise.all([
    getSiteSettings(),
    getBreakingNewsArticles(1),
  ]);

  return (
    <LanguageProvider>
      <div className="flex min-h-screen flex-col bg-white text-[#111111]">
        <AnnouncementBar breakingArticles={breakingArticles} />
        <SiteHeader settings={settings} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter settings={settings} />
      </div>
    </LanguageProvider>
  );
}
