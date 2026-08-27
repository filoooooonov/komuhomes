"use client";

import type { VideoBlock as VideoBlockProps } from "@/payload-types";
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import HlsVideo from "hls-video-element/react";

const MUX_PLAYBACK_ID = /^[A-Za-z0-9]{20,}$/;
const MUX_STREAM_URL = /^https?:\/\/stream\.mux\.com\/([^./?]+)/i;

/**
 * The block stores a single text field, so accept anything an editor is likely
 * to paste: a bare Mux playback ID, a Mux stream URL, or a plain video URL.
 * Mux sources get a poster derived from the playback ID for free.
 */
const resolveSource = (videoUrl?: string | null) => {
  const value = videoUrl?.trim();
  if (!value) return null;

  if (MUX_PLAYBACK_ID.test(value)) {
    return {
      src: `https://stream.mux.com/${value}.m3u8`,
      poster: `https://image.mux.com/${value}/thumbnail.webp`,
      isHls: true,
    };
  }

  const playbackId = value.match(MUX_STREAM_URL)?.[1];
  if (playbackId) {
    return {
      src: value,
      poster: `https://image.mux.com/${playbackId}/thumbnail.webp`,
      isHls: true,
    };
  }

  return {
    src: value,
    poster: undefined,
    isHls: /\.m3u8(\?|$)/i.test(value),
  };
};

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

  const source = resolveSource(videoUrl);
  const playerProps = {
    src: source?.src,
    poster: source?.poster,
    controls: true,
    playsInline: true,
    preload: "metadata" as const,
    className: "size-full object-cover",
  };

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
        <div className="absolute inset-0">
          {source &&
            (source.isHls ? (
              <HlsVideo {...playerProps} />
            ) : (
              <video {...playerProps} />
            ))}
        </div>
      </motion.div>
    </section>
  );
};
