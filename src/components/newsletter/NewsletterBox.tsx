"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, AlertCircle } from "lucide-react";
import type { SiteSettings } from "@/sanity/types";

interface NewsletterBoxProps {
  settings?: SiteSettings;
  compact?: boolean;
  source?: string;
}

export function NewsletterBox({
  settings,
  compact = false,
  source = "homepage",
}: NewsletterBoxProps) {
  const [email, setEmail] = useState("");
  const [preferredLanguage, setPreferredLanguage] = useState<"ar-MA" | "fr" | "en">("ar-MA");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const info = settings?.newsletterInfo;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          preferredLanguage,
          source,
          company: honeypot,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string };
      if (!res.ok || !data.ok) {
        setStatus("error");
        setMessage(data.message || "تعذر إتمام الاشتراك، المرجو المحاولة من جديد.");
        return;
      }
      setStatus("success");
      setMessage(data.message || "تم تسجيل بريدك بنجاح في نشرة فينتك بالدارجة.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("وقع خطأ في الاتصال بالخادم، المرجو المحاولة لاحقاً.");
    }
  };

  return (
    <section
      id="newsletter"
      aria-labelledby="newsletter-heading"
      className={
        compact
          ? "rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6"
          : "rounded-sm border border-[var(--border-subtle)] border-t-4 border-t-[var(--accent-primary)] bg-[var(--bg-secondary)] p-6 sm:p-10"
      }
    >
      <div className={compact ? "space-y-4" : "mx-auto max-w-4xl grid gap-8 lg:grid-cols-12 lg:items-center"}>
        <div className={compact ? "space-y-2" : "lg:col-span-6 space-y-3"}>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--accent-primary)]">
            <Mail className="h-3.5 w-3.5" />
            <span>{info?.badge || "النشرة الأسبوعية · Weekly Briefing"}</span>
          </span>
          <h2
            id="newsletter-heading"
            className={
              compact
                ? "text-xl font-bold text-[var(--text-primary)]"
                : "text-2xl sm:text-3xl font-bold leading-snug text-[var(--text-primary)]"
            }
          >
            {info?.title || "أهم أخبار الـ Fintech والاقتصاد الرقمي كل أحد صباح، بالدارجة."}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {info?.description ||
              "ملخص أسبوعي مركز: صفقات التمويل، تشريعات بنك المغرب، وتطورات الأداء الرقمي."}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className={compact ? "space-y-3" : "lg:col-span-6 space-y-3"}
        >
          {/* Honeypot field for bot protection */}
          <input
            type="text"
            name="company"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            className="hidden"
            aria-hidden="true"
          />

          <div className="flex flex-col sm:flex-row gap-2.5">
            <label htmlFor={`newsletter-email-${source}`} className="sr-only">
              البريد الإلكتروني
            </label>
            <input
              id={`newsletter-email-${source}`}
              type="email"
              required
              dir="ltr"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.ma"
              className="flex-1 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[var(--accent-primary)] focus:outline-none"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="shrink-0 rounded-sm bg-[var(--accent-primary)] px-6 py-3 text-sm font-bold text-white hover:bg-[var(--accent-deep)] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {status === "loading" ? "جاري التسجيل..." : info?.ctaLabel || "اشترك فالنشرة"}
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
            <p>{info?.privacyNote || "بريدك كيبقى سري وآمن — بلا إزعاج أو رسائل غير مرغوبة."}</p>
            <div className="flex items-center gap-1.5">
              <span>لغة النشرة:</span>
              <select
                aria-label="لغة النشرة المفضلة"
                value={preferredLanguage}
                onChange={(e) =>
                  setPreferredLanguage(e.target.value as "ar-MA" | "fr" | "en")
                }
                className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-1 text-xs text-[var(--text-primary)]"
              >
                <option value="ar-MA">الدارجة المغربية</option>
                <option value="fr">Français</option>
                <option value="en">English</option>
              </select>
            </div>
          </div>

          {status === "success" && (
            <p
              role="status"
              className="flex items-center gap-2 rounded-sm border border-emerald-700/30 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-2 text-xs font-medium text-emerald-800 dark:text-emerald-200"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{message}</span>
            </p>
          )}

          {status === "error" && (
            <p
              role="alert"
              className="flex items-center gap-2 rounded-sm border border-red-700/30 bg-red-50 dark:bg-red-950/40 px-3 py-2 text-xs font-medium text-red-800 dark:text-red-200"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{message}</span>
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
