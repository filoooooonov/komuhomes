"use client";

import React, { useState } from "react";

import type { Media as MediaType, ServicesBlock as ServicesBlockProps } from "@/payload-types";

import { Media as MediaComponent } from "@/components/Media";
import RichText from "@/components/RichText";
import type { DefaultTypedEditorState } from "@payloadcms/richtext-lexical";

type ServiceItem = {
  id?: string | null;
  title: string;
  description: DefaultTypedEditorState | null;
  image?: string | MediaType | null;
};

type ServicesBlockComponentProps = Omit<ServicesBlockProps, "clients"> & {
  services?: ServiceItem[] | null;
};

export const ServicesBlock: React.FC<ServicesBlockComponentProps> = ({
  services,
}) => {
  const [openIndex, setOpenIndex] = useState<number>(0);
  const selectedService = services?.[openIndex];
  const imageResource =
    selectedService && typeof selectedService.image !== "string"
      ? selectedService.image
      : null;
  const imageKey =
    imageResource && typeof imageResource === "object" && imageResource.url
      ? imageResource.url
      : `service-${openIndex}`;

  if (!services?.length) return null;

  return (
    <section className="px-4 lg:px-20 py-16 lg:py-32">
      <div className="bg-white rounded-3xl h-full lg:rounded-[48px] overflow-hidden flex flex-col lg:flex-row lg:items-stretch min-h-[400px] lg:min-h-[520px]">
        <div className="order-2 lg:order-1 p-6 lg:p-12 flex flex-col justify-end lg:w-1/2 lg:min-w-0 shrink-0">


          <div className="flex flex-col gap-1" role="list">
            {services.map((service, index) => {
              const isOpen = openIndex === index;
              return (
                <button
                  key={service.id ?? index}
                  type="button"
                  onClick={() => setOpenIndex(index)}
                  aria-expanded={isOpen}
                  aria-controls={`service-content-${index}`}
                  id={`service-trigger-${index}`}
                  className="border-b pb-4 text-left cursor-pointer border-neutral-200 last:border-b-0"
                  role="listitem"
                >
                  <div className="w-full pt-4 lg:pt-5 flex cursor-pointer flex-col gap-0 text-left group">
                    <span
                      className={`text-base lg:text-2xl font-medium transition-colors ${isOpen ? "text-neutral-900" : "text-neutral-400 group-hover:text-neutral-800"
                        }`}
                    >
                      {service.title}
                    </span>


                  </div>
                  <div
                    id={`service-content-${index}`}
                    role="region"
                    aria-labelledby={`service-trigger-${index}`}
                    className="grid transition-[grid-template-rows] duration-300 ease-out"
                    style={{
                      gridTemplateRows: isOpen ? "1fr" : "0fr",
                    }}
                  >
                    <div className="overflow-hidden">
                      <span className="italic text-sm ">enhanced by technology</span>
                      {service.description && (
                        <RichText
                          data={service.description}
                          enableGutter={false}
                          className="pb-4 lg:pb-5 mt-4 text-sm lg:text-sm leading-relaxed"
                        />
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="order-1 lg:order-2 lg:w-1/2 shrink-0 bg-white flex flex-col items-stretch justify-start p-6 lg:p-12 min-h-[220px] lg:min-h-0">
          <div
            className="relative w-full aspect-[4/3] shrink-0 rounded-2xl overflow-hidden bg-neutral-200"
            aria-hidden={!imageResource}
          >
            {imageResource ? (
              <MediaComponent
                key={imageKey}
                resource={imageResource as MediaType}
                fill
                imgClassName="object-cover"
                className="absolute inset-0"
              />
            ) : null}
          </div>        </div>
      </div>
    </section>
  );
};
