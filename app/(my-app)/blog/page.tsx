import Link from "next/link";
import type { Metadata } from "next";

import configPromise from "@payload-config";
import { getPayload, type RequiredDataFromCollectionSlug } from "payload";
import { draftMode } from "next/headers";

import { formatDateTime } from "@/utilities/formatDateTime";
import { Media } from "@/components/Media";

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
    sort: "-publishedAt",
  });

  return (result.docs || []) as Post[];
}

export const metadata: Metadata = {
  title: "Blog · KomuHomes",
  description: "Latest insights and updates from KomuHomes.",
};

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
                    {formatDateTime(
                      (latestPost.publishedAt as string) ||
                      (latestPost.createdAt as string)
                    )}
                  </p>
                </div>
                <div className="flex flex-col gap-3 md:items-start md:justify-between">
                  <div>
                    <h1 className="text-2xl md:text-3xl font-medium text-white! mb-8">
                      {latestPost.title}
                    </h1>

                    {latestPost.excerpt && (
                      <p className="text-sm md:text-base text-white/60!">
                        {latestPost.excerpt}
                      </p>
                    )}
                  </div>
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

      {/* All posts */}
      <section className="max-w-4xl mx-auto pb-8">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-emerald-300/70 mb-4">
          All posts
        </p>

        <div className="divide-y divide-white/10 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md">
          {[latestPost, ...restPosts].map((post) => (
            <article
              key={post.id}
              className="group flex flex-col gap-3 px-6 py-5 md:px-8 md:py-6 hover:bg-white/8 transition-colors md:flex-row md:items-center"
            >
              <div className="flex-1 flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between">
                <div>
                  <Link href={`/blog/${post.slug || ""}`}>
                    <h2 className="text-base md:text-lg font-medium text-white group-hover:underline underline-offset-4 decoration-emerald-300/70">
                      {post.title}
                    </h2>
                  </Link>
                  {post.excerpt && (
                    <p className="mt-1 text-sm text-neutral-300">
                      {post.excerpt}
                    </p>
                  )}
                </div>
                <p className="text-xs md:text-sm text-neutral-400 whitespace-nowrap">
                  {formatDateTime(
                    (post.publishedAt as string) ||
                    (post.createdAt as string)
                  )}
                </p>
              </div>

              {post.heroImage && typeof post.heroImage === "object" && (
                <div className="w-full md:w-32 h-40 md:h-24 flex-shrink-0 overflow-hidden rounded-xl border border-white/10">
                  <Media
                    resource={post.heroImage}
                    imgClassName="w-full h-full object-cover"
                  />
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </main >
  );
}

