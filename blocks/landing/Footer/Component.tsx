import Link from "next/link";
import React from "react";
import { MdOutlineArrowOutward } from "react-icons/md";

type FooterLink = {
  id?: string | null;
  label: string;
  href: string;
};

export type FooterBlockProps = {
  companyName?: string | null;
  address?: string | null;
  emailText?: string | null;
  emailHref?: string | null;
  phone?: string | null;
  leftLinks?: FooterLink[] | null;
  rightLinks?: FooterLink[] | null;
  copyrightText?: string | null;
  websiteByLabel?: string | null;
  websiteByName?: string | null;
  websiteByHref?: string | null;
};

function isExternalHref(href: string) {
  return /^https?:\/\//.test(href);
}

function renderAddressLines(address: string) {
  const lines = address.split("\n").map((line) => line.trim());
  const filteredLines = lines.filter(Boolean);
  if (!filteredLines.length) return null;

  return filteredLines.map((line, index) => (
    <React.Fragment key={`${line}-${index}`}>
      {line}
      {index < filteredLines.length - 1 ? <br /> : null}
    </React.Fragment>
  ));
}

function FooterNavLink({ label, href }: { label: string; href: string }) {
  if (isExternalHref(href)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="cursor-pointer hover:text-white transition-colors"
      >
        {label}
      </a>
    );
  }

  return (
    <Link href={href} className="cursor-pointer hover:text-white transition-colors">
      {label}
    </Link>
  );
}

export function FooterBlock(props: FooterBlockProps) {
  const companyName = "KomuHomes";
  const address = props.address ?? "Hämeentie 3,\n00530 Helsinki, Finland";
  const emailText = props.emailText ?? "help@komuhomes.com";
  const phone = props.phone ?? "+358 44 744 2971";
  const leftLinks = props.leftLinks ?? [
    { label: "Home", href: "/" },
    { label: "About us", href: "/about-us" },
    { label: "Blog", href: "/blog" },
    { label: "Careers", href: "/careers" },
  ];
  const rightLinks = props.rightLinks ?? [
    { label: "Privacy Policy", href: "/privacy" },
    {
      label: "Code of Conduct",
      href: "https://cdn.prod.website-files.com/64c75adfc70ad5f078d4f8b2/66b9f18c8027922595af3bf2_Komu_Code_of_Conduct.pdf",
    },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/komuhomes" },
  ];
  const copyrightText =
    props.copyrightText ?? "© 2026 Intu Enterprises Oy. All rights reserved.";
  const websiteByLabel = "Website by";
  const websiteByName = "Aleksei";
  const websiteByHref = "https://alekseifilonov.com";

  return (
    <footer className="relative px-4 lg:px-20 bg-[#0a3523] overflow-hidden">
      <div className="mx-auto flex flex-col gap-10 py-10 md:py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="space-y-3 text-sm text-neutral-200">
            <p className="text-lg font-semibold text-white!">{companyName}</p>
            <p className="text-neutral-300!">{renderAddressLines(address)}</p>
            <div className="space-y-1">
              <a
                href={`mailto:${emailText}`}
                className="block cursor-pointer text-neutral-200 hover:text-white transition-colors"
              >
                {emailText}
              </a>
              <p className="text-neutral-300!">{phone}</p>
            </div>
          </div>

          <nav className="text-sm md:text-base">
            <ul className="space-y-2 text-neutral-200">
              {leftLinks.map((link, index) => (
                <li key={link.id ?? `${link.href}-${index}`}>
                  <FooterNavLink label={link.label} href={link.href} />
                </li>
              ))}
            </ul>
          </nav>

          <nav className="text-sm md:text-base md:text-right">
            <ul className="space-y-2 text-neutral-200">
              {rightLinks.map((link, index) => {
                const key = link.id ?? `${link.href}-${index}`;
                const isLinkedIn = link.label.trim().toLowerCase() === "linkedin";
                return (
                  <li key={key}>
                    {isLinkedIn ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-1 cursor-pointer hover:text-white transition-colors"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <FooterNavLink label={link.label} href={link.href} />
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="pt-6 text-sm md:flex md:items-center md:justify-between md:gap-4">
          <p className="text-neutral-300!">{copyrightText}</p>

          <div className="mt-3 flex flex-wrap items-center gap-2 md:mt-0">
            <span className="text-neutral-300!">{websiteByLabel}</span>
            <a
              href={websiteByHref}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center cursor-pointer text-neutral-300! hover:text-neutral-200 transition-colors"
            >
              <span className="relative inline-flex w-max">
                {websiteByName}
                <MdOutlineArrowOutward className="hidden md:block size-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-0 group-hover:translate-x-0.5 absolute -right-5 top-1/2 -translate-y-1/2" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

