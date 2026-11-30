"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("editorial");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          website: honeypot,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string };
      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(data.message || "المرجو التحقق من جميع الحقول والمحاولة مجدداً.");
        return;
      }

      setStatus("success");
      setFeedback(data.message || "توصلنا برسالتك بنجاح، وسيتواصل معك فريقنا قريباً.");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("وقع مشكل تقني أثناء الإرسال، المرجو المحاولة لاحقاً.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-8 space-y-5"
    >
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="contact-name" className="block text-xs font-bold text-[var(--text-primary)]">
            الاسم الكامل *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            minLength={2}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="مثال: سلمى العمراني"
            className="w-full rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-email" className="block text-xs font-bold text-[var(--text-primary)]">
            البريد الإلكتروني *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            dir="ltr"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="w-full rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-subject" className="block text-xs font-bold text-[var(--text-primary)]">
          موضوع المراسلة
        </label>
        <select
          id="contact-subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
        >
          <option value="editorial">اقتراح موضوع أو خبر صحفي</option>
          <option value="startup">تغطية شركة ناشئة مغربية</option>
          <option value="partnership">شراكة أو رعاية تحريرية</option>
          <option value="correction">تصحيح معلومة أو ملاحظة تقنية</option>
          <option value="other">موضوع آخر</option>
        </select>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-message" className="block text-xs font-bold text-[var(--text-primary)]">
          الرسالة *
        </label>
        <textarea
          id="contact-message"
          required
          minLength={15}
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="اكتب تفاصيل رسالتك هنا..."
          className="w-full rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex items-center gap-2 rounded-sm bg-[var(--accent-primary)] px-6 py-3 text-sm font-bold text-white hover:bg-[var(--accent-deep)] disabled:opacity-60 transition-colors cursor-pointer"
      >
        <Send className="h-4 w-4" />
        <span>{status === "loading" ? "جاري الإرسال..." : "إرسال الرسالة"}</span>
      </button>

      {status === "success" && (
        <p
          role="status"
          className="flex items-center gap-2 rounded-sm border border-emerald-700/30 bg-emerald-50 dark:bg-emerald-950/40 px-4 py-3 text-xs font-medium text-emerald-800 dark:text-emerald-200"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </p>
      )}

      {status === "error" && (
        <p
          role="alert"
          className="flex items-center gap-2 rounded-sm border border-red-700/30 bg-red-50 dark:bg-red-950/40 px-4 py-3 text-xs font-medium text-red-800 dark:text-red-200"
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </p>
      )}
    </form>
  );
}
