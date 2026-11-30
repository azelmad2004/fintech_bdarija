import { draftMode } from "next/headers";
import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { getPreviewSanityClient } from "@/sanity/client";
import { isSanityConfigured } from "@/sanity/env";

function timingSafeMatch(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const secret = searchParams.get("secret") || "";
  const slug = (searchParams.get("slug") || "").trim();

  const expectedSecret = process.env.SANITY_PREVIEW_SECRET || "";
  if (!expectedSecret || !secret || !timingSafeMatch(secret, expectedSecret)) {
    return NextResponse.json(
      { ok: false, error: "Invalid or missing preview secret." },
      { status: 401 },
    );
  }

  if (!slug) {
    return NextResponse.json(
      { ok: false, error: "Missing article slug parameter." },
      { status: 400 },
    );
  }

  if (isSanityConfigured()) {
    const client = getPreviewSanityClient();
    if (!client) {
      return NextResponse.json(
        { ok: false, error: "SANITY_API_READ_TOKEN is required for draft preview." },
        { status: 500 },
      );
    }

    const found = await client.fetch<{ slug?: string } | null>(
      `*[_type == "article" && slug.current == $slug][0]{ "slug": slug.current }`,
      { slug },
    );

    if (!found?.slug) {
      return NextResponse.json(
        { ok: false, error: "Draft article not found." },
        { status: 404 },
      );
    }
  }

  const dm = await draftMode();
  dm.enable();

  return NextResponse.redirect(new URL(`/articles/${slug}`, request.url));
}
