"use client";

import React from "react";
import HlsVideo from "hls-video-element/react";
import { resolveVideoSource } from "@/utilities/resolveVideoSource";

type Props = {
  videoUrl?: string | null;
  /** Tailwind classes for the media element itself. */
  className?: string;
  controls?: boolean;
};

/**
 * Renders a Mux (or plain) video URL. hls-video-element handles HLS, which the
 * native element cannot play outside Safari; anything else falls back to video.
 */
export const VideoPlayer: React.FC<Props> = ({
  videoUrl,
  className = "size-full object-cover",
  controls = true,
}) => {
  const source = resolveVideoSource(videoUrl);
  if (!source) return null;

  const playerProps = {
    src: source.src,
    poster: source.poster,
    controls,
    playsInline: true,
    preload: "metadata" as const,
    className,
  };

  return source.isHls ? (
    <HlsVideo {...playerProps} />
  ) : (
    <video {...playerProps} />
  );
};
