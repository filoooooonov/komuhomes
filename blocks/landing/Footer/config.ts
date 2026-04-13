import type { Block } from "payload";

export const FooterBlock: Block = {
  slug: "footer",
  interfaceName: "FooterBlock",
  fields: [
    {
      name: "address",
      type: "textarea",
      required: false,
      defaultValue: "Hämeentie 3,\n00530 Helsinki, Finland",
      label: "Address",
    },
    {
      name: "emailText",
      type: "text",
      required: false,
      defaultValue: "help@komuhomes.com",
      label: "Email (display text)",
    },
    {
      name: "phone",
      type: "text",
      required: false,
      defaultValue: "+358 44 744 2971",
      label: "Phone",
    },
    {
      name: "leftLinks",
      type: "array",
      required: true,
      label: "Left navigation links",
      defaultValue: [
        { label: "Home", href: "/" },
        { label: "About us", href: "/about-us" },
        { label: "Blog", href: "/blog" },
        { label: "Careers", href: "/careers" },
      ],
      fields: [
        { name: "label", type: "text", required: true, label: "Label" },
        { name: "href", type: "text", required: true, label: "Href" },
      ],
    },
    {
      name: "rightLinks",
      type: "array",
      required: true,
      label: "Right navigation links",
      defaultValue: [
        { label: "Privacy Policy", href: "/privacy" },
        {
          label: "Code of Conduct",
          href: "https://cdn.prod.website-files.com/64c75adfc70ad5f078d4f8b2/66b9f18c8027922595af3bf2_Komu_Code_of_Conduct.pdf",
        },
        {
          label: "LinkedIn",
          href: "https://www.linkedin.com/company/komuhomes",
        },
      ],
      fields: [
        { name: "label", type: "text", required: true, label: "Label" },
        { name: "href", type: "text", required: true, label: "Href" },
      ],
    },
    {
      name: "copyrightText",
      type: "text",
      required: true,
      defaultValue: "© 2026 Intu Enterprises Oy. All rights reserved.",
      label: "Copyright text",
    },
  ],
  labels: {
    plural: "Footer Blocks",
    singular: "Footer Block",
  },
};
