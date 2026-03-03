import React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ButtonCTA({ text }: { text: string }) {
  return (
    <Button variant="default">
      <Link href="/#contact" className="cursor-pointer">
        {text}
      </Link>
    </Button>
  );
}
