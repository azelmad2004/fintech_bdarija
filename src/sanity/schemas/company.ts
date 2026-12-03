import { defineField, defineType } from "sanity";

export const companySchema = defineType({
  name: "company",
  title: "Company / المؤسسة",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Company Name (EN/FR)",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "nameAr",
      title: "اسم المؤسسة (بالعربية)",
      type: "string",
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "name", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "ticker",
      title: "Stock Ticker (e.g. ATW, HPS)",
      type: "string",
    }),
    defineField({
      name: "sector",
      title: "Sector",
      type: "string",
      options: {
        list: [
          { title: "Banks / الأبناك", value: "Banks" },
          { title: "Fintech & Payments / فينتك والأداء", value: "Fintech & Payments" },
          { title: "Telecommunications / الاتصالات", value: "Telecommunications" },
          { title: "Software & IT / التكنولوجيا", value: "Software & IT Services" },
          { title: "Insurance / التأمين", value: "Insurance" },
          { title: "Energy & Utilities / الطاقة", value: "Utilities & Energy" },
          { title: "Healthcare / الصحة", value: "Healthcare" },
          { title: "Retail & Distribution / التوزيع", value: "Food & Retail" },
          { title: "Transport & Logistics / النقل واللوجستيك", value: "Transport & Logistics" },
        ],
      },
    }),
    defineField({
      name: "isListed",
      title: "Listed on Bourse de Casablanca",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "logo",
      title: "Logo",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "overview",
      title: "Overview / نبذة",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "websiteUrl",
      title: "Official Website URL",
      type: "url",
    }),
    defineField({
      name: "exchangeUrl",
      title: "Bourse de Casablanca Profile URL",
      type: "url",
    }),
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "ticker",
      media: "logo",
    },
  },
});
