"use client";

import React, { useEffect, useRef, useState } from "react";
import { NavDesktop } from "@/components/sections/NavDesktop";
import NavMobile from "@/components/sections/NavMobile";

const navigationLinks = [
  { id: "home", label: "Solution" },
  { id: "story", label: "Our story" },
  { id: "investors", label: "For investors" },
  { id: "contact", label: "Contact us" },
];

export default function Nav() {
  const navRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeLinkDimensions, setActiveLinkDimensions] = useState({
    width: 0,
    left: 0,
  });
  const [isVideoInView, setIsVideoInView] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "story", "investors", "contact"];

      for (const section of sections) {
        const element = document.getElementById(section);
        if (!element) continue;

        const rect = element.getBoundingClientRect();
        if (rect.top <= 100 && rect.bottom >= 100) {
          setActiveSection(section);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const videoSection = document.getElementById("video");
    if (!videoSection) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVideoInView(entry.isIntersecting);
        });
      },
      {
        threshold: 0.4,
      }
    );

    observer.observe(videoSection);
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    if (navRef.current && activeSection) {
      const activeButton = navRef.current.querySelector(
        `button[data-section="${activeSection}"]`
      );
      if (activeButton) {
        const rect = activeButton.getBoundingClientRect();
        const parentRect = activeButton.parentElement?.getBoundingClientRect();
        if (parentRect) {
          setActiveLinkDimensions({
            width: rect.width,
            left: rect.left - parentRect.left,
          });
        }
      }
    }
  }, [activeSection]);

  const handleMobileMenuClick = (sectionId: string) => {
    scrollToSection(sectionId);
    setIsMobileMenuOpen(false);
  };

  const updateActiveLinkDimensions = (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const parentRect = button.parentElement?.getBoundingClientRect();
    if (parentRect) {
      setActiveLinkDimensions({
        width: rect.width,
        left: rect.left - parentRect.left,
      });
    }
  };

  return (
    <nav ref={navRef} className="fixed top-0 md:top-4 left-0 w-full z-[9999]">
      <div className="hidden md:block">
        <NavDesktop
          navLinks={navigationLinks}
          isMobileMenuOpen={isMobileMenuOpen}
          setIsMobileMenuOpen={setIsMobileMenuOpen}
          activeSection={activeSection}
          activeLinkDimensions={activeLinkDimensions}
          scrollToSection={scrollToSection}
          updateActiveLinkDimensions={updateActiveLinkDimensions}
          handleMobileMenuClick={handleMobileMenuClick}
          isVideoInView={isVideoInView}
        />
      </div>
      <div className="md:hidden">
        <NavMobile
          isMobileMenuOpen={isMobileMenuOpen}
          setIsMobileMenuOpen={setIsMobileMenuOpen}
          navLinks={navigationLinks}
          activeSection={activeSection}
          handleMobileMenuClick={handleMobileMenuClick}
        />
      </div>
    </nav>
  );
}
