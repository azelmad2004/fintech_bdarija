"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import type { SiteSettings } from "@/sanity/types";

interface NewsletterBoxProps {
  settings?: SiteSettings;
  compact?: boolean;
  source?: string;
}

export function NewsletterBox({ settings, source = "homepage" }: NewsletterBoxProps) {
  const [email, setEmail] = useState("");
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
          preferredLanguage: "ar-MA",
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
      setMessage(data.message || "تم تسجيل بريدك بنجاح في نشرة Fintech bDarija.");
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
      className="border border-[#303030] bg-[#151515] p-5 sm:p-6"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1 max-w-xl">
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#D71920]">
            {info?.badge || "NEWSLETTER"}
          </span>
          <h2 id="newsletter-heading" className="text-lg font-bold text-white">
            {info?.title || "ملخص أخبار المال والتكنولوجيا المالية في المغرب"}
          </h2>
          <p className="text-xs text-[#A3A3A3]">
            {info?.description || "أهم التطورات المالية، الأبناك، والشركات الناشئة مباشرة إلى بريدك."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="w-full max-w-md space-y-2">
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

          <div className="flex gap-2">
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
              className="flex-1 border border-[#303030] bg-[#0B0B0B] px-3.5 py-2.5 text-sm text-white placeholder:text-[#A3A3A3] focus:border-[#D71920] focus:outline-none"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="shrink-0 bg-[#D71920] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#A80F17] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {status === "loading" ? "..." : info?.ctaLabel || "اشترك"}
            </button>
          </div>

          {status === "success" && (
            <p role="status" className="flex items-center gap-1.5 text-xs text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
              <span>{message}</span>
            </p>
          )}

          {status === "error" && (
            <p role="alert" className="flex items-center gap-1.5 text-xs text-[#D71920]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{message}</span>
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
