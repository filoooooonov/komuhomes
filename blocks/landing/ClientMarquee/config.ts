import type { Block } from "payload";

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from "@payloadcms/richtext-lexical";

import { linkGroup } from "../../../fields/linkGroup";

export const ClientMarquee: Block = {
  slug: "clientMarquee",
  interfaceName: "ClientMarqueeBlock",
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
          name: "image",
          type: "upload",
          relationTo: "media",
          required: true,
          label: "Client logo",
        },
      ],
    },
  ],
  labels: {
    plural: "Client Marquee",
    singular: "Client Marquee",
  },
};
