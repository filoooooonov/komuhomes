import type { Block } from "payload";

import { link } from "../../../fields/link";

export const CareersPositions: Block = {
  slug: "careersPositions",
  interfaceName: "CareersPositionsBlock",
  fields: [
    {
      name: "positions",
      type: "array",
      required: false,
      label: "Open positions",
      fields: [
        {
          name: "name",
          type: "text",
          required: true,
          label: "Position name",
        },
        {
          name: "link",
          type: "text",
          required: false,
          label: "Link to application form",
        },
      ],
    },
  ],
  labels: {
    plural: "Careers Positions",
    singular: "Careers Position",
  },
};
