import { defineArrayMember, defineField, defineType } from "sanity";

export const carouselPostSchema = defineType({
  name: "carouselPost",
  title: "Carousel Post | منشور متعدد الصور",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Post Title / عنوان المنشور",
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
      name: "shortDescription",
      title: "Short Description / وصف قصير",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "caption",
      title: "Caption / النص التوضيحي",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "category",
      title: "Category / التصنيف",
      type: "string",
      options: {
        list: [
          { title: "Fintech", value: "Fintech" },
          { title: "Banking", value: "Banking" },
          { title: "Finance", value: "Finance" },
          { title: "Bourse de Casablanca", value: "Bourse de Casablanca" },
          { title: "Financial Education", value: "Financial Education" },
          { title: "AI & Finance", value: "AI & Finance" },
          { title: "Digital Payments", value: "Digital Payments" },
          { title: "Startups", value: "Startups" },
        ],
      },
      initialValue: "Financial Education",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "coverImage",
      title: "Cover Image / صورة الغلاف",
      type: "image",
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slides",
      title: "Carousel Slides / شرائح المنشور (Drag & drop to reorder)",
      type: "array",
      description: "Upload up to 20+ images. Drag and drop to reorder slides.",
      validation: (Rule) => Rule.required().min(1),
      of: [
        defineArrayMember({
          type: "object",
          name: "slide",
          title: "Slide",
          fields: [
            defineField({
              name: "image",
              title: "Slide Image",
              type: "image",
              options: { hotspot: false },
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "title",
              title: "Optional Slide Title",
              type: "string",
            }),
            defineField({
              name: "description",
              title: "Optional Slide Description",
              type: "text",
              rows: 2,
            }),
          ],
          preview: {
            select: {
              title: "title",
              subtitle: "description",
              media: "image",
            },
            prepare({ title, subtitle, media }) {
              return {
                title: title || "Slide Image",
                subtitle: subtitle || "Carousel slide",
                media,
              };
            },
          },
        }),
      ],
    }),
    defineField({
      name: "author",
      title: "Author / الكاتب",
      type: "reference",
      to: [{ type: "author" }],
    }),
    defineField({
      name: "tags",
      title: "Tags",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
    }),
    defineField({
      name: "publishedAt",
      title: "Publication Date",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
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
      name: "featured",
      title: "Featured",
      type: "boolean",
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "category",
      media: "coverImage",
    },
  },
});
