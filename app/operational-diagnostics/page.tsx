import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import FaqAccordion, { type FaqItem } from "../../components/FaqAccordion";
import JsonLd from "../../components/JsonLd";
import { buildContactHref } from "../../lib/contact-links";
import { buildWebPageSchema } from "../../lib/structured-data";

export const metadata: Metadata = {
  title: "Operational Diagnostics | ProsPertize",
  description:
    "Operational Diagnostics before operating decisions: diagnose execution, unit economics, channels, people, guest experience, and scale readiness.",
};

const DIAGNOSE_DIMENSIONS = [
  {
    title: "Execution Reality",
    description:
      "How service, kitchen, managers, shifts, standards, and handovers actually perform during pressure.",
  },
  {
    title: "Unit Economics Reality",
    description:
      "Whether sales convert into contribution after food cost, labour, discounts, delivery, wastage, and overhead behaviour.",
  },
  {
    title: "Channel Reality",
    description:
      "How dine-in, delivery, takeaway, direct ordering, aggregators, and promotions affect margin and operating load.",
  },
  {
    title: "People and Leadership Reality",
    description:
      "Where founder dependency, manager capability, ownership, training gaps, and decision rights affect performance.",
  },
  {
    title: "Guest and Experience Reality",
    description:
      "What guests experience across order flow, speed, accuracy, consistency, service recovery, and repeatability.",
  },
  {
    title: "Scale Reality",
    description:
      "Whether the brand can grow without multiplying weak systems, weak controls, and inconsistent outlet behaviour.",
  },
];

const DIAGNOSTIC_LAYERS = [
  {
    title: "Symptoms",
    description:
      "Visible problems such as complaints, delays, losses, inconsistency, pressure, or weak performance.",
  },
  {
    title: "Patterns",
    description:
      "The repeated behaviours and operating situations behind recurring breakdowns.",
  },
  {
    title: "Root Causes",
    description:
      "The system gaps, capability gaps, decision gaps, and control gaps creating the issue.",
  },
  {
    title: "Pathway",
    description:
      "What should be fixed, built, redesigned, stabilised, or scaled first.",
  },
];

const BEST_FIT_ITEMS = [
  "Founders unsure what is really blocking performance.",
  "Restaurants where sales are present but profit is weak.",
  "Brands preparing to expand but unsure whether the operating base is ready.",
  "Teams struggling with consistency, execution, or accountability.",
  "Concepts that need clarity before deeper strategy or investment.",
];

const DIAGNOSTIC_PATHWAYS = [
  {
    title: "Founder Operating Reality Diagnostic",
    description:
      "For founders who need to understand what is really happening before deciding what to fix.",
    href: "/founder-operating-reality-diagnostic",
  },
  {
    title: "Concept-to-Operating Model Blueprint",
    description:
      "For founders building from idea stage who need to turn concept into an executable operating model.",
    href: "/concept-to-operating-model-blueprint",
  },
  {
    title: "Restaurant Operating Strategy Blueprint",
    description:
      "For brands that need a clear operating model across concept, menu, service, channels, team, and economics.",
    href: "/restaurant-operating-strategy-blueprint",
  },
  {
    title: "Boardroom-to-Floor Execution System",
    description:
      "For teams that understand the plan but struggle to execute consistently during real service pressure.",
    href: "/boardroom-to-floor-execution",
  },
  {
    title: "Unit Economics & Margin Discipline Audit",
    description:
      "For restaurants where sales, cost, labour, discounts, delivery, or pricing are not converting into contribution.",
    href: "/unit-economics",
  },
  {
    title: "Scale Readiness Diagnostic",
    description:
      "For brands preparing to expand, franchise, or add outlets without multiplying hidden weaknesses.",
    href: "/scale-readiness",
  },
];

