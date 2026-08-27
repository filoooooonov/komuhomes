import { MediaBlock } from "@/blocks/landing/MediaBlock/Component";
import {
  DefaultNodeTypes,
  SerializedBlockNode,
  SerializedLinkNode,
  type DefaultTypedEditorState,
} from "@payloadcms/richtext-lexical";
import {
  JSXConvertersFunction,
  LinkJSXConverter,
  RichText as ConvertRichText,
} from "@payloadcms/richtext-lexical/react";

import { CodeBlock, CodeBlockProps } from "@/blocks/Code/Component";

import type {
  CallToActionBlock as CTABlockProps,
  MainHeroBlock as MainHeroBlockProps,
  MediaBlock as MediaBlockProps,
  PrivacyPolicyBlock as PrivacyPolicyBlockProps,
  ContactBlock as ContactBlockProps,
  PostVideoBlock as PostVideoBlockProps,
} from "@/payload-types";
import { CallToActionBlock } from "@/blocks/landing/CallToAction/Component";
import { PostVideoBlock } from "@/blocks/PostVideo/Component";
import { cn } from "@/utilities/ui";

type NodeTypes =
  | DefaultNodeTypes
  | SerializedBlockNode<
    | CTABlockProps
    | MediaBlockProps
    | CodeBlockProps
    | MainHeroBlockProps
    | PrivacyPolicyBlockProps
    | ContactBlockProps
    | PostVideoBlockProps
  >;

const internalDocToHref = ({ linkNode }: { linkNode: SerializedLinkNode }) => {
  const { value, relationTo } = linkNode.fields.doc!;
  if (typeof value !== "object") {
    throw new Error("Expected value to be an object");
  }
  const slug = value.slug;
  return relationTo === "posts" ? `/blog/${slug}` : `/${slug}`;
};

const jsxConverters: JSXConvertersFunction<NodeTypes> = ({
  defaultConverters,
}) => ({
  ...defaultConverters,
  ...LinkJSXConverter({ internalDocToHref }),
  // Custom render for inline uploads so we can show media captions
  upload: (args) => {
    // Render the default upload (image)
    // @ts-expect-error - passthrough to default converter
    const image = defaultConverters.upload ? defaultConverters.upload(args) : null;

    const node: any = args.node;
    const media =
      node?.fields?.value ??
      node?.fields?.upload ??
      node?.value ??
      null;

    const caption = media && typeof media === "object" ? media.caption : null;

    if (!caption) {
      return image;
    }

    return (
      <figure className="my-8">
        {image}
        <ConvertRichText
          // Caption is a richText field on Media
          data={caption as any}
          converters={defaultConverters as any}
          className="mt-2 text-sm text-neutral-500"
        />
      </figure>
    );
  },
  blocks: {
    mediaBlock: ({ node }) => (
      <MediaBlock
        className="col-start-1 col-span-3"
        imgClassName="m-0"
        {...node.fields}
        captionClassName="mx-auto max-w-[48rem]"
        enableGutter={false}
        disableInnerContainer={true}
      />
    ),
    code: ({ node }) => <CodeBlock className="col-start-2" {...node.fields} />,
    cta: ({ node }) => <CallToActionBlock {...node.fields} />,
    postVideo: ({ node }) => <PostVideoBlock {...node.fields} />,
  },
});

type Props = {
  data: DefaultTypedEditorState;
  enableGutter?: boolean;
  enableProse?: boolean;
} & React.HTMLAttributes<HTMLDivElement>;

export default function RichText(props: Props) {
  const { className, enableProse = true, enableGutter = true, ...rest } = props;
  return (
    <ConvertRichText
      converters={jsxConverters}
      className={cn(
        "payload-richtext",
        {
          container: enableGutter,
          "max-w-none": !enableGutter,
          "mx-auto prose md:prose-md dark:prose-invert prose-p:mb-5 md:prose-p:mb-6 prose-p:py-1 md:prose-p:py-1.5 prose-ul:my-5 prose-li:my-1.5 prose-li:marker:text-emerald-500": enableProse,
        },
        className
      )}
      {...rest}
    />
  );
}
