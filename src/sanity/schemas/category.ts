import { defineField, defineType } from "sanity";

export const categoryType = defineType({
  name: "category",
  title: "Category / تصنيف",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name (Primary / Arabic or English)",
      type: "string",
      description: "Display name of the category shown in navigation and badges.",
      validation: (rule) => rule.required().min(2).max(80),
    }),
    defineField({
      name: "nameAr",
      title: "Darija / Arabic Label (Optional)",
      type: "string",
      description: "Optional Darija or Arabic title used alongside the primary name.",
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "name",
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required().max(300),
    }),
    defineField({
      name: "coverImage",
      title: "Cover Image",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      description: "Lower numbers appear first in the navigation and category directory.",
      initialValue: 10,
      validation: (rule) => rule.integer().min(0),
    }),
    defineField({
      name: "seoTitle",
      title: "SEO Title",
      type: "string",
      validation: (rule) => rule.max(70),
    }),
    defineField({
      name: "seoDescription",
      title: "SEO Description",
      type: "text",
      rows: 2,
      validation: (rule) => rule.max(160),
    }),
  ],
  orderings: [
    {
      title: "Display Order (Asc)",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "nameAr",
      order: "order",
      media: "coverImage",
    },
    prepare({ title, subtitle, order, media }) {
      return {
        title: `${typeof order === "number" ? `[${order}] ` : ""}${title || "Untitled Category"}`,
        subtitle: subtitle || undefined,
        media,
      };
    },
  },
});
