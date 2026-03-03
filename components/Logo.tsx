import Link from "next/link";
import React from "react";
import logo from "@/public/komuhomes_logo.svg";
import Image from "next/image";

export default function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={`text-xl font-semibold cursor-pointer`}>
      <Image src={logo} alt="Komu Homes Logo" className={className} />
      {/* <p className="text-lg font-medium">VitalSigns</p> */}
    </Link>
  );
}
