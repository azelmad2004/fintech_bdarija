import { defineField, defineType } from "sanity";

export const marketReportSchema = defineType({
  name: "marketReport",
  title: "Market Report / تقرير السوق",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title (AR/Darija)",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "titleIntl",
      title: "Title (FR/EN)",
      type: "string",
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "reportType",
      title: "Report Type",
      type: "string",
      options: {
        list: [
          { title: "Daily Market Wrap", value: "daily" },
          { title: "Weekly Market Briefing", value: "weekly" },
          { title: "Sector Analysis", value: "sector" },
          { title: "IPO & Dividends", value: "ipo-dividends" },
          { title: "Macroeconomic Report", value: "macro" },
        ],
      },
      initialValue: "daily",
    }),
    defineField({
      name: "publishedAt",
      title: "Published At",
      type: "datetime",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "body",
      title: "Report Content",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "sourceName",
      title: "Official Source",
      type: "string",
      initialValue: "Bourse de Casablanca / AMMC",
    }),
    defineField({
      name: "sourceUrl",
      title: "Official Source URL",
      type: "url",
    }),
    defineField({
      name: "author",
      title: "Author",
      type: "reference",
      to: [{ type: "author" }],
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "reportType",
    },
  },
});
