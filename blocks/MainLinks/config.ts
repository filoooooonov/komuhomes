import type { Block } from "payload";

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from "@payloadcms/richtext-lexical";

import { linkGroup } from "../../fields/linkGroup";

export const MainLinksBlock: Block = {
  slug: "mainLinks",
  interfaceName: "MainLinksBlock",
  fields: [
    {
      name: "description",
      type: "text",
      required: true,
      label: "Description",
    },
    {
      name: "clients",
      type: "array",
      required: false,
      label: "Clients",
      fields: [
        {
          name: "name",
          type: "text",
          required: true,
          label: "Name",
        },
      ],
    },
  ],
  labels: {
    plural: "Main Links Blocks",
    singular: "Main Links Block",
  },
};
