import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import JsonLd from "../../components/JsonLd";
import { buildWebPageSchema } from "../../lib/structured-data";

export const metadata: Metadata = {
  title: "Insights | ProsPertize",
  description:
    "Insights that make restaurant operations better: observations and practical thinking on restaurant economics, systems, leadership, execution, and controlled growth.",
};

const INSIGHTS_POSTS = [
  {
    date: "December 26, 2025",
    title:
      "Why Most Restaurants Fail — And How Expert Consultation Changes Everything",
    image: "/conceptualization.jpg",
    href: "/news/lorem-ipsum-is-simply-dummy-text-of-the-printing-and-typesetting-industry",
  },
  {
    date: "December 26, 2025",
    title:
      "From Passion to Profit: Turning a Restaurant Dream into a Sustainable Business",
    image: "/blog-2.jpg",
    href: "/news/from-passion-to-profit-turning-a-restaurant-dream-into-a-sustainable-business",
  },
  {
    date: "December 26, 2025",
    title: "Menu Engineering: The Hidden Science Behind Profitable Menus",
    image: "/blog-3.jpg",
    href: "/news/menu-engineering-the-hidden-science-behind-profitable-menus",
  },
  {
    date: "December 26, 2025",
    title:
      "Why Hiring a Restaurant Consultant Is Cheaper Than Running Blind",
    image: "/blog-4.jpg",
    href: "/news/why-hiring-a-restaurant-consultant-is-cheaper-than-running-blind",
  },
  {
    date: "December 26, 2025",
    title:
      "Systems Over Struggle: How Successful Restaurants Run on Processes, Not Pressure",
    image: "/blog-5.jpg",
    href: "/news/systems-over-struggle-how-successful-restaurants-run-on-processes-not-pressure",
  },
  {
    date: "December 26, 2025",
    title: "The Real Reason Restaurants Lose Money Even When They Are Full",
    image: "/blog-6.jpg",
    href: "/news/the-real-reason-restaurants-lose-money-even-when-they-are-full",
  },
  {
    date: "March 31, 2026",
    title: "Four Operating Leaks That Keep Busy Restaurants Unprofitable",
    image: "/restaurant-profits.jpeg",
    href: "/news/the-real-reason-restaurants-lose-money-even-when-they-are-full-2",
  },
  {
    date: "March 31, 2026",
    title: "Scale Breaks Restaurants. Systems Decide Which Ones Survive.",
    image: "/systems-decid.jpeg",
    href: "/news/scale-breaks-restaurants-systems-decide-which-ones-survive",
  },
  {
    date: "March 31, 2026",
    title:
      "The Aggregator Trap: Why Revenue Growth Is Killing Restaurant Profits",
    image: "/reason-restaurants.jpeg",
    href: "/news/the-aggregator-trap-why-revenue-growth-is-killing-restaurant-profits",
  },
];

const CATEGORIES = [
  { label: "Blog", href: "https://prospertize.com/category/blog/" },
  {
    label: "Boardroom-to-Floor Execution",
    href: "https://prospertize.com/category/boardroom-to-floor-execution/",
  },
  {
    label: "Operating Reality",
    href: "https://prospertize.com/category/operating-reality/",
  },
  {
    label: "Operational Diagnostics",
    href: "https://prospertize.com/category/operational-diagnostics/",
  },
  {
    label: "Revenue Quality",
    href: "/category/revenue-quality",
  },
  {
    label: "Scale Readiness",
    href: "https://prospertize.com/category/scale-readiness/",
  },
  {
    label: "Unit Economics",
    href: "https://prospertize.com/category/unit-economics/",
  },
];

