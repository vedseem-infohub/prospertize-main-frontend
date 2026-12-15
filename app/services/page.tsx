import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import JsonLd from "../../components/JsonLd";
import { buildWebPageSchema } from "../../lib/structured-data";

export const metadata: Metadata = {
  title: "Services | ProsPertize",
  description:
    "Explore ProsPertize service pathways across restaurant operating strategy, operational diagnostics, unit economics audits, boardroom-to-floor execution, scale readiness, and franchise systems.",
};

const SERVICE_PATHWAYS = [
  {
    title: "Concept-to-Operating Model Blueprint",
    description:
      "For founders building from idea stage who need to convert concept, menu, service style, channels, kitchen logic, and financial assumptions into an executable restaurant operating model.",
    cta: "Explore Concept Blueprint",
    href: "/concept-to-operating-model-blueprint",
    image: "/concept-to-operating-model-blueprint-banner.jpg",
    alt: "Concept-to-Operating Model Blueprint",
  },

  {
    title: "Franchise Operating Systems & Support",
    description:
      "For franchisors building replicable operating architecture and network support systems, and for independent franchisees improving outlet performance within existing brand standards. Two distinct engagement pathways.",
    cta: "Explore franchise support",
    href: "/franchise-operating-systems",
    image: "/franchise-operating-systems-img.jpg",
    alt: "Franchise Operating Systems & Support",
  },
  {
    title: "Founder Operating Reality Diagnostic",
    description:
      "For founders who need to understand what is really happening before deciding what to fix.",
    cta: "Start Diagnostic",
    href: "/founder-operating-reality-diagnostic",
    image: "/founder-operating-reality-diagnostic-banner.jpg",
    alt: "Founder Operating Reality Diagnostic",
  },
  {
    title: "Unit Economics & Margin Discipline Audit",
    description:
      "Diagnose unit-level profitability, uncover margin leaks, and strengthen the cost and pricing levers that drive sustainable growth.",
    cta: "Explore Unit Economics",
    href: "/unit-economics",
    image: "/unit-economics-margin-discipline-audit-banner.jpg",
    alt: "Unit Economics & Margin Discipline Audit",
  },
  {
    title: "Boardroom-to-Floor Execution",
    description:
      "Turn strategy, SOPs, and leadership intent into daily operating discipline.",
    cta: "Explore Execution",
    href: "/boardroom-to-floor-execution",
    image: "/boardroom-to-floor-execution-banner.jpg",
    alt: "Boardroom-to-Floor Execution",
  },
  {
    title: "Scale Readiness",
    description:
      "Assess whether the brand can grow without multiplying weak systems.",
    cta: "Explore Scale Readiness",
    href: "/scale-readiness",
    image: "/scale-readiness-diagnostic-banner.jpg",
    alt: "Scale Readiness",
  },
  {
    title: "Restaurant Operating Strategy Blueprint",
    description:
      "For brands that need to align concept, menu, service, channels, team structure, unit economics, and execution into one practical operating model.",
    cta: "Explore",
    href: "/restaurant-operating-strategy-blueprint",
    image: "/restaurant-operating-strategy-blueprint-banner.jpg",
    alt: "Restaurant Operating Strategy Blueprint",
  },
];

export default function ServicesPage() {
  const servicesSchema = buildWebPageSchema({
    path: "/services",
    name: "Services | ProsPertize",
    description:
      "Explore ProsPertize service pathways across restaurant operating strategy, operational diagnostics, unit economics audits, boardroom-to-floor execution, scale readiness, and franchise systems.",
    pageType: "CollectionPage",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    image: "/banner-blog-detailed.jpg",
  });

  return (
    <div className="min-h-screen bg-white text-[#3d3d3d] flex flex-col overflow-x-hidden">
      <JsonLd data={servicesSchema} />
      <Header />
      <main id="main" className="flex-1">
        {/* Inner Banner (.banner.inr) */}
        <section
          aria-labelledby="services-banner-title"
          className="relative m-[10px] sm:m-[15px] mt-[94px] sm:mt-[98px] xl:mt-[15px] mb-[52px] md:mb-[79px] rounded-[15px] overflow-hidden bg-black shadow-[0_0_9px_rgba(0,0,0,0.16)]"
        >
          <div className="relative h-[280px] sm:h-[380px] lg:h-[489px] w-full flex items-center">
            <Image
              src="/banner-blog-detailed.jpg"
              alt="Services"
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
                id="services-banner-title"
                className="text-[32px] sm:text-[42px] md:text-[50px] font-bold leading-[1.2] text-white"
              >
                Services
              </h1>
            </div>
          </div>
        </section>

        {/* Service Pathways Grid (.service.list) */}
        <section
          aria-labelledby="services-list-heading"
          className="mb-[52px] md:mb-[79px]"
        >
          <div className="w-[91%] max-w-[1270px] mx-auto">
            <div className="mb-[30px] md:mb-[38px]">
              <h2
                id="services-list-heading"
                className="text-[25px] md:text-[35px] font-bold leading-[1.3] text-[#1c1c1c] tracking-[-0.01em]"
              >
                Start with the business problem.
                <br />
                Then choose the right operating pathway.
              </h2>
              <p className="mt-3 text-[16px] leading-[1.7] text-[#3d3d3d] font-normal max-w-[920px]">
                Some businesses need a stronger operating model. Others need to
                understand weak margins, close execution gaps, prepare to grow
                or build a franchise operating system. These pathways describe
                where ProsPertize can become involved; the right starting point
                depends on the business, not a predefined sales package.
              </p>
            </div>

            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-[25px] list-none m-0 p-0">
              {SERVICE_PATHWAYS.map((item) => {
                const isInternal = item.href.startsWith("/");
                const cardBody = (
                  <>
                    <div>
                      <div className="w-full overflow-hidden rounded-[6px] bg-black">
                        <Image
                          src={item.image}
                          alt={item.alt}
                          width={555}
                          height={430}
                          className="w-full h-[186px] object-cover rounded-[6px] block group-hover:scale-[1.02] transition-transform duration-300"
                        />
                      </div>

                      <div className="px-[8px] pt-[18px]">
                        <h3 className="text-[20px] md:text-[23px] font-bold leading-[1.3] text-[#1c1c1c] mb-[8px]">
                          {item.title}
                        </h3>
                        <p className="text-[16px] leading-[1.45] text-[#3d3d3d] font-normal">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div className="px-[8px] pt-5">
                      <span className="inline-flex items-center text-[#d69f38] text-[15px] font-semibold group-hover:text-[#1c1c1c] transition-colors">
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
                    </div>
                  </>
                );

                return (
                  <li key={item.title} className="flex">
                    {isInternal ? (
                      <Link
                        href={item.href}
                        className="group w-full flex flex-col justify-between bg-white rounded-[10px] p-[12px] pb-[20px] shadow-[0_0_9px_rgba(0,0,0,0.12)] hover:-translate-y-1 hover:shadow-[0_8px_22px_rgba(0,0,0,0.14)] transition-all duration-200"
                      >
                        {cardBody}
                      </Link>
                    ) : (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group w-full flex flex-col justify-between bg-white rounded-[10px] p-[12px] pb-[20px] shadow-[0_0_9px_rgba(0,0,0,0.12)] hover:-translate-y-1 hover:shadow-[0_8px_22px_rgba(0,0,0,0.14)] transition-all duration-200"
                      >
                        {cardBody}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
