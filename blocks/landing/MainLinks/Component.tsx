import React from "react";

import type {
  CareersPositionsBlock,
  MainLinksBlock as MainLinksBlockProps,
  Page,
} from "@/payload-types";
import configPromise from "@payload-config";
import { draftMode } from "next/headers";
import { unstable_cache } from "next/cache";
import { getPayload } from "payload";

import { Media } from "@/components/Media";
import { ArrowRight } from "lucide-react";
import { CMSLink } from "@/components/Link";

function getLinkType(link: MainLinksBlockProps["links"][number]): "blog" | "careers" | null {
  const title = (link.title || "").toLowerCase();
  const url = (link.link?.url || "").toLowerCase();

  if (title.includes("blog") || url.includes("/blog")) return "blog";
  if (title.includes("career") || url.includes("/careers")) return "careers";

  if (link.link?.reference && typeof link.link.reference.value === "object") {
    const page = link.link.reference.value as Page;
    if (page.slug === "blog") return "blog";
    if (page.slug === "careers") return "careers";
  }

  return null;
}

function buildSubtitle(params: {
  link: MainLinksBlockProps["links"][number];
  postsCount: number;
  careersCount: number;
}): string {
  const { link, postsCount, careersCount } = params;
  const linkType = getLinkType(link);

  if (linkType === "blog") {
    const label = postsCount === 1 ? "article to read" : "articles to read";
    return `${postsCount} ${label}`;
  }

  if (linkType === "careers") {
    if (careersCount === 0) return "No open positions";
    const label = careersCount === 1 ? "open position" : "open positions";
    return `${careersCount} ${label}`;
  }

  return "";
}

function getCareerNames(careersPage: Page | null): string[] {
  if (!careersPage?.layout || !Array.isArray(careersPage.layout)) return [];

  for (const block of careersPage.layout) {
    if (block.blockType === "careersPositions") {
      const positionsBlock = block as CareersPositionsBlock;
      return (positionsBlock.positions || []).map((position) => position.name).filter(Boolean);
    }
  }

  return [];
}

const getMainLinksMetaCached = unstable_cache(
  async () => {
    const payload = await getPayload({ config: configPromise });

    const [postsResult, careersResult] = await Promise.all([
      payload.find({
        collection: "posts",
        depth: 0,
        limit: 0,
        pagination: false,
      }),
      payload.find({
        collection: "pages",
        depth: 0,
        limit: 1,
        pagination: false,
        where: {
          slug: {
            equals: "careers",
          },
        },
        select: {
          layout: true,
        },
      }),
    ]);

    const postsCount =
      typeof postsResult.totalDocs === "number"
        ? postsResult.totalDocs
        : Array.isArray(postsResult.docs)
          ? postsResult.docs.length
          : 0;

    const careersDocs = Array.isArray(careersResult)
      ? careersResult
      : Array.isArray(careersResult?.docs)
        ? careersResult.docs
        : [];

    const careersPage = (careersDocs[0] || null) as Page | null;
    const careerNames = getCareerNames(careersPage);

    return {
      postsCount,
      careerNames,
    };
  },
  ["main-links-meta"],
  { revalidate: 300 },
);

export async function MainLinksBlock({ links }: MainLinksBlockProps) {
  const { isEnabled: draft } = await draftMode();

  const payload = await getPayload({ config: configPromise });

  const { postsCount, careerNames } = draft
    ? await (async () => {
        const [postsResult, careersResult] = await Promise.all([
          payload.find({
            collection: "posts",
            draft,
            depth: 0,
            limit: 0,
            pagination: false,
            overrideAccess: true,
          }),
          payload.find({
            collection: "pages",
            draft,
            depth: 0,
            limit: 1,
            pagination: false,
            overrideAccess: true,
            where: {
              slug: {
                equals: "careers",
              },
            },
            select: {
              layout: true,
            },
          }),
        ]);

        const postsCount =
          typeof postsResult.totalDocs === "number"
            ? postsResult.totalDocs
            : Array.isArray(postsResult.docs)
              ? postsResult.docs.length
              : 0;

        const careersDocs = Array.isArray(careersResult)
          ? careersResult
          : Array.isArray(careersResult?.docs)
            ? careersResult.docs
            : [];

        const careersPage = (careersDocs[0] || null) as Page | null;
        const careerNames = getCareerNames(careersPage);

        return { postsCount, careerNames };
      })()
    : await getMainLinksMetaCached();

  const careersCount = careerNames.length;

  return (
    <section className="bg-white px-4 lg:px-20 py-40 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20">
      {links.map((link) => {
        const subtitle = buildSubtitle({ link, postsCount, careersCount });
        const shouldShowCareersList = getLinkType(link) === "careers" && careerNames.length > 0;
        const previewCareers = careerNames.slice(0, 3);

        return (
          link.link && (
            <CMSLink
              key={link.id}
              {...link.link}
              appearance="inline"
              className="group flex flex-col cursor-pointer"
            >
              <div className="relative bg-neutral-100 rounded-3xl border-4 border-white h-60 md:h-125 shadow-2xl shadow-neutral-200 w-full overflow-hidden">
                {link.image && (
                  <Media
                    resource={link.image}
                    fill
                    className="relative size-full"
                    pictureClassName="relative block size-full"
                    imgClassName="object-cover"
                    quality={82}
                  />
                )}
              </div>
              <div className="pt-6 flex gap-3 flex-row items-center justify-between">
                <p className="text-black! font-medium text-3xl!">{link.title}</p>
                <span className="relative bg-white shadow-lg shadow-neutral-100 rounded-full w-12 h-12 p-2 flex justify-center items-center overflow-hidden">
                  <ArrowRight className="w-5 h-5 absolute inset-0 m-auto transform transition-all duration-300 group-hover:translate-x-3 group-hover:opacity-0" />
                  <ArrowRight className="w-5 h-5 absolute inset-0 m-auto transform -translate-x-4 opacity-0 transition-all duration-300 group-hover:delay-150 group-hover:translate-x-0 group-hover:opacity-100" />
                </span>
              </div>

              {subtitle && (
                <p className="text-sm flex items-center gap-2">
                  <span className="bg-green block rounded-full w-2 h-2"></span>
                  {subtitle}
                </p>
              )}
              {shouldShowCareersList && (
                <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                  {previewCareers.join(" • ")}
                  {careerNames.length > previewCareers.length ? " • ..." : ""}
                </p>
              )}
            </CMSLink>
          )

        );
      })}
    </section>
  );
}