export default function InsightsPage() {
  const insightsSchema = buildWebPageSchema({
    path: "/insights",
    name: "Insights | ProsPertize",
    description:
      "Insights that make restaurant operations better: observations and practical thinking on restaurant economics, systems, leadership, execution, and controlled growth.",
    pageType: "CollectionPage",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Insights", path: "/insights" },
    ],
    image: "/banner-blog-detailed.jpg",
  });

  return (
    <div className="min-h-screen bg-white text-[#3d3d3d] flex flex-col overflow-x-hidden">
      <JsonLd data={insightsSchema} />
      <Header />
      <main id="main" className="flex-1">
        {/* Inner Banner (.banner.inr) */}
        <section
          aria-labelledby="insights-banner-title"
          className="relative m-[10px] sm:m-[15px] mt-[94px] sm:mt-[98px] xl:mt-[15px] mb-[52px] md:mb-[79px] rounded-[15px] overflow-hidden bg-black shadow-[0_0_9px_rgba(0,0,0,0.16)]"
        >
          <div className="relative h-[280px] sm:h-[380px] lg:h-[489px] w-full flex items-center">
            <Image
              src="/banner-blog-detailed.jpg"
              alt="Insights"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/20"
            />
            <div className="relative z-10 w-[91%] max-w-[1270px] mx-auto pt-6 xl:pt-14">
              <h1
                id="insights-banner-title"
                className="text-[32px] sm:text-[42px] md:text-[50px] font-bold leading-[1.2] text-white"
              >
                Insights
              </h1>
            </div>
          </div>
        </section>

        {/* Insights Blog List & Sidebar (.blogslist) */}
        <section
          aria-labelledby="insights-list-heading"
          className="mb-[52px] md:mb-[79px]"
        >
          <div className="w-[91%] max-w-[1270px] mx-auto">
            <h2
              id="insights-list-heading"
              className="text-[25px] md:text-[35px] font-bold leading-[1.3] text-[#1c1c1c] mb-[30px] tracking-[-0.01em]"
            >
              Insights That Make
              <br /> Operations Better
            </h2>

            <div className="flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-0">
              {/* Left 70%: 2-Column Article Cards */}
              <ul className="w-full lg:w-[70%] grid grid-cols-1 md:grid-cols-2 gap-[20px] list-none m-0 p-0">
                {INSIGHTS_POSTS.map((post) => {
                  const isInternal = post.href.startsWith("/");
                  const cardClass =
                    "group w-full flex flex-col bg-[#f2f2f2] rounded-[10px] overflow-hidden hover:-translate-y-0.5 hover:shadow-md transition-all duration-200";
                  const cardBody = (
                    <>
                      <div className="w-full overflow-hidden rounded-[10px] bg-black">
                        <Image
                          src={post.image}
                          alt={post.title}
                          width={1000}
                          height={680}
                          className="w-full h-auto aspect-[25/17] object-cover rounded-[10px] block group-hover:scale-[1.02] transition-transform duration-300"
                        />
                      </div>

                      <div className="px-[17px] py-[15px]">
                        <span className="block text-black text-[14px] leading-normal mb-[6px]">
                          {post.date}
                        </span>
                        <p className="text-black text-[16px] leading-[1.4] font-medium line-clamp-2">
                          {post.title}
                        </p>
                      </div>
                    </>
                  );

                  return (
                    <li key={post.href} className="flex">
                      {isInternal ? (
                        <Link href={post.href} className={cardClass}>
                          {cardBody}
                        </Link>
                      ) : (
                        <a
                          href={post.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cardClass}
                        >
                          {cardBody}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>

              {/* Right 25%: Categories Sidebar */}
              <aside className="w-full lg:w-[25%]">
                <h3 className="text-[22px] md:text-[25px] font-bold text-[#1c1c1c] mb-[12px]">
                  Categories
                </h3>
                <ul className="list-none m-0 p-0 flex flex-col gap-[8px]">
                  {CATEGORIES.map((category) => {
                    const isInternal = category.href.startsWith("/");
                    const catClass =
                      "inline-block text-[17px] text-[#3d3d3d] hover:text-[#d69f38] underline underline-offset-4 transition-colors";
                    return (
                      <li key={category.label}>
                        {isInternal ? (
                          <Link href={category.href} className={catClass}>
                            {category.label}
                          </Link>
                        ) : (
                          <a
                            href={category.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={catClass}
                          >
                            {category.label}
                          </a>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </aside>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
