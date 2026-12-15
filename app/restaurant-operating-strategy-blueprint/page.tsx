import type { Metadata } from "next";
import ServicePathwayLayout, {
  type ServicePathwayConfig,
} from "../../components/ServicePathwayLayout";

export const metadata: Metadata = {
  title: "Restaurant Operating Strategy Blueprint | ProsPertize",
  description:
    "ProsPertize helps restaurant brands build an operating strategy across concept, menu, service, channels, team structure, unit economics, controls, and execution.",
};

const STRATEGY_BLUEPRINT_CONFIG: ServicePathwayConfig = {
  path: "/restaurant-operating-strategy-blueprint",
  idPrefix: "strategy-blueprint",
  breadcrumbLabel: "Restaurant Operating Strategy Blueprint",
  eyebrow: "RESTAURANT OPERATING STRATEGY BLUEPRINT",
  title: "Build the operating strategy behind the restaurant brand.",
  lead: "For brands that need to align concept, menu, service, channels, team structure, unit economics, and execution into one practical operating model.",
  secondaryLinkLabel: "Start with Operational Diagnostics",
  secondaryLinkHref: "/operational-diagnostics",
  bannerImage: "/restaurant-operating-strategy-blueprint-banner.jpg",
  bannerAlt: "Restaurant Operating Strategy Blueprint",
  introHeading: "Why operating strategy matters",
  introBody:
    "A restaurant can have branding, menu, design, demand, and ambition, but still lack the operating strategy that connects decisions. The result is usually unclear execution, inconsistent standards, weak margins, channel confusion, and founder dependency. This blueprint connects the brand idea to the way the restaurant must actually operate.",
  bestFitCards: [
    {
      title: "Growing Brands",
      description: "Brands that have grown but lack operating clarity.",
    },
    {
      title: "Expansion Preparation",
      description:
        "Founders preparing to organise the business before expansion.",
    },
    {
      title: "Operating Model Gaps",
      description:
        "Restaurants with unclear service model, channel mix, team structure, or unit economics.",
    },
    {
      title: "Stronger Operating Model",
      description:
        "Concepts that need a stronger operating model before execution.",
    },
    {
      title: "Leadership Alignment",
      description:
        "Leadership teams that need one clear strategic operating direction.",
    },
  ],
  studyHeading: "What the strategy defines",
  studyItems: [
    "Concept-to-Operation Alignment",
    "Service Model and Guest Journey",
    "Menu Architecture and Production Logic",
    "Channel Mix and Revenue Quality",
    "Team Structure and Leadership Rhythm",
    "Unit Economics and Margin Logic",
    "Operating Standards and Control Points",
    "Growth Sequencing and Scale Discipline",
  ],
  deliverables: [
    {
      title: "Operating Strategy Blueprint",
      description:
        "A clear operating model that connects business ambition with restaurant reality.",
    },
    {
      title: "Key Operating Decisions",
      description:
        "The decisions that must guide menu, channels, people, service, standards, and growth.",
    },
    {
      title: "Execution Roadmap",
      description:
        "A practical sequence for turning the strategy into daily operating action.",
    },
    {
      title: "Control and Review Rhythm",
      description:
        "The operating review points that help the founder track whether the model is working.",
    },
  ],
  howItWorksHeading: "How the blueprint works",
  howItWorksCards: [
    {
      title: "Diagnose Operating Reality",
      description: "We begin with the current reality, not assumptions.",
    },
    {
      title: "Define the Operating Model",
      description: "We align concept, service, menu, channels, team, and numbers.",
    },
    {
      title: "Set the Control Points",
      description:
        "We identify the standards, rhythms, and measures that keep the model disciplined.",
    },
    {
      title: "Build the Execution Path",
      description: "We define what must be implemented, sequenced, and reviewed.",
    },
  ],
  faqs: [
    {
      question: "How is this different from a business plan?",
      answer:
        "A business plan often explains the idea and numbers. This blueprint explains how the restaurant must operate so the idea and numbers can hold in reality.",
    },
    {
      question: "Is this only for new brands?",
      answer:
        "No. It is useful for new concepts, operating restaurants, growing brands, and founder-led businesses that need clearer operating direction.",
    },
    {
      question: "Does this include financial thinking?",
      answer:
        "Yes. Unit economics, margin logic, channel mix, and operating costs are part of the blueprint.",
    },
    {
      question: "Can this support expansion?",
      answer:
        "Yes. A clear operating strategy helps the brand scale with better control.",
    },
  ],
  finalHeading: "Build the strategy that the floor can execute.",
  finalBody:
    "Restaurant strategy only matters when it survives real service pressure.",
  relatedPathways: [
    {
      label: "Operational Diagnostics",
      href: "/operational-diagnostics",
    },
    {
      label: "Concept-to-Operating Model Blueprint",
      href: "/concept-to-operating-model-blueprint",
    },
    {
      label: "Boardroom-to-Floor Execution System",
      href: "/boardroom-to-floor-execution",
    },
    {
      label: "Unit Economics & Margin Discipline Audit",
      href: "/unit-economics",
    },
    {
      label: "Scale Readiness Diagnostic",
      href: "/scale-readiness",
    },
    {
      label: "Contact",
      href: "/contact-us",
    },
  ],
};

export default function RestaurantOperatingStrategyBlueprintPage() {
  return <ServicePathwayLayout config={STRATEGY_BLUEPRINT_CONFIG} />;
}
