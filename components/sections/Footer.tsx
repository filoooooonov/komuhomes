import Link from "next/link";
import { MdOutlineArrowOutward } from "react-icons/md";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="relative px-4 bg-background h-80 overflow-hidden">
      <Link
        href="/privacy-policy"
        className="cursor-pointer text-neutral-400 hover:text-neutral-600 duration-300"
      >
        Privacy Policy
      </Link>

      <div className="">
        <p className="text-center text-neutral-400">
          © 2025 VitalSigns Oy. All rights reserved.
        </p>
      </div>

      <div className="text-neutral-400 text-sm">
        Website by{" "}
        <a
          href="https://alekseifilonov.com"
          target="_blank"
          className="group hover:text-neutral-600 duration-300 cursor-pointer inline-flex items-center gap-1"
        >
          Aleksei{" "}
          <MdOutlineArrowOutward className="hidden md:block size-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-0 group-hover:translate-x-0.5" />
        </a>
      </div>
    </footer >
  );
}
