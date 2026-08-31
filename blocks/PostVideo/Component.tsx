import type { PostVideoBlock as PostVideoBlockProps } from "@/payload-types";
import React from "react";
import { VideoPlayer } from "@/components/VideoPlayer";
import { resolveVideoSource } from "@/utilities/resolveVideoSource";

export const PostVideoBlock: React.FC<PostVideoBlockProps> = ({
  videoUrl,
  posterTime,
}) => {
  if (!resolveVideoSource(videoUrl)) return null;

  return (
    <figure className="not-prose my-8">
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black">
        <VideoPlayer videoUrl={videoUrl} objectFit="contain" posterTime={posterTime} />
      </div>
      {/* Captions are hidden for now; the field stays so the text survives. */}
    </figure>
  );
};
