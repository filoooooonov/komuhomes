import type { Block } from "payload";

export const PostVideo: Block = {
  slug: "postVideo",
  interfaceName: "PostVideoBlock",
  fields: [
    {
      name: "videoUrl",
      type: "text",
      required: true,
      label: "Video URL",
      admin: {
        description:
          "Mux stream URL (https://stream.mux.com/<id>.m3u8), a bare Mux playback ID, or a direct video URL.",
      },
    },
    {
      name: "caption",
      type: "text",
      label: "Caption (optional)",
    },
  ],
  labels: {
    singular: "Video",
    plural: "Videos",
  },
};
