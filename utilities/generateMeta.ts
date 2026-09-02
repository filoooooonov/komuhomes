import type { Metadata } from "next";

import type { Page } from "../payload-types";

import { mergeOpenGraph } from "./mergeOpenGraph";
import { getOGImageURL } from "./getOGImageURL";

export const generateMeta = async (args: {
  doc: Partial<Page> | null;
}): Promise<Metadata> => {
  const { doc } = args;

  const ogImage = getOGImageURL(doc?.meta?.image);

  const title = doc?.meta?.title ? doc?.meta?.title + "" : "KomuHomes";

  return {
    description: doc?.meta?.description,
    openGraph: mergeOpenGraph({
      description: doc?.meta?.description || undefined,
      images: ogImage
        ? [
            {
              url: ogImage,
            },
          ]
        : undefined,
      title,
      url: doc?.slug && doc.slug !== "home" ? `/${doc.slug}` : "/",
    }),
    title,
  };
};
