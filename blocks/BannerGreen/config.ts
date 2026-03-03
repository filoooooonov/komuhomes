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
  ],
  labels: {
    plural: "Banner Greens",
    singular: "Banner Green",
  },
};
