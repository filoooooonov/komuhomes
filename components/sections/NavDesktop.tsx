"use client";

import { motion } from "motion/react";
import ButtonCTA from "@/components/others/ButtonCTA";
import Logo from "../Logo";
import ButtonMain from "../ui/ButtonMain";

interface NavDesktopProps {
  navLinks: { id: string; label: string }[];
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (isOpen: boolean) => void;
  activeSection: string;
  activeLinkDimensions: { width: number; left: number };
  scrollToSection: (sectionId: string) => void;
  updateActiveLinkDimensions: (e: React.MouseEvent<HTMLButtonElement>) => void;
  handleMobileMenuClick: (sectionId: string) => void;
  isVideoInView: boolean;
}

export function NavDesktop({
  navLinks,
  isMobileMenuOpen,
  setIsMobileMenuOpen,
  activeSection,
  activeLinkDimensions,
  scrollToSection,
  updateActiveLinkDimensions,
  handleMobileMenuClick,
  isVideoInView,
}: NavDesktopProps) {
  return (
    <div className="w-full z-[999]">
      {/* LEFT SIDE  */}
      <motion.div
        initial={{ y: -80, opacity: 0 }}
        animate={{
          y: isVideoInView ? -120 : 0,
          opacity: isVideoInView ? 0 : 1,
        }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className={`absolute text-xl font-medium left-6 px-4 py-2 max-w-4xl ${isMobileMenuOpen ? "bg-background" : "bg-background/90"
          } backdrop-blur-md lg:rounded-full z-[999] `}
      >
        <Logo className="w-32" />
      </motion.div>

      {/* RIGHT SIDE */}
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{
          y: isVideoInView ? -140 : 0,
          opacity: isVideoInView ? 0 : 1,
        }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className={`absolute md:right-6 max-w-4xl ${isMobileMenuOpen ? "bg-background" : "bg-background/90"
          } backdrop-blur-md lg:rounded-full z-[999] `}
      >
        <div className="flex justify-between items-center py-3 md:py-3 gap-4 px-4 md:px-3">
          <div className="hidden md:flex items-center relative">
            <div className="relative flex items-center space-x-2">
              {activeSection && (
                <motion.div
                  className="absolute bg-stone-200/10 rounded-full"
                  layoutId="navBackground"
                  transition={{
                    duration: 0.3,
                    ease: "easeInOut",
                  }}
                  animate={{
                    width: activeLinkDimensions.width,
                    left: activeLinkDimensions.left,
                    height: "100%",
                    top: 0,
                  }}
                />
              )}
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  data-section={link.id}
                  onClick={(e) => {
                    updateActiveLinkDimensions(e);
                    scrollToSection(link.id);
                  }}
                  className={`cursor-pointer text-xs font-medium px-4 hover:bg-stone-200/50 duration-200 rounded-full py-2 relative ${activeSection === link.id
                    ? "text-neutral-900 bg-stone-200/50"
                    : "text-stone-700"
                    }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
          <ButtonMain text="Book a demo" />
        </div>
      </motion.div>
    </div>
  );
}
