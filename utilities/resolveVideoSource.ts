const MUX_PLAYBACK_ID = /^[A-Za-z0-9]{20,}$/;
const MUX_STREAM_URL = /^https?:\/\/stream\.mux\.com\/([^./?]+)/i;

export type VideoSource = {
  src: string;
  poster?: string;
  isHls: boolean;
};

const muxPoster = (playbackId: string, posterTime?: number | null): string => {
  const url = `https://image.mux.com/${playbackId}/thumbnail.webp?width=1600`;
  // Omitted, Mux falls back to the asset's own thumbnail_time (see
  // scripts/set-mux-thumbnail.sh) and then to the middle of the video.
  return typeof posterTime === "number" && posterTime >= 0
    ? `${url}&time=${posterTime}`
    : url;
};

/**
 * Video blocks store a single text field, so accept anything an editor is
 * likely to paste: a bare Mux playback ID, a Mux stream URL, or a plain video
 * URL. Mux sources get a poster derived from the playback ID for free — Mux
 * defaults that frame to the middle of the video, so it is representative.
 *
 * posterTime overrides which second that frame comes from, for blocks that
 * want a different preview image than the asset's default.
 */
export const resolveVideoSource = (
  videoUrl?: string | null,
  posterTime?: number | null
): VideoSource | null => {
  const value = videoUrl?.trim();
  if (!value) return null;

  if (MUX_PLAYBACK_ID.test(value)) {
    return {
      src: `https://stream.mux.com/${value}.m3u8`,
      poster: muxPoster(value, posterTime),
      isHls: true,
    };
  }

  const playbackId = value.match(MUX_STREAM_URL)?.[1];
  if (playbackId) {
    return {
      src: value,
      poster: muxPoster(playbackId, posterTime),
      isHls: true,
    };
  }

  return { src: value, isHls: /\.m3u8(\?|$)/i.test(value) };
};
