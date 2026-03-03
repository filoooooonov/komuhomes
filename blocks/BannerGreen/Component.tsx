import React from "react";

import type { BannerGreenBlock as BannerGreenBlockProps } from "@/payload-types";

export const BannerGreenBlock: React.FC<BannerGreenBlockProps> = ({
  description,
  title,
}) => {
  return (
    <section className='bg-[#0a3523] flex gap-16 w-full h-60 py-20 px-4 md:px-20'>
      <p className="w-[30%] text-[#849684]!">{description}</p>
      <h2 className="w-[50%] text-5xl text-white">{title}</h2>
    </section>
  );
};
