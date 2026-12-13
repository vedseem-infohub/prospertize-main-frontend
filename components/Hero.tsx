import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative m-[10px] sm:m-[15px] mt-[94px] sm:mt-[98px] xl:mt-[15px] mb-[52px] md:mb-[79px] rounded-[15px] overflow-hidden bg-black shadow-[0_0_9px_rgba(0,0,0,0.16)]"
    >
      <div className="relative min-h-[480px] sm:min-h-[560px] xl:h-[95vh] xl:max-h-[760px] w-full flex items-center">
        {/* Background Hero Banner Image */}
        <Image
          src="/prospertize-hero-banner.jpg"
          alt="Prospertize Banner Image"
          fill
          priority
          sizes="100vw"
          className="object-cover object-right md:object-center"
        />

        {/* Subtle Dark Scrim for Left-Side Copy Contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/15"
        />

        {/* Centered Container matching prospertize.com .wrap */}
        <div className="relative z-10 w-[91%] max-w-[1270px] mx-auto py-14 sm:py-20 xl:pt-24 xl:pb-12">
          <div className="max-w-[660px]">
            <h1
              id="hero-heading"
              className="text-[25px] md:text-[35px] font-bold leading-[1.3] text-white mb-[19px] tracking-[-0.01em]"
              style={{
                fontFamily:
                  "var(--font-heading), Montserrat, ui-sans-serif, system-ui, sans-serif",
              }}
            >
              <span className="block text-[#d69f38] text-[14px] md:text-[18px] font-semibold uppercase mb-[10px] tracking-[0.02em]">
                RESTAURANT OPERATING ADVISORY &amp; FRANCHISE SYSTEMS
              </span>
              We work alongside restaurant owners
              <br />
              and leaders to build stronger operations
            </h1>

            <p className="text-[16px] leading-[1.7] text-white font-normal">
              ProsPertize is a principal-led operating advisory firm. We work
              closely with restaurant founders, franchisors and independent
              franchisees to diagnose operating problems, build practical systems
              and strengthen execution. Our involvement is hands-on, with clearly
              agreed responsibilities.
            </p>

            {/* Primary & Secondary CTAs matching .btnFlex */}
            <div className="flex flex-col items-start pt-4 gap-2.5">
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-between bg-[#d69f38] hover:bg-black text-white text-[14px] md:text-[15px] font-semibold rounded-[9px] p-[5px] pl-[15px] transition-colors duration-300 shadow-sm max-w-full"
              >
                <span className="text-left leading-snug">
                  Discuss an operating challenge
                </span>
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

              <a
                href="/franchise-operating-systems/#franchisors-how-we-work"
                // target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-transparent text-white hover:text-[#d69f38] underline underline-offset-4 text-[14px] md:text-[15px] font-semibold py-1.5 pl-0 transition-colors duration-200"
              >
                <span>See how we work</span>
                <span
                  className="w-[28px] h-[28px] ml-2.5 inline-flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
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
        </div>
      </div>
    </section>
  );
}
