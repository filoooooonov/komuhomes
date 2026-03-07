"use client"

import React from "react";
import Marquee from "react-fast-marquee";
import type { ClientMarqueeBlock as ClientMarqueeBlockProps } from "@/payload-types";

import { Media } from "@/components/Media";

export const ClientMarqueeBlock: React.FC<ClientMarqueeBlockProps> = ({
  description,
  clients,
}) => {
  return (
    <section className="flex flex-col md:flex-row px-4 lg:px-20 py-20 gap-8 md:gap-12">
      <div className="w-full md:w-[20%] flex items-center justify-center md:justify-start mb-4 lg:mb-0">
        <p className="text-center md:text-left">{description}</p>
      </div>
      <div className="relative w-full md:w-[80%]">

        <div className="hidden md:block bg-gradient-to-r from-background via-transparent to-background absolute top-0 left-0 w-full h-full z-10"></div>
        <Marquee
          speed={35}
          className="flex items-center gap-8"
          autoFill
          direction="right"

          loop={0}
        >
          {clients?.map((client) => (
            <div key={client.id} className="flex items-center px-0 md:px-6">
              {client.image && (
                <div className="relative h-20 lg:h-48 w-48 px-6">
                  <Media
                    resource={client.image}
                    fill
                    className="relative size-full"
                    pictureClassName="relative block size-full"
                    imgClassName="object-contain brightness-0 grayscale transition-opacity duration-300 hover:opacity-70"

                  />
                </div>
              )}
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
};
