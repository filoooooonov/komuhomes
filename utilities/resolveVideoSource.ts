const MUX_PLAYBACK_ID = /^[A-Za-z0-9]{20,}$/;
const MUX_STREAM_URL = /^https?:\/\/stream\.mux\.com\/([^./?]+)/i;

export type VideoSource = {
  src: string;
  poster?: string;
  isHls: boolean;
};

/**
 * Video blocks store a single text field, so accept anything an editor is
 * likely to paste: a bare Mux playback ID, a Mux stream URL, or a plain video
 * URL. Mux sources get a poster derived from the playback ID for free.
 */
export const resolveVideoSource = (
  videoUrl?: string | null
): VideoSource | null => {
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

  return { src: value, isHls: /\.m3u8(\?|$)/i.test(value) };
};
