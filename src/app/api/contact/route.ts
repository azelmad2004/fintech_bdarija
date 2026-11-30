import { NextResponse } from "next/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  let payload: {
    name?: string;
    email?: string;
    subject?: string;
    message?: string;
    website?: string;
  };

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "الطلب غير صالح." },
      { status: 400 },
    );
  }

  // Honeypot check
  if (payload.website && payload.website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      message: "تم استلام رسالتك بنجاح.",
    });
  }

  const name = (payload.name || "").trim();
  const email = (payload.email || "").trim().toLowerCase();
  const subject = (payload.subject || "editorial").trim().slice(0, 80);
  const message = (payload.message || "").trim();

  if (name.length < 2 || name.length > 100) {
    return NextResponse.json(
      { ok: false, message: "المرجو إدخال اسم صحيح (حرفان على الأقل)." },
      { status: 400 },
    );
  }

  if (!EMAIL_REGEX.test(email) || email.length > 180) {
    return NextResponse.json(
      { ok: false, message: "المرجو إدخال بريد إلكتروني صحيح." },
      { status: 400 },
    );
  }

  if (message.length < 15 || message.length > 3000) {
    return NextResponse.json(
      { ok: false, message: "الرسالة قصيرة جداً (15 حرفاً على الأقل)." },
      { status: 400 },
    );
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const resp = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          receivedAt: new Date().toISOString(),
        }),
      });
      if (!resp.ok) {
        throw new Error(`Contact webhook responded with ${resp.status}`);
      }
    } catch (err) {
      console.error("[Contact webhook error]", err);
      return NextResponse.json(
        { ok: false, message: "تعذر إرسال الرسالة للخادم، حاول مجدداً." },
        { status: 502 },
      );
    }
  }

  return NextResponse.json({
    ok: true,
    message:
      "شكراً لتواصلك مع فينتك بالدارجة! تم استلام رسالتك والتحقق منها بنجاح.",
  });
}
