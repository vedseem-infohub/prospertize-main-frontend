import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import FranchiseFaq from "../../components/FranchiseFaq";
import JsonLd from "../../components/JsonLd";
import { buildContactHref } from "../../lib/contact-links";
import { buildWebPageSchema } from "../../lib/structured-data";

export const metadata: Metadata = {
  title: "Franchise Operating Systems & Support | ProsPertize",
  description:
    "Practical operating support for franchisors and independent franchisees: operating architecture, SOPs, training pathways, onboarding, and outlet performance.",
};

const FRANCHISOR_ITEMS = [
  "Operating-model and franchise-readiness review",
  "Brand standards, brand bible and operating manuals",
  "Restaurant SOPs, controls and quality routines",
  "Opening and franchisee onboarding systems",
  "Field and corporate training pathways",
  "Operating roles, governance and decision rights",
  "Supply, food-safety and quality-control routines",
  "Field-support visits, performance reviews and corrective actions",
  "Reporting, escalation and ongoing network-support cadence",
];

const FRANCHISEE_ITEMS = [
  "Outlet-level unit economics and cost discipline",
  "Labour deployment, scheduling and team capability",
  "Kitchen, service and guest-experience execution",
  "Inventory, wastage and operating controls",
  "Manager routines and frontline training",
  "Local performance diagnosis and corrective action",
  "Issue escalation and implementation within the franchise agreement",
];

