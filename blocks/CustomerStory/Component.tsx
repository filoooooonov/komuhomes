import React from "react";

import type { CustomerStoryBlock as CustomerStoryBlockProps } from "@/payload-types";
import { BiSolidQuoteAltRight } from "react-icons/bi";


export const CustomerStoryBlock: React.FC<CustomerStoryBlockProps> = ({
  text,
}) => {
  return (
    <section className="px-4 md:px-20 py-20 grid grid-cols-1 gap-10 md:gap-16 md:grid-cols-2">
      <div>
        <BiSolidQuoteAltRight className="size-10 opacity-80" />
        <div className="pt-10 md:pt-20">

          <p className="text-black! text-2xl md:text-4xl md:pr-40">{text}</p>
        </div>
      </div>
      <div className="rounded-2xl bg-neutral-200 w-full h-125"></div>

    </section>
  );
};
