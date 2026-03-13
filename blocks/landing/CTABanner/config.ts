import type { Block } from "payload";

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from "@payloadcms/richtext-lexical";

import { linkGroup } from "../../../fields/linkGroup";

export const CTABannerBlock: Block = {
  slug: "ctaBanner",
  interfaceName: "CTABannerBlock",
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
      label: "Title",
    },
    {
      name: "ctaText",
      type: "text",
      required: true,
      label: "CTA Button Text",
    },
    {
      name: "email",
      type: "email",
      required: true,
      label: "Email address",
    },

    {
      name: "image",
      type: "upload",
      relationTo: "media",
      required: false,
      label: "Photo of the contact person",
    },
    {
      name: "personRole",
      type: "text",
      required: true,
      label: "Role of the contact person",
    },
  ],
  labels: {
    plural: "CTA Banner Blocks",
    singular: "CTA Banner Block",
  },
};
