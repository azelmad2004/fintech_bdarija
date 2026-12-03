import { defineField, defineType } from "sanity";

export const newsletterSchema = defineType({
  name: "newsletter",
  title: "Newsletter Issue / النشرة البريدية",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Issue Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
    }),
    defineField({
      name: "issueNumber",
      title: "Issue Number",
      type: "number",
    }),
    defineField({
      name: "publishedAt",
      title: "Published At",
      type: "datetime",
    }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "body",
      title: "Newsletter Content",
      type: "array",
      of: [{ type: "block" }],
    }),
  ],
});
