import createImageUrlBuilder from "@sanity/image-url";
import { dataset, isSanityConfigured, projectId } from "./env";

export interface SanityImageInput {
  asset?: {
    _ref?: string;
    _id?: string;
    url?: string;
  };
  alt?: string;
  hotspot?: { x: number; y: number; height: number; width: number };
  crop?: { top: number; bottom: number; left: number; right: number };
}

const builder = isSanityConfigured()
  ? createImageUrlBuilder({ projectId, dataset })
  : null;

export function urlForImage(
  source: SanityImageInput | string | null | undefined,
  options?: { width?: number; height?: number; quality?: number },
): string {
  if (!source) return "/images/demo/cover-fintech.png";
  if (typeof source === "string") return source;
  if (source.asset?.url && !builder) return source.asset.url;

  if (builder && (source.asset?._ref || source.asset?._id)) {
    let img = builder.image(source).auto("format").fit("max");
    if (options?.width) img = img.width(options.width);
    if (options?.height) img = img.height(options.height);
    if (options?.quality) img = img.quality(options.quality);
    return img.url();
  }

  return source.asset?.url || "/images/demo/cover-fintech.png";
}
