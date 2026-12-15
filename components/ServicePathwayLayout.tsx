import Image from "next/image";
import Link from "next/link";
import Header from "./Header";
import Footer from "./Footer";
import FaqAccordion, { type FaqItem } from "./FaqAccordion";
import JsonLd from "./JsonLd";
import { buildContactHref } from "../lib/contact-links";
import { buildWebPageSchema } from "../lib/structured-data";

export interface PathwayCard {
  title: string;
  description: string;
}

export interface RelatedPathway {
  label: string;
  href: string;
}

export interface ServicePathwayConfig {
  path?: string;
  idPrefix: string;
  breadcrumbLabel: string;
  eyebrow: string;
  title: string;
  lead: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryLinkLabel: string;
  secondaryLinkHref: string;
  bannerImage: string;
  bannerAlt: string;
  introHeading: string;
  introBody: string;
  bestFitHeading?: string;
  bestFitCards: PathwayCard[];
  studyHeading: string;
  studyItems: Array<string | PathwayCard>;
  studyVariant?: "checklist" | "cards";
  deliverablesHeading?: string;
  deliverables: PathwayCard[];
  deliverablesVariant?: "checklist" | "cards";
  howItWorksHeading: string;
  howItWorksCards: PathwayCard[];
  faqs: FaqItem[];
  faqCtaLabel?: string;
  faqCtaHref?: string;
  finalHeading: string;
  finalBody: string;
  finalCtaLabel?: string;
  finalCtaHref?: string;
  relatedPathways: RelatedPathway[];
}

