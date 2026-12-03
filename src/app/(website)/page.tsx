import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Building2,
  Cpu,
  CreditCard,
  Landmark,
  Layers,
  LineChart,
  Rocket,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { NewsletterBox } from "@/components/newsletter/NewsletterBox";
import { FinancialWaveBg } from "@/components/shared/FinancialVisuals";
import {
  getArticlesByCategory,
  getAllAuthors,
  getFeaturedArticles,
  getLatestArticles,
  getLatestCarouselPosts,
  getSiteSettings,
} from "@/sanity/fetch";
import { urlForImage } from "@/sanity/image";
import type { ArticleSummary, Author } from "@/sanity/types";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return {
    title:
      settings.homepageSeo?.title ||
      `${settings.websiteName} — ${settings.tagline}`,
    description:
      settings.homepageSeo?.description || settings.websiteDescription,
  };
}

const FINTECH_STORIES = [
  { label: "الأبناك المغربية", labelEn: "Moroccan Banks", href: "/category/banking-payments", icon: Landmark },
  { label: "شركات الفينتك", labelEn: "Fintech Startups", href: "/category/startups", icon: Rocket },
  { label: "الأداء الرقمي", labelEn: "Digital Payments", href: "/category/banking-payments", icon: CreditCard },
  { label: "الذكاء المالي", labelEn: "Financial AI", href: "/category/fintech", icon: Cpu },
  { label: "التأمين", labelEn: "Insurance", href: "/markets/sectors", icon: ShieldCheck },
  { label: "المؤسسات المالية", labelEn: "Institutions", href: "/markets/stocks", icon: Building2 },
  { label: "بورصة الدار البيضاء", labelEn: "Bourse", href: "/markets", icon: LineChart },
  { label: "الابتكار المالي", labelEn: "Innovation", href: "/category/fintech", icon: Sparkles },
];

function formatDate(dateStr?: string) {
  if (!dateStr) return "";
  try {
    return new Date(dateStr).toLocaleDateString("fr-MA", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return "";
  }
}

function getArticleImage(article: ArticleSummary, width = 800, height = 500) {
  if (!article.coverImage) return null;
  try {
    return urlForImage(article.coverImage, { width, height }) || null;
  } catch {
    return null;
  }
}

function BulletinArticleCard({
  article,
  compact = false,
}: {
  article: ArticleSummary;
  compact?: boolean;
}) {
  const imgUrl = getArticleImage(article, 800, 500);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white editorial-card-hover">
      <Link href={`/articles/${article.slug}`} className="block overflow-hidden bg-[#F6F6F7]">
        {imgUrl ? (
          <div className="relative aspect-[16/10] w-full overflow-hidden">
            <Image
              src={imgUrl}
              alt={article.title}
              fill
              sizes="(max-width: 768px) 100vw, 25vw"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </div>
        ) : (
          <div className="aspect-[16/10] w-full bg-[#F6F6F7] flex items-center justify-center text-xs text-[#888888]">
            Fintech bDarija
          </div>
        )}
      </Link>

      <div className={compact ? "p-3.5 space-y-1.5" : "p-4 space-y-2 flex-1 flex flex-col"}>
        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#D71920]">
          <span>{article.category?.nameAr || article.category?.name || "أخبار"}</span>
          {article.publishedAt && (
            <span className="text-[#666666] font-normal">· {formatDate(article.publishedAt)}</span>
          )}
        </div>

        <h3 className={compact ? "text-sm font-bold leading-snug text-[#111111]" : "text-base font-bold leading-snug text-[#111111]"}>
          <Link href={`/articles/${article.slug}`} className="hover:text-[#D71920] transition-colors">
            {article.title}
          </Link>
        </h3>

        {!compact && article.excerpt && (
          <p className="line-clamp-2 text-xs leading-relaxed text-[#666666]">
            {article.excerpt}
          </p>
        )}
      </div>
    </article>
  );
}

