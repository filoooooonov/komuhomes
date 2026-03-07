import Link from "next/link";
import { MdOutlineArrowOutward } from "react-icons/md";

export function Footer() {
  return (
    <footer className="relative px-4 lg:px-20 bg-[#0a3523] overflow-hidden">
      <div className="mx-auto flex flex-col gap-10 py-10 md:py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="space-y-3 text-sm text-neutral-200">
            <p className="text-lg font-semibold text-white!">KomuHomes</p>
            <p className="text-neutral-300!">
              Hämeentie 3,
              <br />
              00530 Helsinki, Finland
            </p>
            <div className="space-y-1">
              <a
                href="mailto:hello@komuhomes.com"
                className="block cursor-pointer text-neutral-200 hover:text-white transition-colors"
              >
                hello@komuhomes.com
              </a>
              <p className="text-neutral-300!">+358 44 744 2971</p>
            </div>
          </div>

          <nav className="text-sm md:text-base">
            <ul className="space-y-2 text-neutral-200">
              <li>
                <Link
                  href="/"
                  className="cursor-pointer hover:text-white transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about-us"
                  className="cursor-pointer hover:text-white transition-colors"
                >
                  About us
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="cursor-pointer hover:text-white transition-colors"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/careers"
                  className="cursor-pointer hover:text-white transition-colors"
                >
                  Careers
                </Link>
              </li>
            </ul>
          </nav>

          <nav className="text-sm md:text-base md:text-right">
            <ul className="space-y-2 text-neutral-200">
              <li>
                <Link
                  href="/privacy"
                  className="cursor-pointer hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <a
                  href="https://cdn.prod.website-files.com/64c75adfc70ad5f078d4f8b2/66b9f18c8027922595af3bf2_Komu_Code_of_Conduct.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="cursor-pointer hover:text-white transition-colors"
                >
                  Code of Conduct
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/company/komuhomes"
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1 cursor-pointer hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="pt-6 text-sm md:flex md:items-center md:justify-between md:gap-4">
          <p className="text-neutral-300!">© 2026 Intu Enterprises Oy. All rights reserved.</p>

          <div className="mt-3 flex flex-wrap items-center gap-2 md:mt-0">
            <span className="text-neutral-300!">Website by</span>
            <a
              href="https://alekseifilonov.com"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center cursor-pointer text-neutral-300! hover:text-neutral-200 transition-colors"
            >
              <span className="relative inline-flex w-max">
                Aleksei
                <MdOutlineArrowOutward className="hidden md:block size-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-0 group-hover:translate-x-0.5 absolute -right-5 top-1/2 -translate-y-1/2" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
