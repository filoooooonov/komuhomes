import React, { Fragment } from "react";

import type { Page } from "@/payload-types";
import { CallToActionBlock } from "@/blocks/landing/CallToAction/Component";
import { ContentBlock } from "@/blocks/Content/Component";
import { FormBlock } from "@/blocks/Form/Component";
import { MediaBlock } from "@/blocks/landing/MediaBlock/Component";
import { MainHeroBlock } from "@/blocks/landing/MainHero/Component";
import { PrivacyPolicyBlock } from "@/blocks/landing/PrivacyPolicy/Component";
import { VideoBlock } from "@/blocks/landing/VideoBlock/Component";
import { ContactBlock } from "@/blocks/landing/ContactBlock/Component";
import { BannerGreenBlock } from "@/blocks/landing/BannerGreen/Component";
import { CustomerStoryBlock } from "@/blocks/landing/CustomerStory/Component";
import { ClientMarqueeBlock } from "@/blocks/landing/ClientMarquee/Component";
import { ServicesBlock } from "@/blocks/landing/Services/Component";
import { MainLinksBlock } from "@/blocks/landing/MainLinks/Component";
import { CTABannerBlock } from "@/blocks/landing/CTABanner/Component";
import { CareersHeroBlock } from "@/blocks/careers/CareersHero/Component";
import { CareersPositionsBlock } from "@/blocks/careers/CareersPositions/Component";
import { AboutStoryBlock } from "@/blocks/about/AboutStory/Component";
import { AboutTeamBlock } from "@/blocks/about/AboutTeam/Component";
import { FooterBlock } from "@/blocks/landing/Footer/Component";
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
  careersHero: CareersHeroBlock,
  careersPositions: CareersPositionsBlock,
  aboutStory: AboutStoryBlock,
  aboutTeam: AboutTeamBlock,
  footer: FooterBlock,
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
