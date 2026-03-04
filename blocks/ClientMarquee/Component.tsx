import React from "react";

import type { ClientMarqueeBlock as ClientMarqueeBlockProps } from "@/payload-types";

import RichText from "@/components/RichText";
import { CMSLink } from "@/components/Link";

export const ClientMarqueeBlock: React.FC<ClientMarqueeBlockProps> = ({
  description,
  clients,
}) => {
  return (
    <section className="flex flex-row px-4 lg:px-20 py-20">
      <div className="w-[20%]">
        <p>{description}</p>
      </div>
      <div className="w-full"></div>
    </section >
  );
};
