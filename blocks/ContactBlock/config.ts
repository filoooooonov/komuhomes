import type { Block } from "payload";

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from "@payloadcms/richtext-lexical";

import { linkGroup } from "@/fields/linkGroup";

export const ContactBlock: Block = {
  slug: "contactBlock",
  interfaceName: "contactBlock",
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
      label: "Title",
    },
    {
      name: "mainText",
      type: "richText",
      required: true,
      label: "Main Text",
      editor: lexicalEditor({
        features: [
          HeadingFeature(),
          InlineToolbarFeature(),
          FixedToolbarFeature(),
        ],
      }),
    },
    {
      name: "address",
      type: "textarea",
      required: true,
      label: "Address",
    },
    {
      name: "contacts",
      type: "array",
      label: "Contacts",
      required: true,
      minRows: 1,
      fields: [
        {
          name: "name",
          type: "text",
          required: true,
          label: "Contact Name",
        },
        {
          name: "email",
          type: "email",
          required: true,
          label: "Email Address",
        },
        {
          name: "phoneNumber",
          type: "text",
          required: true,
          label: "Phone Number",
        },
      ],
    },
    {
      name: "form",
      type: "relationship",
      relationTo: "forms",
      required: true,
      label: "Contact Form",
    },
    {
      name: "formSettings",
      type: "group",
      label: "Form Settings",
      fields: [
        {
          name: "submitEndpoint",
          type: "text",
          required: true,
          defaultValue: "/api/contact",
          label: "Form Submission Endpoint",
        },
        {
          name: "successMessage",
          type: "text",
          required: true,
          defaultValue:
            "Thank you for your message. We'll get back to you soon!",
          label: "Success Message",
        },
        {
          name: "errorMessage",
          type: "text",
          required: true,
          defaultValue: "Something went wrong. Please try again later.",
          label: "Error Message",
        },
      ],
    },
  ],
  labels: {
    singular: "Contact Us Block",
    plural: "Contact Us Blocks",
  },
};
