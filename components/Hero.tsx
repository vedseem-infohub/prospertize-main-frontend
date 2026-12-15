import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative m-0 mt-[96px] mb-[60px] rounded-none sm:m-[15px] sm:mt-[110px] sm:mb-[79px] sm:rounded-[15px] xl:m-[15px] xl:mb-[79px] overflow-hidden bg-black shadow-[0_0_9px_rgba(0,0,0,0.16)]"
    >
      <div className="relative min-h-[380px] sm:min-h-[540px] lg:min-h-[650px] xl:h-screen w-full flex items-center">
        {/* Background Hero Banner Image */}
        <Image
          src="/prospertize-hero-banner.jpg"
          alt="Prospertize Banner Image"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Subtle Dark Scrim for Left-Side Copy Contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent"
        />

        {/* Centered Container matching prospertize.com .wrap */}
        <div className="relative z-10 w-[91%] max-w-[1270px] mx-auto py-[28px] sm:py-16 xl:pt-20 xl:pb-12">
          <div className="w-full">
            <h1
              id="hero-heading"
              className="text-[26px] sm:text-[36px] lg:text-[44px] xl:text-[50px] font-bold leading-[1.23] text-white mb-[11px] sm:mb-[10px] tracking-[-0.01em]"
              style={{
                fontFamily: "var(--font-heading)",
              }}
            >
              <span className="block text-[#d69f38] text-[13px] sm:text-[16px] xl:text-[18px] font-semibold uppercase mb-[10px] tracking-[0.02em]">
                RESTAURANT OPERATING ADVISORY &amp; FRANCHISE SYSTEMS
              </span>
              We work alongside restaurant owners
              <br className="hidden sm:inline" /> and leaders to build stronger
              operations
            </h1>

            <p className="text-[13px] sm:text-[16px] md:text-[18px] leading-[1.7] text-white font-semibold mb-[16px] max-w-[880px]">
              ProsPertize is a principal-led operating advisory firm. We work
              closely with restaurant founders, franchisors and independent
              franchisees to diagnose operating problems, build practical systems
              and strengthen execution. Our involvement is hands-on, with clearly
              agreed responsibilities.
            </p>

            {/* Primary & Secondary CTAs matching .btnFlex */}
            <div className="flex flex-col items-start">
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
                rel="noopener noreferrer"
                className="mt-[10px] inline-flex items-center bg-transparent text-white hover:text-[#d69f38] underline underline-offset-4 text-[14px] md:text-[15px] font-semibold py-1.5 pl-0 transition-colors duration-200"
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
