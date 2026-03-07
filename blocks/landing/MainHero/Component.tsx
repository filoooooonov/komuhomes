import React from "react";
import type { MainHeroBlock as MainHeroProps } from "@/payload-types";
import ButtonMain from "@/components/ui/ButtonMain";
import bg from "@/public/thomas-drouault-jRvwDH_Xqzc-unsplash.jpg"
import Image from "next/image";
import { Media } from "@/components/Media";

export const MainHeroBlock: React.FC<MainHeroProps> = ({
  title,
  mainText,
  mainCTAText,
  image,
  mainCTALink
}) => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <main className="relative h-screen px-4 lg:px-20">
      {image && (
        <Media
          resource={image}
          fill
          priority
          className="absolute -top-52 lg:top-0 left-0 w-full h-full object-cover z-0 select-none"
          pictureClassName="relative block size-full"
          imgClassName="object-cover"
        />
      )}

      <div className="bg-gradient-to-t lg:bg-gradient-to-r from-background from-70% lg:from-50% to-transparent absolute bottom-0 left-0 w-full h-full z-10"></div>
      {/* Desktop */}
      <div className="hidden lg:flex pt-40 pb-20 h-full flex-col justify-between relative z-20">
        <h1 className="max-w-3xl text-3xl! lg:text-5xl! mt-80 lg:mt-0">{title}</h1>
        <div className="space-y-6">
          <p className="font-medium lg:max-w-1/3">{mainText}</p>
          <ButtonMain text={mainCTAText} link={mainCTALink} />
        </div>
      </div>

      {/* Mobile */}
      <div className="flex lg:hidden h-full justify-end flex-col relative z-20">
        <div className="h-[65%]">
          <h1 className="max-w-3xl text-3xl! mb-20">{title}</h1>
          <div className="space-y-6">
            <p className="font-medium lg:max-w-1/4">{mainText}</p>
            <ButtonMain text={mainCTAText} link={mainCTALink} />
          </div>
        </div>
      </div>
    </main>
  );
};
