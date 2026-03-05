import React from "react";

import type { BannerGreenBlock as BannerGreenBlockProps } from "@/payload-types";

export const BannerGreenBlock: React.FC<BannerGreenBlockProps> = ({
  description,
  title,
}) => {
  return (
    <section className="bg-[#0a3523] flex flex-col w-full space-y-6 md:space-y-0 min-h-60 py-20 px-4 md:px-20">
      <p className="w-full md:w-[30%] text-[#849684]! mb-4 md:mb-0">{description}</p>
      <h2 className="w-full md:w-[50%] text-3xl md:text-4xl text-white">{title}</h2>
    </section>
  );
};
