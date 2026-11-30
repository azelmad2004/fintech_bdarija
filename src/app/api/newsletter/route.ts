import { NextResponse } from "next/server";
import { getWriteSanityClient } from "@/sanity/client";
import { isSanityConfigured } from "@/sanity/env";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  let payload: {
    email?: string;
    preferredLanguage?: string;
    source?: string;
    company?: string;
  };

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "صيغة الطلب غير صالحة." },
      { status: 400 },
    );
  }

  // Honeypot field check
  if (payload.company && payload.company.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      message: "شكراً على اشتراكك.",
    });
  }

  const email = (payload.email || "").trim().toLowerCase();
  if (!EMAIL_REGEX.test(email) || email.length > 180) {
    return NextResponse.json(
      { ok: false, message: "المرجو إدخال بريد إلكتروني صحيح." },
      { status: 400 },
    );
  }

  const preferredLanguage = ["ar-MA", "fr", "en"].includes(
    payload.preferredLanguage || "",
  )
    ? payload.preferredLanguage!
    : "ar-MA";

  const source = (payload.source || "website").slice(0, 64);

  if (isSanityConfigured()) {
    const writeClient = getWriteSanityClient();
    if (writeClient) {
      try {
        const docId = `subscriber-${Buffer.from(email).toString("base64url").slice(0, 48)}`;
        await writeClient.createIfNotExists({
          _id: docId,
          _type: "newsletterSubscriber",
          email,
          preferredLanguage,
          source,
          status: "active",
          subscribedAt: new Date().toISOString(),
        });
        return NextResponse.json({
          ok: true,
          stored: "sanity",
          message: "تم تسجيل بريدك بنجاح في نشرة فينتك بالدارجة.",
        });
      } catch (err) {
        console.error("[Newsletter Sanity write error]", err);
        return NextResponse.json(
          {
            ok: false,
            message: "تعذر حفظ الاشتراك حالياً، المرجو المحاولة لاحقاً.",
          },
          { status: 500 },
        );
      }
    }
  }

  // Architecture-ready fallback when Sanity write token is not yet configured
  return NextResponse.json({
    ok: true,
    stored: "validated-demo",
    message:
      "تم التحقق من بريدك بنجاح (وضع العرض التجريبي — لتفعيل الحفظ الدائم في Sanity أضف SANITY_API_WRITE_TOKEN).",
  });
}
