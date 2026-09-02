import type { Metadata } from "next";
import { notFound } from "next/navigation";

import configPromise from "@payload-config";
import {
  getPayload,
  type RequiredDataFromCollectionSlug,
} from "payload";
import { draftMode } from "next/headers";
import React, { cache } from "react";
import Link from "next/link";

import { Media } from "@/components/Media";
import RichText from "@/components/RichText";
import { formatDateTime } from "@/utilities/formatDateTime";
import { mergeOpenGraph } from "@/utilities/mergeOpenGraph";
import { getOGImageURL } from "@/utilities/getOGImageURL";

type Post = RequiredDataFromCollectionSlug<"posts">;

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise });

  const posts = await payload.find({
    collection: "posts",
    draft: false,
    limit: 1000,
    overrideAccess: false,
    pagination: false,
    select: {
      slug: true,
    },
  });

  return posts.docs?.map(({ slug }) => ({ slug })) || [];
}

type Args = {
  params: Promise<{
    slug?: string;
  }>;
};

const queryPostBySlug = cache(async ({ slug }: { slug: string }) => {
  const { isEnabled: draft } = await draftMode();
  const payload = await getPayload({ config: configPromise });

  const result = await payload.find({
    collection: "posts",
    depth: 1,
    draft,
    limit: 1,
    pagination: false,
    overrideAccess: draft,
    where: {
      slug: {
        equals: slug,
      },
    },
  });

  return (result.docs?.[0] as Post | undefined) || null;
});

export default async function BlogPostPage({
  params: paramsPromise,
}: Args) {
  const { slug } = await paramsPromise;

  if (!slug) notFound();

  const post = await queryPostBySlug({ slug });

  if (!post) notFound();

  const displayDate =
    (post.displayDate as string | null) ??
    (post.publishedAt as string | null) ??
    (post.createdAt as string | null) ??
    "";

  return (
    <main className="px-4 lg:px-20 pt-32 pb-[var(--footer-height-mobile)] md:pb-[var(--footer-height-desktop)]">
      <article className="max-w-3xl mx-auto pb-16">
        <div className="mb-6">
          <Link
            href="/blog"
            className="inline-flex items-center text-sm font-medium text-black/40 hover:text-black/30 transition-colors"
          >
            ← Back to blog
          </Link>
        </div>

        <header className="space-y-3 mb-8">
          {/* <p className="text-xs font-medium uppercase tracking-[0.2em] text-emerald-300/70">
            Blog
          </p> */}
          <h1 className="text-2xl! md:text-4xl! font-medium text-white">
            {post.title}
          </h1>
          {displayDate && (
            <p className="text-xs md:text-sm text-neutral-400">
              {formatDateTime(displayDate)}
            </p>
          )}
        </header>

        {post.heroImage && typeof post.heroImage === "object" && (
          <div className="mb-10">
            <Media
              resource={post.heroImage}
              imgClassName="w-full h-auto rounded-3xl bg-neutral-100 border-4 border-white shadow-2xl shadow-neutral-200"
            />
          </div>
        )}

        {post.content && (
          <RichText
            data={post.content as any}
            enableGutter={false}
            enableProse={false}
            className="blog-post-content prose md:prose-lg max-w-none [&_h2]:text-2xl md:[&_h2]:text-3xl [&_h3]:text-xl md:[&_h3]:text-2xl [&_h4]:text-lg md:[&_h4]:text-xl [&_h2]:font-medium [&_h3]:font-medium [&_h4]:font-medium [&_h2]:py-2 [&_h3]:py-2 [&_h4]:py-2"
          />
        )}
      </article>
    </main>
  );
}

export async function generateMetadata({
  params: paramsPromise,
}: Args): Promise<Metadata> {
  const { slug } = await paramsPromise;

  if (!slug) {
    return {
      title: "Blog · KomuHomes",
    };
  }

  const post = await queryPostBySlug({ slug });

  if (!post) {
    return {
      title: "Post not found · KomuHomes",
    };
  }

  const title = post.title
    ? `${post.title} · KomuHomes`
    : "Blog · KomuHomes";

  const heroImageURL = getOGImageURL(post.heroImage);

  return {
    title,
    description: post.excerpt || undefined,
    openGraph: mergeOpenGraph({
      type: "article",
      title,
      description: post.excerpt || undefined,
      url: `/blog/${slug}`,
      images: heroImageURL ? [{ url: heroImageURL }] : undefined,
    }),
  };
}

