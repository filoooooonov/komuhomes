"use client";

import React from "react";
import HlsVideo from "hls-video-element/react";
import { resolveVideoSource } from "@/utilities/resolveVideoSource";

type Props = {
  videoUrl?: string | null;
  /** Tailwind classes for the media element itself. */
  className?: string;
  controls?: boolean;
  objectFit?: "cover" | "contain";
  /** Which second of the video to freeze for the poster. */
  posterTime?: number | null;
};

/**
 * Renders a Mux (or plain) video URL. hls-video-element handles HLS, which the
 * native element cannot play outside Safari; anything else falls back to video.
 */
export const VideoPlayer: React.FC<Props> = ({
  videoUrl,
  className = "size-full",
  controls = true,
  objectFit = "cover",
  posterTime,
}) => {
  const source = resolveVideoSource(videoUrl, posterTime);
  if (!source) return null;

  const playerProps = {
    src: source.src,
    poster: source.poster,
    controls,
    playsInline: true,
    // A poster is only painted while no frame has been decoded yet, and
    // preload="metadata" makes hls.js buffer the first second right away, so
    // frame 0 covers the thumbnail. Defer loading until play when we have a
    // poster; without one, metadata still gives us a frame instead of a void.
    preload: source.poster ? ("none" as const) : ("metadata" as const),
    className,
  };

  // hls-video renders its <video> in shadow DOM, so object-fit has to reach it
  // through the custom property the element exposes rather than a utility class.
  return source.isHls ? (
    <HlsVideo
      {...playerProps}
      style={{ "--media-object-fit": objectFit } as React.CSSProperties}
    />
  ) : (
    <video {...playerProps} style={{ objectFit }} />
  );
};
