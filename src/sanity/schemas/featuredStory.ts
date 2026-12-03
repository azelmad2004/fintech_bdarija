import { defineField, defineType } from "sanity";

export const featuredStorySchema = defineType({
  name: "featuredStory",
  title: "Featured Story / القصة الرئيسية",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Label",
      type: "string",
      initialValue: "Homepage Featured Story",
    }),
    defineField({
      name: "article",
      title: "Featured Article",
      type: "reference",
      to: [{ type: "article" }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "customHeadline",
      title: "Custom Override Headline (Optional)",
      type: "string",
    }),
    defineField({
      name: "active",
      title: "Active",
      type: "boolean",
      initialValue: true,
    }),
  ],
});
