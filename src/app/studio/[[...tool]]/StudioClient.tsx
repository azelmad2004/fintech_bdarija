"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";

interface StudioClientProps {
  configured: boolean;
}

export function StudioClient({ configured }: StudioClientProps) {
  if (!configured) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] text-[#191919] flex items-center justify-center p-6">
        <div className="max-w-2xl w-full rounded-sm border border-[#E8E2DC] border-t-4 border-t-[#8F010F] bg-white p-8 shadow-sm space-y-6">
          <div className="flex items-center gap-4">
            <div className="relative h-14 w-14 overflow-hidden rounded-sm bg-[#8F010F]">
              <Image
                src="/brand/logo-clean.png"
                alt="Fintech Bdarija"
                fill
                sizes="56px"
                className="object-cover"
              />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#191919]">
                Fintech Bdarija — Sanity Studio Setup
              </h1>
              <p className="text-sm text-[#77716D]">
                Connect your Sanity Project ID to launch the live editorial CMS at /studio.
              </p>
            </div>
          </div>

          <div className="space-y-3 text-sm leading-relaxed text-[#191919]">
            <p className="font-semibold text-[#8F010F]">
              Quick Connection Steps:
            </p>
            <ol className="list-decimal pl-5 space-y-2">
              <li>
                Create a free Sanity project at{" "}
                <a
                  href="https://www.sanity.io/manage"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8F010F] underline font-medium"
                >
                  sanity.io/manage
                </a>{" "}
                (dataset: <code className="bg-[#F2EDE7] px-1.5 py-0.5 rounded">production</code>).
              </li>
              <li>
                Copy <code className="bg-[#F2EDE7] px-1.5 py-0.5 rounded">.env.example</code> to{" "}
                <code className="bg-[#F2EDE7] px-1.5 py-0.5 rounded">.env.local</code> and set{" "}
                <code className="bg-[#F2EDE7] px-1.5 py-0.5 rounded">NEXT_PUBLIC_SANITY_PROJECT_ID</code>,{" "}
                <code className="bg-[#F2EDE7] px-1.5 py-0.5 rounded">SANITY_API_READ_TOKEN</code>, and{" "}
                <code className="bg-[#F2EDE7] px-1.5 py-0.5 rounded">SANITY_API_WRITE_TOKEN</code>.
              </li>
              <li>
                In Sanity Manage → API → CORS origins, add{" "}
                <code className="bg-[#F2EDE7] px-1.5 py-0.5 rounded">http://localhost:3000</code> and
                your Vercel URL with <strong>Allow credentials</strong> enabled.
              </li>
              <li>
                Run <code className="bg-[#F2EDE7] px-1.5 py-0.5 rounded">npm run seed</code> to
                populate the 12 initial categories, site settings, author, and starter article, then
                restart the server and refresh <code className="bg-[#F2EDE7] px-1.5 py-0.5 rounded">/studio</code>.
              </li>
            </ol>
          </div>

          <div className="pt-4 border-t border-[#E8E2DC] flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-[#77716D]">
              Schemas configured: Article, Category, Author, Tag, Site Settings, Newsletter Subscriber.
            </span>
            <Link
              href="/"
              className="rounded-sm bg-[#8F010F] px-4 py-2 text-xs font-bold text-white hover:bg-[#65000A] transition-colors"
            >
              Return to Magazine Homepage
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <NextStudio config={config} />;
}
