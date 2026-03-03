import React from "react";

import type { CustomerStoryBlock as CustomerStoryBlockProps } from "@/payload-types";

import RichText from "@/components/RichText";
import { CMSLink } from "@/components/Link";

export const CustomerStoryBlock: React.FC<CustomerStoryBlockProps> = ({
  links,
  richText,
}) => {
  return (
    <section className="px-4 md:px-20 py-20 grid grid-cols-2 ">
      <div className="pt-20">
        <p className="text-black! text-4xl pr-40">Next-generation technical solutions and our top expertise ensure predictable returns for your property portfolio.</p>
      </div>
      <div className="rounded-2xl bg-neutral-200 w-full h-125"></div>

    </section>
  );
};
