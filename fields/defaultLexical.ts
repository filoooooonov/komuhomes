import type { TextFieldSingleValidation } from "payload";
import { PostVideo } from "@/blocks/PostVideo/config";
import {
  BoldFeature,
  HeadingFeature,
  ItalicFeature,
  LinkFeature,
  ParagraphFeature,
  UnderlineFeature,
  FixedToolbarFeature,
  InlineToolbarFeature,
  UploadFeature,
  BlocksFeature,
  lexicalEditor,
  type LinkFields,
} from "@payloadcms/richtext-lexical";

export const defaultLexical = lexicalEditor({
  features: ({ defaultFeatures }) => [
    ...defaultFeatures,
    FixedToolbarFeature(),
    InlineToolbarFeature(),
    UploadFeature(),
    BlocksFeature({ blocks: [PostVideo] }),
    HeadingFeature({
      enabledHeadingSizes: ["h2", "h3", "h4", "h5", "h6"],
    }),
    LinkFeature({
      enabledCollections: ["pages", "posts"],
      fields: ({ defaultFields }) => {
        const defaultFieldsWithoutUrl = defaultFields.filter((field) => {
          if ("name" in field && field.name === "url") return false;
          return true;
        });

        return [
          ...defaultFieldsWithoutUrl,
          {
            name: "url",
            type: "text",
            admin: {
              condition: (_data, siblingData) =>
                siblingData?.linkType !== "internal",
            },
            label: ({ t }) => t("fields:enterURL"),
            required: true,
            validate: ((value, options) => {
              if (
                (options?.siblingData as LinkFields)?.linkType === "internal"
              ) {
                return true; // no validation needed, as no url should exist for internal links
              }
              return value ? true : "URL is required";
            }) as TextFieldSingleValidation,
          },
        ];
      },
    }),
  ],
});
