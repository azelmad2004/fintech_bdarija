import type { SiteSettings } from "@/sanity/types";

export const FOUNDER_PROFILE = {
  name: "Mohamed Azelmad",
  nameAr: "محمد أزلماض",
  role: "Founder & Editor-in-Chief",
  roleAr: "المؤسس ورئيس التحرير",
  linkedin: "https://www.linkedin.com/in/mohamed-azelmad-271a86452/",
};

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  websiteName: "Fintech bDarija",
  websiteNameAr: "فينتك بالدارجة",
  tagline: "Moroccan Financial & Fintech News",
  websiteDescription:
    "منصة إعلامية مالية مغربية متخصصة في التكنولوجيا المالية، الأبناك، الشركات الناشئة والتحليل الاقتصادي بالدارجة المغربية. أسسها محمد أزلماض.",
  headerAnnouncement: {
    enabled: false,
    label: "BREAKING",
    text: "",
  },
  socialLinks: {
    linkedin: "https://www.linkedin.com/company/fintech-bdarija/posts/?feedView=all",
    instagram: "https://www.instagram.com/fintech_bdarija/",
    facebook: "https://www.facebook.com/FintehBdarija",
  },
  contactEmail: "contact@fintechbdarija.ma",
  newsletterInfo: {
    badge: "النشرة البريدية",
    title: "ملخص أخبار المال والتكنولوجيا المالية في المغرب",
    description: "أهم التطورات المالية، الأبناك، والشركات الناشئة مباشرة إلى بريدك.",
    ctaLabel: "اشترك",
    privacyNote: "يمكنك إلغاء الاشتراك في أي وقت.",
  },
  footerContent: {
    aboutText:
      "منصة إعلامية مالية مغربية أسسها محمد أزلماض لتقديم أخبار وتحليلات التكنولوجيا المالية بالدارجة المغربية.",
    editorialNote: "",
    copyrightText: "جميع الحقوق محفوظة — Fintech bDarija | Founded by Mohamed Azelmad",
  },
  homepageSeo: {
    title: "Fintech bDarija — Moroccan Financial & Fintech News",
    description:
      "أخبار وتحليلات التكنولوجيا المالية، الأبناك، والشركات الناشئة في المغرب بالدارجة المغربية.",
  },
};