function GoldCta({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center bg-[#d69f38] hover:bg-black text-white text-[14px] md:text-[15px] font-semibold rounded-[9px] p-[5px] pl-[15px] transition-colors duration-300 max-w-full"
    >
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
    </Link>
  );
}

function GoldCheckIcon() {
  return (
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
  );
}

/** Shared layout for ProsPertize pathway and diagnostic detail pages. */
export default function ServicePathwayLayout({
  config,
}: {
  config: ServicePathwayConfig;
}) {
  const {
    path,
    idPrefix,
    breadcrumbLabel,
    eyebrow,
    title,
    lead,
    primaryCtaLabel = "Discuss this challenge",
    primaryCtaHref,
    secondaryLinkLabel,
    secondaryLinkHref,
    bannerImage,
    bannerAlt,
    introHeading,
    introBody,
    bestFitHeading = "Best fit",
    bestFitCards,
    studyHeading,
    studyItems,
    studyVariant = "checklist",
    deliverablesHeading = "What you get",
    deliverables,
    deliverablesVariant = "checklist",
    howItWorksHeading,
    howItWorksCards,
    faqs,
    faqCtaLabel,
    faqCtaHref,
    finalHeading,
    finalBody,
    finalCtaLabel = "Start a conversation",
    finalCtaHref,
    relatedPathways,
  } = config;

  const serviceContactHref = buildContactHref({
    support: "Restaurant operating advisory",
    service: breadcrumbLabel,
  });
  const resolvedPrimaryCtaHref = primaryCtaHref ?? serviceContactHref;
  const resolvedFinalCtaHref = finalCtaHref ?? serviceContactHref;

  const pageSchema = path
    ? buildWebPageSchema({
        path,
        name: `${breadcrumbLabel} | ProsPertize`,
        description: lead,
        breadcrumbs: [
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: breadcrumbLabel, path },
        ],
        image: bannerImage,
        service: {
          name: breadcrumbLabel,
          description: lead,
        },
      })
    : null;

  return (
    <div className="min-h-screen bg-white text-[#3d3d3d] flex flex-col overflow-x-hidden">
      {pageSchema && <JsonLd data={pageSchema} />}
      <Header />
      <main id="main" className="flex-1">
        {/* Hero Split Section */}
        <section
          aria-labelledby={`${idPrefix}-hero-title`}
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
                / <span>{breadcrumbLabel}</span>
              </nav>

              <p className="text-[#d69f38] font-bold tracking-[1.2px] text-[14px] uppercase mb-[14px] md:mb-[18px]">
                {eyebrow}
              </p>

              <h1
                id={`${idPrefix}-hero-title`}
                className="text-white text-[32px] sm:text-[40px] lg:text-[48px] font-bold leading-[1.18] mb-[18px] md:mb-[24px] tracking-[-0.015em]"
              >
                {title}
              </h1>

              <p className="text-[#eeeeee] text-[15px] md:text-[18px] leading-[1.65] font-normal">
                {lead}
              </p>

              <div className="mt-[28px] flex flex-col items-start gap-[20px]">
                <GoldCta href={resolvedPrimaryCtaHref} label={primaryCtaLabel} />
                <Link
                  href={secondaryLinkHref}
                  className="text-[#f2cc83] hover:text-white font-bold underline underline-offset-4 text-[15px] inline-flex items-center gap-2 transition-colors"
                >
                  <span>{secondaryLinkLabel}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            <figure className="m-0">
              <Image
                src={bannerImage}
                alt={bannerAlt}
                width={555}
                height={430}
                priority
                className="w-full h-auto block rounded-[13px] aspect-[1.3] object-cover shadow-md"
              />
            </figure>
          </div>
        </section>

        {/* Section 1: Intro */}
        <section
          aria-labelledby={`${idPrefix}-intro-heading`}
          className="mb-[52px] md:mb-[79px]"
        >
          <div className="w-[91%] max-w-[1270px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-4 lg:gap-[70px] items-start">
            <h2
              id={`${idPrefix}-intro-heading`}
              className="text-[25px] md:text-[35px] font-bold leading-[1.3] text-[#1c1c1c] tracking-[-0.01em]"
            >
              {introHeading}
            </h2>
            <p className="text-[16px] leading-[1.7] text-[#3d3d3d] font-normal">
              {introBody}
            </p>
          </div>
        </section>

        {/* Section 2: Best fit */}
        <section
          aria-labelledby={`${idPrefix}-best-fit-heading`}
          className="bg-[#f5f1e6] py-[44px] md:py-[74px] mb-[52px] md:mb-[79px]"
        >
          <div className="w-[91%] max-w-[1270px] mx-auto">
            <h2
              id={`${idPrefix}-best-fit-heading`}
              className="text-[25px] md:text-[35px] font-bold leading-[1.3] text-[#1c1c1c] tracking-[-0.01em]"
            >
              {bestFitHeading}
            </h2>

            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[12px] md:gap-[22px] mt-[28px] list-none p-0">
              {bestFitCards.map((card) => (
                <li key={card.title} className="flex">
                  <div className="w-full rounded-[13px] bg-white px-[21px] py-[27px]">
                    <h3 className="text-[18px] md:text-[21px] font-bold leading-[1.35] text-[#1c1c1c] mb-[8px]">
                      {card.title}
                    </h3>
                    <p className="text-[16px] leading-[1.65] text-[#3d3d3d] font-normal">
                      {card.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Section 3: What we study / build */}
        <section
          aria-labelledby={`${idPrefix}-study-heading`}
          className="mb-[52px] md:mb-[79px]"
        >
          {studyVariant === "cards" ? (
            <div className="w-[91%] max-w-[1270px] mx-auto">
              <h2
                id={`${idPrefix}-study-heading`}
                className="text-[25px] md:text-[35px] font-bold leading-[1.3] text-[#1c1c1c] tracking-[-0.01em]"
              >
                {studyHeading}
              </h2>

              <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[12px] md:gap-[22px] mt-[28px] list-none p-0">
                {studyItems.map((item) => {
                  const titleText =
                    typeof item === "string" ? item : item.title;
                  return (
                    <li key={titleText} className="flex">
                      <div className="w-full rounded-[13px] bg-white border border-[#dedede] px-[21px] py-[27px]">
                        <h3 className="text-[18px] md:text-[21px] font-bold leading-[1.35] text-[#1c1c1c]">
                          {titleText}
                        </h3>
                        {typeof item !== "string" && (
                          <p className="mt-2 text-[16px] leading-[1.65] text-[#3d3d3d] font-normal">
                            {item.description}
                          </p>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : (
            <div className="w-[91%] max-w-[1270px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-4 lg:gap-[70px] items-start">
              <h2
                id={`${idPrefix}-study-heading`}
                className="text-[25px] md:text-[35px] font-bold leading-[1.3] text-[#1c1c1c] tracking-[-0.01em]"
              >
                {studyHeading}
              </h2>

              <ul className="list-none m-0 p-0">
                {studyItems.map((item) => {
                  const itemKey =
                    typeof item === "string" ? item : item.title;
                  return (
                    <li
                      key={itemKey}
                      className="flex items-start gap-3 py-4 border-b border-[#e4dfd5] last:border-b-0 text-[15px] md:text-[18px] leading-[1.55] text-[#3d3d3d]"
                    >
                      <GoldCheckIcon />
                      {typeof item === "string" ? (
                        <span>{item}</span>
                      ) : (
                        <div>
                          <strong className="font-bold text-[#1c1c1c]">
                            {item.title}
                          </strong>
                          <br />
                          <span>{item.description}</span>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </section>

        {/* Section 4: What you get */}
        <section
          aria-labelledby={`${idPrefix}-deliverables-heading`}
          className="bg-[#f5f1e6] py-[48px] md:py-[64px] mb-[52px] md:mb-[79px]"
        >
          {deliverablesVariant === "cards" ? (
            <div className="w-[91%] max-w-[1270px] mx-auto">
              <h2
                id={`${idPrefix}-deliverables-heading`}
                className="text-[25px] md:text-[35px] font-bold leading-[1.3] text-[#1c1c1c] tracking-[-0.01em]"
              >
                {deliverablesHeading}
              </h2>

              <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[12px] md:gap-[22px] mt-[28px] list-none p-0">
                {deliverables.map((item) => (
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
          ) : (
            <div className="w-[91%] max-w-[1270px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-4 lg:gap-[70px] items-start">
              <h2
                id={`${idPrefix}-deliverables-heading`}
                className="text-[25px] md:text-[35px] font-bold leading-[1.3] text-[#1c1c1c] tracking-[-0.01em]"
              >
                {deliverablesHeading}
              </h2>

              <ul className="list-none m-0 p-0">
                {deliverables.map((item) => (
                  <li
                    key={item.title}
                    className="flex items-start gap-3 py-4 border-b border-[#e4dfd5] last:border-b-0 text-[15px] md:text-[18px] leading-[1.55] text-[#3d3d3d]"
                  >
                    <GoldCheckIcon />
                    <div>
                      <strong className="font-bold text-[#1c1c1c]">
                        {item.title}
                      </strong>
                      <br />
                      <span>{item.description}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* Section 5: How it works */}
        <section
          aria-labelledby={`${idPrefix}-how-it-works-heading`}
          className="mb-[52px] md:mb-[79px]"
        >
          <div className="w-[91%] max-w-[1270px] mx-auto">
            <h2
              id={`${idPrefix}-how-it-works-heading`}
              className="text-[25px] md:text-[35px] font-bold leading-[1.3] text-[#1c1c1c] tracking-[-0.01em]"
            >
              {howItWorksHeading}
            </h2>

            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[12px] md:gap-[22px] mt-[28px] list-none p-0">
              {howItWorksCards.map((step) => (
                <li key={step.title} className="flex">
                  <div className="w-full rounded-[13px] bg-white border border-[#dedede] px-[21px] py-[27px]">
                    <h3 className="text-[18px] md:text-[21px] font-bold leading-[1.35] text-[#1c1c1c] mb-[8px]">
                      {step.title}
                    </h3>
                    <p className="text-[16px] leading-[1.65] text-[#3d3d3d] font-normal">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Section 6: Frequently asked questions */}
        <FaqAccordion
          items={faqs}
          sectionId={`${idPrefix}-faq`}
          headingId={`${idPrefix}-faq-heading`}
          footerCta={
            faqCtaLabel && faqCtaHref ? (
              <GoldCta href={faqCtaHref} label={faqCtaLabel} />
            ) : undefined
          }
        />

        {/* Section 7: Final Dark Callout */}
        <section
          aria-labelledby={`${idPrefix}-final-heading`}
          className="bg-[#3d3d3d] py-[56px] md:py-[64px] mb-[52px] md:mb-[79px] text-white"
        >
          <div className="w-[91%] max-w-[1270px] mx-auto">
            <h2
              id={`${idPrefix}-final-heading`}
              className="text-[25px] md:text-[35px] font-bold leading-[1.3] text-white mb-[14px] tracking-[-0.01em]"
            >
              {finalHeading}
            </h2>
            <p className="text-[15px] md:text-[18px] leading-[1.7] text-white/95 max-w-[780px] mb-[26px]">
              {finalBody}
            </p>
            <GoldCta href={resolvedFinalCtaHref} label={finalCtaLabel} />
          </div>
        </section>

        {/* Section 8: Explore related pathways */}
        <nav
          aria-label="Related pathways"
          className="w-[91%] max-w-[1270px] mx-auto pb-[52px] md:pb-[64px]"
        >
          <h2 className="text-[21px] font-bold text-[#1c1c1c] mb-[20px]">
            Explore related pathways
          </h2>
          <ul className="flex flex-wrap gap-[10px] list-none m-0 p-0">
            {relatedPathways.map((pathway) => {
              const resolvedHref =
                pathway.href === "/contact-us"
                  ? serviceContactHref
                  : pathway.href;
              const isInternal = resolvedHref.startsWith("/");
              const pillClass =
                "block bg-[#f1f1f1] hover:bg-[#e7e2d6] text-[#3d3d3d] px-[10px] py-[8px] border border-[#dcdcdc] rounded-[8px] text-[14px] leading-normal transition-colors";
              return (
                <li key={pathway.label}>
                  {isInternal ? (
                    <Link href={resolvedHref} className={pillClass}>
                      {pathway.label}
                    </Link>
                  ) : (
                    <a
                      href={resolvedHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={pillClass}
                    >
                      {pathway.label}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </main>
      <Footer />
    </div>
  );
}
