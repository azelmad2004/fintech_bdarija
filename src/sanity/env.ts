export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-01-01";

export const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

const rawProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";

export const projectId = rawProjectId.trim();

export const studioUrl =
  process.env.NEXT_PUBLIC_SANITY_STUDIO_URL || "/studio";

/**
 * Validates that a real Sanity Project ID has been configured
 * (letters, digits, hyphens — not an empty string or documentation placeholder).
 */
export function isSanityConfigured(): boolean {
  return (
    projectId.length >= 6 &&
    /^[a-z0-9-]+$/.test(projectId) &&
    !projectId.includes("your_sanity") &&
    !projectId.includes("replace")
  );
}
