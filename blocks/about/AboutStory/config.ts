import type { Block } from "payload";

export const AboutStory: Block = {
  // Keep slug stable so existing content with blockType "bannergreen" works
  slug: "aboutStory",
  interfaceName: "AboutStoryBlock",
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
      label: "Title",
    },
    {
      name: "text",
      type: "textarea",
      required: true,
      label: "Text",
    },
  ],
  labels: {
    plural: "About us page: Stories",
    singular: "About us page: Story",
  },
};
