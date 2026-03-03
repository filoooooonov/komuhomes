"use client";

import React from "react";
import Logo from "../Logo";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { RiArrowRightLine } from "react-icons/ri";

export default function NavMobile({
  isMobileMenuOpen,
  setIsMobileMenuOpen,
  navLinks,
  activeSection,
  handleMobileMenuClick,
}: {
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (isOpen: boolean) => void;
  navLinks: { id: string; label: string }[];
  activeSection: string;
  handleMobileMenuClick: (sectionId: string) => void;
}) {
  return (
    <div className="w-full z-[9999] flex justify-between items-center px-4 py-3">
      <div className="absolute top-4 left-4 px-5 h-12 flex items-center rounded-full bg-background/80 backdrop-blur-md overflow-hidden z-50">
        <Logo className="w-32" />
      </div>
      {/* Mobile Menu Button */}
      <div className="absolute top-4 right-4 w-12 h-12 flex items-center justify-center rounded-full bg-background/80 backdrop-blur-md z-50">
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 hover:bg-background_dark/5 rounded-full"
        >
          <div className="flex flex-col space-y-1.5 w-6">
            <span
              className={`block h-[1.5px] w-full bg-neutral-800 transition-transform duration-200 ${
                isMobileMenuOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[1.5px] w-full bg-neutral-800 transition-opacity duration-200 ${
                isMobileMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-[1.5px] w-full bg-neutral-800 transition-transform duration-200 ${
                isMobileMenuOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </div>
      {/* Mobile Menu Sidebar */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.4, ease: [0.645, 0.045, 0.355, 1] }}
            className="fixed inset-0 top-0  pt-60 md:top-[72px] h-full z-10 md:hidden bg-background backdrop-blur-lg"
          >
            <div className="flex flex-col px-8 w-max pt-8 space-y-4 h-full">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleMobileMenuClick(link.id)}
                  className={`text-center text-2xl font-medium py-3 px-6 rounded-full w-max ${
                    activeSection === link.id
                      ? "bg-background_dark/10"
                      : "text-neutral-600"
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <Link
                href="/#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-6 py-6 text-2xl font-medium flex items-center gap-2"
              >
                Work With Us <RiArrowRightLine className="size-6" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
