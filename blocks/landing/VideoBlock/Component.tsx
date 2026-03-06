"use client";

import type { VideoBlock as VideoBlockProps } from "@/payload-types";
import React, { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { LiaCubeSolid } from "react-icons/lia";
import Video from "next-video";
import video from "@/videos/vitalsigns_vid.mp4";
import { useState } from "react";
import { PlayCircleIcon } from "lucide-react";
import img from "@/public/new_logo.png";
import Image from "next/image";
// import thumbnail from "@/public/thumbnail.png";

export const VideoBlock: React.FC<VideoBlockProps> = ({ videoUrl }) => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(
    scrollYProgress,
    [0, 0.2, 0.6, 1],
    [0.85, 1, 1, 0.85]
  );
  const borderRadius = useTransform(
    scrollYProgress,
    [0.1, 0.2, 0.6, 0.7],
    [48, 0, 0, 48]
  );

  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section ref={containerRef} id="video" className="relative z-50 h-[200vh] px-4 md:px-0">
      <div className="hidden md:block absolute top-0 left-0 h-100 w-full bg-background_dark"></div>
      <motion.div
        style={{
          scale,
          borderRadius,
        }}
        className="sticky top-0 w-full h-screen overflow-hidden bg-neutral-200 rounded-3xl md:rounded-none"
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="absolute left-4 md:left-12 top-6 md:top-10 text-base md:text-xl text-neutral-200 z-20 flex items-center gap-2">
            <LiaCubeSolid className="size-8" />
            Product Showcase{" "}
          </p>
          {/* <Video src={video} poster={thumbnail.src}>
            <PlayCircleIcon
              onClick={() => setIsPlaying(true)}
              className="size-8 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer"
            />
          </Video> */}
        </div>
      </motion.div>
    </section>
  );
};
