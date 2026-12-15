import Image from "next/image";
import Link from "next/link";

const LEADERS = [
  {
    name: "Mohammad Anas",
    role: "Co-Founder & Strategic Advisor",
    bio: "Three decades of QSR and restaurant experience across frontline operations, multi-unit leadership, launches and operating-system development.",
    image: "/mohammad-anas.jpg",
    alt: "Mohammad Anas Profile Image",
    href: "/mohammad-anas",
  },
  {
    name: "Prabhakar",
    role: "Co-Founder & Operational Advisor",
    bio: "Operating experience across QSR, multiplex and high-volume service environments, guest flow and commercial execution.",
    image: "/prabhakar.jpg",
    alt: "Prabhakar Profile Image",
    href: "/prabhakar",
  },
];

export default function PeopleBehindWork() {
  return (
    <section
      aria-labelledby="people-behind-work-heading"
      className="mb-[52px] md:mb-[79px]"
    >
      <div className="w-[91%] max-w-[1270px] mx-auto">
        <div className="mb-[30px] md:mb-[42px] text-left md:text-center max-w-[840px] md:mx-auto">
          <h2
            id="people-behind-work-heading"
            className="text-[25px] md:text-[35px] font-bold leading-[1.3] text-[#1c1c1c] tracking-[-0.01em]"
          >
            <span className="block text-[#d69f38] text-[14px] md:text-[18px] font-semibold uppercase mb-[10px] tracking-[0.02em]">
              People Behind the Work
            </span>
            Experienced operators. Personally involved.
          </h2>
          <p className="mt-3 text-[16px] leading-[1.65] text-[#3d3d3d] font-normal">
            ProsPertize combines senior operating judgment with specialists
            experienced in restaurant operations, field and corporate training,
            business development and support functions. The team brings a shared
            history of working together in QSR and high-volume service
            environments, with principal involvement in important decisions.
          </p>
        </div>

        <ul className="grid grid-cols-1 lg:grid-cols-2 gap-[30px] lg:gap-10 list-none m-0 p-0">
          {LEADERS.map((leader) => {
            const cardContent = (
              <>
                <div className="border border-[#d69f38]/50 rounded-[13px] overflow-hidden bg-white mb-[14px] lg:mb-[25px]">
                  <Image
                    src={leader.image}
                    alt={leader.alt}
                    width={600}
                    height={600}
                    className="w-full h-auto block object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>

                <div className="relative pr-0 sm:pr-[90px] lg:pr-[110px]">
                  <h3 className="text-[27px] md:text-[36px] lg:text-[44px] font-bold leading-tight text-[#d69f38] mb-[7px]">
                    {leader.name}
                  </h3>
                  <p className="text-[16px] leading-[1.65] text-[#3d3d3d] font-normal">
                    <b className="block text-[17px] md:text-[20px] font-semibold text-[#1c1c1c] mb-[5px]">
                      {leader.role}
                    </b>
                    {leader.bio}
                  </p>

                  <span
                    aria-label={`${leader.name} Profile`}
                    className="mt-3 sm:mt-0 sm:absolute sm:right-0 sm:top-0 w-[56px] sm:w-[66px] h-[42px] sm:h-[52px] border border-[#d69f38]/30 rounded-[11px] inline-flex items-center justify-center text-[#d69f38] group-hover:bg-[#d69f38] group-hover:text-white transition-colors"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-5 h-5"
                      aria-hidden="true"
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </div>
              </>
            );

            return (
              <li key={leader.name}>
                {leader.href.startsWith("/") ? (
                  <Link href={leader.href} className="group block">
                    {cardContent}
                  </Link>
                ) : (
                  <a
                    href={leader.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block"
                  >
                    {cardContent}
                  </a>
                )}
              </li>
            );
          })}
        </ul>

        <div className="mt-[30px] flex justify-center">
          <Link
            href="/about"
            className="inline-flex items-center bg-[#d69f38] hover:bg-black text-white text-[14px] md:text-[15px] font-semibold rounded-[9px] p-[5px] pl-[15px] transition-colors duration-300"
          >
            <span>Meet the people behind ProsPertize</span>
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
