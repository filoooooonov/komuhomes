import React from "react";

import type { ServicesBlock as ServicesBlockProps } from "@/payload-types";

import RichText from "@/components/RichText";
import { CMSLink } from "@/components/Link";

export const ServicesBlock: React.FC<ServicesBlockProps> = ({
  description,
  clients,
}) => {
  return (
    <section className="px-4 lg:px-20 py-32">
      <div className="bg-white rounded-[48px] h-[800px] grid grid-cols-2">
        <div className="p-12 flex flex-end">
          <div>
            <h3>Customer Service</h3>
          </div>

        </div>
        <div className="bg-neutral-100 h-full w-full"></div>
      </div>
    </section>
  );
};
