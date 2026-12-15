import type { Metadata } from "next";
import ServicePathwayLayout, {
  type ServicePathwayConfig,
} from "../../components/ServicePathwayLayout";

export const metadata: Metadata = {
  title: "Boardroom-to-Floor Execution System | ProsPertize",
  description:
    "ProsPertize helps restaurant teams turn strategy, SOPs, standards, and leadership intent into daily operating discipline across shifts, managers, kitchens, service, and outlets.",
};

const BOARDROOM_TO_FLOOR_CONFIG: ServicePathwayConfig = {
  path: "/boardroom-to-floor-execution",
  idPrefix: "boardroom-to-floor",
  breadcrumbLabel: "Boardroom-to-Floor Execution System",
  eyebrow: "BOARDROOM-TO-FLOOR EXECUTION SYSTEM",
  title: "Turn strategy into daily operating discipline.",
  lead: "For restaurants where the plan is clear but execution does not hold consistently across shifts, managers, kitchens, service, and outlets.",
  secondaryLinkLabel: "Start with Operational Diagnostics",
  secondaryLinkHref: "/operational-diagnostics",
  bannerImage: "/boardroom-to-floor-execution-banner.jpg",
  bannerAlt: "Boardroom-to-Floor Execution System",
  introHeading: "The hidden execution gap",
  introBody:
    "A restaurant does not execute because an SOP exists, a meeting happened, or a strategy was approved. Execution happens when managers, teams, kitchens, and service routines behave consistently under pressure. This system turns leadership intent into daily operating rhythm.",
  bestFitCards: [
    {
      title: "Inconsistent Execution",
      description: "The strategy is clear but execution is inconsistent.",
    },
    {
      title: "Founder Dependency",
      description: "Managers depend too much on founder intervention.",
    },
    {
      title: "SOP Gaps",
      description: "SOPs exist but are not followed under pressure.",
    },
    {
      title: "Shift Variability",
      description:
        "Service, kitchen, or outlet behaviour changes from shift to shift.",
    },
    {
      title: "Scale Preparation",
      description:
        "The brand needs stronger operating rhythm before scaling.",
    },
  ],
  studyHeading: "What we build",
  studyVariant: "cards",
  studyItems: [
    "Daily Shift Rhythm",
    "Manager Routines",
    "Handover Discipline",
    "Issue Escalation Flow",
    "Operating Standards Translation",
    "Service and Kitchen Control Points",
    "Outlet Review Cadence",
    "Accountability Structure",
  ],
  deliverables: [
    {
      title: "Execution System",
      description:
        "A practical structure for making operating decisions visible and repeatable on the floor.",
    },
    {
      title: "Manager Routine Map",
      description:
        "Clear routines for what managers must check, act on, escalate, and review.",
    },
    {
      title: "Shift Control Tools",
      description:
        "Simple tools that support consistency during real service pressure.",
    },
    {
      title: "Boardroom-to-Floor Scorecard",
      description:
        "A clear view of whether execution is holding where it matters.",
    },
  ],
  howItWorksHeading: "How the system works",
  howItWorksCards: [
    {
      title: "Read the Execution Reality",
      description:
        "We identify where the approved plan breaks during actual operations.",
    },
    {
      title: "Define Operating Rhythms",
      description:
        "We set the daily, weekly, and monthly rhythms needed for control.",
    },
    {
      title: "Translate Standards into Behaviour",
      description:
        "We connect SOPs and expectations to specific floor actions.",
    },
    {
      title: "Install Review Discipline",
      description:
        "We create the cadence that keeps execution visible and accountable.",
    },
  ],
  faqs: [
    {
      question: "Is this SOP writing?",
      answer:
        "No. SOPs may be part of the system, but the focus is execution behaviour, manager rhythm, accountability, and control.",
    },
    {
      question: "Can this help a single outlet?",
      answer:
        "Yes. Single outlets often need this before they can become less founder-dependent.",
    },
    {
      question: "Can this help multi-unit brands?",
      answer:
        "Yes. Multi-unit consistency depends on strong manager rhythm, review cadence, and common execution standards.",
    },
    {
      question: "Does this include training?",
      answer:
        "It can include capability building, but only when it supports the execution system. Training is not treated as a standalone solution.",
    },
  ],
  finalHeading: "Make the plan survive service pressure.",
  finalBody:
    "Execution is not what is written. Execution is what holds on the floor.",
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
      label: "Founder Operating Reality Diagnostic",
      href: "/founder-operating-reality-diagnostic",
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

export default function BoardroomToFloorExecutionSystemPage() {
  return <ServicePathwayLayout config={BOARDROOM_TO_FLOOR_CONFIG} />;
}