function GoldCta({ href, label }: { href: string; label: string }) {
  const isInternal = href.startsWith("/");
  const className =
    "inline-flex items-center bg-[#d69f38] hover:bg-black text-white text-[14px] md:text-[15px] font-semibold rounded-[9px] p-[5px] pl-[15px] transition-colors duration-300 max-w-full";
  const content = (
    <>
      <span className="text-left leading-snug">{label}</span>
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
    </>
  );

  if (isInternal) {
    return (
      <Link href={href} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {content}
    </a>
  );
}

export default function FranchiseOperatingSystemsPage() {
  const franchiseSchema = buildWebPageSchema({
    path: "/franchise-operating-systems",
    name: "Franchise Operating Systems & Support | ProsPertize",
    description:
      "Practical operating support for franchisors and independent franchisees: operating architecture, SOPs, training pathways, onboarding, and outlet performance.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      {
        name: "Franchise Operating Systems & Support",
        path: "/franchise-operating-systems",
      },
    ],
    image: "/franchise-operating-systems-img.jpg",
    service: {
      name: "Franchise Operating Systems & Support",
      description:
        "Operating architecture, brand standards, SOPs, onboarding systems, and outlet-level support for franchisors and independent franchisees.",
    },
  });

  return (
    <div className="min-h-screen bg-white text-[#3d3d3d] flex flex-col overflow-x-hidden">
      <JsonLd data={franchiseSchema} />
      <Header />
      <main id="main" className="flex-1">
        {/* Hero Split Section matching .hero / .pp-hero-grid */}
        <section
          aria-labelledby="franchise-hero-title"
          className="bg-[#3d3d3d] pt-[124px] pb-[44px] md:pt-[148px] md:pb-[64px] xl:pt-[180px] xl:pb-[72px] mb-[52px] md:mb-[79px]"
        >
          <div className="w-[91%] max-w-[1270px] mx-auto grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-[40px] lg:gap-[56px] items-center">
            <div>
              <nav
                aria-label="Breadcrumb"
                className="text-[13px] text-[#e7e3db] mb-[24px] md:mb-[32px]"
              >
                <Link href="/" className="hover:text-[#d69f38] transition-colors">
                  Home
                </Link>{" "}
                / <span>Franchise Operating Systems &amp; Support</span>
              </nav>

              <p className="text-[#d69f38] font-bold tracking-[1.2px] text-[14px] uppercase mb-[14px] md:mb-[18px]">
                FRANCHISE OPERATING SYSTEMS &amp; SUPPORT
              </p>

              <h1
                id="franchise-hero-title"
                className="text-white text-[32px] sm:text-[40px] lg:text-[48px] font-bold leading-[1.18] mb-[18px] md:mb-[24px] tracking-[-0.015em]"
              >
                Practical operating support for franchisors and independent
                franchisees.
              </h1>

              <p className="text-[#eeeeee] text-[15px] md:text-[18px] leading-[1.65] font-normal">
                Franchisors and individual franchisees need different kinds of
                help. ProsPertize serves both as separate client groups. A
                franchisee does not need to belong to a franchisor we work with;
                a franchisor does not need to engage us to support every outlet
                in its network.
              </p>

              <div className="mt-[28px]">
                <GoldCta
                  href={buildContactHref({
                    service: "Franchise Operating Systems & Support",
                  })}
                  label="Discuss a franchise operating challenge"
                />
              </div>
            </div>

            <figure className="m-0">
              <Image
                src="/franchise-operating-systems-img.jpg"
                alt="Restaurant franchise operating systems and management consultation"
                width={555}
                height={430}
                priority
                className="w-full h-auto block rounded-[13px] aspect-[1.3] object-cover shadow-md"
              />
            </figure>
          </div>
        </section>

        {/* Franchisors Section */}
        <section
          id="franchisors"
          aria-labelledby="franchisors-heading"
          className="scroll-mt-[100px] mb-[52px] md:mb-[79px]"
        >
          <div className="w-[91%] max-w-[1270px] mx-auto ">
            <h2
              id="franchisors-heading"
              className="text-[25px] md:text-[35px] font-bold leading-[1.3] text-[#1c1c1c] mb-[19px] tracking-[-0.01em]"
            >
              For franchisors: build the system and support its operation.
            </h2>
            <p className="text-[16px] leading-[1.7] text-[#3d3d3d] mb-[24px] max-w-[960px]">
              A franchise grows through a model that other people can
              understand, learn, operate and review. We work with franchisors to
              build the operating architecture behind that repeatability and,
              where engaged, remain involved in supporting the network.
            </p>

            <h3 className="text-[20px] md:text-[25px] font-bold text-[#1c1c1c] mt-[28px] mb-[14px]">
              What the work can include
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 md:gap-4 list-none m-0 p-0">
              {FRANCHISOR_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-[11px] border border-[#dedede] bg-[#faf9f5] px-4 py-3.5 text-[15px] md:text-[16px] leading-[1.55] text-[#3d3d3d]"
                >
                  <span
                    className="w-2 h-2 rounded-full bg-[#d69f38] mt-2 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>


          </div>
        </section >

        {/* <section id="franchisors-how-we-work" className="scroll-mt-[100px] mb-[52px] md:mb-[79px]">
          <div className="w-[91%] max-w-[1270px] mx-auto pb-[48px] md:pb-[70px] border-b border-[#dedede]">
            <h3 className="text-[20px] md:text-[25px] font-bold text-[#1c1c1c] mt-[28px] mb-[12px]">
              How we work
            </h3>
            <p className="text-[16px] leading-[1.7] text-[#3d3d3d] mb-[14px] max-w-[960px]">
              The scope is shaped around the brand’s maturity, existing team and
              expansion plan. We work with leadership to identify what needs to
              be built or strengthened, develop usable tools, test them in
              operating conditions where possible, and support adoption. Ongoing
              network support is a separately agreed responsibility.
            </p>
            <p className="text-[16px] leading-[1.7] text-[#3d3d3d] mb-[26px] max-w-[960px]">
              The objective is an operating architecture with clearer standards,
              responsibilities and support routines. Documentation alone is not
              proof that a model is ready to replicate.
            </p>

            <GoldCta
              href="/contact-us"
              label="Discuss franchisor system development"
            />
          </div>
        </section> */}
        <section id="franchisors-how-we-work" className="mb-10 bg-white h-8 w9" >

        </section>


        <section
          aria-labelledby="about-heading"
          className="mb-[52px] md:mb-[79px]"
        >
          <div className="w-[91%] max-w-[1270px] mx-auto flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-0">
            {/* Left Column */}
            <div className="w-full lg:w-[48%]">
              <h3 className="text-[20px] md:text-[25px] font-bold text-[#1c1c1c] mt-[28px] mb-[12px]">
                How we work
              </h3>

              <p className="text-[16px] leading-[1.7] text-[#3d3d3d] mb-[14px] max-w-[960px]">
                The scope is shaped around the brand’s maturity, existing team and
                expansion plan. We work with leadership to identify what needs to
                be built or strengthened, develop usable tools, test them in
                operating conditions where possible, and support adoption. Ongoing
                network support is a separately agreed responsibility.
              </p>
              <p className="text-[16px] leading-[1.7] text-[#3d3d3d] mb-[26px] max-w-[960px]">
                The objective is an operating architecture with clearer standards,
                responsibilities and support routines. Documentation alone is not
                proof that a model is ready to replicate.
              </p>

              {/* <div className="mt-[27px] flex flex-wrap items-center gap-[10px]">
                <Link
                  href="/contact-us"
                  className="inline-flex items-center bg-[#d69f38] hover:bg-black text-white text-[14px] md:text-[15px] font-semibold rounded-[9px] p-[5px] pl-[15px] transition-colors duration-300"
                >
                  <span>Discuss an operating challenge</span>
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

                <a
                  href="#how-we-work"
                  className="inline-flex items-center bg-transparent text-[#3d3d3d] hover:text-[#d69f38] text-[14px] md:text-[15px] font-semibold rounded-[9px] p-[5px] pl-[15px] transition-colors duration-200"
                >
                  <span>See how we work</span>
                  <span
                    className="w-[35px] h-[35px] bg-[#d69f38] rounded-[7px] ml-[14px] inline-flex items-center justify-center shrink-0"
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
                </a>
              </div> */}
              <GoldCta
                href={buildContactHref({
                  stage: "Franchisor / preparing to franchise",
                  support: "Franchisor operating systems",
                  service: "Franchisor Operating Systems",
                })}
                label="Discuss franchisor system development"
              />
            </div>

            {/* Right Column: Editorial Image with Top-Left Gold Gradient Frame */}
            <div className="w-full lg:w-[42%] pl-4 lg:pl-0 lg:ml-[3%] relative">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute left-0 lg:-left-4 top-0 w-full h-[90%] rounded-[16px] bg-gradient-to-b from-[#DAA84C] via-[#DAA84C]/35 to-white"
              />
              <div
                aria-hidden="true"
                className="sm:hidden absolute left-0 top-0 w-[calc(100%-16px)] h-[90%] rounded-[16px] bg-gradient-to-b from-[#DAA84C] via-[#DAA84C]/35 to-white"
              />
              <Image
                src="/About-ProsPertize-img.jpg"
                alt="About ProsPertize Image"
                width={532}
                height={382}
                className="relative z-10 w-full h-auto rounded-[16px] mt-[13px] object-cover block shadow-xs"
              />
            </div>
          </div>
        </section>

        {/* Independent Franchisees Section */}
        <section
          id="franchisees"
          aria-labelledby="franchisees-heading"
          className="scroll-mt-[100px] mb-[52px] md:mb-[79px]"
        >
          <div className="w-[91%] max-w-[1270px] mx-auto pb-[48px] md:pb-[70px] border-b border-[#dedede]">
            <h2
              id="franchisees-heading"
              className="text-[25px] md:text-[35px] font-bold leading-[1.3] text-[#1c1c1c] mb-[19px] tracking-[-0.01em]"
            >
              For independent franchisees: improve performance within the brand
              system.
            </h2>
            <p className="text-[16px] leading-[1.7] text-[#3d3d3d] mb-[24px] max-w-[960px]">
              An individual franchise owner may need practical operating help
              even when the franchisor has already defined the business model. We
              work with franchisees on the factors they can manage, without
              attempting to rewrite the brand’s standards, market positioning or
              franchisor-controlled strategy.
            </p>

            <h3 className="text-[20px] md:text-[25px] font-bold text-[#1c1c1c] mt-[28px] mb-[14px]">
              Where we can help
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 md:gap-4 list-none m-0 p-0 mb-[28px]">
              {FRANCHISEE_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-[11px] border border-[#dedede] bg-[#faf9f5] px-4 py-3.5 text-[15px] md:text-[16px] leading-[1.55] text-[#3d3d3d]"
                >
                  <span
                    className="w-2 h-2 rounded-full bg-[#d69f38] mt-2 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h3 className="text-[20px] md:text-[25px] font-bold text-[#1c1c1c] mt-[28px] mb-[12px]">
              Operating boundaries
            </h3>
            <p className="text-[16px] leading-[1.7] text-[#3d3d3d] mb-[26px] max-w-[960px]">
              We respect the franchisor’s documented standards, operating
              obligations and decision rights. We do not represent the
              franchisor, override brand controls or make changes requiring
              franchisor approval without that approval.
            </p>

            <GoldCta
              href={buildContactHref({
                stage: "Independent franchisee",
                support: "Independent franchisee support",
                service: "Independent Franchisee Support",
              })}
              label="Discuss franchisee operating support"
            />
          </div>
        </section>

        {/* FAQ Accordion Section */}
        <FranchiseFaq />

        {/* Closing Callout Section (.pp-final) */}
        <section
          aria-labelledby="franchise-final-heading"
          className="bg-[#3d3d3d] py-[56px] md:py-[64px] text-white"
        >
          <div className="w-[91%] max-w-[1270px] mx-auto">
            <h2
              id="franchise-final-heading"
              className="text-[25px] md:text-[35px] font-bold leading-[1.3] text-white mb-[14px] tracking-[-0.01em]"
            >
              Tell us which operating responsibility you are carrying.
            </h2>
            <p className="text-[15px] md:text-[18px] leading-[1.7] text-white/95 max-w-[780px] mb-[26px]">
              Whether you are building a franchise system or operating within
              one, describe the challenge. We will identify the most relevant
              starting conversation.
            </p>
            <GoldCta
              href={buildContactHref({
                service: "Franchise Operating Systems & Support",
              })}
              label="Start a conversation"
            />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
