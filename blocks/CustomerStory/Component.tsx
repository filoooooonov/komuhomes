import React from "react";

import type { CustomerStoryBlock as CustomerStoryBlockProps } from "@/payload-types";
import { BiSolidQuoteAltRight } from "react-icons/bi";
import Video from "next-video";
import type { Asset } from "next-video";
import videoJson from "@/videos/Komu Homes X Premico ENG sub.mp4.json";

const customerStoryVideo = videoJson as unknown as Asset;

export const CustomerStoryBlock: React.FC<CustomerStoryBlockProps> = ({
  text,
}) => {
  return (
    <section className="px-4 md:px-20 py-20 grid grid-cols-1 gap-10 md:gap-16 md:grid-cols-2">
      <div>
        <BiSolidQuoteAltRight className="size-10 opacity-80" />
        <div className="pt-10 md:pt-20">

          <p className="text-black! text-2xl md:text-4xl md:pr-40">{text}</p>
        </div>
      </div>
      <div className="rounded-2xl bg-neutral-200 w-full h-auto overflow-hidden">
        <Video src={customerStoryVideo} poster={customerStoryVideo.poster} className="">
          {/* <PlayCircleIcon
              onClick={() => setIsPlaying(true)}
              className="size-8 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer"
            /> */}
        </Video>
      </div>

    </section>
  );
};
