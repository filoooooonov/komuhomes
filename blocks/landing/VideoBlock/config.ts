import type { Block } from "payload";

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from "@payloadcms/richtext-lexical";

import { linkGroup } from "@/fields/linkGroup";

export const VideoBlock: Block = {
  slug: "videoBlock",
  interfaceName: "videoBlock",
  fields: [
    {
      name: "videoUrl",
      type: "text",
      required: true,
      label: "Video URL",
    },
  ],
  labels: {
    singular: "Video Block",
    plural: "Video Blocks",
  },
};
