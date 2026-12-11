export default function PreFooterCta() {
  return (
    <section
      aria-labelledby="pre-footer-heading"
      className="bg-[#3d3d3d] py-[56px] md:py-[70px] mb-0 text-white text-center"
    >
      <div className="w-[91%] max-w-[1270px] mx-auto">
        <h2
          id="pre-footer-heading"
          className="text-[25px] md:text-[35px] font-bold leading-[1.3] text-white mb-[19px] tracking-[-0.01em]"
        >
          What is your business working through?
        </h2>

        <p className="text-[16px] leading-[1.7] text-white/95 max-w-[700px] mx-auto font-normal">
          Tell us where the operation is under pressure, what decision you are
          facing, or what system you need to build. We will assess whether
          there is a sensible way for ProsPertize to help.
        </p>

        <div className="mt-[30px] flex justify-center">
          <a
            href="https://prospertize.com/contact-us/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-[#d69f38] hover:bg-black text-white text-[14px] md:text-[15px] font-semibold rounded-[9px] p-[5px] pl-[15px] transition-colors duration-300"
          >
            <span>Start a conversation</span>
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
        </div>
      </div>
    </section>
  );
}
