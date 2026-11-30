import { defineField, defineType } from "sanity";

/**
 * Private subscriber records managed strictly via server-side API route (/api/newsletter)
 * using SANITY_API_WRITE_TOKEN. Never query this document type from public frontend GROQ queries.
 * In high-security setups, store subscribers in a dedicated private Sanity dataset or external ESP (e.g. Resend/Brevo).
 */
export const newsletterSubscriberType = defineType({
  name: "newsletterSubscriber",
  title: "Newsletter Subscriber (Private)",
  type: "document",
  fields: [
    defineField({
      name: "email",
      title: "Email Address",
      type: "string",
      readOnly: true,
      validation: (rule) => rule.required().email(),
    }),
    defineField({
      name: "preferredLanguage",
      title: "Preferred Language",
      type: "string",
      options: {
        list: ["ar-MA", "fr", "en"],
      },
      initialValue: "ar-MA",
    }),
    defineField({
      name: "source",
      title: "Subscription Source",
      type: "string",
      readOnly: true,
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      options: {
        list: ["active", "unsubscribed"],
      },
      initialValue: "active",
    }),
    defineField({
      name: "subscribedAt",
      title: "Subscribed At",
      type: "datetime",
      readOnly: true,
    }),
  ],
  preview: {
    select: {
      title: "email",
      subtitle: "status",
    },
  },
});
