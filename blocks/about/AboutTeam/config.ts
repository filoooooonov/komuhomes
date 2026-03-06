import type { Block } from "payload";

export const AboutTeam: Block = {
  // Keep slug stable so existing content with blockType "bannergreen" works
  slug: "aboutTeam",
  interfaceName: "AboutTeamBlock",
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
      label: "Description",
    },
    {
      name: "teamMembers",
      type: "array",
      required: false,
      label: "Team members",
      fields: [
        {
          name: "image",
          type: "upload",
          relationTo: "media",
          required: true,
          label: "Image",
        },
        {
          name: "name",
          type: "text",
          required: true,
          label: "Name",
        },
        {
          name: "role",
          type: "text",
          required: true,
          label: "Role",
        },
        {
          name: "email",
          type: "text",
          required: false,
          label: "Email",
        },
        {
          name: "linkedin",
          type: "text",
          required: false,
          label: "LinkedIn URL",
        },
      ],
    },
  ],
  labels: {
    plural: "About us page: Teams",
    singular: "About us page: Team",
  },
};
