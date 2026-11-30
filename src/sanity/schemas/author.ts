import { defineField, defineType } from "sanity";

export const authorType = defineType({
  name: "author",
  title: "Author / كاتب",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Full Name",
      type: "string",
      validation: (rule) => rule.required().min(2).max(100),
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
      name: "profilePhoto",
      title: "Profile Photo",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
        }),
      ],
    }),
    defineField({
      name: "position",
      title: "Position / Role",
      type: "string",
      description: "Editorial role, e.g., محرر التكنولوجيا المالية / Fintech Editor.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "bio",
      title: "Biography",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required().max(600),
    }),
    defineField({
      name: "socialLinks",
      title: "Social Links",
      type: "object",
      fields: [
        defineField({ name: "twitter", title: "X / Twitter URL", type: "url" }),
        defineField({ name: "linkedin", title: "LinkedIn URL", type: "url" }),
        defineField({ name: "instagram", title: "Instagram URL", type: "url" }),
        defineField({ name: "github", title: "GitHub URL", type: "url" }),
        defineField({ name: "website", title: "Personal Website", type: "url" }),
      ],
    }),
    defineField({
      name: "email",
      title: "Private Editorial Email",
      type: "string",
      description:
        "Private contact email for editorial operations only. Never queried or exposed on public pages.",
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: "featuredAuthor",
      title: "Featured Author",
      type: "boolean",
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "position",
      featured: "featuredAuthor",
      media: "profilePhoto",
    },
    prepare({ title, subtitle, featured, media }) {
      return {
        title: `${featured ? "★ " : ""}${title || "Unnamed Author"}`,
        subtitle,
        media,
      };
    },
  },
});
