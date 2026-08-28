import type { Block } from "payload";

export const BannerGreen: Block = {
  // Keep slug stable so existing content with blockType "bannergreen" works
  slug: "bannergreen",
  interfaceName: "BannerGreenBlock",
  fields: [
    {
      name: "description",
      type: "text",
      required: true,
      label: "Description",
    },
    {
      name: "title",
      type: "text",
      required: true,
      label: "Title",
    },
    {
      name: "videoUrl",
      type: "text",
      label: "Video URL (optional)",
      admin: {
        description:
          "Mux stream URL (https://stream.mux.com/<id>.m3u8), a bare Mux playback ID, or a direct video URL. Leave empty to show text only.",
      },
    },
  ],
  labels: {
    plural: "Banner Greens",
    singular: "Banner Green",
  },
};
