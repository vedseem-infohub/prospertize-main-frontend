import type { Metadata } from "next";
import ServicePathwayLayout, {
  type ServicePathwayConfig,
} from "../../components/ServicePathwayLayout";

export const metadata: Metadata = {
  title: "Restaurant & Franchise Scale Readiness | ProsPertize",
  description:
    "Assess whether a restaurant operating model is ready for controlled growth, new outlets or franchising and identify the gaps that need to be addressed.",
};

const SCALE_READINESS_CONFIG: ServicePathwayConfig = {
  idPrefix: "scale-readiness",
  breadcrumbLabel: "Scale Readiness Diagnostic",
  eyebrow: "SCALE READINESS DIAGNOSTIC",
  title: "Know whether the brand is ready to grow.",
  lead: "For restaurant brands preparing to add outlets, franchise, enter new markets, or move from founder-led control to controlled growth.",
  secondaryLinkLabel: "Start with Operational Diagnostics",
  secondaryLinkHref: "/operational-diagnostics",
  bannerImage: "/scale-readiness-diagnostic-banner.jpg",
  bannerAlt: "Scale Readiness Diagnostic",
  introHeading: "Growth exposes operating truth",
  introBody:
    "Expansion does not fix weak systems. It multiplies them. Before opening another outlet, franchising, or entering a new market, founders need to know whether the current model can be repeated without losing control, consistency, margin, or guest experience.",
  bestFitCards: [
    {
      title: "New Outlet Preparation",
      description: "The brand is preparing to open another outlet.",
    },
    {
      title: "Franchise Planning",
      description: "The founder is considering franchising.",
    },
    {
      title: "Founder Dependency",
      description: "The current outlet depends heavily on founder control.",
    },
    {
      title: "System Maturity Gaps",
      description:
        "Managers, SOPs, training, supply, or reporting are not yet mature.",
    },
    {
      title: "Controlled Growth",
      description:
        "The team wants to grow without carrying weak operating habits forward.",
    },
  ],
  studyHeading: "What we assess",
  studyItems: [
    "Repeatability of the Concept",
    "Unit Economics Stability",
    "SOPs and Operating Controls",
    "Manager Capability",
    "Kitchen and Supply Readiness",
    "Training and Onboarding System",
    "Reporting and Review Rhythm",
    "Founder Dependency",
    "Format Transferability",
    {
      title: "Franchise Readiness",
      description: "If relevant to the growth model.",
    },
  ],
  deliverablesVariant: "cards",
  deliverables: [
    {
      title: "Scale Readiness View",
      description:
        "A clear assessment of whether the current model is ready to be repeated.",
    },
    {
      title: "Expansion Risk Map",
      description:
        "The operating risks that may grow with every new outlet or franchise partner.",
    },
    {
      title: "System Gap Summary",
      description:
        "The systems, controls, roles, and rhythms that need to be built before growth.",
    },
    {
      title: "Growth Readiness Pathway",
      description:
        "The practical sequence for preparing the brand to expand with control.",
    },
  ],
  howItWorksHeading: "How the diagnostic works",
  howItWorksCards: [
    {
      title: "Review the Current Model",
      description:
        "We understand the current outlet, operating model, unit economics, team structure, and founder role.",
    },
    {
      title: "Assess Repeatability",
      description:
        "We test whether the model can be repeated without relying on hidden founder effort.",
    },
    {
      title: "Identify Scale Risks",
      description:
        "We identify the weaknesses that could multiply during expansion.",
    },
    {
      title: "Define Readiness Priorities",
      description:
        "We recommend what must be stabilised, built, or controlled before growth.",
    },
  ],
  faqs: [
    {
      question: "When should we do a Scale Readiness Diagnostic?",
      answer:
        "Use it before opening another outlet, franchising, entering a new market, or raising growth capital around expansion.",
    },
    {
      question: "Is this only for franchise brands?",
      answer:
        "No. It is useful for owned outlets, franchise models, cloud kitchen expansion, multi-unit operations, and market entry plans.",
    },
    {
      question: "Can a brand grow if it is not fully ready?",
      answer:
        "Yes, but growth without readiness increases risk. The diagnostic helps founders understand what must be controlled before or during expansion.",
    },
    {
      question: "Does this include franchise system design?",
      answer:
        "This diagnostic assesses whether the operating model is ready to be repeated and identifies gaps that need attention. Building a complete franchise operating system—including standards, manuals, training and network-support routines—is a separate ProsPertize engagement.",
    },
  ],
  faqCtaLabel: "Explore Franchise Operating Systems & Support",
  faqCtaHref: "/franchise-operating-systems",
  finalHeading: "Do not scale uncertainty.",
  finalBody:
    "Grow only after the operating model, numbers, team, and controls are ready to travel.",
  relatedPathways: [
    {
      label: "Operational Diagnostics",
      href: "/operational-diagnostics",
    },
    {
      label: "Founder Operating Reality Diagnostic",
      href: "/founder-operating-reality-diagnostic",
    },
    {
      label: "Restaurant Operating Strategy Blueprint",
      href: "/restaurant-operating-strategy-blueprint",
    },
    {
      label: "Boardroom-to-Floor Execution System",
      href: "/boardroom-to-floor-execution-system",
    },
    {
      label: "Unit Economics & Margin Discipline Audit",
      href: "/unit-economics-margin-discipline-audit",
    },
    {
      label: "Contact",
      href: "/contact-us",
    },
  ],
};

export default function ScaleReadinessDiagnosticPage() {
  return <ServicePathwayLayout config={SCALE_READINESS_CONFIG} />;
}
