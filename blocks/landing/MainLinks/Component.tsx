import React from "react";

import type { MainLinksBlock as MainLinksBlockProps } from "@/payload-types";

import RichText from "@/components/RichText";
import { CMSLink } from "@/components/Link";
import { Media } from "@/components/Media";
import { ArrowRight } from "lucide-react";
import Link from "next/link";


export const MainLinksBlock: React.FC<MainLinksBlockProps> = ({
  links
}) => {
  return (
    <section className="bg-white px-4 lg:px-20 py-40 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20">
      {links.map((link) => (
        <div key={link.id} className="flex flex-col l">
          <div className="relative bg-neutral-100 rounded-3xl border-4 border-white h-125 shadow-2xl shadow-neutral-200 w-full overflow-hidden">
            {link.image && (
              <Media
                resource={link.image}
                fill
                className="relative size-full"
                pictureClassName="relative block size-full"
                imgClassName="object-cover"
              />
            )}
          </div>
          <div className="pt-6 flex  gap-3 flex-row items-center justify-between">
            <p className="text-black! font-medium text-3xl!">{link.title}</p>
            <Link href={link.link?.url || ""} className="bg-white shadow-lg shadow-neutral-100 rounded-full w-12 h-12 p-2 cursor-pointer flex justify-center items-center"><ArrowRight /></Link>
          </div>

          <p className="text-sm flex items-center gap-2"><span className="bg-green block rounded-full w-2 h-2"></span>{link.subtitle}</p>
        </div>
      ))}


    </section >
  );
};
