import React from "react";

import type { CareersPositionsBlock as CareersPositionsBlockProps } from "@/payload-types";
import { Media } from "@/components/Media";
import { MdLocationPin } from "react-icons/md";
import { IoArrowBackOutline } from "react-icons/io5";


export const CareersPositionsBlock: React.FC<CareersPositionsBlockProps> = ({
  positions,
}) => {
  return (
    <section className="bg-background px-4 lg:px-20 py-40 space-y-12">
      <div className="space-y-2">
        <h2 className="text-2xl! font-medium">Open positions</h2>
        <p className="text-white/40 text-sm! flex items-center gap-2"><MdLocationPin /> Helsinki, Finland</p>
      </div>
      {positions && positions.length > 0 ? (
        <div className="space-y-2">
          {positions.map((position) => (
            <div key={position.id} className="cursor-pointer py-4 px-4 rounded-xl hover:bg-white/60 duration-300">
              <a href={position.link || ""} target="_blank" rel="noopener noreferrer" className=" group flex justify-between items-center">
                <h3 className="text-xl! font-medium opacity-80">{position.name}</h3>
                <IoArrowBackOutline className="rotate-135 size-6 opacity-80 group-hover:rotate-135 duration-300" />
              </a>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-white/40 text-sm!">We currently don't have any open positions.</p>
      )}

    </section>
  );
};
