import type { Metadata } from "next";
import NewsArticleLayout, {
  DEFAULT_RELATED_POSTS,
  type NewsArticleConfig,
} from "../../../components/NewsArticleLayout";

export const metadata: Metadata = {
  title: "Restaurant Franchise Consultant India | ProsPertize",
  description:
    "ProsPertize helps F&B brands scale from 1 to 10+ locations through franchise consulting, SOP development and operating systems. Book a free strategy call today.",
};

const ARTICLE_CONFIG: NewsArticleConfig = {
  path: "/news/the-aggregator-trap-why-revenue-growth-is-killing-restaurant-profits",
  title: "The Aggregator Trap: Why Revenue Growth Is Killing Restaurant Profits",
  date: "March 31, 2026",
  image: "/restaurant-profits.jpeg",
  imageWidth: 1000,
  imageHeight: 680,
  body: (
    <div className="space-y-[10px] text-[16px] leading-[1.7] text-[#3d3d3d] font-normal">
      <p>Your sales are growing. Your profits are not.</p>
      <p>And that gap is where most restaurants get trapped.</p>

      <p>
        <strong className="font-semibold text-[#1c1c1c]">The Illusion</strong>
      </p>
      <p>More orders mean more success.</p>
      <p>
        Delivery platforms show rising numbers. Dashboards look strong. Volume
        feels exciting.
      </p>
      <p>
        So, the assumption is simple:{" "}
        <strong className="font-semibold text-[#1c1c1c]">
          If revenue is growing, the business is improving.
        </strong>
      </p>
      <p>That assumption is expensive.</p>

      <p>
        <strong className="font-semibold text-[#1c1c1c]">The Reality</strong>
      </p>
      <p>Not all revenue is equal.</p>
      <p>
        Every order that comes through an aggregator carries a hidden cost –
        commissions, discounts, packaging, and dependency.
      </p>
      <p>
        What looks like growth is often just{" "}
        <strong className="font-semibold text-[#1c1c1c]">
          margin dilution at scale.
        </strong>
      </p>
      <p>Revenue goes up. Control goes down.</p>

      <h4 className="text-[17px] md:text-[18px] font-semibold text-[#1c1c1c] pt-[10px] pb-[2px]">
        The Breakdown: Where the Profit Disappears
      </h4>

      <p>
        <strong className="font-semibold text-[#1c1c1c]">
          1. Commission Erosion
        </strong>
      </p>
      <p>A significant portion of your revenue never reaches you.</p>
      <p>
        Between platform commissions, payment gateway fees, and other charges –
        your actual realization is far lower than your topline suggests.
      </p>
      <p>You don’t lose profit at the end. You lose it at the source.</p>

      <p>
        <strong className="font-semibold text-[#1c1c1c]">
          2. Discount Dependency
        </strong>
      </p>
      <p>To stay visible, you discount.</p>
      <p>To compete, you discount more.</p>
      <p>
        Over time, customers stop valuing your product – and start chasing the
        next offer.
      </p>
      <p>You are not building a brand. You are feeding a cycle.</p>

      <p>
        <strong className="font-semibold text-[#1c1c1c]">
          3. Packaging &amp; Fulfilment Costs
        </strong>
      </p>
      <p>Every delivery order carries an added cost layer.</p>
      <p>
        Packaging, handling, and logistics quietly eat into margins – especially
        when not priced correctly.
      </p>
      <p>These are not small costs. They are recurring leaks.</p>

      <p>
        <strong className="font-semibold text-[#1c1c1c]">
          4. Loss of Customer Ownership
        </strong>
      </p>
      <p>The customer is not yours.</p>
      <p>
        The platform controls discovery, visibility, and repeat behavior.
      </p>
      <p>You generate demand. They own the relationship.</p>
      <p>That is not scale. That is dependency.</p>

      <h4 className="text-[17px] md:text-[18px] font-semibold text-[#1c1c1c] pt-[10px] pb-[2px]">
        Operator Signals
      </h4>

      <ul className="list-disc pl-6 space-y-[7px]">
        <li>Delivery sales are increasing, but net margins are shrinking</li>
        <li>Discounts are driving volume, not loyalty</li>
        <li>Your dine-in profitability is stronger than delivery</li>
        <li>You have no direct connection with your repeat customers</li>
      </ul>

      <p>
        If this is happening, your growth is not compounding. It is leaking.
      </p>

      <p>
        <strong className="font-semibold text-[#1c1c1c]">The Shift</strong>
      </p>
      <p>
        From volume → to contribution From dependency → to control From platform
        growth → to business growth
      </p>
      <p>Because not all growth is good growth.</p>

      <p>
        <strong className="font-semibold text-[#1c1c1c]">
          Closing Principle
        </strong>
      </p>
      <p>Revenue can be borrowed. Profit has to be built.</p>
    </div>
  ),
  relatedPosts: [
    ...DEFAULT_RELATED_POSTS.slice(1, 5),
    {
      title:
        "Why Hiring a Restaurant Consultant Is Cheaper Than Running Blind",
      date: "December 26, 2025",
      image: "/blog-4.jpg",
      href: "/news/why-hiring-a-restaurant-consultant-is-cheaper-than-running-blind",
    },
  ],
};

export default function AggregatorTrapArticlePage() {
  return <NewsArticleLayout config={ARTICLE_CONFIG} />;
}
