import type { Metadata } from "next";
import ServicePathwayLayout, {
  type ServicePathwayConfig,
} from "../../components/ServicePathwayLayout";

export const metadata: Metadata = {
  title: "Unit Economics & Margin Discipline Audit | ProsPertize",
  description:
    "ProsPertize helps restaurants diagnose margin leakage across food cost, labour, discounts, delivery, wastage, pricing, channel mix, and contribution.",
};

const UNIT_ECONOMICS_CONFIG: ServicePathwayConfig = {
  path: "/unit-economics",
  idPrefix: "unit-economics",
  breadcrumbLabel: "Unit Economics & Margin Discipline Audit",
  eyebrow: "UNIT ECONOMICS & MARGIN DISCIPLINE AUDIT",
  title: "Find where sales stop becoming profit.",
  lead: "For restaurants where sales, food cost, labour, discounts, delivery, wastage, pricing, or overhead behaviour are weakening contribution.",
  secondaryLinkLabel: "Start with Operational Diagnostics",
  secondaryLinkHref: "/operational-diagnostics",
  bannerImage: "/unit-economics-margin-discipline-audit-banner.jpg",
  bannerAlt: "Unit Economics & Margin Discipline Audit",
  introHeading: "Not all revenue is equal",
  introBody:
    "Revenue can grow while profit weakens. Discounts can increase orders while destroying contribution. Delivery can add sales while increasing operating load. This audit identifies where money is leaking between sales, cost, channels, operations, and profit.",
  bestFitCards: [
    {
      title: "Weak or Unclear Profit",
      description: "Sales are present, but profit is weak or unclear.",
    },
    {
      title: "Unstable Food Cost",
      description: "Food cost, wastage, or purchase behaviour is unstable.",
    },
    {
      title: "Labour Productivity",
      description: "Labour cost is high but productivity is unclear.",
    },
    {
      title: "Channel Margin Pressure",
      description: "Discounts, delivery, or aggregators are affecting margin.",
    },
    {
      title: "Unclear P&L",
      description: "The founder does not fully trust the P&L picture.",
    },
  ],
  studyHeading: "What we diagnose",
  studyItems: [
    "Revenue Mix",
    "Food Cost Behaviour",
    "Wastage and Variance",
    "Labour Productivity",
    "Delivery Economics",
    "Discounting Impact",
    "Menu Contribution",
    "Prime Cost and Overhead Signals",
    "Cash and Contribution Movement",
  ],
  deliverables: [
    {
      title: "Margin Leakage Map",
      description:
        "A clear view of where margin is being lost across operations, channels, pricing, cost, or controls.",
    },
    {
      title: "Revenue Quality View",
      description:
        "A sharper reading of whether the sales mix is helping or hurting contribution.",
    },
    {
      title: "Food Cost and Labour Signals",
      description:
        "The operating behaviours and control gaps affecting prime cost.",
    },
    {
      title: "Margin Discipline Actions",
      description:
        "The priority actions needed to improve profitability without guessing.",
    },
  ],
  howItWorksHeading: "How the audit works",
  howItWorksCards: [
    {
      title: "Review the Numbers",
      description:
        "We review available sales, cost, channel, labour, discount, purchase, and P&L information.",
    },
    {
      title: "Connect Numbers to Behaviour",
      description:
        "We identify which operating behaviours are creating the financial result.",
    },
    {
      title: "Find Leakage Points",
      description:
        "We map the areas where revenue, cost, or control is weakening contribution.",
    },
    {
      title: "Prioritise Margin Discipline",
      description:
        "We recommend the actions that can create better control and profitability.",
    },
  ],
  faqs: [
    {
      question: "Is this accounting or finance consulting?",
      answer:
        "No. This is an operating view of unit economics. The focus is how daily restaurant behaviour affects margin, contribution, and profitability.",
    },
    {
      question: "Do we need a full P&L?",
      answer:
        "A P&L helps, but the audit can also use available sales reports, purchase data, food cost signals, labour information, discount data, and channel mix.",
    },
    {
      question: "Will this include delivery economics?",
      answer:
        "Yes. Delivery, aggregators, discounts, packaging, commissions, and channel mix are part of the margin picture.",
    },
    {
      question: "Can this help with pricing?",
      answer:
        "Yes. Pricing can be reviewed in relation to menu contribution, guest value, cost movement, and channel behaviour.",
    },
  ],
  finalHeading: "Protect the margin behind the sale.",
  finalBody:
    "Growth only matters when sales convert into contribution and control.",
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
      label: "Revenue Quality",
      href: "/category/revenue-quality/",
    },
    {
      label: "Contact",
      href: "/contact-us",
    },
  ],
};

export default function UnitEconomicsMarginDisciplineAuditPage() {
  return <ServicePathwayLayout config={UNIT_ECONOMICS_CONFIG} />;
}
