import React from "react";
import { ListOrdered } from "lucide-react";
import { slugifyHeading } from "@/lib/utils";
import type { PortableTextBlockItem } from "@/sanity/types";

interface TocItem {
  id: string;
  text: string;
  level: "h2" | "h3";
}

export function extractTocItems(body: PortableTextBlockItem[]): TocItem[] {
  const items: TocItem[] = [];
  for (const block of body) {
    if (block._type === "block" && (block.style === "h2" || block.style === "h3")) {
      const text = (block.children || []).map((c) => c.text).join("").trim();
      if (text) {
        items.push({
          id: slugifyHeading(text),
          text,
          level: block.style,
        });
      }
    }
  }
  return items;
}

export function TableOfContents({ body }: { body: PortableTextBlockItem[] }) {
  const items = extractTocItems(body);
  if (items.length < 2) return null;

  return (
    <aside
      aria-label="محاور المقال"
      className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 p-5"
    >
      <h2 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--accent-primary)]">
        <ListOrdered className="h-4 w-4" />
        <span>فهرس المقال</span>
      </h2>
      <ul className="space-y-2 text-sm">
        {items.map((item) => (
          <li
            key={item.id}
            className={item.level === "h3" ? "ps-4 text-xs" : "font-medium"}
          >
            <a
              href={`#${item.id}`}
              className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors block"
            >
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
