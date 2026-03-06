import type { Block } from "payload";

export const CareersHero: Block = {
  // Keep slug stable so existing content with blockType "bannergreen" works
  slug: "careersHero",
  interfaceName: "CareersHeroBlock",
  fields: [
    {
      name: "text",
      type: "text",
      required: true,
      label: "Heading text",
    },
    {
      name: "image",
      type: "upload",
      relationTo: "media",
      required: true,
      label: "Image",
    },
  ],
  labels: {
    plural: "Careers Heroes",
    singular: "Careers Hero",
  },
};
