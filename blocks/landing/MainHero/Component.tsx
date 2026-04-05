"use client";

import React, { useEffect, useState } from "react";
import type { MainHeroBlock as MainHeroProps } from "@/payload-types";
import ButtonMain from "@/components/ui/ButtonMain";
import bg from "@/public/thomas-drouault-jRvwDH_Xqzc-unsplash.jpg";
import Image from "next/image";
import { Media } from "@/components/Media";
import { TextEffect } from "@/components/motion-primitives/text-effect";
import { motion } from "motion/react";


type MainHeroLayoutProps = Pick<MainHeroProps, "title" | "mainText" | "mainCTAText">;

const MainHeroDesktopLayout: React.FC<MainHeroLayoutProps> = ({
  title,
  mainText,
  mainCTAText,
}) => {
  return (
    <div className="hidden lg:flex pt-40 pb-52 h-full flex-col justify-between relative z-20">
      {/* <h1 className="max-w-2xl text-3xl! lg:text-5xl! mt-80 lg:mt-0">{title}</h1> */}
      <TextEffect
        as="h1"
        preset="fade-in-blur"
        per="char"
        speedReveal={1.5}
        speedSegment={0.2}
        delay={0.3}
        className="max-w-2xl text-3xl! lg:text-5xl! mt-80 lg:mt-0"
      >
        {title}
      </TextEffect>
      <div className="space-y-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.9 }}
          className="font-medium lg:max-w-1/3">{mainText}</motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.9 }}>
          <ButtonMain text={mainCTAText} link="#contact" />
        </motion.div>

      </div>
    </div>
  );
};

const MainHeroMobileLayout: React.FC<MainHeroLayoutProps> = ({
  title,
  mainText,
  mainCTAText,
}) => {
  return (
    <div className="flex lg:hidden justify-end flex-col relative z-20 pt-60 pb-20">
      <div>
        <TextEffect
          as="h1"
          preset="fade-in-blur"
          per="char"
          speedReveal={1.5}
          speedSegment={0.2}
          delay={0.3}
          className="max-w-3xl text-3xl! mb-20"
        >
          {title}
        </TextEffect>
        <div className="space-y-6">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.9 }}
            className="font-medium lg:max-w-1/4"
          >
            {mainText}
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.9 }}
          >
            <ButtonMain text={mainCTAText} link="#contact" />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export const MainHeroBlock: React.FC<MainHeroProps> = ({
  title,
  mainText,
  mainCTAText,
  image,
  mainCTALink,
}) => {
  const [parallaxOffset, setParallaxOffset] = useState(0);

  useEffect(() => {
    let ticking = false;

    function handleScroll() {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY || window.pageYOffset || 0;
          const offset = Math.min(scrollY * 0.05, 100);
          setParallaxOffset(offset);
          ticking = false;
        });
        ticking = true;
      }
    }

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="relative lg:h-screen px-4 lg:px-20">
      {image && (
        <div className="absolute -top-52 lg:top-0 left-0 w-full h-full z-0 select-none overflow-hidden">
          <div
            className="size-full origin-center"
            style={{
              transform: `translateY(${parallaxOffset * -1}px) scale(1.15)`,
              willChange: "transform",
            }}
          >
            <Media
              resource={image}
              fill
              priority
              size="100vw"
              className="w-full h-full object-cover"
              pictureClassName="relative block size-full"
              imgClassName="object-cover"
            />
          </div>
        </div>
      )}

      <div className="bg-gradient-to-t lg:bg-gradient-to-r from-background from-70% lg:from-50% to-transparent absolute bottom-0 left-0 w-full h-full z-10"></div>

      <MainHeroDesktopLayout
        title={title}
        mainText={mainText}
        mainCTAText={mainCTAText}
      />

      <MainHeroMobileLayout
        title={title}
        mainText={mainText}
        mainCTAText={mainCTAText}
      />
    </main>
  );
};