const DIAGNOSTICS_FAQS: FaqItem[] = [
  {
    question: "What is Operational Diagnostics?",
    answer:
      "Operational Diagnostics is ProsPertize’s method for reading restaurant operating reality before recommending strategy, systems, recovery, margin action, or scale.",
  },
  {
    question: "Is this the same as a normal audit?",
    answer:
      "The purpose is to understand why operating problems occur and what should change. We examine patterns, working conditions, decisions and controls, alongside the available performance information. The scope may complement a compliance, financial or standards audit; it does not replace specialist assurance.",
  },
  {
    question: "When should a founder use Operational Diagnostics?",
    answer:
      "Use it when performance feels unclear, when problems keep repeating, when growth is being considered, or when the founder needs a clear pathway before investing more money or effort.",
  },
  {
    question: "Is it only for troubled restaurants?",
    answer:
      "No. It is useful for early concepts, operating restaurants, profitable brands, recovering units, and brands preparing to scale.",
  },
  {
    question: "What happens after the diagnostic?",
    answer:
      "The diagnostic identifies the right pathway. That may be operating strategy, execution discipline, margin control, recovery, concept-to-operating model work, or scale readiness.",
  },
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

export default function OperationalDiagnosticsPage() {
  const diagnosticsSchema = buildWebPageSchema({
    path: "/operational-diagnostics",
    name: "Operational Diagnostics | ProsPertize",
    description:
      "Operational Diagnostics before operating decisions: diagnose execution, unit economics, channels, people, guest experience, and scale readiness.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Operational Diagnostics", path: "/operational-diagnostics" },
    ],
    image: "/operational-diagnostics-banner.jpg",
    service: {
      name: "Operational Diagnostics",
      description:
        "Structured restaurant operational diagnostics across execution reality, unit economics, channels, people capability, guest experience, and scale readiness.",
    },
  });

  return (
    <div className="min-h-screen bg-white text-[#3d3d3d] flex flex-col overflow-x-hidden">
      <JsonLd data={diagnosticsSchema} />
      <Header />
      <main id="main" className="flex-1">
        {/* Hero Split Section */}
        <section
          aria-labelledby="diagnostics-hero-title"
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
                / <span>Operational Diagnostics</span>
              </nav>

              <p className="text-[#d69f38] font-bold tracking-[1.2px] text-[14px] uppercase mb-[14px] md:mb-[18px]">
                PROSPERTIZE SIGNATURE METHOD
              </p>

              <h1
                id="diagnostics-hero-title"
                className="text-white text-[32px] sm:text-[40px] lg:text-[48px] font-bold leading-[1.18] mb-[18px] md:mb-[24px] tracking-[-0.015em]"
              >
                Operational Diagnostics before operating decisions.
              </h1>

              <p className="text-[#eeeeee] text-[15px] md:text-[18px] leading-[1.65] font-normal">
                Most restaurant problems show up as sales, cost, staff, service,
                delivery, or consistency issues. Operational Diagnostics looks
                beneath the symptoms to find the operating patterns, behaviours,
                systems, and decisions creating them.
              </p>

              <div className="mt-[28px] flex flex-col items-start gap-[20px]">
                <GoldCta
                  href={buildContactHref({
                    support: "Restaurant operating advisory",
                    service: "Operational Diagnostics",
                  })}
                  label="Discuss this challenge"
                />
                <a
                  href="#diagnostic-pathways"
                  className="text-[#f2cc83] hover:text-white font-bold underline underline-offset-4 text-[15px] inline-flex items-center gap-2 transition-colors"
                >
                  <span>Explore the Diagnostic Pathways</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>

            <figure className="m-0">
              <Image
                src="/operational-diagnostics-banner.jpg"
                alt="Operational Diagnostics"
                width={555}
                height={430}
                priority
                className="w-full h-auto block rounded-[13px] aspect-[1.3] object-cover shadow-md"
              />
            </figure>
          </div>
        </section>

        {/* Section 1: Why diagnosis comes first */}
        <section
          aria-labelledby="why-diagnosis-heading"
          className="mb-[52px] md:mb-[79px]"
        >
          <div className="w-[91%] max-w-[1270px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-4 lg:gap-[70px] items-start">
            <h2
              id="why-diagnosis-heading"
              className="text-[25px] md:text-[35px] font-bold leading-[1.3] text-[#1c1c1c] tracking-[-0.01em]"
            >
              Why diagnosis comes first
            </h2>
            <p className="text-[16px] leading-[1.7] text-[#3d3d3d] font-normal">
              A restaurant can look busy and still be weak underneath. A brand
              can grow sales while losing margin. A team can follow SOPs and
              still fail under pressure. Operational Diagnostics gives founders
              a clear reading of what is really happening before they invest
              more time, money, people, or expansion effort.
            </p>
          </div>
        </section>

        {/* Section 2: What we diagnose (cream cards grid) */}
        <section
          aria-labelledby="what-we-diagnose-heading"
          className="bg-[#f5f1e6] py-[44px] md:py-[74px] mb-[52px] md:mb-[79px]"
        >
          <div className="w-[91%] max-w-[1270px] mx-auto">
            <h2
              id="what-we-diagnose-heading"
              className="text-[25px] md:text-[35px] font-bold leading-[1.3] text-[#1c1c1c] tracking-[-0.01em]"
            >
              What we diagnose
            </h2>
            <p className="mt-2.5 text-[16px] leading-[1.7] text-[#3d3d3d] font-normal">
              We diagnose the operating reality behind visible business
              symptoms.
            </p>

            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[12px] md:gap-[22px] mt-[28px] list-none p-0">
              {DIAGNOSE_DIMENSIONS.map((item) => (
                <li key={item.title} className="flex">
                  <div className="w-full rounded-[13px] bg-white px-[21px] py-[27px]">
                    <h3 className="text-[18px] md:text-[21px] font-bold leading-[1.35] text-[#1c1c1c] mb-[8px]">
                      {item.title}
                    </h3>
                    <p className="text-[16px] leading-[1.65] text-[#3d3d3d] font-normal">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Section 3: What the diagnostic separates (4 bordered cards) */}
        <section
          aria-labelledby="what-diagnostic-separates-heading"
          className="mb-[52px] md:mb-[79px]"
        >
          <div className="w-[91%] max-w-[1270px] mx-auto">
            <h2
              id="what-diagnostic-separates-heading"
              className="text-[25px] md:text-[35px] font-bold leading-[1.3] text-[#1c1c1c] tracking-[-0.01em]"
            >
              What the diagnostic separates
            </h2>

            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[12px] md:gap-[22px] mt-[28px] list-none p-0">
              {DIAGNOSTIC_LAYERS.map((item) => (
                <li key={item.title} className="flex">
                  <div className="w-full rounded-[13px] bg-white border border-[#dedede] px-[21px] py-[27px]">
                    <h3 className="text-[18px] md:text-[21px] font-bold leading-[1.35] text-[#1c1c1c] mb-[8px]">
                      {item.title}
                    </h3>
                    <p className="text-[16px] leading-[1.65] text-[#3d3d3d] font-normal">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Section 4: Best fit (cream checklist) */}
        <section
          aria-labelledby="best-fit-heading"
          className="bg-[#f5f1e6] py-[48px] md:py-[64px] mb-[52px] md:mb-[79px]"
        >
          <div className="w-[91%] max-w-[1270px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-4 lg:gap-[70px] items-start">
            <h2
              id="best-fit-heading"
              className="text-[25px] md:text-[35px] font-bold leading-[1.3] text-[#1c1c1c] tracking-[-0.01em]"
            >
              Best fit
            </h2>

            <ul className="list-none m-0 p-0">
              {BEST_FIT_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 py-4 border-b border-[#e4dfd5] last:border-b-0 text-[15px] md:text-[18px] leading-[1.55] text-[#3d3d3d]"
                >
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="#d69f38"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4 mt-1.5 shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M4 10.5l4 4 8-9" />
                  </svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Section 5: Diagnostic pathways */}
        <section
          id="diagnostic-pathways"
          aria-labelledby="diagnostic-pathways-heading"
          className="scroll-mt-[100px] mb-[52px] md:mb-[79px]"
        >
          <div className="w-[91%] max-w-[1270px] mx-auto">
            <h2
              id="diagnostic-pathways-heading"
              className="text-[25px] md:text-[35px] font-bold leading-[1.3] text-[#1c1c1c] tracking-[-0.01em]"
            >
              Diagnostic pathways
            </h2>
            <p className="mt-2.5 text-[16px] leading-[1.7] text-[#3d3d3d] font-normal">
              Operational Diagnostics leads to the right next pathway, not a
              generic solution.
            </p>

            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[12px] md:gap-[22px] mt-[28px] list-none p-0">
              {DIAGNOSTIC_PATHWAYS.map((pathway) => (
                <li key={pathway.title} className="flex">
                  <div className="w-full flex flex-col justify-between rounded-[13px] bg-white border border-[#dedede] px-[21px] py-[27px]">
                    <div>
                      <h3 className="text-[18px] md:text-[21px] font-bold leading-[1.35] text-[#1c1c1c] mb-[8px]">
                        {pathway.title}
                      </h3>
                      <p className="text-[16px] leading-[1.65] text-[#3d3d3d] font-normal">
                        {pathway.description}
                      </p>
                    </div>

                    <div className="pt-5">
                      {pathway.href.startsWith("/") ? (
                        <Link
                          href={pathway.href}
                          className="text-[#805b19] hover:text-[#d69f38] font-bold underline underline-offset-4 text-[15px] inline-flex items-center gap-2 transition-colors"
                        >
                          <span>Explore pathway</span>
                          <span aria-hidden="true">→</span>
                        </Link>
                      ) : (
                        <a
                          href={pathway.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#805b19] hover:text-[#d69f38] font-bold underline underline-offset-4 text-[15px] inline-flex items-center gap-2 transition-colors"
                        >
                          <span>Explore pathway</span>
                          <span aria-hidden="true">→</span>
                        </a>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Section 6: FAQ Accordion */}
        <FaqAccordion
          items={DIAGNOSTICS_FAQS}
          sectionId="diagnostics-faq"
          headingId="diagnostics-faq-heading"
        />

        {/* Section 7: Final Dark Callout (.pp-final) */}
        <section
          aria-labelledby="diagnostics-final-heading"
          className="bg-[#3d3d3d] py-[56px] md:py-[64px] text-white"
        >
          <div className="w-[91%] max-w-[1270px] mx-auto">
            <h2
              id="diagnostics-final-heading"
              className="text-[25px] md:text-[35px] font-bold leading-[1.3] text-white mb-[14px] tracking-[-0.01em]"
            >
              Start with operating reality.
            </h2>
            <p className="text-[15px] md:text-[18px] leading-[1.7] text-white/95 max-w-[780px] mb-[26px]">
              Before deciding what to fix, build, or scale, understand what is
              really happening inside the restaurant.
            </p>
            <GoldCta
              href={buildContactHref({
                support: "Restaurant operating advisory",
                service: "Operational Diagnostics",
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
