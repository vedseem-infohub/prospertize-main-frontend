"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Who We Help", href: "/who-we-help" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  {
    label: "Franchise Systems",
    href: "/franchise-operating-systems",
  },
  {
    label: "Operational Diagnostics",
    href: "/operational-diagnostics",
  },
  { label: "Insights", href: "/insights" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const isSolidHeader =
    isScrolled ||
    pathname.startsWith("/news") ||
    pathname.startsWith("/category") ||
    pathname.startsWith("/mohammad-anas") ||
    pathname.startsWith("/prabhakar");

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isSolidHeader
          ? "bg-[#3d3d3d] py-3.5 shadow-[0_6px_20px_rgba(0,0,0,0.22)]"
          : "bg-[#3d3d3d] xl:bg-transparent py-3.5 xl:py-8"
        }`}
    >
      <div className="mx-4 sm:mx-6 xl:mx-[43px] flex items-center justify-between gap-4">
        {/* Brand Logo (brightness-0 invert renders logo crisp white on dark header/banner) */}
        <Link
          href="/"
          className="block w-[132px] sm:w-[152px] shrink-0"
          aria-label="ProsPertize Home"
        >
          <Image
            src="/logo.png"
            alt="ProsPertize Logo"
            width={152}
            height={68}
            priority
            className="w-full h-auto block brightness-0 invert"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden xl:block font-sans">
          <ul className="flex items-center gap-7 2xl:gap-9 list-none m-0 p-0">
            {NAV_ITEMS.map((item) => {
              const isInternal = item.href.startsWith("/");
              const isActive = isInternal && pathname === item.href;
              return (
                <li key={item.label}>
                  {isInternal ? (
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`text-[15px] xl:text-[16px] font-normal transition-colors whitespace-nowrap ${isActive
                          ? "text-[#d69f38]"
                          : "text-white hover:text-[#d69f38]"
                        }`}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[15px] xl:text-[16px] font-normal text-white hover:text-[#d69f38] transition-colors whitespace-nowrap"
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right Controls: LinkedIn + Gold Contact CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3.5 shrink-0">
          <a
            href="https://www.linkedin.com/in/fnb-strategy-leader/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Mohammad Anas on LinkedIn"
            className="inline-flex items-center justify-center w-8 h-8 rounded-md text-white hover:text-[#d69f38] transition-colors"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-5 h-5"
              aria-hidden="true"
            >
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
            </svg>
          </a>

          <Link
            href="/contact-us"
            className="hidden sm:inline-flex items-center bg-[#d69f38] hover:bg-black text-white text-[15px] font-semibold rounded-[9px] p-[5px] pl-[15px] transition-colors duration-300 whitespace-nowrap"
          >
            <span>Contact Us</span>
            <span
              className="w-[35px] h-[35px] bg-white rounded-[7px] ml-[14px] inline-flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="#d69f38"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4"
              >
                <path d="M4 10h12M11 5l5 5-5 5" />
              </svg>
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-label="Toggle navigation menu"
            className="xl:hidden w-8 h-8 flex flex-col items-end justify-center gap-1.5 cursor-pointer"
          >
            <span
              className={`block h-[3px] rounded-full bg-[#d69f38] transition-all duration-200 ${isMenuOpen ? "w-7 rotate-45 translate-y-[9px]" : "w-7"
                }`}
            />
            <span
              className={`block h-[3px] rounded-full bg-[#d69f38] transition-all duration-200 ${isMenuOpen ? "w-7 -rotate-45" : "w-5"
                }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {isMenuOpen && (
        <div className="xl:hidden bg-[#d69f38] px-6 py-4 shadow-lg border-t border-white/15">
          <ul className="flex flex-col list-none m-0 p-0">
            {NAV_ITEMS.map((item) => (
              <li
                key={item.label}
                className="border-b border-dashed border-white/40 last:border-b-0"
              >
                {item.href.startsWith("/") ? (
                  <Link
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="block py-2.5 text-[15px] font-semibold text-white"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsMenuOpen(false)}
                    className="block py-2.5 text-[15px] font-semibold text-white"
                  >
                    {item.label}
                  </a>
                )}
              </li>
            ))}
            <li className="pt-3 sm:hidden">
              <Link
                href="/contact-us"
                onClick={() => setIsMenuOpen(false)}
                className="inline-flex items-center bg-black text-white text-[14px] font-semibold rounded-[9px] px-4 py-2.5"
              >
                Contact Us →
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