export default async function HomePage() {
  const [
    settings,
    featuredArticles,
    latestArticles,
    fintechArticles,
    bankingArticles,
    analysisArticles,
    authors,
    carouselPosts,
  ] = await Promise.all([
    getSiteSettings(),
    getFeaturedArticles(6),
    getLatestArticles(12),
    getArticlesByCategory("fintech", 4),
    getArticlesByCategory("banking-payments", 3),
    getArticlesByCategory("opinion-analysis", 3),
    getAllAuthors(),
    getLatestCarouselPosts(4),
  ]);

  const heroArticle = featuredArticles[0] || latestArticles[0] || null;
  const latestFour = latestArticles
    .filter((a) => a._id !== heroArticle?._id)
    .slice(0, 4);

  const mustReadPool = latestArticles.filter(
    (a) => a._id !== heroArticle?._id && !latestFour.some((l) => l._id === a._id),
  );
  const mustReadCenter = mustReadPool[0] || heroArticle;
  const mustReadLeft = mustReadPool.slice(1, 3);
  const mustReadRight = mustReadPool.slice(3, 5);

  const editorsPickMain = featuredArticles[1] || latestArticles[1] || heroArticle;
  const editorsPickRow = (fintechArticles.length > 0 ? fintechArticles : latestArticles).slice(0, 4);

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 lg:px-8 space-y-12">
      {/* SECTION B — WELCOME BANNER */}
      <section
        aria-label="ترحيب"
        className="relative overflow-hidden rounded-2xl border border-[#E5E5E5] bg-editorial-grid px-6 py-8 text-center animate-fade-up"
      >
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full text-[#D71920]/[0.06]"
          preserveAspectRatio="none"
          viewBox="0 0 1200 120"
          fill="none"
        >
          <path
            d="M0 95 L120 82 L240 88 L360 60 L480 68 L600 40 L720 55 L840 28 L960 42 L1080 18 L1200 30 L1200 120 L0 120 Z"
            fill="currentColor"
          />
          <path
            d="M0 95 L120 82 L240 88 L360 60 L480 68 L600 40 L720 55 L840 28 L960 42 L1080 18 L1200 30"
            stroke="#D71920"
            strokeOpacity="0.22"
            strokeWidth="2"
          />
        </svg>
        <p dir="ltr" className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#666666]">
          Welcome to Fintech bDarija
        </p>
        <h1 dir="ltr" className="mt-2 text-xl sm:text-2xl font-bold text-[#111111]">
          Finance &amp; Technology explained in{" "}
          <span className="text-[#D71920]">Moroccan Darija</span>.
        </h1>
        <p className="mt-1.5 text-sm text-[#555555]">
          نفهمو عالم المال والتكنولوجيا بطريقة بسيطة ومهنية.
        </p>
      </section>

      {/* SECTION C — FEATURED ARTICLE (Image LEFT, Info RIGHT) */}
      {heroArticle ? (
        <section aria-label="المقال الرئيسي" className="animate-fade-up">
          <div className="grid gap-0 overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white editorial-card-hover lg:grid-cols-12">
            <Link
              href={`/articles/${heroArticle.slug}`}
              className="relative block aspect-[16/10] lg:aspect-auto lg:min-h-[380px] lg:col-span-7 overflow-hidden bg-[#F6F6F7]"
            >
              {getArticleImage(heroArticle, 1200, 750) ? (
                <Image
                  src={getArticleImage(heroArticle, 1200, 750)!}
                  alt={heroArticle.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-[#888888]">
                  Fintech bDarija
                </div>
              )}
            </Link>

            <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-5 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D71920]">
                <span>{heroArticle.category?.nameAr || heroArticle.category?.name || "أخبار"}</span>
                {heroArticle.publishedAt && (
                  <span className="text-[#666666] font-normal">
                    · {formatDate(heroArticle.publishedAt)}
                  </span>
                )}
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-[#111111]">
                <Link
                  href={`/articles/${heroArticle.slug}`}
                  className="hover:text-[#D71920] transition-colors"
                >
                  {heroArticle.title}
                </Link>
              </h2>

              {heroArticle.excerpt && (
                <p className="text-sm leading-relaxed text-[#555555] line-clamp-3">
                  {heroArticle.excerpt}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-[#666666] border-t border-[#E5E5E5]">
                {heroArticle.author?.name && (
                  <span className="font-semibold text-[#111111]">{heroArticle.author.name}</span>
                )}
                {heroArticle.readingTime && (
                  <span>· {heroArticle.readingTime} min read</span>
                )}
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="rounded-2xl border border-[#E5E5E5] bg-[#F6F6F7] p-6 text-center">
          <p className="text-sm text-[#555555]">
            قريباً: مقالات وتحليلات جديدة في عالم المال والتكنولوجيا المالية.
          </p>
        </section>
      )}

      {/* SECTION D — LATEST NEWS (4-column horizontal row) */}
      {latestFour.length > 0 && (
        <section aria-labelledby="latest-heading" className="space-y-5">
          <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-3">
            <h2 id="latest-heading" className="text-xl font-bold text-[#111111]">
              Latest News · آخر الأخبار
            </h2>
            <Link
              href="/articles"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#D71920] hover:text-[#111111] transition-colors"
            >
              <span>See All</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {latestFour.map((article) => (
              <BulletinArticleCard key={article._id} article={article} />
            ))}
          </div>
        </section>
      )}

      {/* SECTION E — FINTECH STORIES */}
      <section aria-labelledby="stories-heading" className="space-y-5">
        <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-3">
          <h2 id="stories-heading" className="text-xl font-bold text-[#111111]">
            Fintech Stories · قصص التكنولوجيا المالية
          </h2>
          <Link
            href="/categories"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#D71920] hover:text-[#111111] transition-colors"
          >
            <span>See All</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {FINTECH_STORIES.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.labelEn}
                href={item.href}
                className="flex flex-col items-center justify-center rounded-xl border border-[#E5E5E5] bg-[#F6F6F7] p-4 text-center editorial-card-hover hover:bg-white"
              >
                <Icon className="h-6 w-6 text-[#D71920]" />
                <span className="mt-2 text-xs font-bold text-[#111111]">{item.label}</span>
                <span dir="ltr" className="mt-0.5 font-mono text-[10px] text-[#666666]">
                  {item.labelEn}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* SECTION F — MUST READ (Asymmetric 3-column layout) */}
      {mustReadCenter && (
        <section aria-labelledby="must-read-heading" className="space-y-5">
          <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-3">
            <h2 id="must-read-heading" className="text-xl font-bold text-[#111111]">
              Must Read · قراءات أساسية
            </h2>
            <Link
              href="/articles"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#D71920] hover:text-[#111111] transition-colors"
            >
              <span>See All</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Left Column: 2 stacked compact */}
            <div className="lg:col-span-3 space-y-6">
              {mustReadLeft.map((article) => (
                <BulletinArticleCard key={article._id} article={article} compact />
              ))}
            </div>

            {/* Center Column: Large Featured */}
            <div className="lg:col-span-6">
              <article className="h-full overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white flex flex-col">
                <Link
                  href={`/articles/${mustReadCenter.slug}`}
                  className="relative block aspect-[16/10] w-full overflow-hidden bg-[#F6F6F7]"
                >
                  {getArticleImage(mustReadCenter, 1000, 620) && (
                    <Image
                      src={getArticleImage(mustReadCenter, 1000, 620)!}
                      alt={mustReadCenter.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  )}
                </Link>
                <div className="p-6 space-y-3 flex-1 flex flex-col justify-center">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#D71920]">
                    {mustReadCenter.category?.nameAr || mustReadCenter.category?.name || "تحليلات"}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold leading-snug text-[#111111]">
                    <Link
                      href={`/articles/${mustReadCenter.slug}`}
                      className="hover:text-[#D71920] transition-colors"
                    >
                      {mustReadCenter.title}
                    </Link>
                  </h3>
                  {mustReadCenter.excerpt && (
                    <p className="text-sm text-[#555555] line-clamp-3">
                      {mustReadCenter.excerpt}
                    </p>
                  )}
                </div>
              </article>
            </div>

            {/* Right Column: 2 stacked compact */}
            <div className="lg:col-span-3 space-y-6">
              {mustReadRight.map((article) => (
                <BulletinArticleCard key={article._id} article={article} compact />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION G — EDITOR'S PICK */}
      {editorsPickMain && (
        <section aria-labelledby="editors-pick-heading" className="space-y-6">
          <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-3">
            <h2 id="editors-pick-heading" className="text-xl font-bold text-[#111111]">
              Editor&apos;s Pick · اختيارات التحرير
            </h2>
            <Link
              href="/articles"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#D71920] hover:text-[#111111] transition-colors"
            >
              <span>See All</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white grid lg:grid-cols-12">
            <Link
              href={`/articles/${editorsPickMain.slug}`}
              className="relative block aspect-[16/9] lg:col-span-8 overflow-hidden bg-[#F6F6F7]"
            >
              {getArticleImage(editorsPickMain, 1200, 675) && (
                <Image
                  src={getArticleImage(editorsPickMain, 1200, 675)!}
                  alt={editorsPickMain.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
              )}
            </Link>
            <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-center space-y-3 bg-[#F6F6F7]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#D71920]">
                {editorsPickMain.category?.nameAr || editorsPickMain.category?.name || "اختيارات التحرير"}
              </span>
              <h3 className="text-xl font-bold leading-snug text-[#111111]">
                <Link
                  href={`/articles/${editorsPickMain.slug}`}
                  className="hover:text-[#D71920] transition-colors"
                >
                  {editorsPickMain.title}
                </Link>
              </h3>
              {editorsPickMain.excerpt && (
                <p className="text-xs leading-relaxed text-[#555555] line-clamp-3">
                  {editorsPickMain.excerpt}
                </p>
              )}
            </div>
          </div>

          {editorsPickRow.length > 0 && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {editorsPickRow.map((article) => (
                <BulletinArticleCard key={article._id} article={article} />
              ))}
            </div>
          )}
        </section>
      )}

      {/* SECTION H — COMPANIES & INSTITUTIONS (LEFT) | BOURSE & MARKETS (RIGHT) */}
      <section aria-label="الأبناك والبورصة" className="grid gap-8 lg:grid-cols-2">
        {/* Left: Companies & Institutions */}
        <div className="space-y-5">
          <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-3">
            <h2 className="text-lg font-bold text-[#111111]">
              Companies &amp; Institutions · الأبناك والمؤسسات المالية
            </h2>
            <Link
              href="/category/banking-payments"
              className="text-xs font-bold text-[#D71920] hover:text-[#111111]"
            >
              See All →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {bankingArticles.slice(0, 2).map((article) => (
              <BulletinArticleCard key={article._id} article={article} />
            ))}
          </div>
        </div>

        {/* Right: Bourse & Markets */}
        <div className="space-y-5">
          <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-3">
            <h2 className="text-lg font-bold text-[#111111]">
              Bourse &amp; Markets · البورصة والأسواق
            </h2>
            <Link
              href="/markets"
              className="text-xs font-bold text-[#D71920] hover:text-[#111111]"
            >
              See All →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {analysisArticles.slice(0, 2).map((article) => (
              <BulletinArticleCard key={article._id} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION I — EXPERTS & CONTRIBUTORS */}
      {authors.length > 0 && (
        <section aria-labelledby="contributors-heading" className="space-y-5">
          <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-3">
            <h2 id="contributors-heading" className="text-xl font-bold text-[#111111]">
              Experts &amp; Contributors · الخبراء والمساهمون
            </h2>
            <Link
              href="/authors"
              className="text-xs font-bold text-[#D71920] hover:text-[#111111]"
            >
              See All →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {authors.slice(0, 4).map((author: Author) => {
              const avatarUrl = author.profilePhoto
                ? urlForImage(author.profilePhoto, { width: 160, height: 160 })
                : null;
              return (
                <Link
                  key={author._id}
                  href={`/author/${author.slug}`}
                  className="flex items-center gap-3 rounded-2xl border border-[#E5E5E5] bg-white p-4 hover:border-[#D71920] transition-colors"
                >
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-[#F6F6F7] border border-[#E5E5E5]">
                    {avatarUrl && (
                      <Image
                        src={avatarUrl}
                        alt={author.name}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-bold text-[#111111]">
                      {author.name}
                    </div>
                    {author.position && (
                      <div className="truncate text-xs text-[#666666]">{author.position}</div>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* SECTION I.5 — LEARN WITH FINTECH BDARIJA (CAROUSEL POSTS) */}
      {carouselPosts.length > 0 && (
        <section aria-labelledby="learn-heading" className="relative overflow-hidden rounded-2xl border border-[#E5E5E5] bg-editorial-grid-soft p-6 space-y-5">
          <FinancialWaveBg variant="subtle" />
          <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-3">
            <h2 id="learn-heading" className="text-xl font-bold text-[#111111]">
              Learn with Fintech bDarija · تعلم بالدارجة
            </h2>
            <Link
              href="/posts"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#D71920] hover:text-[#111111] transition-colors"
            >
              <span>See All</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {carouselPosts.map((post) => {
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
                  <div className="p-4 space-y-1.5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#D71920]">
                      {post.category}
                    </div>
                    <h3 className="text-sm font-bold leading-snug text-[#111111] group-hover:text-[#D71920] transition-colors">
                      {post.title}
                    </h3>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* SECTION J — NEWSLETTER */}
      <section aria-label="النشرة البريدية" className="relative overflow-hidden rounded-2xl border border-[#E5E5E5] bg-editorial-pink-wash">
        <FinancialWaveBg variant="newsletter" />
        <div className="relative z-10">
          <NewsletterBox settings={settings} />
        </div>
      </section>
    </div>
  );
}
