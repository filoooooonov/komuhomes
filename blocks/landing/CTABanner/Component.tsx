import React from "react";

import type { CTABannerBlock as CTABannerBlockProps } from "@/payload-types";

import ButtonMain from "@/components/ui/ButtonMain";
import { Media } from "@/components/Media";

export const CTABannerBlock: React.FC<CTABannerBlockProps> = ({
  title,
  ctaText,
  email,
  image,
  personRole,
}) => {
  return (
    <section
      id="contact"
      className="px-4 lg:px-20 py-20 flex flex-col lg:flex-row justify-between w-full gap-10 lg:gap-0"
    >
      <div className="w-full lg:w-1/2 flex items-start lg:items-center justify-center flex-col">
        <div className="">
          <h2 className="text-4xl font-medium mb-8">{title}</h2>
          {/* <ButtonMain text={ctaText} link={`mailto:${email}`} /> */}
        </div>
      </div>
      <div className="w-full lg:w-auto">
        <div className="relative h-60 w-60 rounded-2xl overflow-hidden mb-6">

          <Media
            resource={image}
            fill
            className="relative size-full"
            pictureClassName="relative block size-full"
            imgClassName="object-cover"
          />


        </div>
        <p className="text-lg font-medium">{personRole}</p>
        <p>Questions? Send us a message!</p>
        <a href={`mailto:${email}`} className="underline text-green">{email}</a>
      </div>
    </section>
  );
};
