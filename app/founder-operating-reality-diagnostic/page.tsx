import type { Metadata } from "next";
import ServicePathwayLayout, {
  type ServicePathwayConfig,
} from "../../components/ServicePathwayLayout";

export const metadata: Metadata = {
  title: "Founder Operating Reality Diagnostic | ProsPertize",
  description:
    "A diagnostic for restaurant founders who need to understand what is really happening across execution, people, numbers, channels, founder dependency, and scale readiness.",
};

const FOUNDER_DIAGNOSTIC_CONFIG: ServicePathwayConfig = {
  path: "/founder-operating-reality-diagnostic",
  idPrefix: "founder-diagnostic",
  breadcrumbLabel: "Founder Operating Reality Diagnostic",
  eyebrow: "FOUNDER OPERATING REALITY DIAGNOSTIC",
  title: "See the restaurant as it is, not as it appears in reports.",
  lead: "For founders who need a clear operating diagnosis before deciding what to fix, rebuild, or scale.",
  secondaryLinkLabel: "Explore Operational Diagnostics",
  secondaryLinkHref: "/operational-diagnostics",
  bannerImage: "/founder-operating-reality-diagnostic-banner.jpg",
  bannerAlt: "Founder Operating Reality Diagnostic",
  introHeading: "When this diagnostic is needed",
  introBody:
    "Many restaurant problems do not begin where they appear. A cost problem may be an execution problem. A service problem may be a manager rhythm problem. A sales problem may be a revenue quality problem. This diagnostic helps the founder see the operating reality before choosing the next move.",
  bestFitCards: [
    {
      title: "Busy but Unclear",
      description: "The restaurant is busy, but profitability is unclear.",
    },
    {
      title: "Founder Dependency",
      description: "The founder is still needed for daily control.",
    },
    {
      title: "Manager Ownership",
      description:
        "Managers follow instructions but do not fully own outcomes.",
    },
    {
      title: "Recurring Problems",
      description:
        "Problems around food cost, labour, delivery, service, or complaints keep returning.",
    },
    {
      title: "Unclear Root Cause",
      description:
        "The founder is unsure whether the issue is strategy, systems, people, numbers, or scale.",
    },
  ],
  studyHeading: "What we study",
  studyItems: [
    "Founder Dependency",
    "Operating Rhythm",
    "Manager Capability",
    "Kitchen and Service Pressure",
    "Revenue Quality",
    "Unit Economics Signals",
    "Repeat Problem Patterns",
    "Scale Readiness Warnings",
  ],
  deliverables: [
    {
      title: "Founder Operating Reality Map",
      description:
        "A clear view of what is really happening across the restaurant operation.",
    },
    {
      title: "Root Cause Summary",
      description:
        "A separation of visible symptoms from the real operating causes behind them.",
    },
    {
      title: "Priority Problem List",
      description:
        "The issues that deserve immediate founder attention because they affect performance, control, or scalability.",
    },
    {
      title: "Recommended Pathway",
      description:
        "A practical next step across strategy, execution, margin discipline, recovery, concept work, or scale readiness.",
    },
  ],
  howItWorksHeading: "How the diagnostic works",
  howItWorksCards: [
    {
      title: "Founder Intake",
      description:
        "We understand the founder’s goals, pressure points, current concerns, and immediate decisions.",
    },
    {
      title: "Operating Review",
      description:
        "We review available information, operating context, numbers, team structure, channels, and visible symptoms.",
    },
    {
      title: "Pattern Diagnosis",
      description:
        "We identify repeated patterns behind the symptoms and separate them from one-time issues.",
    },
    {
      title: "Pathway Recommendation",
      description:
        "We recommend what should be fixed, built, stabilised, or scaled next.",
    },
  ],
  faqs: [
    {
      question: "Who is this diagnostic for?",
      answer:
        "It is for restaurant founders who need clarity before choosing a service, investing in fixes, expanding, or changing the operating model.",
    },
    {
      question: "Do we need perfect data to begin?",
      answer:
        "No. Available numbers help, but the diagnostic can begin with founder inputs, operating context, current symptoms, and basic performance information.",
    },
    {
      question: "Is this suitable for a single outlet?",
      answer:
        "Yes. It is useful for single outlets, founder-led brands, pre-scale businesses, and multi-unit operators.",
    },
    {
      question: "Will this tell us what service we need next?",
      answer:
        "Yes. The purpose is to identify the right pathway instead of forcing a generic solution.",
    },
  ],
  finalHeading: "Start with the truth of the operation.",
  finalBody:
    "Before fixing the restaurant, diagnose the reality behind the pressure.",
  relatedPathways: [
    {
      label: "Operational Diagnostics",
      href: "/operational-diagnostics",
    },
    {
      label: "Restaurant Operating Strategy Blueprint",
      href: "/restaurant-operating-strategy-blueprint",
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

export default function FounderOperatingRealityDiagnosticPage() {
  return <ServicePathwayLayout config={FOUNDER_DIAGNOSTIC_CONFIG} />;
}
