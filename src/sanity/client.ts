import { createClient, type SanityClient } from "next-sanity";
import { apiVersion, dataset, isSanityConfigured, projectId } from "./env";

let _publicClient: SanityClient | null = null;
let _previewClient: SanityClient | null = null;
let _writeClient: SanityClient | null = null;

export function getSanityClient(): SanityClient | null {
  if (!isSanityConfigured()) return null;
  if (!_publicClient) {
    _publicClient = createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: process.env.NODE_ENV === "production",
      perspective: "published",
    });
  }
  return _publicClient;
}

/**
 * Server-only client for Draft Mode / editorial previews.
 * Uses SANITY_API_READ_TOKEN and bypasses CDN to read draft documents.
 */
export function getPreviewSanityClient(): SanityClient | null {
  if (!isSanityConfigured()) return null;
  const token = process.env.SANITY_API_READ_TOKEN;
  if (!token) return null;

  if (!_previewClient) {
    _previewClient = createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: false,
      token,
      perspective: "previewDrafts",
    });
  }
  return _previewClient;
}

/**
 * Server-only write client for authenticated backend mutations (newsletter / seeding).
 * Never import into client components.
 */
export function getWriteSanityClient(): SanityClient | null {
  if (!isSanityConfigured()) return null;
  const token = process.env.SANITY_API_WRITE_TOKEN;
  if (!token) return null;

  if (!_writeClient) {
    _writeClient = createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: false,
      token,
    });
  }
  return _writeClient;
}
