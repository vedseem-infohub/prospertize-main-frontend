import Link from "next/link";

const SUPPORT_CARDS = [
  {
    title: "Restaurant founders & operators",
    description:
      "For independent and multi-unit restaurant businesses working through operating strategy, margin pressure, inconsistent execution or preparation for growth.",
    cta: "Explore operating services",
    href: "/services",
  },
  {
    title: "Franchisors",
    description:
      "For restaurant brands building the operating architecture needed to replicate their model, prepare franchise partners and support network performance.",
    cta: "Franchisor systems & support",
    href: "/franchise-operating-systems#franchisors",
  },
  {
    title: "Independent franchisees",
    description:
      "For individual franchise owners seeking better outlet economics, people capability and day-to-day execution within their franchisor’s defined system and standards.",
    cta: "Franchisee operating support",
    href: "/franchise-operating-systems#franchisees",
  },
];

export default function WhoWeSupport() {
  return (
    <section
      aria-labelledby="who-we-support-heading"
      className="bg-[#f5f1e6] py-[44px] md:py-[74px] mb-[52px] md:mb-[79px]"
    >
      <div className="w-[91%] max-w-[1270px] mx-auto">
        <h2
          id="who-we-support-heading"
          className="text-[25px] md:text-[35px] font-bold leading-[1.3] text-[#1c1c1c] mb-[30px] text-left md:text-center tracking-[-0.01em]"
        >
          <span className="block text-[#d69f38] text-[14px] md:text-[18px] font-semibold uppercase mb-[10px] tracking-[0.02em]">
            Who We Support
          </span>
          Different operating problems.
          <br className="hidden sm:inline" /> The right kind of involvement.
        </h2>

        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-[25px] list-none m-0 p-0">
          {SUPPORT_CARDS.map((card) => {
            const isInternal = card.href.startsWith("/");
            const cardBody = (
              <>
                <div className="pt-[10px]">
                  <h3 className="text-[20px] md:text-[25px] font-bold leading-[1.3] text-[#1c1c1c] mb-[8px]">
                    {card.title}
                  </h3>
                  <p className="text-[16px] leading-[1.45] text-[#3d3d3d] font-normal">
                    {card.description}
                  </p>
                </div>

                <span className="mt-6 inline-flex items-center justify-between sm:justify-start text-[#d69f38] text-[15px] font-semibold group-hover:text-[#1c1c1c] transition-colors">
                  <span>{card.cta}</span>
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
              </>
            );

            return (
              <li key={card.title} className="flex">
                {isInternal ? (
                  <Link
                    href={card.href}
                    className="group w-full flex flex-col justify-between bg-white rounded-[10px] p-[20px] pb-[22px] shadow-[0_0_9px_rgba(0,0,0,0.12)] hover:-translate-y-1 hover:shadow-[0_8px_22px_rgba(0,0,0,0.14)] transition-all duration-200"
                  >
                    {cardBody}
                  </Link>
                ) : (
                  <a
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group w-full flex flex-col justify-between bg-white rounded-[10px] p-[20px] pb-[22px] shadow-[0_0_9px_rgba(0,0,0,0.12)] hover:-translate-y-1 hover:shadow-[0_8px_22px_rgba(0,0,0,0.14)] transition-all duration-200"
                  >
                    {cardBody}
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
