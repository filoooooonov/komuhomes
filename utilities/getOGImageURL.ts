import type { Media } from "../payload-types";

import { getServerSideURL } from "./getURL";

/**
 * Absolute URL of a media doc's OG-sized image (or the original), suitable for
 * og:image. Returns undefined when there is no usable image, so callers can
 * fall back to the site-wide default. Media URLs are already absolute when the
 * files live in cloud storage, so only relative paths get the site prefix.
 */
export const getOGImageURL = (
  image?: Media | number | string | null,
): string | undefined => {
  if (!image || typeof image !== "object") return undefined;

  const url = image.sizes?.og?.url || image.url;

  if (!url) return undefined;

  return /^https?:\/\//.test(url) ? url : getServerSideURL() + url;
};
