import type { Metadata } from "next";
import Link from "next/link";
import ServicePathwayLayout, {
  type ServicePathwayConfig,
} from "../../components/ServicePathwayLayout";

export const metadata: Metadata = {
  title: "Concept-to-Operating Model Blueprint | ProsPertize",
  description:
    "ProsPertize helps restaurant founders convert an idea or concept into an executable operating model across menu, service, kitchen logic, channels, team structure, and unit economics.",
};

const CONCEPT_BLUEPRINT_CONFIG: ServicePathwayConfig = {
  path: "/concept-to-operating-model-blueprint",
  idPrefix: "blueprint",
  breadcrumbLabel: "Concept-to-Operating Model Blueprint",
  eyebrow: "CONCEPT-TO-OPERATING MODEL BLUEPRINT",
  title: "Turn the restaurant idea into an operating model.",
  lead: "For founders building from idea, concept, or pre-opening stage who need to connect concept, menu, service, channels, kitchen logic, team structure, and financial assumptions before execution begins.",
  secondaryLinkLabel: "Start with Operating Reality",
  secondaryLinkHref: "/operational-diagnostics",
  bannerImage: "/concept-to-operating-model-blueprint-banner.jpg",
  bannerAlt: "Concept-to-Operating Model Blueprint",
  introHeading: "Why the concept must become operational",
  introBody:
    "A restaurant idea can sound attractive and still become difficult to operate. The gap usually appears later through slow service, menu complexity, kitchen pressure, weak margins, staffing confusion, or poor channel fit. This blueprint translates the idea into a practical operating model before money and execution are committed.",
  bestFitCards: [
    {
      title: "New Restaurant Concepts",
      description:
        "Founders building a new restaurant, cafe, QSR, cloud kitchen, or fast casual concept.",
    },
    {
      title: "Pre-Opening Teams",
      description:
        "Pre-opening teams that need operating clarity before launch.",
    },
    {
      title: "Unstructured Concepts",
      description:
        "Concepts that have branding or menu direction but no operating model.",
    },
    {
      title: "Commercial Validation",
      description:
        "Founders checking whether the idea can work commercially and operationally.",
    },
    {
      title: "Relaunch & Expansion",
      description:
        "Existing concepts being redesigned before relaunch or expansion.",
    },
  ],
  studyHeading: "What the blueprint builds",
  studyItems: [
    "Concept Clarity",
    "Guest Occasion and Service Promise",
    "Menu Logic and Production Reality",
    "Kitchen-to-Counter Flow",
    "Dine-In, Takeaway, Delivery, and Direct Channel Logic",
    "Team Structure and Role Clarity",
    "Unit Economics Assumptions",
    "Opening Readiness Priorities",
  ],
  deliverables: [
    {
      title: "Concept Operating Model",
      description:
        "A practical translation of the concept into how the restaurant should actually work.",
    },
    {
      title: "Menu-to-Kitchen Logic",
      description:
        "A view of how the menu affects prep, equipment, speed, staffing, wastage, and consistency.",
    },
    {
      title: "Service and Channel Model",
      description:
        "A clear definition of how guests will order, receive, consume, repeat, and experience the brand.",
    },
    {
      title: "Launch Readiness Priorities",
      description:
        "The operating decisions that should be fixed before opening or investment acceleration.",
    },
  ],
  howItWorksHeading: "How the blueprint works",
  howItWorksCards: [
    {
      title: "Understand the Concept",
      description:
        "We understand the founder’s intent, market idea, guest occasion, menu direction, pricing logic, and ambition.",
    },
    {
      title: "Translate into Operations",
      description:
        "We convert the idea into operating choices across menu, kitchen, service, channels, team, and controls.",
    },
    {
      title: "Test the Operating Load",
      description:
        "We check whether the concept can be executed without overloading the kitchen, team, margin, or founder.",
    },
    {
      title: "Build the Launch Pathway",
      description:
        "We define the operating priorities needed before launch, relaunch, or investment.",
    },
  ],
  faqs: [
    {
      question: "Is this only for new restaurants?",
      answer: (
        <>
          This blueprint is mainly for idea-stage and pre-opening businesses,
          or a concept being substantially rebuilt. For an operating brand that
          needs to align its existing menu, channels, people, economics and
          execution, explore the{" "}
          <Link
            href="/restaurant-operating-strategy-blueprint"
            className="text-gray-600 hover:text-black underline underline-offset-4 font-semibold transition-colors"
          >
            Restaurant Operating Strategy Blueprint
          </Link>
          .
        </>
      ),
    },
    {
      question: "Do we need a full menu before starting?",
      answer:
        "No. A direction is enough to begin. The blueprint helps test whether the menu idea supports the operating model.",
    },
    {
      question: "Does this include branding?",
      answer:
        "It focuses on the operating model behind the brand. Branding can inform the work, but this is not a logo, naming, or visual identity exercise.",
    },
    {
      question: "Why not start with interiors and menu first?",
      answer:
        "Because design and menu decisions create operating consequences. The operating model should guide those decisions, not follow them later.",
    },
  ],
  finalHeading: "Build the model before building the restaurant.",
  finalBody:
    "A strong concept should be attractive to guests and executable for the team.",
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
      label: "Unit Economics & Margin Discipline Audit",
      href: "/unit-economics",
    },
    {
      label: "Contact",
      href: "/contact-us",
    },
  ],
};

export default function ConceptToOperatingModelBlueprintPage() {
  return <ServicePathwayLayout config={CONCEPT_BLUEPRINT_CONFIG} />;
}
