import React from "react";
import type { Metadata } from "next";
import { Mail, MapPin, Shield } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ContactForm } from "@/components/shared/ContactForm";
import { getSiteSettings } from "@/sanity/fetch";

export const metadata: Metadata = {
  title: "تواصل معنا",
  description:
    "تواصل مع هيئة تحرير فينتك بالدارجة لاقتراح المواضيع، تغطية الشركات الناشئة، أو الشراكات.",
};

export default async function ContactPage() {
  const settings = await getSiteSettings();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      <Breadcrumbs items={[{ label: "تواصل معنا" }]} />

      <header className="border-b-2 border-[var(--text-primary)] pb-5 space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-[var(--accent-primary)]">
          غرفة التحرير · Contact Desk
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
          تواصل معنا
        </h1>
        <p className="max-w-2xl text-sm sm:text-base text-[var(--text-secondary)]">
          عندك خبر تقني، قصة شركة ناشئة مغربية، أو استفسار تحريري؟ صيفط لينا رسالة مباشرة.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-12 items-start">
        <div className="lg:col-span-8">
          <ContactForm />
        </div>

        <aside className="lg:col-span-4 space-y-4">
          <div className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/75 p-6 space-y-4">
            <h2 className="text-base font-bold text-[var(--text-primary)]">
              قنوات التواصل الرسمية
            </h2>

            {settings.contactEmail && (
              <div className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-[var(--accent-primary)] mt-1 shrink-0" />
                <div>
                  <p className="text-xs font-bold text-[var(--text-primary)]">البريد الإلكتروني</p>
                  <a
                    href={`mailto:${settings.contactEmail}`}
                    dir="ltr"
                    className="text-xs font-mono text-[var(--accent-primary)] hover:underline"
                  >
                    {settings.contactEmail}
                  </a>
                </div>
              </div>
            )}

            <div className="flex items-start gap-3">
              <MapPin className="h-4 w-4 text-[var(--accent-primary)] mt-1 shrink-0" />
              <div>
                <p className="text-xs font-bold text-[var(--text-primary)]">التغطية الجغرافية</p>
                <p className="text-xs text-[var(--text-secondary)]">
                  الدار البيضاء · الرباط · طنجة · منظومة Fintech المغربية والإفريقية
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-2 border-t border-[var(--border-subtle)]">
              <Shield className="h-4 w-4 text-[var(--accent-primary)] mt-1 shrink-0" />
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                جميع المعطيات المرسلة عبر النموذج تُعالج من جهة الخادم ولا يتم نشرها أو مشاركتها مع أطراف خارجية.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
