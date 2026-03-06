// storage-adapter-import-placeholder
import { mongooseAdapter } from "@payloadcms/db-mongodb";

import sharp from "sharp"; // sharp-import
import path from "path";
import {
  buildConfig,
  PayloadRequest,
  type PayloadEmailAdapter as EmailAdapter,
  type SendEmailOptions,
} from "payload";
import { fileURLToPath } from "url";
import nodemailer from "nodemailer";
import { Pages } from "./collections/Pages";
import { Users } from "./collections/Users";
import { Categories } from "./collections/Categories";
import { Posts } from "./collections/Posts";
import { plugins } from "./plugins";
import { defaultLexical } from "@/fields/defaultLexical";
import { getServerSideURL } from "./utilities/getURL";
import { s3Storage } from "@payloadcms/storage-s3";
import { Media } from "./collections/Media";
import {
  lexicalEditor,
  HeadingFeature,
  BoldFeature,
  ItalicFeature,
  UnderlineFeature,
  LinkFeature,
  ParagraphFeature,
  FixedToolbarFeature,
  InlineToolbarFeature,
} from "@payloadcms/richtext-lexical";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

const emailTransport =
  process.env.RESEND_API_KEY &&
  nodemailer.createTransport({
    host: "smtp.resend.com",
    port: 465,
    secure: true,
    auth: {
      user: "resend",
      pass: process.env.RESEND_API_KEY,
    },
  });

const resendEmailAdapter: EmailAdapter | undefined = emailTransport
  ? ({}) => {
      const defaultFromAddress = "contact@komuhomes.com";

      return {
        name: "resend-nodemailer",
        defaultFromAddress,
        defaultFromName: "Komu Homes",
        sendEmail: async ({ from: _ignored, ...rest }: SendEmailOptions) => {
          // Always use our verified domain to avoid Resend domain errors
          const fromAddress = defaultFromAddress;
          await emailTransport.sendMail({
            from: fromAddress,
            ...rest,
          });
        },
      };
    }
  : undefined;

export default buildConfig({
  // serverURL: process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:3000",
  admin: {
    importMap: {
      baseDir: path.resolve(dirname),
    },
    user: Users.slug,
    css: path.resolve(dirname, "admin.css"),
    livePreview: {
      breakpoints: [
        {
          label: "Mobile",
          name: "mobile",
          width: 375,
          height: 667,
        },
        {
          label: "Tablet",
          name: "tablet",
          width: 768,
          height: 1024,
        },
        {
          label: "Desktop",
          name: "desktop",
          width: 1440,
          height: 900,
        },
      ],
    },
  },
  // This config helps us configure global or default features that the other editors can inherit
  editor: lexicalEditor({
    features: ({ defaultFeatures }) => [
      ...defaultFeatures,
      HeadingFeature({
        enabledHeadingSizes: ["h1", "h2", "h3", "h4", "h5", "h6"],
      }),
      BoldFeature(),
      ItalicFeature(),
      UnderlineFeature(),
      LinkFeature(),
      ParagraphFeature(),
      FixedToolbarFeature(),
      InlineToolbarFeature(),
    ],
  }),
  db: mongooseAdapter({
    url: process.env.DATABASE_URI || "",
  }),
  collections: [Pages, Posts, Media, Categories, Users],
  cors: [getServerSideURL()].filter(Boolean),
  email: resendEmailAdapter,

  plugins: [
    ...plugins,
    s3Storage({
      collections: {
        media: {
          // Change from just `true` to an object with configuration
          prefix: "", // Empty prefix to store files at root of bucket
          generateFileURL: ({ filename }) =>
            `https://${process.env.S3_BUCKET}.s3.${process.env.S3_REGION}.amazonaws.com/${filename}`,
        },
      },
      bucket: process.env.S3_BUCKET || "",
      config: {
        credentials: {
          accessKeyId: process.env.S3_ACCESS_KEY_ID || "",
          secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || "",
        },
        region: process.env.S3_REGION,
        // ... Other S3 configuration
      },
    }),
  ],
  secret: process.env.PAYLOAD_SECRET,
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  jobs: {
    access: {
      run: ({ req }: { req: PayloadRequest }): boolean => {
        // Allow logged in users to execute this endpoint (default)
        if (req.user) return true;

        // If there is no logged in user, then check
        // for the Vercel Cron secret to be present as an
        // Authorization header:
        const authHeader = req.headers.get("authorization");
        return authHeader === `Bearer ${process.env.CRON_SECRET}`;
      },
    },
    tasks: [],
  },
});
