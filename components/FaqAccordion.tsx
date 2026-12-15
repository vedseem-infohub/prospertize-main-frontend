"use client";

import { useState, type ReactNode } from "react";

export interface FaqItem {
  question: string;
  answer: ReactNode;
}

interface FaqAccordionProps {
  items: FaqItem[];
  sectionId: string;
  headingId: string;
  heading?: string;
  footerCta?: ReactNode;
}

export default function FaqAccordion({
  items,
  sectionId,
  headingId,
  heading = "Frequently asked questions",
  footerCta,
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id={sectionId}
      aria-labelledby={headingId}
      className="mb-[52px] md:mb-[79px]"
    >
      <div className="w-[91%] max-w-[1270px] mx-auto">
        <h2
          id={headingId}
          className="text-[25px] md:text-[35px] font-bold leading-[1.3] text-[#1c1c1c] mb-[26px] tracking-[-0.01em]"
        >
          {heading}
        </h2>

        <div className="max-w-[750px] flex flex-col gap-[10px]">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const buttonId = `${sectionId}-btn-${idx}`;
            const panelId = `${sectionId}-panel-${idx}`;
            return (
              <div
                key={item.question}
                className="bg-[#F4F4F4] rounded-[20px] overflow-hidden"
              >
                <button
                  type="button"
                  id={buttonId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full relative text-left px-[22px] sm:px-[30px] py-[18.5px] pr-[54px] text-[16px] font-semibold text-[#626262] cursor-pointer flex items-center"
                >
                  <span>{item.question}</span>
                  <span
                    aria-hidden="true"
                    className={`w-[30px] h-[30px] rounded-full bg-white text-[#3d3d3d] text-[21px] leading-none flex items-center justify-center absolute right-[12px] top-1/2 -translate-y-1/2 transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className={`px-[22px] sm:px-[30px] pb-[20px] ${
                    isOpen ? "block" : "hidden"
                  }`}
                >
                  <p className="text-[16px] leading-[1.7] text-[#626262]">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {footerCta && <div className="mt-[26px]">{footerCta}</div>}
      </div>
    </section>
  );
}
