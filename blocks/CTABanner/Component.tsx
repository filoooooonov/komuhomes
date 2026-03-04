import React from "react";

import type { CTABannerBlock as CTABannerBlockProps } from "@/payload-types";

import RichText from "@/components/RichText";
import { CMSLink } from "@/components/Link";
import ButtonMain from "@/components/ui/ButtonMain";

export const CTABannerBlock: React.FC<CTABannerBlockProps> = ({
  description,
  clients,
}) => {
  return (
    <section className='px-4 lg:px-20 py-20 flex justify-between w-full'>
      <div>
        <h2 className="text-5xl font-medium mb-8">Let's make</h2>
        <ButtonMain text="Book a demo" />

      </div>
      <div className="">
        <div>
          <div className="bg-neutral-200 rounded-3xl w-60 h-60 mb-8">

          </div>
          <p>Questions? Send us a message!</p>
          <a>elias@komuhomes.com</a>
        </div>
      </div>

    </section>
  );
};
