import type { Metadata } from "next";
import Image from "next/image";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ContactForm from "../../components/ContactForm";
import JsonLd from "../../components/JsonLd";
import { buildWebPageSchema } from "../../lib/structured-data";

export const metadata: Metadata = {
  title: "Contact ProsPertize | Discuss an Operating Challenge",
  description:
    "Tell ProsPertize about your restaurant operating challenge, franchise system development needs or independent franchisee support requirements.",
};

export default function ContactUsPage() {
  const contactSchema = buildWebPageSchema({
    path: "/contact-us",
    name: "Contact ProsPertize | Discuss an Operating Challenge",
    description:
      "Tell ProsPertize about your restaurant operating challenge, franchise system development needs or independent franchisee support requirements.",
    pageType: "ContactPage",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Contact Us", path: "/contact-us" },
    ],
    image: "/banner-contact-us.jpg",
    mainEntityId: "/#organization",
  });

  return (
    <div className="min-h-screen bg-white text-[#3d3d3d] flex flex-col overflow-x-hidden">
      <JsonLd data={contactSchema} />
      <Header />
      <main id="main" className="flex-1">
        {/* Inner Banner (.banner.inr) */}
        <section
          aria-labelledby="contact-banner-title"
          className="relative m-[10px] sm:m-[15px] mt-[94px] sm:mt-[98px] xl:mt-[15px] mb-[52px] md:mb-[79px] rounded-[15px] overflow-hidden bg-black shadow-[0_0_9px_rgba(0,0,0,0.16)]"
        >
          <div className="relative h-[280px] sm:h-[380px] lg:h-[489px] w-full flex items-center">
            <Image
              src="/banner-contact-us.jpg"
              alt="Contact Us"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/20"
            />
            <div className="relative z-10 w-[91%] max-w-[1270px] mx-auto pt-6 xl:pt-14">
              <h1
                id="contact-banner-title"
                className="text-[32px] sm:text-[42px] md:text-[50px] font-bold leading-[1.2] text-white"
              >
                Contact Us
              </h1>
            </div>
          </div>
        </section>

        {/* Contact Form & Direct Info (.form) */}
        <section
          aria-labelledby="get-in-touch-heading"
          className="mb-[52px] md:mb-[79px]"
        >
          <div className="w-[91%] max-w-[1270px] mx-auto flex flex-col lg:flex-row justify-between items-start gap-[32px] lg:gap-0">
            {/* Left Column: Enquiry Form */}
            <aside className="w-full lg:w-[49%] lg:mr-[2%] bg-[#f5f1e6] rounded-[16px] lg:rounded-[12px]">
              <div className="p-[20px]">
                <h2
                  id="get-in-touch-heading"
                  className="text-[28px] md:text-[35px] font-bold leading-[1.3] text-[#d69f38] mb-[16px] md:mb-[20px] tracking-[-0.01em]"
                >
                  Get In Touch
                </h2>
                <ContactForm />
              </div>
            </aside>

            {/* Right Column: Context, Contact Cards & Map */}
            <aside className="w-full lg:w-[49%]">
              <p className="text-[15px] md:text-[16px] leading-[1.7] text-[#3d3d3d] font-normal">
                Share a little about the business, the operating challenge or
                the system you need to build. We will review the context and
                respond about whether a conversation would be useful.
              </p>

              <ul className="grid grid-cols-2 gap-[14px] md:gap-[20px] my-[20px] md:my-[24px] list-none p-0">
                <li className="bg-white rounded-[14px] md:rounded-[12px] shadow-[0_0_6px_rgba(214,159,56,0.33)]">
                  <div className="p-[14px] flex flex-col items-center text-center">
                    <div
                      className="mb-2 flex items-center justify-center text-[#d69f38]"
                      aria-hidden="true"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-8 h-8"
                      >
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </div>
                    <h3 className="text-[16px] md:text-[20px] font-bold text-[#1c1c1c] mt-1 mb-1">
                      Phone No.
                    </h3>
                    <a
                      href="tel:+919899877866"
                      className="text-[14px] md:text-[16px] text-[#d69f38] hover:text-black font-medium transition-colors"
                    >
                      +91 9899877866
                    </a>
                  </div>
                </li>

                <li className="bg-white rounded-[14px] md:rounded-[12px] shadow-[0_0_6px_rgba(214,159,56,0.33)]">
                  <div className="p-[14px] flex flex-col items-center text-center">
                    <div
                      className="mb-2 flex items-center justify-center text-[#d69f38]"
                      aria-hidden="true"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-8 h-8"
                      >
                        <rect width="20" height="16" x="2" y="4" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                    </div>
                    <h3 className="text-[16px] md:text-[20px] font-bold text-[#1c1c1c] mt-1 mb-1">
                      E-mail
                    </h3>
                    <a
                      href="mailto:care@prospertize.com"
                      className="text-[14px] md:text-[16px] text-[#d69f38] hover:text-black font-medium transition-colors break-all"
                    >
                      care@prospertize.com
                    </a>
                  </div>
                </li>
              </ul>

              {/* <div className="w-full overflow-hidden rounded-[16px] lg:rounded-[12px] shadow-[0_0_9px_rgba(0,0,0,0.08)]">
                <iframe
                  title="ProsPertize Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3498.681917749424!2d77.11772024603376!3d28.72905050739799!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d0138fd3ad425%3A0xe43d440734dd9bf1!2sWebGurus11!5e0!3m2!1sen!2sin!4v1766667086931!5m2!1sen!2sin"
                  className="w-full h-[330px] sm:h-[400px] lg:h-[330px] border-0 block"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div> */}
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
