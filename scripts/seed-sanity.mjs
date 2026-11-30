import { createClient } from "@sanity/client";
import fs from "node:fs";
import path from "node:path";

/**
 * Seeds initial Fintech Bdarija categories, authors, tags, siteSettings, and starter articles
 * into Sanity Content Lake.
 *
 * Usage:
 *   NEXT_PUBLIC_SANITY_PROJECT_ID=xxx NEXT_PUBLIC_SANITY_DATASET=production SANITY_API_WRITE_TOKEN=sk... npm run seed
 */

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || !token || projectId.includes("your_sanity")) {
  console.error(
    "Missing NEXT_PUBLIC_SANITY_PROJECT_ID or SANITY_API_WRITE_TOKEN. Set them in .env.local or your shell before running npm run seed.",
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2026-01-01",
  token,
  useCdn: false,
});

const CATEGORIES = [
  { _id: "cat-fintech", name: "Fintech", nameAr: "التكنولوجيا المالية", slug: "fintech", order: 1, description: "تغطية شاملة لتحول الخدمات المالية، البنية التحتية للدفع، والتشريعات البنكية." },
  { _id: "cat-technology", name: "Technology", nameAr: "التكنولوجيا", slug: "technology", order: 2, description: "البنية التحتية السحابية، هندسة البرمجيات المالية، والأمن السيبراني." },
  { _id: "cat-ai", name: "Artificial Intelligence", nameAr: "الذكاء الاصطناعي", slug: "artificial-intelligence", order: 3, description: "تطبيقات الذكاء الاصطناعي في تقييم المخاطر، كشف الاحتيال، ومعالجة الدارجة." },
  { _id: "cat-startups", name: "Startups", nameAr: "الشركات الناشئة", slug: "startups", order: 4, description: "أخبار التمويلات، قصص المؤسسين المغاربة، وبرامج التسريع والمواكبة." },
  { _id: "cat-entrepreneurship", name: "Entrepreneurship", nameAr: "ريادة الأعمال", slug: "entrepreneurship", order: 5, description: "تجارب عملية، استراتيجيات النمو، وبناء منتجات رقمية للسوق المغربي." },
  { _id: "cat-business", name: "Business", nameAr: "الأعمال", slug: "business", order: 6, description: "تحليلات نماذج الربح، الشراكات البنكية، واستراتيجيات الشركات." },
  { _id: "cat-digital-economy", name: "Digital Economy", nameAr: "الاقتصاد الرقمي", slug: "digital-economy", order: 7, description: "التجارة الإلكترونية، الشمول المالي، والتحول الرقمي للمقاولات." },
  { _id: "cat-banking-payments", name: "Banking & Payments", nameAr: "الأبناك والأداء الرقمي", slug: "banking-payments", order: 8, description: "التحويل الفوري، المحافظ الإلكترونية، Open Banking، وبطاقات الأداء." },
  { _id: "cat-innovation", name: "Innovation", nameAr: "الابتكار", slug: "innovation", order: 9, description: "تقنيات وأفكار تغير تجربة الزبون المالي في المغرب وإفريقيا." },
  { _id: "cat-education-explainers", name: "Education & Explainers", nameAr: "شروحات بالدارجة", slug: "education-explainers", order: 10, description: "مفاهيم مالية وتقنية معقدة مشروحة بالدارجة المغربية خطوة بخطوة." },
  { _id: "cat-blockchain-web3", name: "Blockchain & Web3", nameAr: "البلوكشين و Web3", slug: "blockchain-web3", order: 11, description: "العملات الرقمية للبنوك المركزية CBDC، العقود الذكية، والإطار القانوني." },
  { _id: "cat-opinion-analysis", name: "Opinion & Analysis", nameAr: "آراء وتحليلات", slug: "opinion-analysis", order: 12, description: "مقالات رأي وقراءات نقدية من خبراء وفاعلين في الساحة المالية التقنية." },
];

async function uploadImageIfExists(relativePath, filename) {
  const fullPath = path.join(process.cwd(), relativePath);
  if (!fs.existsSync(fullPath)) return undefined;
  const asset = await client.assets.upload("image", fs.createReadStream(fullPath), {
    filename,
  });
  return { _type: "image", asset: { _type: "reference", _ref: asset._id } };
}

