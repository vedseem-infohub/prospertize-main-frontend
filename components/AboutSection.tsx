import Image from "next/image";

export default function AboutSection() {
  return (
    <section
      aria-labelledby="about-heading"
      className="mb-[52px] md:mb-[79px]"
    >
      <div className="w-[91%] max-w-[1270px] mx-auto flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-0">
        {/* Left Column */}
        <div className="w-full lg:w-[48%]">
          <h2
            id="about-heading"
            className="text-[25px] md:text-[35px] font-bold leading-[1.3] text-[#1c1c1c] mb-[19px] tracking-[-0.01em]"
          >
            <span className="block text-[#d69f38] text-[14px] md:text-[18px] font-semibold uppercase mb-[10px] tracking-[0.02em]">
              RESTAURANT OPERATING ADVISORY &amp; FRANCHISE SYSTEMS
            </span>
            We work alongside restaurant owners and leaders to build stronger
            operations.
          </h2>

          <p className="text-[16px] leading-[1.7] text-[#3d3d3d] font-normal">
            ProsPertize is a principal-led operating advisory firm. We work
            closely with restaurant founders, franchisors and independent
            franchisees to diagnose operating problems, build practical systems
            and strengthen execution. Our involvement is hands-on, with clearly
            agreed responsibilities.
          </p>

          <div className="mt-[27px] flex flex-wrap items-center gap-[10px]">
            <a
              href="https://prospertize.com/contact-us/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-[#d69f38] hover:bg-black text-white text-[14px] md:text-[15px] font-semibold rounded-[9px] p-[5px] pl-[15px] transition-colors duration-300"
            >
              <span>Discuss an operating challenge</span>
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
            </a>

            <a
              href="#how-we-work"
              className="inline-flex items-center bg-transparent text-[#3d3d3d] hover:text-[#d69f38] text-[14px] md:text-[15px] font-semibold rounded-[9px] p-[5px] pl-[15px] transition-colors duration-200"
            >
              <span>See how we work</span>
              <span
                className="w-[35px] h-[35px] bg-[#d69f38] rounded-[7px] ml-[14px] inline-flex items-center justify-center shrink-0"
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
            </a>
          </div>
        </div>

        {/* Right Column: Editorial Image with Top-Left Gold Gradient Frame */}
        <div className="w-full lg:w-[42%] pl-4 lg:pl-0 lg:ml-[3%] relative">
          <div
            aria-hidden="true"
            className="hidden sm:block absolute left-0 lg:-left-4 top-0 w-full h-[90%] rounded-[16px] bg-gradient-to-b from-[#DAA84C] via-[#DAA84C]/35 to-white"
          />
          <div
            aria-hidden="true"
            className="sm:hidden absolute left-0 top-0 w-[calc(100%-16px)] h-[90%] rounded-[16px] bg-gradient-to-b from-[#DAA84C] via-[#DAA84C]/35 to-white"
          />
          <Image
            src="/About-ProsPertize-img.jpg"
            alt="About ProsPertize Image"
            width={532}
            height={382}
            className="relative z-10 w-full h-auto rounded-[16px] mt-[13px] object-cover block shadow-xs"
          />
        </div>
      </div>
    </section>
  );
}
