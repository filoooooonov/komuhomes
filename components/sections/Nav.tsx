"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { NavDesktop } from "@/components/sections/NavDesktop";
import NavMobile from "@/components/sections/NavMobile";

const navigationLinks = [
  { id: "about-us", label: "About us" },
  { id: "careers", label: "Careers" },
  { id: "blog", label: "Blog" },
];

export default function Nav() {
  const navRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeLinkDimensions, setActiveLinkDimensions] = useState({
    width: 0,
    left: 0,
  });
  const [isVideoInView, setIsVideoInView] = useState(false);

  useEffect(() => {
    if (!pathname) return;

    const segments = pathname.split("/").filter(Boolean);
    if (segments.length === 0) {
      setActiveSection("home");
      return;
    }

    setActiveSection(segments[0]);
  }, [pathname]);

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

  useEffect(() => {
    if (navRef.current && activeSection) {
      const activeElement = navRef.current.querySelector(
        `[data-section="${activeSection}"]`
      ) as HTMLElement | null;
      if (activeElement) {
        const rect = activeElement.getBoundingClientRect();
        const parentRect = activeElement.parentElement?.getBoundingClientRect();
        if (parentRect) {
          setActiveLinkDimensions({
            width: rect.width,
            left: rect.left - parentRect.left,
          });
        }
      }
    }
  }, [activeSection]);

  const updateActiveLinkDimensions = (
    e: React.MouseEvent<HTMLElement>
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
          updateActiveLinkDimensions={updateActiveLinkDimensions}
          isVideoInView={isVideoInView}
        />
      </div>
      <div className="md:hidden">
        <NavMobile
          isMobileMenuOpen={isMobileMenuOpen}
          setIsMobileMenuOpen={setIsMobileMenuOpen}
          navLinks={navigationLinks}
          activeSection={activeSection}
        />
      </div>
    </nav>
  );
}
