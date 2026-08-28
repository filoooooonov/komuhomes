import type { PostVideoBlock as PostVideoBlockProps } from "@/payload-types";
import React from "react";
import { VideoPlayer } from "@/components/VideoPlayer";
import { resolveVideoSource } from "@/utilities/resolveVideoSource";

export const PostVideoBlock: React.FC<PostVideoBlockProps> = ({
  videoUrl,
  caption,
  posterTime,
}) => {
  if (!resolveVideoSource(videoUrl)) return null;

  return (
    <figure className="not-prose my-8">
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black">
        <VideoPlayer videoUrl={videoUrl} objectFit="contain" posterTime={posterTime} />
      </div>
      {caption && (
        <figcaption className="mt-2 text-sm text-neutral-500">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
