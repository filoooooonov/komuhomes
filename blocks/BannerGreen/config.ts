import type { Block } from "payload";

export const BannerGreen: Block = {
  slug: "bannerGreenBlock",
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
