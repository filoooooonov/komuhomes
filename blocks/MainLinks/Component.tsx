import React from "react";

import type { MainLinksBlock as MainLinksBlockProps } from "@/payload-types";

import RichText from "@/components/RichText";
import { CMSLink } from "@/components/Link";

export const MainLinksBlock: React.FC<MainLinksBlockProps> = ({
  description,
  clients,
}) => {
  return (
    <section className='bg-white px-4 lg:px-20 py-40 grid grid-cols-2 gap-20'>
      <div className="flex flex-col">
        <div className="bg-neutral-100 rounded-3xl border-4 border-white h-125 shadow-2xl shadow-neutral-200 w-full"></div>
        <div className="pt-6 flex justify-between">
          <p className="text-black! font-medium text-3xl!">Explore Careers</p>
          <div className="bg-white shadow-lg shadow-neutral-100 rounded-full w-12 h-12 flex justify-between items-center">-</div>
        </div>

        <p className="text-sm flex items-center gap-2"><span className="bg-green block rounded-full w-2 h-2"></span>6 open positions</p>
      </div>
      <div>
        <div className="bg-neutral-100 rounded-3xl border-4 border-white h-125 shadow-2xl shadow-neutral-200 w-full"></div>
        <div className="pt-6 flex justify-between">
          <p className="text-black! font-medium text-3xl!">Read our blog</p>
          <div className="bg-white shadow-lg shadow-neutral-100 rounded-full w-12 h-12 flex justify-between items-center">-</div>
        </div>
        <p className="text-sm flex items-center gap-2">11 posts to read</p>

      </div>

    </section >
  );
};
