"use client";

import React, { createContext, useContext, useEffect, useSyncExternalStore } from "react";

export type Language = "ar" | "fr" | "en";

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: keyof typeof TRANSLATIONS.ar) => string;
}

export const TRANSLATIONS = {
  ar: {
    navNews: "الأخبار",
    navFintech: "فينتك",
    navBanking: "الأبناك والأداء",
    navStartups: "الشركات الناشئة",
    navMarkets: "البورصة والأسواق",
    navAnalysis: "تحليلات",
    navLearn: "تعلم",
    welcomeEyebrow: "مرحباً بكم في فينتك بالدارجة",
    welcomeTitle: "المال والتكنولوجيا مشروحين بالدارجة المغربية.",
    welcomeSubtitle: "نفهمو عالم المال والتكنولوجيا بطريقة بسيطة ومهنية.",
    latestNews: "آخر الأخبار",
    fintechStories: "قصص التكنولوجيا المالية",
    mustRead: "قراءات أساسية",
    editorsPick: "اختيارات التحرير",
    companiesInstitutions: "الأبناك والمؤسسات المالية",
    bourseMarkets: "البورصة والأسواق",
    expertsContributors: "الخبراء والمساهمون",
    learnDarija: "تعلم بالدارجة",
    seeAll: "عرض الكل",
    footerAbout: "من نحن",
    footerEditorial: "السياسة التحريرية",
    footerCorrections: "سياسة التصحيح",
    footerPrivacy: "الخصوصية",
    footerContact: "تواصل معنا",
    footerAdvertise: "أعلن معنا",
    footerRights: "جميع الحقوق محفوظة — منصة إعلامية مالية مغربية مستقلة",
    editorialPolicyTitle: "السياسة التحريرية والميثاق المهني",
    editorialPolicySubtitle: "معايير الدقة، الاستقلالية، والشفافية في فينتك بالدارجة",
    editorialPolicyBody1:
      "تلتزم منصة فينتك بالدارجة بتقديم صحافة مالية وتقنية دقيقة ومستقلة بالدارجة المغربية واللغات المهنية. تخضع جميع المقالات والتحليلات لمراجعة تحريرية صارمة قبل النشر.",
    editorialPolicyBody2:
      "نحن نفصل بشكل تام بين المحتوى التحريري والمحتوى الإعلاني أو الشراكات المؤسساتية. أي محتوى مدعوم يتم تمييزه بوضوح للقارئ.",
    editorialPolicyBody3:
      "نعتمد على المصادر الرسمية (بنك المغرب، الهيئة المغربية لسوق الرساميل AMMC، بورصة الدار البيضاء، والتقارير المالية المعتمدة) ولا ننشر أي معطيات مالية غير موثقة.",
  },
  fr: {
    navNews: "Actualités",
    navFintech: "Fintech",
    navBanking: "Banques & Paiements",
    navStartups: "Startups",
    navMarkets: "Bourse & Marchés",
    navAnalysis: "Analyses",
    navLearn: "Apprendre",
    welcomeEyebrow: "Bienvenue sur Fintech bDarija",
    welcomeTitle: "La finance et la technologie expliquées simplement.",
    welcomeSubtitle: "Décryptage de l'économie, des banques et de l'innovation financière au Maroc.",
    latestNews: "Dernières Actualités",
    fintechStories: "Histoires Fintech",
    mustRead: "À Lire Absolument",
    editorsPick: "Choix de la Rédaction",
    companiesInstitutions: "Banques & Institutions",
    bourseMarkets: "Bourse & Marchés",
    expertsContributors: "Experts & Contributeurs",
    learnDarija: "Apprendre en Darija",
    seeAll: "Voir tout",
    footerAbout: "À propos",
    footerEditorial: "Charte Éditoriale",
    footerCorrections: "Politique de Correction",
    footerPrivacy: "Confidentialité",
    footerContact: "Contact",
    footerAdvertise: "Annoncer",
    footerRights: "Tous droits réservés — Média financier marocain indépendant",
    editorialPolicyTitle: "Charte Éditoriale & Déontologie",
    editorialPolicySubtitle: "Nos standards de rigueur, d'indépendance et de transparence",
    editorialPolicyBody1:
      "Fintech bDarija s'engage à fournir une information financière et technologique rigoureuse, vérifiée et indépendante. Chaque article et analyse fait l'objet d'une relecture éditoriale avant publication.",
    editorialPolicyBody2:
      "Nous maintenons une séparation stricte entre le contenu éditorial et les partenariats commerciaux. Tout contenu sponsorisé est clairement identifié.",
    editorialPolicyBody3:
      "Nos données s'appuient exclusivement sur des sources officielles (Bank Al-Maghrib, AMMC, Bourse de Casablanca, rapports financiers publiés).",
  },
  en: {
    navNews: "News",
    navFintech: "Fintech",
    navBanking: "Banking & Payments",
    navStartups: "Startups",
    navMarkets: "Bourse & Markets",
    navAnalysis: "Analysis",
    navLearn: "Learn",
    welcomeEyebrow: "Welcome to Fintech bDarija",
    welcomeTitle: "Finance & Technology explained in Moroccan Darija.",
    welcomeSubtitle: "Independent coverage of Moroccan finance, banking, startups, and capital markets.",
    latestNews: "Latest News",
    fintechStories: "Fintech Stories",
    mustRead: "Must Read",
    editorsPick: "Editor's Pick",
    companiesInstitutions: "Companies & Institutions",
    bourseMarkets: "Bourse & Markets",
    expertsContributors: "Experts & Contributors",
    learnDarija: "Learn with Fintech bDarija",
    seeAll: "See All",
    footerAbout: "About",
    footerEditorial: "Editorial Policy",
    footerCorrections: "Corrections Policy",
    footerPrivacy: "Privacy Policy",
    footerContact: "Contact",
    footerAdvertise: "Advertise With Us",
    footerRights: "All rights reserved — Independent Moroccan Financial Media",
    editorialPolicyTitle: "Editorial Policy & Standards",
    editorialPolicySubtitle: "Our commitment to accuracy, independence, and transparency",
    editorialPolicyBody1:
      "Fintech bDarija is committed to delivering accurate, independent financial and technology journalism. All articles and market analyses undergo strict editorial review prior to publication.",
    editorialPolicyBody2:
      "We maintain a strict separation between editorial content and commercial sponsorships. Any sponsored content is clearly labeled.",
    editorialPolicyBody3:
      "Our reporting relies on official sources including Bank Al-Maghrib, AMMC, Bourse de Casablanca, and audited corporate filings.",
  },
} as const;

const LanguageContext = createContext<LanguageContextValue>({
  lang: "ar",
  setLang: () => {},
  t: (key) => TRANSLATIONS.ar[key],
});

function subscribeLang(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("fb_lang_change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("fb_lang_change", callback);
  };
}

function getLangSnapshot(): Language {
  const saved = window.localStorage.getItem("fb_lang");
  if (saved === "ar" || saved === "fr" || saved === "en") return saved;
  return "ar";
}

function getServerLangSnapshot(): Language {
  return "ar";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(
    subscribeLang,
    getLangSnapshot,
    getServerLangSnapshot,
  );

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const setLang = (next: Language) => {
    window.localStorage.setItem("fb_lang", next);
    window.dispatchEvent(new Event("fb_lang_change"));
  };

  const t = (key: keyof typeof TRANSLATIONS.ar) => TRANSLATIONS[lang][key];

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
