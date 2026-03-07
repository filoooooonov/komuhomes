import type { Block } from "payload";

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from "@payloadcms/richtext-lexical";

export const ServicesBlock: Block = {
  slug: "services",
  interfaceName: "ServicesBlock",
  fields: [
    {
      name: "services",
      type: "array",
      required: false,
      label: "Services",
      fields: [
        {
          name: "title",
          type: "text",
          required: true,
          label: "Title",
        },
        {
          name: "description",
          type: "richText",
          editor: lexicalEditor({
            features: ({ defaultFeatures }) => {
              return [
                ...defaultFeatures,
                HeadingFeature({
                  enabledHeadingSizes: ["h3", "h4"],
                }),
                FixedToolbarFeature(),
                InlineToolbarFeature(),
              ];
            },
          }),
          required: true,
          label: "Description",
        },
        {
          name: "image",
          type: "upload",
          relationTo: "media",
          required: false,
          label: "Image",
        },
      ],
    },
  ],
  labels: {
    plural: "Services Blocks",
    singular: "Services Block",
  },
};
