import React from "react";

import type { BannerGreenBlock as BannerGreenBlockProps } from "@/payload-types";

export const BannerGreenBlock: React.FC<BannerGreenBlockProps> = ({
  description,
  title,
}) => {
  return (
    <section className="bg-[#0a3523] flex flex-col md:flex-row gap-10 md:gap-20 w-full space-y-4 md:space-y-0 h-auto py-12 md:py-20 px-4 lg:px-20">
      <p className="w-full md:w-[30%] text-sm md:text-base text-[#849684]! mb-2 md:mb-0">
        {description}
      </p>
      <h2 className="w-full md:w-[50%] text-2xl md:text-4xl text-white">{title}</h2>
    </section>
  );
};
