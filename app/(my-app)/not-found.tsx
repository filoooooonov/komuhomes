import Link from "next/link";
import React from "react";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container py-28 min-h-screen flex flex-col items-center justify-center">
      <div className="prose max-w-none text-center ">
        <h1 style={{ marginBottom: 0 }} className="text-6xl font-medium">
          404
        </h1>
        <p className="mb-4 mt-4">This page could not be found.</p>
      </div>
      <Button asChild variant="default" className="mt-8">
        <Link href="/">Go home</Link>
      </Button>
    </div>
  );
}
