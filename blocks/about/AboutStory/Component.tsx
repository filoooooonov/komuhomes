import React from "react";

import type { AboutStoryBlock as AboutStoryBlockProps } from "@/payload-types";
import { Media } from "@/components/Media";

export const AboutStoryBlock: React.FC<AboutStoryBlockProps> = ({
  title,
  text,
}) => {
  return (
    <section className="bg-[#fdfdfd]  px-4 lg:px-20 py-40">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl! font-medium mb-8">{title}</h1>
        <p className="text-black! whitespace-pre-line">{text}</p>
      </div>
    </section>
  );
};
