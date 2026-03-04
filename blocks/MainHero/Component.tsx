import React from "react";
import type { MainHeroBlock as MainHeroProps } from "@/payload-types";
import ButtonMain from "@/components/ui/ButtonMain";

export const MainHeroBlock: React.FC<MainHeroProps> = ({
  title,
  mainText,
  mainCTAText,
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
    <main className="h-screen px-4 lg:px-20">
      <div className="pt-40 pb-20 h-full flex flex-col justify-between">
        <h1 className="max-w-3xl">{title}</h1>
        <div className="space-y-6">
          <p className="font-medium max-w-1/4">{mainText}</p>
          <ButtonMain text={mainCTAText} />
        </div>
      </div>
    </main>
  );
};
