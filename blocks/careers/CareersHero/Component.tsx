import React from "react";

import type { CareersHeroBlock as CareersHeroBlockProps } from "@/payload-types";
import { Media } from "@/components/Media";

export const CareersHeroBlock: React.FC<CareersHeroBlockProps> = ({
  text,
  image,
}) => {
  return (
    <section className="bg-[#fdfdfd] grid grid-cols-1 lg:grid-cols-2 gap-20 justify-between px-4 lg:px-20 py-40">
      <div className="flex flex-col justify-center"><p className="text-white/40 text-sm font-medium pb-2">CAREERS</p>
        <h1 className="text-lg! md:text-2xl! font-medium">{text}</h1></div>
      <div className="relative rounded-2xl overflow-hidden bg-neutral-100 border-4 border-white shadow-2xl shadow-neutral-200 w-full ">
        {image && <Media resource={image} className="object-cover" />}
      </div>
    </section>
  );
};
