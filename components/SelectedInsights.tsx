import Image from "next/image";
import Link from "next/link";

const INSIGHTS = [
  {
    image: "/restaurant-profits.jpeg",
    alt: "Four Operating Leaks That Keep Busy Restaurants Unprofitable",
    title: "Four Operating Leaks That Keep Busy Restaurants Unprofitable",
    href: "/news/the-real-reason-restaurants-lose-money-even-when-they-are-full-2",
  },
  {
    image: "/systems-decid.jpeg",
    alt: "Scale Breaks Restaurants. Systems Decide Which Ones Survive.",
    title: "Scale Breaks Restaurants. Systems Decide Which Ones Survive.",
    href: "/news/scale-breaks-restaurants-systems-decide-which-ones-survive",
  },
  {
    image: "/reason-restaurants.jpeg",
    alt: "The Aggregator Trap: Why Revenue Growth Is Killing Restaurant Profits.",
    title: "The Aggregator Trap: Why Revenue Growth Is Killing Restaurant Profits.",
    href: "/news/the-aggregator-trap-why-revenue-growth-is-killing-restaurant-profits",
  },
];

export default function SelectedInsights() {
  return (
    <section
      aria-labelledby="selected-insights-heading"
      className="bg-[#f5f1e6] py-[44px] md:py-[74px] mb-[52px] md:mb-[79px]"
    >
      <div className="w-[91%] max-w-[1270px] mx-auto">
        <div className="mb-[30px] text-left md:text-center max-w-[780px] md:mx-auto">
          <h2
            id="selected-insights-heading"
            className="text-[25px] md:text-[35px] font-bold leading-[1.3] text-[#1c1c1c] tracking-[-0.01em]"
          >
            <span className="block text-[#d69f38] text-[14px] md:text-[18px] font-semibold uppercase mb-[10px] tracking-[0.02em]">
              Selected Insights
            </span>
            Operating ideas worth putting to work.
          </h2>
          <p className="mt-3 text-[16px] leading-[1.65] text-[#3d3d3d] font-normal">
            Observations and practical thinking on restaurant economics,
            leadership, execution, consistency and controlled growth.
          </p>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-[25px] list-none m-0 p-0">
          {INSIGHTS.map((item) => {
            const isInternal = item.href.startsWith("/");
            const cardClass =
              "group w-full flex flex-col justify-between bg-white rounded-[10px] p-[12px] pb-[20px] shadow-[0_0_9px_rgba(0,0,0,0.12)] hover:-translate-y-1 hover:shadow-[0_8px_22px_rgba(0,0,0,0.14)] transition-all duration-200";
            const cardInner = (
              <>
                <div>
                  <div className="w-full overflow-hidden rounded-[6px] bg-black">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      width={1000}
                      height={680}
                      className="w-full h-auto aspect-[25/17] object-cover rounded-[6px] block group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>
                  <div className="px-[8px] pt-[18px]">
                    <h3 className="text-[19px] md:text-[22px] font-bold leading-[1.3] text-[#1c1c1c]">
                      {item.title}
                    </h3>
                  </div>
                </div>

                <div className="px-[8px] pt-5">
                  <span className="inline-flex items-center text-[#d69f38] text-[15px] font-semibold group-hover:text-[#1c1c1c] transition-colors">
                    <span>Read More</span>
                    <span
                      className="w-[35px] h-[35px] bg-[#d69f38] group-hover:bg-black rounded-[7px] ml-[14px] inline-flex items-center justify-center shrink-0 transition-colors"
                      aria-hidden="true"
                    >
                      <svg
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-4 h-4"
                      >
                        <path d="M4 10h12M11 5l5 5-5 5" />
                      </svg>
                    </span>
                  </span>
                </div>
              </>
            );

            return (
              <li key={item.title} className="flex">
                {isInternal ? (
                  <Link href={item.href} className={cardClass}>
                    {cardInner}
                  </Link>
                ) : (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cardClass}
                  >
                    {cardInner}
                  </a>
                )}
              </li>
            );
          })}
        </ul>

        <div className="mt-8 md:mt-9 flex justify-center">
          <Link
            href="/insights"
            className="inline-flex items-center bg-[#d69f38] hover:bg-black text-white text-[14px] md:text-[15px] font-semibold rounded-[9px] p-[5px] pl-[15px] transition-colors duration-300"
          >
            <span>Read insights</span>
            <span
              className="w-[35px] h-[35px] bg-white rounded-[7px] ml-[14px] inline-flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="#d69f38"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4"
              >
                <path d="M4 10h12M11 5l5 5-5 5" />
              </svg>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
