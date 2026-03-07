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
          className="absolute top-0 left-0 w-full h-full object-cover z-0 select-none"
          pictureClassName="relative block size-full"
          imgClassName="object-cover"
        />
      )}
      {/* <Image src={bg} alt="Background" fill className="absolute top-0 left-0 w-full h-full object-cover z-0 select-none" /> */}
      <div className="bg-gradient-to-t md:bg-gradient-to-r from-background from-50% to-transparent absolute top-0 left-0 w-full h-full z-10"></div>
      <div className="pt-40 pb-20 h-full flex flex-col justify-between relative z-20">
        <h1 className="max-w-3xl text-3xl! md:text-5xl! mt-80 md:mt-0">{title}</h1>
        <div className="space-y-6">
          <p className="font-medium md:max-w-1/4">{mainText}</p>
          <ButtonMain text={mainCTAText} link={mainCTALink} />
        </div>
      </div>
    </main>
  );
};
