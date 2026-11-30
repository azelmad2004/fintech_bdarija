import React from "react";
import Image from "next/image";
import {
  PortableText,
  type PortableTextComponents,
  type PortableTextReactComponents,
} from "@portabletext/react";
import { extractYouTubeVideoId, slugifyHeading } from "@/lib/utils";
import { urlForImage } from "@/sanity/image";
import type { PortableTextBlockItem } from "@/sanity/types";

function getPlainText(node: { children?: unknown[] }): string {
  return (node.children || [])
    .map((c) => {
      if (c && typeof c === "object" && "text" in c && typeof (c as { text?: unknown }).text === "string") {
        return (c as { text: string }).text;
      }
      return "";
    })
    .join("");
}

const components: Partial<PortableTextReactComponents> = {
  block: {
    normal: ({ children }) => <p dir="auto">{children}</p>,
    h2: ({ children, value }) => {
      const id = slugifyHeading(getPlainText(value));
      return (
        <h2 id={id} dir="auto">
          {children}
        </h2>
      );
    },
    h3: ({ children, value }) => {
      const id = slugifyHeading(getPlainText(value));
      return (
        <h3 id={id} dir="auto">
          {children}
        </h3>
      );
    },
    h4: ({ children, value }) => {
      const id = slugifyHeading(getPlainText(value));
      return (
        <h4 id={id} dir="auto">
          {children}
        </h4>
      );
    },
    blockquote: ({ children }) => <blockquote dir="auto">{children}</blockquote>,
  },
  list: {
    bullet: ({ children }) => <ul>{children}</ul>,
    number: ({ children }) => <ol>{children}</ol>,
  },
  listItem: {
    bullet: ({ children }) => <li dir="auto">{children}</li>,
    number: ({ children }) => <li dir="auto">{children}</li>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-bold">{children}</strong>,
    em: ({ children }) => <em className="italic">{children}</em>,
    underline: ({ children }) => <span className="underline underline-offset-4">{children}</span>,
    code: ({ children }) => (
      <code
        dir="ltr"
        className="mx-0.5 inline-block rounded-sm bg-[var(--bg-secondary)] px-1.5 py-0.5 font-mono text-[0.875em] text-[var(--accent-primary)] border border-[var(--border-subtle)]"
      >
        {children}
      </code>
    ),
    link: ({ children, value }) => {
      const href = (value as { href?: string } | undefined)?.href || "#";
      const openInNewTab = (value as { openInNewTab?: boolean } | undefined)?.openInNewTab;
      const isExternal = href.startsWith("http");
      return (
        <a
          href={href}
          target={isExternal && openInNewTab !== false ? "_blank" : undefined}
          rel={isExternal && openInNewTab !== false ? "noopener noreferrer" : undefined}
        >
          {children}
        </a>
      );
    },
  },
  types: {
    image: ({ value }) => {
      const img = value as PortableTextBlockItem;
      const src = urlForImage(img, { width: 1200 });
      return (
        <figure className="my-8 overflow-hidden rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
          <div className="relative aspect-[16/9] w-full">
            <Image
              src={src}
              alt={img.alt || img.caption || "صورة توضيحية للمقال"}
              fill
              sizes="(min-width: 1024px) 760px, 100vw"
              className="object-cover"
            />
          </div>
          {(img.caption || img.credit) && (
            <figcaption className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-xs text-[var(--text-secondary)]">
              <span>{img.caption}</span>
              {img.credit && <span>المصدر: {img.credit}</span>}
            </figcaption>
          )}
        </figure>
      );
    },
    callout: ({ value }) => {
      const block = value as PortableTextBlockItem;
      const tone = block.tone || "burgundy";
      const styles =
        tone === "burgundy"
          ? "border-s-4 border-[var(--accent-primary)] bg-[var(--accent-soft)]"
          : tone === "quote"
            ? "border-s-4 border-[var(--text-primary)] bg-[var(--bg-secondary)]"
            : "border border-[var(--border-subtle)] bg-[var(--bg-secondary)]";

      return (
        <aside className={`my-7 rounded-sm p-5 ${styles}`} dir="auto">
          {block.title && (
            <p className="mb-2 text-sm font-bold uppercase tracking-wide text-[var(--accent-primary)]">
              {block.title}
            </p>
          )}
          <p className="text-base leading-relaxed text-[var(--text-primary)] font-medium">
            {block.text}
          </p>
          {block.attribution && (
            <p className="mt-2 text-xs font-semibold text-[var(--text-secondary)]">
              — {block.attribution}
            </p>
          )}
        </aside>
      );
    },
    codeBlock: ({ value }) => {
      const block = value as PortableTextBlockItem;
      return (
        <div
          dir="ltr"
          className="my-7 overflow-hidden rounded-sm border border-[var(--border-subtle)] bg-[#191919] text-[#FAF8F5]"
        >
          {(block.filename || block.language) && (
            <div className="flex items-center justify-between border-b border-white/10 bg-[#261E1E] px-4 py-2 text-xs font-mono text-[#E8C5C8]">
              <span>{block.filename || "snippet"}</span>
              <span>{block.language || "text"}</span>
            </div>
          )}
          <pre className="overflow-x-auto p-4 text-xs sm:text-sm font-mono leading-relaxed">
            <code>{block.code}</code>
          </pre>
        </div>
      );
    },
    dataTable: ({ value }) => {
      const block = value as PortableTextBlockItem;
      const headers = block.headers || [];
      const rows = block.rows || [];

      return (
        <div className="my-8 overflow-x-auto rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
          <table className="w-full border-collapse text-sm">
            {block.caption && (
              <caption className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2.5 text-start text-xs font-semibold text-[var(--text-secondary)]">
                {block.caption}
              </caption>
            )}
            {headers.length > 0 && (
              <thead>
                <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70">
                  {headers.map((header, idx) => (
                    <th
                      key={idx}
                      className="px-4 py-3 text-start text-xs font-bold uppercase tracking-wide text-[var(--text-primary)]"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {rows.map((row, rowIdx) => (
                <tr
                  key={row._key || rowIdx}
                  className="border-b border-[var(--border-subtle)] last:border-b-0"
                >
                  {(row.cells || []).map((cell, cellIdx) => (
                    <td
                      key={cellIdx}
                      dir="auto"
                      className="px-4 py-3 text-sm text-[var(--text-primary)]"
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    },
    youtubeEmbed: ({ value }) => {
      const block = value as PortableTextBlockItem;
      const videoId = block.url ? extractYouTubeVideoId(block.url) : null;
      if (!videoId) return null;

      return (
        <figure className="my-8 overflow-hidden rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
          <div className="relative aspect-video w-full">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${videoId}`}
              title={block.title || "YouTube Video"}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
          {block.caption && (
            <figcaption className="px-4 py-2.5 text-xs text-[var(--text-secondary)]">
              {block.caption}
            </figcaption>
          )}
        </figure>
      );
    },
  },
};

export function PortableTextRenderer({
  value,
}: {
  value: PortableTextBlockItem[];
}) {
  return (
    <div className="article-prose">
      <PortableText
        value={value as never}
        components={components as PortableTextComponents}
      />
    </div>
  );
}
