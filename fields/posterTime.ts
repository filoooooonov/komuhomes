import type { Field } from "payload";

/**
 * Mux builds the preview image by pulling a frame out of the video itself, so
 * the only thing to choose is which second. Left empty, Mux uses the asset's
 * own thumbnail_time (set via scripts/set-mux-thumbnail.sh), falling back to
 * the middle of the video. Setting it here overrides that for this block only.
 */
export const posterTime: Field = {
  name: "posterTime",
  type: "number",
  label: "Preview image time (seconds)",
  min: 0,
  admin: {
    description:
      "Which second of the video to freeze for the preview image shown before play. Leave empty to use the video's default. Preview a frame first at https://image.mux.com/<playback-id>/thumbnail.webp?time=4 — only applies to Mux videos.",
    step: 0.5,
  },
};
