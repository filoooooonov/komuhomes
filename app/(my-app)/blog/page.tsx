import Link from "next/link";
import type { Metadata } from "next";

import configPromise from "@payload-config";
import { getPayload, type RequiredDataFromCollectionSlug } from "payload";
import { draftMode } from "next/headers";

import { formatDateTime } from "@/utilities/formatDateTime";
import { mergeOpenGraph } from "@/utilities/mergeOpenGraph";
import { Media } from "@/components/Media";
import ButtonMain from "@/components/ui/ButtonMain";

type Post = RequiredDataFromCollectionSlug<"posts">;

async function getPosts(): Promise<Post[]> {
  const { isEnabled: draft } = await draftMode();
  const payload = await getPayload({ config: configPromise });

  const result = await payload.find({
    collection: "posts",
    depth: 1,
    draft,
    limit: 100,
    pagination: false,
    overrideAccess: draft,
  });

  const docs = (result.docs || []) as Post[];

  const getSortDate = (p: Post): string =>
    (p.displayDate as string) ||
    (p.publishedAt as string) ||
    (p.createdAt as string) ||
    "";

  return docs.sort((a, b) => {
    const dateA = getSortDate(a);
    const dateB = getSortDate(b);
    return new Date(dateB).getTime() - new Date(dateA).getTime();
  });
}

export const metadata: Metadata = {
  title: "Blog · KomuHomes",
  description: "Latest insights and updates from KomuHomes.",
  openGraph: mergeOpenGraph({
    title: "Blog · KomuHomes",
    description: "Latest insights and updates from KomuHomes.",
    url: "/blog",
  }),
};

export const revalidate = 60; // Re-generate blog page at most once per 60 seconds

export default async function BlogPage() {
  const posts = await getPosts();

  if (!posts.length) {
    return (
      <main className="px-4 lg:px-20 pt-32 pb-[var(--footer-height-mobile)] md:pb-[var(--footer-height-desktop)]">
        <section className="max-w-3xl mx-auto py-16">
          <h1 className="text-3xl md:text-4xl font-medium text-white mb-4">
            Blog
          </h1>
          <p className="text-neutral-400">
            There are no published posts yet. Check back soon.
          </p>
        </section>
      </main>
    );
  }

  const [latestPost, ...restPosts] = posts;
  const getDisplayDate = (post: Post): string => {
    const date =
      (post.displayDate as string) ||
      (post.publishedAt as string) ||
      (post.createdAt as string);
    return date ? formatDateTime(date) : "";
  };

  return (
    <main className="pb-[var(--footer-height-mobile)] md:pb-[var(--footer-height-desktop)] space-y-16">
      {/* Latest post */}
      <section className="bg-[#0a3523] pt-40 pb-32 px-4 lg:px-20">
        <div className="max-w-4xl mx-auto">


          <article className="group">
            <Link
              href={`/blog/${latestPost.slug || ""}`}
              className="grid gap-6 md:grid-cols-2 cursor-pointer items-stretch"
            >
              <div>
                <div className="flex flex-row gap-4 items-center mb-4">
                  <p className="text-xs font-medium uppercase text-white/40!">
                    Latest post
                  </p>
                  <p className="text-white/60!">·</p>
                  <p className="text-xs md:text-sm uppercase text-white/40!">
                    {getDisplayDate(latestPost)}
                  </p>
                </div>
                <div className="flex flex-col gap-3 md:items-start md:justify-between">
                  <div>
                    <h1 className="text-lg! md:text-2xl! font-medium text-white! mb-6">
                      {latestPost.title}
                    </h1>

                    {latestPost.excerpt && (
                      <p className="text-sm md:text-sm text-white/60! mb-6">
                        {latestPost.excerpt}
                      </p>
                    )}

                  </div>
                  <ButtonMain text="Read more" link={`/blog/${latestPost.slug || ""}`} />
                </div>

              </div>

              {latestPost.heroImage &&
                typeof latestPost.heroImage === "object" && (
                  <div className="overflow-hidden rounded-2xl h-56 md:h-auto">
                    <Media
                      resource={latestPost.heroImage}
                      imgClassName="w-full h-full object-cover"
                    />
                  </div>
                )}
            </Link>
          </article>

        </div>
      </section>

      {/* All posts grid */}
      <section className="bg-background px-4 lg:px-20 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-baseline justify-between mb-8">
            <h2 className="text-2xl lg:text-3xl font-medium text-neutral-900">
              All posts
            </h2>
            <p className="text-xs md:text-sm text-neutral-500">
              {posts.length} {posts.length === 1 ? "article" : "articles"}
            </p>
          </div>

          <div className="grid gap-x-8 gap-y-12 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => {
              const hasHero =
                post.heroImage && typeof post.heroImage === "object";

              return (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug || ""}`}
                  className="group flex flex-col h-full cursor-pointer"
                >
                  {hasHero && (
                    <div className="mb-4">
                      <Media
                        resource={post.heroImage as any}
                        pictureClassName="w-full h-full"
                        imgClassName="w-full h-full object-cover"
                        className="w-full h-60 rounded-2xl overflow-hidden bg-neutral-100 border-4 border-white shadow-2xl shadow-neutral-200"
                      />
                    </div>
                  )}

                  <h3 className="text-base lg:text-lg font-medium text-neutral-900 decoration-neutral-400">
                    {post.title}
                  </h3>

                  <p className="text-xs md:text-sm text-neutral-500 mt-2 mb-3">
                    {getDisplayDate(post)}
                  </p>

                  {post.excerpt && (
                    <p className="text-sm text-neutral-600">
                      {post.excerpt}
                    </p>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main >
  );
}

