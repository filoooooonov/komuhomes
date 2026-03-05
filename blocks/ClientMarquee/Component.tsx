import React from "react";

import type { ClientMarqueeBlock as ClientMarqueeBlockProps } from "@/payload-types";

import RichText from "@/components/RichText";
import { CMSLink } from "@/components/Link";

export const ClientMarqueeBlock: React.FC<ClientMarqueeBlockProps> = ({
  description,
  clients,
}) => {
  return (
    <section className="flex flex-col md:flex-row px-4 lg:px-20 py-20 gap-8 md:gap-12">
      <div className="w-full md:w-[20%]">
        <p>{description}</p>
      </div>
      <div className="w-full"></div>
    </section >
  );
};
