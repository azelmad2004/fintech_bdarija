import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans_Arabic, Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#8F010F" },
    { media: "(prefers-color-scheme: dark)", color: "#110E0E" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Fintech Bdarija — Innovation f' Darija | فينتك بالدارجة",
    template: "%s | Fintech Bdarija",
  },
  description:
    "منصة إعلامية رقمية متخصصة في التكنولوجيا المالية، الاقتصاد الرقمي، والذكاء الاصطناعي بالدارجة المغربية.",
  applicationName: "Fintech Bdarija",
  icons: {
    icon: "/brand/favicon.ico",
    apple: "/brand/apple-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "ar_MA",
    siteName: "Fintech Bdarija",
    title: "Fintech Bdarija — Innovation f' Darija",
    description:
      "أخبار وتحليلات وشروحات التكنولوجيا المالية والاقتصاد الرقمي بالدارجة المغربية.",
    images: [
      {
        url: "/brand/og-default.png",
        width: 1200,
        height: 630,
        alt: "Fintech Bdarija — Innovation f' Darija",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fintech Bdarija — Innovation f' Darija",
    description:
      "منصة تحريرية مغربية للتكنولوجيا المالية والابتكار بالدارجة.",
    images: ["/brand/og-default.png"],
  },
  alternates: {
    canonical: siteUrl,
  },
};

const themeInitScript = `
(function() {
  try {
    var key = 'fintech-bdarija-theme';
    var saved = localStorage.getItem(key);
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (saved === 'dark' || (!saved && prefersDark)) {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsMediaOrganization",
    name: "Fintech Bdarija",
    alternateName: "فينتك بالدارجة",
    url: siteUrl,
    logo: `${siteUrl}/brand/logo-clean.png`,
    slogan: "Innovation f' Darija",
    inLanguage: ["ar-MA", "fr", "en"],
  };

  return (
    <html
      lang="ar-MA"
      dir="rtl"
      suppressHydrationWarning
      className={`${ibmArabic.variable} ${inter.variable} ${ibmMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <JsonLd data={organizationJsonLd} />
      </head>
      <body className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
