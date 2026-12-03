import { defineField, defineType } from "sanity";

export const courseCategorySchema = defineType({
  name: "courseCategory",
  title: "Course Category | تصنيف الدورات",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Category Title (EN/FR)",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "titleAr",
      title: "عنوان التصنيف (بالعربية)",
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
      name: "description",
      title: "Description",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      initialValue: 0,
    }),
  ],
});
