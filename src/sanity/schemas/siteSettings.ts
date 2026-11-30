import { defineField, defineType } from "sanity";

export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Site Settings / إعدادات الموقع",
  type: "document",
  fields: [
    defineField({
      name: "websiteName",
      title: "Website Name",
      type: "string",
      initialValue: "Fintech Bdarija",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "websiteNameAr",
      title: "Arabic Brand Name",
      type: "string",
      initialValue: "فينتك بالدارجة",
    }),
    defineField({
      name: "tagline",
      title: "Tagline",
      type: "string",
      initialValue: "Innovation f' Darija",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "websiteDescription",
      title: "Website Description",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "logo",
      title: "Primary Logo",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "favicon",
      title: "Favicon",
      type: "image",
    }),
    defineField({
      name: "headerAnnouncement",
      title: "Header Breaking / Announcement Bar",
      type: "object",
      fields: [
        defineField({ name: "enabled", title: "Show Announcement Bar", type: "boolean", initialValue: true }),
        defineField({ name: "label", title: "Badge Label", type: "string", initialValue: "عاجل" }),
        defineField({ name: "text", title: "Announcement Message", type: "string" }),
        defineField({ name: "linkUrl", title: "Link URL (Optional)", type: "string" }),
        defineField({ name: "linkLabel", title: "Link CTA Label", type: "string" }),
      ],
    }),
    defineField({
      name: "socialLinks",
      title: "Social Media Links",
      type: "object",
      fields: [
        defineField({ name: "twitter", title: "X / Twitter", type: "url" }),
        defineField({ name: "linkedin", title: "LinkedIn", type: "url" }),
        defineField({ name: "instagram", title: "Instagram", type: "url" }),
        defineField({ name: "youtube", title: "YouTube", type: "url" }),
        defineField({ name: "github", title: "GitHub", type: "url" }),
      ],
    }),
    defineField({
      name: "contactEmail",
      title: "Public Editorial Contact Email",
      type: "string",
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: "newsletterInfo",
      title: "Newsletter Settings",
      type: "object",
      fields: [
        defineField({ name: "badge", title: "Badge", type: "string" }),
        defineField({ name: "title", title: "Heading", type: "string" }),
        defineField({ name: "description", title: "Description", type: "text", rows: 2 }),
        defineField({ name: "ctaLabel", title: "Button Label", type: "string" }),
        defineField({ name: "privacyNote", title: "Privacy Note", type: "string" }),
      ],
    }),
    defineField({
      name: "footerContent",
      title: "Footer Content",
      type: "object",
      fields: [
        defineField({ name: "aboutText", title: "Footer Editorial Summary", type: "text", rows: 3 }),
        defineField({ name: "editorialNote", title: "Editorial Independence Note", type: "string" }),
        defineField({ name: "copyrightText", title: "Copyright Notice", type: "string" }),
      ],
    }),
    defineField({
      name: "homepageSeo",
      title: "Homepage SEO Settings",
      type: "object",
      fields: [
        defineField({ name: "title", title: "SEO Title", type: "string", validation: (rule) => rule.max(70) }),
        defineField({ name: "description", title: "SEO Description", type: "text", rows: 2, validation: (rule) => rule.max(160) }),
        defineField({ name: "ogImage", title: "Open Graph Image", type: "image" }),
      ],
    }),
  ],
  preview: {
    select: {
      title: "websiteName",
      subtitle: "tagline",
    },
    prepare({ title, subtitle }) {
      return {
        title: title || "Site Settings",
        subtitle: subtitle || "Global Fintech Bdarija configuration",
      };
    },
  },
});
