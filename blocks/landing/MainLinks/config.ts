import type { Block } from "payload";

import { link } from "../../../fields/link";

export const MainLinksBlock: Block = {
  slug: "mainLinks",
  interfaceName: "MainLinksBlock",
  fields: [
    {
      name: "links",
      type: "array",
      required: true,
      label: "Links",
      fields: [
        {
          name: "image",
          type: "upload",
          relationTo: "media",
          required: false,
          label: "Image",
        },
        {
          name: "title",
          type: "text",
          required: true,
          label: "Title",
        },
        {
          name: "subtitle",
          type: "text",
          required: false,
          label: "Subtitle",
        },
        link({ disableLabel: true }),
      ],
    },
  ],
  labels: {
    plural: "Main Links Blocks",
    singular: "Main Links Block",
  },
};
