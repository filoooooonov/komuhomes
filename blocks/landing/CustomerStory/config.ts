import type { Block } from "payload";

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from "@payloadcms/richtext-lexical";

import { linkGroup } from "../../../fields/linkGroup";

export const CustomerStory: Block = {
  slug: "customerStory",
  interfaceName: "CustomerStoryBlock",
  fields: [
    {
      name: "text",
      type: "text",
      required: true,
      label: "Text",
    },
  ],
  labels: {
    plural: "Customer Stories",
    singular: "Customer Story",
  },
};
