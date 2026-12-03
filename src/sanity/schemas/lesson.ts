import { defineField, defineType } from "sanity";

export const lessonSchema = defineType({
  name: "lesson",
  title: "Lesson | درس",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Lesson Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Short Description",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "durationMinutes",
      title: "Duration (minutes)",
      type: "number",
      initialValue: 10,
    }),
    defineField({
      name: "order",
      title: "Order in Module",
      type: "number",
      initialValue: 1,
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      options: {
        list: [
          { title: "Published", value: "published" },
          { title: "Draft", value: "draft" },
        ],
        layout: "radio",
      },
      initialValue: "published",
    }),
    defineField({
      name: "contentBlocks",
      title: "Flexible Lesson Content Blocks",
      type: "array",
      of: [
        { type: "block" },
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({ name: "caption", title: "Caption", type: "string" }),
          ],
        },
        {
          type: "object",
          name: "codeBlock",
          title: "Code Block",
          fields: [
            defineField({ name: "language", title: "Language (e.g. python, js, sql)", type: "string", initialValue: "python" }),
            defineField({ name: "code", title: "Code", type: "text", rows: 8 }),
            defineField({ name: "caption", title: "Caption", type: "string" }),
          ],
        },
        {
          type: "object",
          name: "formulaBlock",
          title: "Financial Formula",
          fields: [
            defineField({ name: "label", title: "Formula Name", type: "string" }),
            defineField({ name: "formula", title: "Formula Expression", type: "string" }),
            defineField({ name: "explanation", title: "Explanation", type: "text", rows: 2 }),
          ],
        },
        {
          type: "object",
          name: "calloutBlock",
          title: "Callout / Practical Example",
          fields: [
            defineField({
              name: "tone",
              title: "Type",
              type: "string",
              options: {
                list: [
                  { title: "Info / Note", value: "info" },
                  { title: "Practical Example", value: "example" },
                  { title: "Warning / Important", value: "warning" },
                ],
              },
              initialValue: "info",
            }),
            defineField({ name: "title", title: "Title", type: "string" }),
            defineField({ name: "body", title: "Content", type: "text", rows: 3 }),
          ],
        },
        {
          type: "object",
          name: "quizBlock",
          title: "Knowledge Check / Quiz",
          fields: [
            defineField({ name: "question", title: "Question", type: "string" }),
            defineField({
              name: "options",
              title: "Answer Options",
              type: "array",
              of: [{ type: "string" }],
            }),
            defineField({
              name: "correctIndex",
              title: "Correct Option Index (0-based)",
              type: "number",
              initialValue: 0,
            }),
            defineField({ name: "explanation", title: "Answer Explanation", type: "text", rows: 2 }),
          ],
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "status",
    },
  },
});
