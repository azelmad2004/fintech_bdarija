import { defineArrayMember, defineField, defineType } from "sanity";

export const articleType = defineType({
  name: "article",
  title: "Article / مقال",
  type: "document",
  groups: [
    { name: "editorial", title: "Editorial Content", default: true },
    { name: "taxonomy", title: "Category, Author & Tags" },
    { name: "publishing", title: "Publishing & Placement" },
    { name: "seo", title: "SEO & Social" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      group: "editorial",
      description: "Main headline (supports Darija/Arabic, French, or English).",
      validation: (rule) => rule.required().min(5).max(180),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      group: "editorial",
      description: "Clean URL identifier. Auto-generated from title, editable manually.",
      options: {
        source: "title",
        maxLength: 120,
        slugify: (input: string) =>
          input
            .trim()
            .toLowerCase()
            .replace(/[\s_]+/g, "-")
            .replace(/[^\p{L}\p{N}-]+/gu, "")
            .replace(/-+/g, "-")
            .replace(/^-|-$/g, "")
            .slice(0, 120),
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "subtitle",
      title: "Subtitle",
      type: "string",
      group: "editorial",
      description: "Optional secondary deck shown beneath the main headline.",
      validation: (rule) => rule.max(240),
    }),
    defineField({
      name: "excerpt",
      title: "Excerpt",
      type: "text",
      rows: 3,
      group: "editorial",
      description: "Concise editorial summary for article cards and SEO fallback.",
      validation: (rule) => rule.required().min(20).max(340),
    }),
    defineField({
      name: "coverImage",
      title: "Cover Image",
      type: "image",
      group: "editorial",
      options: { hotspot: true },
      validation: (rule) =>
        rule.custom((value, context) => {
          const doc = context.document as { status?: string } | undefined;
          if (doc?.status === "published" && !value) {
            return "Cover image is required before publishing an article.";
          }
          return true;
        }),
    }),
    defineField({
      name: "imageAlt",
      title: "Image Alt Text",
      type: "string",
      group: "editorial",
      description: "Descriptive alternative text for accessibility and SEO.",
      validation: (rule) =>
        rule.custom((value, context) => {
          const doc = context.document as { coverImage?: unknown } | undefined;
          if (doc?.coverImage && (!value || value.trim().length < 3)) {
            return "Alt text is required when a cover image is selected.";
          }
          return true;
        }),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "reference",
      to: [{ type: "category" }],
      group: "taxonomy",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "author",
      title: "Author",
      type: "reference",
      to: [{ type: "author" }],
      group: "taxonomy",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "tags",
      title: "Tags",
      type: "array",
      group: "taxonomy",
      of: [{ type: "reference", to: [{ type: "tag" }] }],
    }),
    defineField({
      name: "relatedCompanies",
      title: "Related Companies / المؤسسات المعنية",
      type: "array",
      group: "taxonomy",
      of: [{ type: "reference", to: [{ type: "company" }] }],
    }),
    defineField({
      name: "language",
      title: "Primary Language",
      type: "string",
      group: "editorial",
      options: {
        list: [
          { title: "Moroccan Darija / Arabic (RTL)", value: "ar-MA" },
          { title: "Français (LTR)", value: "fr" },
          { title: "English (LTR)", value: "en" },
        ],
        layout: "radio",
      },
      initialValue: "ar-MA",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "body",
      title: "Article Body (Portable Text)",
      type: "array",
      group: "editorial",
      description: "Rich editorial content supporting Arabic/Darija, French, and English.",
      validation: (rule) => rule.required().min(1),
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Heading 2", value: "h2" },
            { title: "Heading 3", value: "h3" },
            { title: "Heading 4", value: "h4" },
            { title: "Blockquote", value: "blockquote" },
          ],
          lists: [
            { title: "Bullet", value: "bullet" },
            { title: "Numbered", value: "number" },
          ],
          marks: {
            decorators: [
              { title: "Bold", value: "strong" },
              { title: "Italic", value: "em" },
              { title: "Underline", value: "underline" },
              { title: "Inline Code", value: "code" },
            ],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Link",
                fields: [
                  defineField({
                    name: "href",
                    type: "url",
                    title: "URL",
                    validation: (rule) =>
                      rule.uri({
                        scheme: ["http", "https", "mailto"],
                        allowRelative: true,
                      }),
                  }),
                  defineField({
                    name: "openInNewTab",
                    type: "boolean",
                    title: "Open in new tab",
                    initialValue: true,
                  }),
                ],
              },
            ],
          },
        }),
        defineArrayMember({
          type: "image",
          title: "Article Image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              type: "string",
              title: "Alt Text",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "caption",
              type: "string",
              title: "Caption",
            }),
            defineField({
              name: "credit",
              type: "string",
              title: "Image Credit",
            }),
          ],
        }),
        defineArrayMember({
          name: "callout",
          title: "Editorial Highlight / Callout",
          type: "object",
          fields: [
            defineField({
              name: "tone",
              title: "Style",
              type: "string",
              options: {
                list: [
                  { title: "Key Takeaway (Burgundy)", value: "burgundy" },
                  { title: "Context Box (Cream)", value: "cream" },
                  { title: "Pull Quote", value: "quote" },
                ],
              },
              initialValue: "burgundy",
            }),
            defineField({ name: "title", title: "Heading (Optional)", type: "string" }),
            defineField({
              name: "text",
              title: "Content",
              type: "text",
              rows: 3,
              validation: (rule) => rule.required(),
            }),
            defineField({ name: "attribution", title: "Attribution (if Quote)", type: "string" }),
          ],
        }),
        defineArrayMember({
          name: "codeBlock",
          title: "Code Block",
          type: "object",
          fields: [
            defineField({ name: "filename", title: "Filename (Optional)", type: "string" }),
            defineField({
              name: "language",
              title: "Language",
              type: "string",
              initialValue: "typescript",
            }),
            defineField({
              name: "code",
              title: "Code",
              type: "text",
              rows: 8,
              validation: (rule) => rule.required(),
            }),
          ],
        }),
        defineArrayMember({
          name: "dataTable",
          title: "Editorial Data Table",
          type: "object",
          fields: [
            defineField({ name: "caption", title: "Table Caption", type: "string" }),
            defineField({
              name: "headers",
              title: "Column Headers",
              type: "array",
              of: [{ type: "string" }],
              validation: (rule) => rule.required().min(1),
            }),
            defineField({
              name: "rows",
              title: "Table Rows",
              type: "array",
              of: [
                {
                  type: "object",
                  fields: [
                    defineField({
                      name: "cells",
                      title: "Row Cells",
                      type: "array",
                      of: [{ type: "string" }],
                    }),
                  ],
                },
              ],
            }),
          ],
        }),
        defineArrayMember({
          name: "youtubeEmbed",
          title: "YouTube Video Embed",
          type: "object",
          fields: [
            defineField({
              name: "url",
              title: "YouTube URL",
              type: "url",
              validation: (rule) =>
                rule.required().custom((val) => {
                  if (!val) return true;
                  return /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)/i.test(
                    val,
                  )
                    ? true
                    : "Must be a valid youtube.com or youtu.be URL.";
                }),
            }),
            defineField({ name: "title", title: "Video Title (for accessibility)", type: "string" }),
            defineField({ name: "caption", title: "Caption", type: "string" }),
          ],
        }),
      ],
    }),
    defineField({
      name: "sourceReferences",
      title: "Source References",
      type: "array",
      group: "editorial",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "label",
              title: "Source Title",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({ name: "publisher", title: "Organization / Publisher", type: "string" }),
            defineField({ name: "url", title: "Reference URL", type: "url" }),
          ],
        },
      ],
    }),
    defineField({
      name: "status",
      title: "Publication Status",
      type: "string",
      group: "publishing",
      options: {
        list: [
          { title: "Draft / مسودة", value: "draft" },
          { title: "Scheduled / مجدول", value: "scheduled" },
          { title: "Published / منشور", value: "published" },
        ],
        layout: "radio",
      },
      initialValue: "draft",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "publishedAt",
      title: "Publication Date",
      type: "datetime",
      group: "publishing",
      description:
        "Required for published or scheduled articles. Scheduled articles become visible once this timestamp passes.",
      validation: (rule) =>
        rule.custom((value, context) => {
          const doc = context.document as { status?: string } | undefined;
          if ((doc?.status === "published" || doc?.status === "scheduled") && !value) {
            return "Publication date is required when status is Published or Scheduled.";
          }
          return true;
        }),
    }),
    defineField({
      name: "updatedAt",
      title: "Last Updated Date",
      type: "datetime",
      group: "publishing",
    }),
    defineField({
      name: "readingTime",
      title: "Reading Time (minutes)",
      type: "number",
      group: "publishing",
      description: "Leave empty to calculate automatically from article body length.",
      validation: (rule) => rule.integer().min(1).max(120),
    }),
    defineField({
      name: "featured",
      title: "Featured Article (Homepage Hero / Top Stories)",
      type: "boolean",
      group: "publishing",
      initialValue: false,
    }),
    defineField({
      name: "breakingNews",
      title: "Breaking News / Announcement Ticker",
      type: "boolean",
      group: "publishing",
      initialValue: false,
    }),
    defineField({
      name: "trending",
      title: "Trending Story",
      type: "boolean",
      group: "publishing",
      initialValue: false,
    }),
    defineField({
      name: "editorsPick",
      title: "Editor's Pick",
      type: "boolean",
      group: "publishing",
      initialValue: false,
    }),
    defineField({
      name: "isExplainer",
      title: "Featured Explainer (شرح مبسط بالدارجة)",
      type: "boolean",
      group: "publishing",
      initialValue: false,
    }),
    defineField({
      name: "seoTitle",
      title: "SEO Title",
      type: "string",
      group: "seo",
      validation: (rule) => rule.max(70),
    }),
    defineField({
      name: "seoDescription",
      title: "SEO Description",
      type: "text",
      rows: 3,
      group: "seo",
      validation: (rule) => rule.max(160),
    }),
    defineField({
      name: "socialImage",
      title: "Social Sharing Image (Open Graph)",
      type: "image",
      group: "seo",
      options: { hotspot: true },
    }),
  ],
  orderings: [
    {
      title: "Published Date (Newest)",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
    {
      title: "Published Date (Oldest)",
      name: "publishedAtAsc",
      by: [{ field: "publishedAt", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      authorName: "author.name",
      categoryName: "category.name",
      status: "status",
      featured: "featured",
      breaking: "breakingNews",
      media: "coverImage",
    },
    prepare({ title, authorName, categoryName, status, featured, breaking, media }) {
      const badges = [
        status === "published" ? "🟢 Publié" : status === "scheduled" ? "🕒 Programmé" : "⚪ Brouillon",
        featured ? "★ Featured" : null,
        breaking ? "⚡ Breaking" : null,
      ]
        .filter(Boolean)
        .join(" · ");

      return {
        title: title || "Untitled Article",
        subtitle: `${badges}${categoryName ? ` | ${categoryName}` : ""}${authorName ? ` — ${authorName}` : ""}`,
        media,
      };
    },
  },
});
