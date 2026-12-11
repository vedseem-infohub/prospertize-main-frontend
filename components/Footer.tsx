import Image from "next/image";
import Link from "next/link";

const FOOTER_LINKS = [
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
  { label: "Contact Us", href: "https://prospertize.com/contact-us/" },
];

export default function Footer() {
  return (
    <footer className="bg-[#f5f1e6] pt-[34px] md:pt-[64px] pb-0 border-t border-black/15">
      <div className="w-[91%] max-w-[1270px] mx-auto flex flex-col lg:flex-row justify-between items-stretch">
        {/* Left Column: Brand Summary */}
        <div className="w-full lg:w-[37%]">
          <Link
            href="/"
            className="inline-block w-[150px] mb-[14px]"
            aria-label="ProsPertize Home"
          >
            <Image
              src="/logo.png"
              alt="ProsPertize Logo"
              width={150}
              height={68}
              className="w-full h-auto block"
            />
          </Link>

          <p className="text-[16px] leading-[1.7] text-[#3d3d3d] font-normal">
            <b className="block text-[18px] md:text-[20px] leading-[1.5] text-black font-bold mb-[5px]">
              ProsPertize is a principal-led restaurant operating advisory firm
            </b>
            working alongside founders, franchisors and independent franchisees
            to strengthen operating judgment, systems and execution.
          </p>

          <a
            href="https://prospertize.com/contact-us/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-[22px] lg:mt-[30px] inline-flex items-center gap-3 text-[#d69f38] hover:text-black text-[15px] font-semibold underline underline-offset-4 transition-colors"
          >
            <span>Discuss an operating challenge</span>
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4 shrink-0"
              aria-hidden="true"
            >
              <path d="M4 10h12M11 5l5 5-5 5" />
            </svg>
          </a>
        </div>

        {/* Middle Column: Navigation */}
        <div className="w-full lg:w-[37%]">
          <div className="border-y border-black/20 py-[22px] my-[24px] lg:my-0 lg:py-0 lg:border-y-0 lg:border-x lg:border-black/20 lg:px-[40px] h-full">
            <h3 className="text-[20px] md:text-[22px] font-bold text-[#d69f38] mb-[12px] md:mb-[19px]">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-y-[9px] gap-x-4 list-none m-0 p-0">
              {FOOTER_LINKS.map((item) => (
                <li key={item.label}>
                  {item.href.startsWith("/") ? (
                    <Link
                      href={item.href}
                      className="text-[15px] md:text-[16px] text-[#3d3d3d] hover:text-[#d69f38] transition-colors"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[15px] md:text-[16px] text-[#3d3d3d] hover:text-[#d69f38] transition-colors"
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column: Get in Touch */}
        <div className="w-full lg:w-[20%]">
          <h3 className="text-[20px] md:text-[22px] font-bold text-[#d69f38] mb-[12px] md:mb-[19px]">
            Get in Touch
          </h3>
          <ul className="flex flex-col gap-3 list-none m-0 p-0">
            <li>
              <a
                href="tel:+919899877866"
                className="inline-flex items-center gap-2.5 text-[15px] md:text-[16px] text-[#3d3d3d] hover:text-[#d69f38] transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#d69f38"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-[17px] h-[17px] shrink-0"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>+91 9899 87 7866</span>
              </a>
            </li>
            <li>
              <a
                href="mailto:care@prospertize.com"
                className="inline-flex items-center gap-2.5 text-[15px] md:text-[16px] text-[#3d3d3d] hover:text-[#d69f38] transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#d69f38"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-[17px] h-[17px] shrink-0"
                  aria-hidden="true"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>care@prospertize.com</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright */}
      <p className="border-t border-black/20 px-5 py-5 mt-[28px] lg:mt-[50px] text-center text-[14px] md:text-[16px] leading-[1.6] text-[#3d3d3d]">
        Strategy that can survive Friday night.
        <br />
        Copyright &copy; 2026 ProsPertize. All Rights Reserved.
      </p>
    </footer>
  );
}
