import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { apiVersion, dataset, isSanityConfigured, projectId, studioUrl } from "./src/sanity/env";
import { schemaTypes } from "./src/sanity/schemas";
import { structure } from "./src/sanity/structure";
import { FintechStudioLogo } from "./src/components/studio/FintechStudioLogo";

const effectiveProjectId = isSanityConfigured() ? projectId : "demo-placeholder";

export default defineConfig({
  name: "fintech-bdarija-studio",
  title: "Fintech Bdarija — غرفة التحرير",
  basePath: studioUrl,
  projectId: effectiveProjectId,
  dataset,
  icon: FintechStudioLogo,
  plugins: [
    structureTool({ structure }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
  schema: {
    types: schemaTypes,
    templates: (templates) =>
      templates.filter((template) => template.schemaType !== "siteSettings"),
  },
  document: {
    productionUrl: async (prev, context) => {
      const { document } = context;
      const slug = (document.slug as { current?: string } | undefined)?.current;
      const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
      if (document._type === "article" && slug) {
        const previewSecret = process.env.SANITY_PREVIEW_SECRET || "";
        if (document.status !== "published" && previewSecret) {
          return `${siteUrl}/api/draft?secret=${encodeURIComponent(previewSecret)}&slug=${encodeURIComponent(slug)}`;
        }
        return `${siteUrl}/articles/${slug}`;
      }
      if (document._type === "carouselPost" && slug) {
        return `${siteUrl}/posts/${slug}`;
      }
      if (document._type === "course" && slug) {
        return `${siteUrl}/learn/${slug}`;
      }
      return prev;
    },
  },
});
