import type { Block } from "payload";

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from "@payloadcms/richtext-lexical";

import { linkGroup } from "@/fields/linkGroup";

export const MainHero: Block = {
  slug: "mainHero",
  interfaceName: "MainHeroBlock",
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
      label: "Main Heading",
    },
    {
      name: "mainText",
      type: "text",
      required: true,
      label: "Second Heading",
    },
    {
      name: "mainCTAText",
      type: "text",
      required: true,
      label: "Main CTA Button Text",
    },
    {
      name: "image",
      type: "upload",
      relationTo: "media",
      required: false,
      label: "Background Image",
    },
    {
      name: "mainCTALink",
      type: "text",
      required: true,
      label: "Main CTA Button Link",
    },
  ],
  labels: {
    singular: "Main Hero",
    plural: "Main Heroes",
  },
};
