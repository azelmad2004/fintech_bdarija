import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans_Arabic, Inter } from "next/font/google";
import { JsonLd } from "@/components/shared/JsonLd";
import { getSiteUrl } from "@/lib/utils";
import "./globals.css";

const ibmArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-arabic",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const ibmMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-mono",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  themeColor: "#0B0B0B",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Fintech bDarija — Moroccan Financial & Fintech News",
    template: "%s | Fintech bDarija",
  },
  description:
    "منصة إعلامية مالية مغربية متخصصة في التكنولوجيا المالية، الأبناك، الشركات الناشئة والتحليل الاقتصادي بالدارجة المغربية. أسسها محمد أزلماض.",
  applicationName: "Fintech bDarija",
  authors: [
    {
      name: "Mohamed Azelmad",
      url: "https://www.linkedin.com/in/mohamed-azelmad-271a86452/",
    },
  ],
  creator: "Mohamed Azelmad",
  icons: {
    icon: "/brand/favicon.ico",
    apple: "/brand/apple-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "ar_MA",
    siteName: "Fintech bDarija",
    title: "Fintech bDarija — Moroccan Financial & Fintech News",
    description:
      "أخبار وتحليلات التكنولوجيا المالية، الأبناك، والشركات الناشئة في المغرب بالدارجة المغربية.",
    images: [
      {
        url: "/brand/og-default.png",
        width: 1200,
        height: 630,
        alt: "Fintech bDarija",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fintech bDarija — Moroccan Financial & Fintech News",
    description:
      "منصة تحريرية مغربية للتكنولوجيا المالية والاقتصاد الرقمي بالدارجة.",
    images: ["/brand/og-default.png"],
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsMediaOrganization",
    name: "Fintech bDarija",
    alternateName: "فينتك بالدارجة",
    url: siteUrl,
    logo: `${siteUrl}/brand/logo-clean.png`,
    founder: {
      "@type": "Person",
      name: "Mohamed Azelmad",
      sameAs: "https://www.linkedin.com/in/mohamed-azelmad-271a86452/",
    },
    inLanguage: ["ar-MA", "fr", "en"],
  };

  return (
    <html
      lang="ar-MA"
      dir="rtl"
      className={`${ibmArabic.variable} ${inter.variable} ${ibmMono.variable}`}
    >
      <head>
        <JsonLd data={organizationJsonLd} />
      </head>
      <body className="min-h-screen bg-[#0B0B0B] text-white antialiased selection:bg-[#D71920] selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:right-3 focus:z-50 focus:bg-[#D71920] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          انتقل إلى المحتوى الرئيسي
        </a>
        {children}
      </body>
    </html>
  );
}
