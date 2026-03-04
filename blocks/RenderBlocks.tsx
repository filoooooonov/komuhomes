import React, { Fragment } from "react";

import type { Page } from "@/payload-types";
import { CallToActionBlock } from "@/blocks/CallToAction/Component";
import { ContentBlock } from "@/blocks/Content/Component";
import { FormBlock } from "@/blocks/Form/Component";
import { MediaBlock } from "@/blocks/MediaBlock/Component";
import { MainHeroBlock } from "@/blocks/MainHero/Component";
import { PrivacyPolicyBlock } from "@/blocks/PrivacyPolicy/Component";
import { VideoBlock } from "@/blocks/VideoBlock/Component";
import { ContactBlock } from "@/blocks/ContactBlock/Component";
import { BannerGreenBlock } from "@/blocks/BannerGreen/Component";
import { CustomerStoryBlock } from "@/blocks/CustomerStory/Component";
import { ClientMarqueeBlock } from "@/blocks/ClientMarquee/Component";
import { ServicesBlock } from "@/blocks/Services/Component";
import { MainLinksBlock } from "@/blocks/MainLinks/Component";
import { CTABannerBlock } from "@/blocks/CTABanner/Component";
const blockComponents = {
  content: ContentBlock,
  mainHero: MainHeroBlock,
  cta: CallToActionBlock,
  formBlock: FormBlock,
  mediaBlock: MediaBlock,
  privacyPolicy: PrivacyPolicyBlock,
  videoBlock: VideoBlock,
  contactBlock: ContactBlock,
  bannergreen: BannerGreenBlock,
  customerStory: CustomerStoryBlock,
  clientMarquee: ClientMarqueeBlock,
  services: ServicesBlock,
  mainLinks: MainLinksBlock,
  ctaBanner: CTABannerBlock,
};

export const RenderBlocks: React.FC<{
  blocks: Page["layout"][0][];
}> = (props) => {
  const { blocks } = props;

  const hasBlocks = blocks && Array.isArray(blocks) && blocks.length > 0;

  if (hasBlocks) {
    return (
      <Fragment>
        {blocks.map((block, index) => {
          const { blockType } = block;

          if (blockType && blockType in blockComponents) {
            const Block = blockComponents[blockType];

            if (Block) {
              return (
                <div key={index}>
                  {/* @ts-expect-error there may be some mismatch between the expected types here */}
                  <Block {...block} disableInnerContainer />
                </div>
              );
            }
          }
          return null;
        })}
      </Fragment>
    );
  }

  return null;
};
