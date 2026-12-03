import { defineField, defineType } from "sanity";

export const interviewSchema = defineType({
  name: "interview",
  title: "Interview / حوار",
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
      name: "guestName",
      title: "Guest Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "guestRole",
      title: "Guest Role & Organization",
      type: "string",
    }),
    defineField({
      name: "mainImage",
      title: "Portrait / Cover Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "publishedAt",
      title: "Published At",
      type: "datetime",
    }),
    defineField({
      name: "excerpt",
      title: "Excerpt",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "body",
      title: "Interview Transcript / Q&A",
      type: "array",
      of: [{ type: "block" }],
    }),
  ],
});
