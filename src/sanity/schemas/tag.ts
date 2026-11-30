import { defineField, defineType } from "sanity";

export const tagType = defineType({
  name: "tag",
  title: "Tag / وسم",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (rule) => rule.required().min(2).max(50),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "name",
        maxLength: 64,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 2,
    }),
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "slug.current",
    },
    prepare({ title, subtitle }) {
      return {
        title: `#${title || "Tag"}`,
        subtitle: subtitle ? `/${subtitle}` : undefined,
      };
    },
  },
});