async function seed() {
  console.log(`Seeding Fintech Bdarija into Sanity project=${projectId} dataset=${dataset}...`);

  const logoImage = await uploadImageIfExists("public/brand/logo-clean.png", "fintech-bdarija-logo.png");
  const coverFintech = await uploadImageIfExists("public/images/demo/cover-fintech.png", "cover-fintech.png");
  const authorAvatar = await uploadImageIfExists("public/images/demo/author-1.png", "author-salma.png");

  await client.createOrReplace({
    _id: "siteSettings",
    _type: "siteSettings",
    websiteName: "Fintech Bdarija",
    websiteNameAr: "فينتك بالدارجة",
    tagline: "Innovation f' Darija",
    websiteDescription:
      "منصة إعلامية رقمية متخصصة في التكنولوجيا المالية، الاقتصاد الرقمي، والذكاء الاصطناعي بالدارجة المغربية.",
    ...(logoImage ? { logo: logoImage } : {}),
    headerAnnouncement: {
      enabled: true,
      label: "عاجل",
      text: "مرحباً بكم في منصة فينتك بالدارجة — تحليلات التكنولوجيا المالية والاقتصاد الرقمي في المغرب.",
      linkUrl: "/articles",
      linkLabel: "تصفح المقالات",
    },
    contactEmail: "editorial@fintechbdarija.ma",
    newsletterInfo: {
      badge: "النشرة الأسبوعية",
      title: "أهم أخبار الـ Fintech والاقتصاد الرقمي كل أحد صباح، بالدارجة.",
      description: "ملخص مركز أسبوعياً مباشرة في بريدك بدون إزعاج.",
      ctaLabel: "اشترك فالنشرة",
      privacyNote: "بريدك كيبقى سري وآمن.",
    },
    footerContent: {
      aboutText:
        "منصة إعلامية مغربية مستقلة تقرّب عالم التكنولوجيا المالية والذكاء الاصطناعي بالدارجة المغربية.",
      editorialNote: "محتوى تحريري مستقل.",
      copyrightText: "جميع الحقوق محفوظة — Fintech Bdarija.",
    },
  });

  for (const cat of CATEGORIES) {
    await client.createOrReplace({
      _id: cat._id,
      _type: "category",
      name: cat.name,
      nameAr: cat.nameAr,
      slug: { _type: "slug", current: cat.slug },
      description: cat.description,
      order: cat.order,
    });
  }

  await client.createOrReplace({
    _id: "author-salma",
    _type: "author",
    name: "سلمى العمراني",
    slug: { _type: "slug", current: "salma-el-amrani" },
    position: "رئيسة التحرير — التكنولوجيا المالية",
    bio: "صحفية متخصصة في قطاع التكنولوجيا المالية والأبناك الرقمية بالمغرب.",
    featuredAuthor: true,
    ...(authorAvatar ? { profilePhoto: { ...authorAvatar, alt: "سلمى العمراني" } } : {}),
  });

  await client.createOrReplace({
    _id: "article-welcome-fintech-bdarija",
    _type: "article",
    title: "التحويل الفوري فالمغرب: كيفاش غادي يبدل قواعد اللعب بين الأبناك والـ Fintechs؟",
    slug: { _type: "slug", current: "instant-transfers-morocco-fintech-shift" },
    subtitle: "قراءة عملية في التحول نحو الأداء اللحظي وأثره على التجارة الرقمية",
    excerpt:
      "نظام التحويل الفوري كيفتح مرحلة جديدة للمقاولات الناشئة وتجربة الزبون بالمغرب — شرح مبسط بالدارجة لأهم الفرص والتحديات.",
    ...(coverFintech ? { coverImage: coverFintech, imageAlt: "تحليل المدفوعات الفورية بالمغرب" } : {}),
    category: { _type: "reference", _ref: "cat-banking-payments" },
    author: { _type: "reference", _ref: "author-salma" },
    language: "ar-MA",
    status: "published",
    publishedAt: new Date().toISOString(),
    featured: true,
    breakingNews: true,
    trending: true,
    editorsPick: true,
    readingTime: 5,
    body: [
      {
        _key: "seed-p1",
        _type: "block",
        style: "normal",
        children: [
          {
            _key: "seed-s1",
            _type: "span",
            text: "مرحباً بكم في أول مقال تجريبي منشور مباشرة عبر Sanity CMS على منصة فينتك بالدارجة.",
            marks: [],
          },
        ],
      },
    ],
  });

  console.log("Seed completed successfully (12 categories, 1 author, siteSettings, 1 starter article).");
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
