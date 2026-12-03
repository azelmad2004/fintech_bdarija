import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import crypto from "node:crypto";

function timingSafeMatch(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

interface SanityWebhookPayload {
  _type?: string;
  slug?: { current?: string } | string;
}

export async function POST(request: Request) {
  const { searchParams } = new URL(request.url);
  const providedSecret =
    request.headers.get("x-sanity-secret") ||
    searchParams.get("secret") ||
    "";
  const expectedSecret = process.env.SANITY_REVALIDATE_SECRET || "";

  if (!expectedSecret || !providedSecret || !timingSafeMatch(providedSecret, expectedSecret)) {
    return NextResponse.json(
      { ok: false, message: "Unauthorized revalidation request." },
      { status: 401 },
    );
  }

  let body: SanityWebhookPayload = {};
  try {
    body = (await request.json()) as SanityWebhookPayload;
  } catch {
    body = {};
  }

  const docType = body._type || "article";
  const slugValue =
    typeof body.slug === "string" ? body.slug : body.slug?.current;

  revalidateTag(docType, "max");

  if (docType === "article") {
    if (slugValue) {
      revalidateTag(`article:${slugValue}`, "max");
      revalidatePath(`/articles/${slugValue}`);
    }
    revalidatePath("/");
    revalidatePath("/articles");
    revalidatePath("/categories");
    revalidatePath("/search");
    revalidatePath("/sitemap.xml");
  } else if (docType === "category") {
    if (slugValue) {
      revalidatePath(`/category/${slugValue}`);
    }
    revalidatePath("/");
    revalidatePath("/categories");
    revalidatePath("/articles");
    revalidatePath("/sitemap.xml");
  } else if (docType === "author") {
    if (slugValue) {
      revalidatePath(`/author/${slugValue}`);
    }
    revalidatePath("/authors");
    revalidatePath("/sitemap.xml");
  } else if (docType === "carouselPost") {
    if (slugValue) {
      revalidateTag(`carouselPost:${slugValue}`, "max");
      revalidatePath(`/posts/${slugValue}`);
    }
    revalidatePath("/");
    revalidatePath("/posts");
    revalidatePath("/sitemap.xml");
  } else if (
    docType === "course" ||
    docType === "courseModule" ||
    docType === "lesson" ||
    docType === "courseCategory"
  ) {
    if (docType === "course" && slugValue) {
      revalidatePath(`/learn/${slugValue}`);
    }
    revalidatePath("/learn");
    revalidatePath("/sitemap.xml");
  } else if (docType === "siteSettings") {
    revalidatePath("/", "layout");
  }

  return NextResponse.json({
    ok: true,
    revalidated: true,
    type: docType,
    slug: slugValue || null,
    timestamp: new Date().toISOString(),
  });
}
