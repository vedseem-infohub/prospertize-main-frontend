import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "./Header";
import Footer from "./Footer";
import JsonLd from "./JsonLd";
import { buildArticleSchema } from "../lib/structured-data";

export interface NewsRelatedItem {
  title: string;
  date: string;
  image: string;
  href: string;
}

export interface NewsCategoryItem {
  label: string;
  href: string;
}

export interface NewsArticleConfig {
  path?: string;
  title: string;
  description?: string;
  date: string;
  image: string;
  imageWidth?: number;
  imageHeight?: number;
  paragraphs?: string[];
  body?: ReactNode;
  categories?: NewsCategoryItem[];
  relatedPosts?: NewsRelatedItem[];
}

export const DEFAULT_RELATED_POSTS: NewsRelatedItem[] = [
  {
    title:
      "The Aggregator Trap: Why Revenue Growth Is Killing Restaurant Profits",
    date: "March 31, 2026",
    image: "/restaurant-profits.jpeg",
    href: "/news/the-aggregator-trap-why-revenue-growth-is-killing-restaurant-profits",
  },
  {
    title: "Scale Breaks Restaurants. Systems Decide Which Ones Survive.",
    date: "March 31, 2026",
    image: "/systems-decid.jpeg",
    href: "/news/scale-breaks-restaurants-systems-decide-which-ones-survive",
  },
  {
    title: "Four Operating Leaks That Keep Busy Restaurants Unprofitable",
    date: "March 31, 2026",
    image: "/reason-restaurants.jpeg",
    href: "/news/the-real-reason-restaurants-lose-money-even-when-they-are-full-2",
  },
  {
    title: "The Real Reason Restaurants Lose Money Even When They Are Full",
    date: "December 26, 2025",
    image: "/blog-6.jpg",
    href: "/news/the-real-reason-restaurants-lose-money-even-when-they-are-full",
  },
  {
    title:
      "Systems Over Struggle: How Successful Restaurants Run on Processes, Not Pressure",
    date: "December 26, 2025",
    image: "/blog-5.jpg",
    href: "/news/systems-over-struggle-how-successful-restaurants-run-on-processes-not-pressure",
  },
];

export const DEFAULT_NEWS_CATEGORIES: NewsCategoryItem[] = [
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

/** Shared layout for ProsPertize blog/insights detail articles (.NwsDtl). */
export default function NewsArticleLayout({
  config,
}: {
  config: NewsArticleConfig;
}) {
  const {
    path,
    title,
    description,
    date,
    image,
    imageWidth = 279,
    imageHeight = 169,
    paragraphs,
    body,
    categories = DEFAULT_NEWS_CATEGORIES,
    relatedPosts = DEFAULT_RELATED_POSTS,
  } = config;

  const articleSchema = path
    ? buildArticleSchema({
        path,
        title,
        description:
          description ||
          `${title} — ProsPertize Insights on restaurant operating strategy and systems.`,
        date,
        image,
        imageWidth,
        imageHeight,
        categories,
      })
    : null;

  return (
    <div className="min-h-screen bg-white text-[#3d3d3d] flex flex-col overflow-x-hidden">
      {articleSchema && <JsonLd data={articleSchema} />}
      <Header />
      <main id="main" className="flex-1">
        <section
          aria-labelledby="article-title"
          className="pt-[110px] sm:pt-[122px] xl:pt-[142px] mb-[52px] md:mb-[65px]"
        >
          <div className="w-[91%] max-w-[1270px] mx-auto flex flex-col lg:flex-row justify-between items-start gap-[44px] lg:gap-[5%]">
            {/* Left 70%: Article Content (.post) */}
            <article className="w-full lg:w-[70%]">
              <h1
                id="article-title"
                className="text-[29px] sm:text-[36px] md:text-[45px] font-bold leading-[1.2] text-[#1c1c1c] mb-[25px] tracking-[-0.01em]"
              >
                {title}
                <span className="block text-[18px] md:text-[20px] text-[#010101] font-semibold mt-[10px]">
                  {date}
                </span>
              </h1>

              <div className="mb-[30px]">
                <Image
                  src={image}
                  alt={title}
                  width={imageWidth}
                  height={imageHeight}
                  priority
                  className="w-auto max-w-full h-auto object-contain rounded-[10px] block"
                />
              </div>

              <div className="space-y-[14px]">
                {body
                  ? body
                  : paragraphs?.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className="text-[16px] leading-[1.7] text-[#3d3d3d] font-normal"
                      >
                        {paragraph}
                      </p>
                    ))}
              </div>
            </article>

            {/* Right 25%: Categories & Related Posts (.pstMre) */}
            <aside className="w-full lg:w-[25%]">
              <div className="mb-[30px]">
                <h3 className="text-[21px] font-semibold text-[#1c1c1c] border-b border-[#cbcbcb] pb-[10px] mb-[12px] leading-normal">
                  Categories
                </h3>
                <ul className="list-none m-0 p-0 flex flex-col gap-[8px]">
                  {categories.map((category) => {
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
              </div>

              <div>
                <h3 className="text-[21px] font-semibold text-[#1c1c1c] border-b border-[#cbcbcb] pb-[10px] mb-[26px] leading-normal">
                  You May Also Like
                </h3>
                <ul className="list-none m-0 p-0 flex flex-col">
                  {relatedPosts.map((post) => {
                    const isInternal = post.href.startsWith("/");
                    const cardInner = (
                      <>
                        <div className="w-full overflow-hidden rounded-[10px] bg-black">
                          <Image
                            src={post.image}
                            alt={post.title}
                            width={400}
                            height={220}
                            className="w-full h-[109px] object-cover rounded-[10px] block group-hover:scale-[1.02] transition-transform duration-300"
                          />
                        </div>
                        <div className="mt-[16px]">
                          <h2 className="text-[18px] font-normal leading-[1.35] text-[#1c1c1c] group-hover:text-[#d69f38] line-clamp-2 mb-[4px] transition-colors">
                            {post.title}
                          </h2>
                          <h6 className="text-[16px] font-normal text-[#7e7e7e]">
                            {post.date}
                          </h6>
                        </div>
                      </>
                    );

                    return (
                      <li
                        key={post.href}
                        className="pb-[25px] mb-[25px] border-b border-[#f3f3f3] last:pb-0 last:mb-0 last:border-b-0"
                      >
                        {isInternal ? (
                          <Link href={post.href} className="group block">
                            {cardInner}
                          </Link>
                        ) : (
                          <a
                            href={post.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group block"
                          >
                            {cardInner}
                          </a>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
