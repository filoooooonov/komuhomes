"use client";

import type { PostVideoBlock as PostVideoBlockProps } from "@/payload-types";
import React from "react";
import HlsVideo from "hls-video-element/react";
import { resolveVideoSource } from "@/utilities/resolveVideoSource";

export const PostVideoBlock: React.FC<PostVideoBlockProps> = ({
  videoUrl,
  caption,
}) => {
  const source = resolveVideoSource(videoUrl);
  if (!source) return null;

  const playerProps = {
    src: source.src,
    poster: source.poster,
    controls: true,
    playsInline: true,
    preload: "metadata" as const,
    className: "size-full object-contain",
  };

  return (
    <figure className="not-prose my-8">
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black">
        {source.isHls ? (
          <HlsVideo {...playerProps} />
        ) : (
          <video {...playerProps} />
        )}
      </div>
      {caption && (
        <figcaption className="mt-2 text-sm text-neutral-500">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
