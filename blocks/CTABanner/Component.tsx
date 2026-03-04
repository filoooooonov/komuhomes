import React from "react";

import type { CTABannerBlock as CTABannerBlockProps } from "@/payload-types";

import ButtonMain from "@/components/ui/ButtonMain";
import { Media } from "@/components/Media";

export const CTABannerBlock: React.FC<CTABannerBlockProps> = ({
  title,
  ctaText,
  email,
  image,
}) => {
  return (
    <section className="px-4 lg:px-20 py-20 flex justify-between w-full">
      <div className="w-1/2 flex items-center flex-col">
        <div className="h-full">
          <h2 className="text-4xl font-medium mb-8">{title}</h2>
          <ButtonMain text={ctaText} />
        </div>
      </div>
      <div className="">
        <div className="relative h-60 w-60 rounded-2xl overflow-hidden mb-6">

          <Media
            resource={image}
            fill
            className="relative size-full"
            pictureClassName="relative block size-full"
            imgClassName="object-cover"
          />


        </div>
        <p>Questions? Send us a message!</p>
        <a href={`mailto:${email}`} className="underline text-green">{email}</a>
      </div>
    </section>
  );
};
