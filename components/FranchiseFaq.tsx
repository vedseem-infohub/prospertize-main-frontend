import FaqAccordion, { type FaqItem } from "./FaqAccordion";

const FRANCHISE_FAQS: FaqItem[] = [
  {
    question: "Does our franchisor need to be a ProsPertize client?",
    answer:
      "No. Independent franchisees may engage ProsPertize for permitted outlet-level operating support even when their franchisor has no relationship with us.",
  },
  {
    question:
      "Do you develop the full franchise business and legal structure?",
    answer:
      "We focus on restaurant operating architecture, documentation, implementation and support systems. Franchise agreements, disclosure documents and other regulated legal requirements remain with appropriately qualified specialists.",
  },
  {
    question: "Can ProsPertize support a network after system development?",
    answer:
      "Yes, where agreed. The scope may include field support, operating reviews, training, standards adoption and performance-improvement routines. Responsibilities and decision rights are defined for each engagement.",
  },
  {
    question: "Do you guarantee franchise performance?",
    answer:
      "No. Results depend on the business model, execution, people, economics and market conditions. We focus on sound operating decisions, workable systems and disciplined support.",
  },
];

export default function FranchiseFaq() {
  return (
    <FaqAccordion
      items={FRANCHISE_FAQS}
      sectionId="franchise-faq"
      headingId="franchise-faq-heading"
    />
  );
}
