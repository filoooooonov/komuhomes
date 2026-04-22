import type { Metadata } from "next";

import { cn } from "@/utilities/ui";
import { GeistSans } from "geist/font/sans";
import { DM_Sans } from "next/font/google";
import Script from "next/script";
import React from "react";

import { AdminBar } from "@/components/AdminBar";
import { Footer } from "@/components/sections/Footer";
import { Providers } from "@/providers";
import { InitTheme } from "@/providers/Theme/InitTheme";
import { mergeOpenGraph } from "@/utilities/mergeOpenGraph";
import { draftMode } from "next/headers";

import "./globals.css";
import { getServerSideURL } from "@/utilities/getURL";
import { PageLoadFadeOverlay } from "@/components/PageLoadFadeOverlay";
import Nav from "@/components/sections/Nav";
import { Toaster } from "@/components/ui/toaster";
import { ReactLenis } from "@/utils/lenis";

const font = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});
export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isEnabled } = await draftMode();

  return (
    <html
      className={cn(GeistSans.className)}
      lang="en"
      suppressHydrationWarning
    >
      <head>
        <InitTheme />
        <link href="/favicon.ico" rel="icon" sizes="32x32" />
        <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-90RWVXCZH4"
        />
        <Script
          id="ga4-init"
          strategy="afterInteractive"
        >{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-90RWVXCZH4');
        `}</Script>
      </head>
      <ReactLenis root>
        <body
          className={`${GeistSans.className} ${font.className} antialiased bg-background`}
        >
          <Providers>
            {/* <AdminBar
            adminBarProps={{
              preview: isEnabled,
            }}
          /> */}
            <Toaster />
            <Nav />
            {children}
            <PageLoadFadeOverlay />
          </Providers>
        </body>
      </ReactLenis>
    </html>
  );
}

export const metadata: Metadata = {
  metadataBase: new URL(getServerSideURL()),
  openGraph: mergeOpenGraph(),
  twitter: {
    card: "summary_large_image",
    creator: "@payloadcms",
  },
};
