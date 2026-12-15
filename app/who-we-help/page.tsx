import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import JsonLd from "../../components/JsonLd";
import { buildWebPageSchema } from "../../lib/structured-data";

export const metadata: Metadata = {
  title: "Who We Help | ProsPertize",
  description:
    "ProsPertize works with restaurant founders, multi-unit operators, franchisors, and independent franchisees who need practical operating judgment, systems, or performance support.",
};

const HELP_GROUPS = [
  {
    title: "Restaurant founders & independent brands",
    description:
      "Building a concept, running an outlet or strengthening an existing restaurant business. We help connect operating strategy, unit economics, team capability and execution.",
    cta: "Explore restaurant services",
    href: "/services",
  },
  {
    title: "Multi-unit restaurant operators",
    description:
      "Managing consistency across outlets, strengthening leadership rhythm, protecting margin and preparing a workable model for controlled growth.",
    cta: "Explore operating services",
    href: "/services",
  },
  {
    title: "Franchisors",
    description:
      "Designing or strengthening franchise operating systems, preparing a replicable model and creating the support routines needed as the network develops.",
    cta: "Explore franchisor support",
    href: "/franchise-operating-systems#franchisors",
  },
  {
    title: "Independent franchisees",
    description:
      "Improving day-to-day outlet performance within the franchisor’s existing standards and decision rights. The franchisor need not be a ProsPertize client.",
    cta: "Explore franchisee support",
    href: "/franchise-operating-systems#franchisees",
  },
];

export default function WhoWeHelpPage() {
  const whoWeHelpSchema = buildWebPageSchema({
    path: "/who-we-help",
    name: "Who We Help | ProsPertize",
    description:
      "ProsPertize works with restaurant founders, multi-unit operators, franchisors, and independent franchisees who need practical operating judgment, systems, or performance support.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Who We Help", path: "/who-we-help" },
    ],
    image: "/banner-blog-detailed.jpg",
  });

  return (
    <div className="min-h-screen bg-white text-[#3d3d3d] flex flex-col overflow-x-hidden">
      <JsonLd data={whoWeHelpSchema} />
      <Header />
      <main id="main" className="flex-1">
        {/* Inner Page Banner matching .banner.inr */}
        <section
          aria-labelledby="who-we-help-banner-title"
          className="relative m-[10px] sm:m-[15px] mt-[94px] sm:mt-[98px] xl:mt-[15px] mb-[52px] md:mb-[79px] rounded-[15px] overflow-hidden bg-black shadow-[0_0_9px_rgba(0,0,0,0.16)]"
        >
          <div className="relative h-[280px] sm:h-[380px] lg:h-[489px] w-full flex items-center">
            <Image
              src="/banner-blog-detailed.jpg"
              alt="Who We Help"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/20"
            />
            <div className="relative z-10 w-[91%] max-w-[1270px] mx-auto pt-6 xl:pt-14">
              <h1
                id="who-we-help-banner-title"
                className="text-[32px] sm:text-[42px] md:text-[50px] font-bold leading-[1.2] text-white"
              >
                Who We Help
              </h1>
            </div>
          </div>
        </section>

        {/* Audience List Section matching .service.list */}
        <section
          aria-labelledby="who-we-help-list-heading"
          className="mb-[52px] md:mb-[79px]"
        >
          <div className="w-[91%] max-w-[1270px] mx-auto">
            <div className="mb-[30px] md:mb-[38px]">
              <h2
                id="who-we-help-list-heading"
                className="text-[25px] md:text-[35px] font-bold leading-[1.3] text-[#1c1c1c] tracking-[-0.01em]"
              >
                Different restaurant businesses. Different operating pressures.
              </h2>
              <p className="mt-3 text-[16px] leading-[1.7] text-[#3d3d3d] font-normal max-w-[820px]">
                ProsPertize works with owners and leadership teams who need
                practical operating judgment, systems or performance support.
                The right engagement depends on the responsibility they carry
                and the problem they need to resolve.
              </p>
            </div>

            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-[25px] list-none m-0 p-0">
              {HELP_GROUPS.map((item) => {
                const isInternal = item.href.startsWith("/");
                const cardBody = (
                  <>
                    <div className="pt-[10px]">
                      <h3 className="text-[20px] md:text-[24px] font-bold leading-[1.3] text-[#1c1c1c] mb-[8px]">
                        {item.title}
                      </h3>
                      <p className="text-[16px] leading-[1.45] text-[#3d3d3d] font-normal">
                        {item.description}
                      </p>
                    </div>

                    <span className="mt-6 inline-flex items-center justify-between sm:justify-start text-[#d69f38] text-[15px] font-semibold group-hover:text-[#1c1c1c] transition-colors">
                      <span>{item.cta}</span>
                      <span
                        className="w-[35px] h-[35px] bg-[#d69f38] group-hover:bg-black rounded-[7px] ml-[14px] inline-flex items-center justify-center shrink-0 transition-colors"
                        aria-hidden="true"
                      >
                        <svg
                          viewBox="0 0 20 20"
                          fill="none"
                          stroke="#ffffff"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="w-4 h-4"
                        >
                          <path d="M4 10h12M11 5l5 5-5 5" />
                        </svg>
                      </span>
                    </span>
                  </>
                );

                return (
                  <li key={item.title} className="flex">
                    {isInternal ? (
                      <Link
                        href={item.href}
                        className="group w-full flex flex-col justify-between bg-white rounded-[10px] p-[20px] pb-[22px] shadow-[0_0_9px_rgba(0,0,0,0.12)] hover:-translate-y-1 hover:shadow-[0_8px_22px_rgba(0,0,0,0.14)] transition-all duration-200"
                      >
                        {cardBody}
                      </Link>
                    ) : (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group w-full flex flex-col justify-between bg-white rounded-[10px] p-[20px] pb-[22px] shadow-[0_0_9px_rgba(0,0,0,0.12)] hover:-translate-y-1 hover:shadow-[0_8px_22px_rgba(0,0,0,0.14)] transition-all duration-200"
                      >
                        {cardBody}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 md:mt-10 flex justify-center">
              <Link
                href="/contact-us"
                className="inline-flex items-center bg-[#d69f38] hover:bg-black text-white text-[14px] md:text-[15px] font-semibold rounded-[9px] p-[5px] pl-[15px] transition-colors duration-300"
              >
                <span>Discuss your operating situation</span>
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
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
