import React from "react";

import type { BannerGreenBlock as BannerGreenBlockProps } from "@/payload-types";
import { VideoPlayer } from "@/components/VideoPlayer";
import { resolveVideoSource } from "@/utilities/resolveVideoSource";

export const BannerGreenBlock: React.FC<BannerGreenBlockProps> = ({
  description,
  title,
  videoUrl,
  posterTime,
}) => {
  // Without a video the block keeps its original description-left/title-right
  // layout, so existing content is unaffected.
  if (!resolveVideoSource(videoUrl)) {
    return (
      <section className="bg-[#0a3523] flex flex-col md:flex-row gap-10 md:gap-20 w-full space-y-4 md:space-y-0 h-auto py-12 md:py-20 px-4 lg:px-20">
        <p className="w-full md:w-[30%] text-sm md:text-base text-[#849684]! mb-2 md:mb-0">
          {description}
        </p>
        <h2 className="w-full md:w-[50%] text-2xl md:text-4xl text-white">
          {title}
        </h2>
      </section>
    );
  }

  return (
    <section className="bg-[#0a3523] w-full py-12 md:py-20 px-4 lg:px-20">
      <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-16">
        <div className="w-full md:w-[40%] space-y-4 md:space-y-6">
          <h2 className="text-3xl md:text-4xl leading-tight text-white">{title}</h2>
          <p className="text-sm md:text-base text-[#849684]!">{description}</p>
        </div>

        <div className="w-full md:w-[60%]">
          <div className="relative aspect-video w-full overflow-hidden rounded-xl md:rounded-2xl bg-black">
            <VideoPlayer videoUrl={videoUrl} posterTime={posterTime} />
          </div>
        </div>
      </div>
    </section>
  );
};
