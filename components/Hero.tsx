import Image from "next/image";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative m-[10px] sm:m-[15px] mt-[94px] sm:mt-[98px] xl:mt-[15px] mb-[52px] md:mb-[79px] rounded-[15px] overflow-hidden bg-black shadow-[0_0_9px_rgba(0,0,0,0.16)]"
    >
      <div className="relative min-h-[480px] sm:min-h-[560px] xl:h-[92vh] xl:max-h-[760px] w-full flex items-center">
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
              className="text-[28px] sm:text-[40px] md:text-[48px] lg:text-[50px] font-bold leading-[1.2] text-white mb-3.5 tracking-[-0.015em]"
              style={{
                fontFamily:
                  "var(--font-heading), Montserrat, ui-sans-serif, system-ui, sans-serif",
              }}
            >
              <span className="block text-[15px] sm:text-[18px] md:text-[21px] font-semibold leading-[1.4] text-white/95 mb-2">
                Founder-side operating partner for restaurant-led F&amp;B brands
              </span>
              Strategy that can
              <br />
              survive Friday night
            </h1>

            <p className="text-[14px] sm:text-[16px] md:text-[18px] font-semibold leading-[1.6] text-white/95 max-w-[590px] mb-5">
              ProsPertize helps restaurant founders and founder-led restaurant
              brands diagnose operating reality, build restaurant operating
              strategy, execute boardroom-to-floor, protect unit economics, and
              scale with control.
            </p>

            {/* Primary & Secondary CTAs matching .btnFlex */}
            <div className="flex flex-col items-start gap-2.5">
              <a
                href="https://prospertize.com/contact-us/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between bg-[#d69f38] hover:bg-black text-white text-[14px] md:text-[15px] font-semibold rounded-[9px] p-[5px] pl-[15px] transition-colors duration-300 shadow-sm max-w-full"
              >
                <span className="text-left leading-snug">
                  Start with a Founder Operating Reality Diagnostic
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
              </a>

              <a
                href="https://prospertize.com/contact-us/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-transparent text-white hover:text-[#d69f38] underline underline-offset-4 text-[14px] md:text-[15px] font-semibold py-1.5 pl-0 transition-colors duration-200"
              >
                <span>Explore Restaurant Operating Strategy</span>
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
