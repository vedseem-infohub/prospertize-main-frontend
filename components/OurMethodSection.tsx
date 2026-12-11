import Image from "next/image";
import Link from "next/link";

export default function OurMethodSection() {
  return (
    <section
      id="OperationalDiagnostics"
      aria-labelledby="our-method-heading"
      className="mb-[52px] md:mb-[79px]"
    >
      <div className="w-[91%] max-w-[1270px] mx-auto flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-0">
        {/* Left Column */}
        <div className="w-full lg:w-[46.2%]">
          <h2
            id="our-method-heading"
            className="text-[25px] md:text-[35px] font-bold leading-[1.3] text-[#1c1c1c] mb-[19px] tracking-[-0.01em]"
          >
            <span className="block text-[#d69f38] text-[14px] md:text-[18px] font-semibold uppercase mb-[10px] tracking-[0.02em]">
              OUR METHOD
            </span>
            Understand the operating reality before choosing what to change.
          </h2>

          <p className="text-[16px] leading-[1.7] text-[#3d3d3d] font-normal">
            Operational Diagnostics helps separate visible problems from the
            patterns, decisions and operating gaps behind them. The findings
            inform a practical next step—not a standard solution imposed on
            every business.
          </p>

          <Link
            href="/operational-diagnostics"
            className="mt-[27px] inline-flex items-center bg-[#d69f38] hover:bg-black text-white text-[14px] md:text-[15px] font-semibold rounded-[9px] p-[5px] pl-[15px] transition-colors duration-300"
          >
            <span>Explore Operational Diagnostics</span>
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

        {/* Right Column: Large Diagnostic Image with Top-Right Gold Gradient Frame */}
        <div className="w-full lg:w-[49.2%] lg:mr-[1.7%] pt-5 pr-4 lg:pr-0 relative">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute -right-[23px] top-0 w-full h-[90%] rounded-[16px] bg-gradient-to-b from-[#DAA84C] via-[#DAA84C]/35 to-white"
          />
          <div
            aria-hidden="true"
            className="lg:hidden absolute right-0 top-0 w-[calc(100%-16px)] h-[90%] rounded-[16px] bg-gradient-to-b from-[#DAA84C] via-[#DAA84C]/35 to-white"
          />
          <Image
            src="/operational-diagnostics-banner.jpg"
            alt="Operational Diagnostics Banner Image"
            width={555}
            height={430}
            className="relative z-10 w-full h-auto rounded-[16px] object-cover block shadow-xs"
          />
        </div>
      </div>
    </section>
  );
}
