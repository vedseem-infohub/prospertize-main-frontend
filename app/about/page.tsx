import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import JsonLd from "../../components/JsonLd";
import { buildWebPageSchema } from "../../lib/structured-data";

export const metadata: Metadata = {
  title: "About Us | ProsPertize",
  description:
    "ProsPertize works alongside restaurant founders, owners and operating leaders, bringing practical experience, independent judgment, and direct involvement.",
};

const MISSION_ITEMS = [
  {
    icon: "/icons/mission.png",
    alt: "Mission icon",
    title: "Mission",
    description:
      "Help restaurant businesses make clearer decisions, build stronger operating capability and create systems their people can run with consistency and accountability.",
  },
  {
    icon: "/icons/philosophy.png",
    alt: "Philosophy icon",
    title: "Philosophy",
    description:
      "Every restaurant business has its own history, pressures and ambitions. We start by listening and understanding the operating reality. We challenge respectfully, work through choices alongside the people responsible, and support action within an agreed scope. Our value is not measured by how dependent a client becomes on us, but by the capability left behind.",
  },
];

const FOUNDERS = [
  {
    name: "Mohammad Anas",
    role: "Co-Founder & Strategic Advisor",
    bio: "Mohammad Anas brings three decades of experience across frontline QSR operations, multi-unit leadership, restaurant launches, performance improvement and operating-system development. He works directly with founders and senior teams to connect operating judgment with practical execution.",
    image: "/mohammad-anas.jpg",
    alt: "Mohammad Anas",
    profile_link: "/mohammad-anas",
  },
  {
    name: "Prabhakar",
    role: "Co-Founder & Operational Advisor",
    bio: "Prabhakar brings an operating perspective across QSR, multiplex and high-volume service environments, connecting guest flow, commercial priorities, facilities and day-to-day execution.",
    image: "/prabhakar.jpg",
    alt: "Prabhakar",
    profile_link: "/prabhakar",
  },
];

export default function AboutPage() {
  const aboutSchema = buildWebPageSchema({
    path: "/about",
    name: "About Us | ProsPertize",
    description:
      "ProsPertize works alongside restaurant founders, owners and operating leaders, bringing practical experience, independent judgment, and direct involvement.",
    pageType: "AboutPage",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about" },
    ],
    image: "/about-banner.jpg",
    mainEntityId: "/#organization",
  });

  return (
    <div className="min-h-screen bg-white text-[#3d3d3d] flex flex-col overflow-x-hidden">
      <JsonLd data={aboutSchema} />
      <Header />
      <main id="main" className="flex-1">
        {/* Inner Banner (.banner.inr) */}
        <section
          aria-labelledby="about-banner-title"
          className="relative m-[10px] sm:m-[15px] mt-[94px] sm:mt-[98px] xl:mt-[15px] mb-[52px] md:mb-[79px] rounded-[15px] overflow-hidden bg-black shadow-[0_0_9px_rgba(0,0,0,0.16)]"
        >
          <div className="relative h-[280px] sm:h-[380px] lg:h-[489px] w-full flex items-center">
            <Image
              src="/about-banner.jpg"
              alt="About Us"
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
                id="about-banner-title"
                className="text-[32px] sm:text-[42px] md:text-[50px] font-bold leading-[1.2] text-white"
              >
                About Us
              </h1>
            </div>
          </div>
        </section>

        {/* Intro (.aboutuspage) */}
        <section
          aria-labelledby="about-intro-heading"
          className="mb-[52px] md:mb-[79px]"
        >
          <div className="w-[91%] max-w-[1270px] mx-auto">
            <div className="w-full">
              <h2
                id="about-intro-heading"
                className="w-full lg:w-[58%] text-[25px] md:text-[35px] font-bold leading-[1.3] text-[#1c1c1c] mb-[19px] tracking-[-0.01em]"
              >
                <span className="block text-[#d69f38] text-[14px] md:text-[18px] font-semibold uppercase mb-[10px] tracking-[0.02em]">
                  About ProsPertize
                </span>
                Built from the realities of running restaurants.
              </h2>
              <p className="text-[16px] leading-[1.7] text-[#3d3d3d] font-normal max-w-[1040px]">
                ProsPertize works alongside restaurant founders, owners and
                operating leaders. We bring practical experience, independent
                judgment and direct involvement to the decisions that shape
                daily performance—across restaurant operations, franchising,
                people, systems and growth.
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Philosophy (.mission) */}
        <section
          aria-labelledby="mission-heading"
          className="mx-[10px] sm:mx-[15px] rounded-[15px] bg-[#f5f1e6] py-[44px] md:py-[74px] mb-[52px] md:mb-[79px]"
        >
          <div className="w-[91%] max-w-[1270px] mx-auto">
            <h2
              id="mission-heading"
              className="text-[25px] md:text-[35px] font-bold leading-[1.3] text-[#1c1c1c] mb-[30px] tracking-[-0.01em]"
            >
              Mission &amp; Philosophy
            </h2>

            <ul className="grid grid-cols-1 lg:grid-cols-2 gap-[20px] list-none m-0 p-0">
              {MISSION_ITEMS.map((item) => (
                <li key={item.title} className="flex">
                  <div className="w-full rounded-[13px] bg-white p-[21px] shadow-[0_0_7px_rgba(0,0,0,0.15)]">
                    <div className="mb-[18px] h-[52px] flex items-center">
                      <Image
                        src={item.icon}
                        alt={item.alt}
                        width={52}
                        height={52}
                        className="h-[52px] w-auto object-contain block"
                      />
                    </div>
                    <h3 className="text-[20px] md:text-[25px] font-bold leading-[1.3] text-[#1c1c1c] mb-[8px]">
                      {item.title}
                    </h3>
                    <p className="text-[16px] leading-[1.7] text-[#3d3d3d] font-normal">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Principal-led. Team-supported. (.howWeWork) */}
        <section
          aria-labelledby="principal-led-heading"
          className="mb-[52px] md:mb-[79px]"
        >
          <div className="w-[91%] max-w-[1270px] mx-auto pb-[48px] md:pb-[70px] border-b border-[#dedede]">
            <h2
              id="principal-led-heading"
              className="text-[25px] md:text-[35px] font-bold leading-[1.3] text-[#1c1c1c] mb-[19px] tracking-[-0.01em]"
            >
              Principal-led. Team-supported.
            </h2>
            <p className="text-[16px] leading-[1.7] text-[#3d3d3d] font-normal">
              ProsPertize brings together experienced colleagues who have worked
              with one another across QSR, restaurant operations and high-volume
              customer environments. Their complementary strengths include
              corporate and field training, frontline operations, business
              development and administrative support. Engagements are led
              closely, with specialist expertise brought into the work where it
              adds value.
            </p>
          </div>
        </section>

        {/* Co-Founders & Leadership (.founder) */}
        <section
          aria-labelledby="founders-heading"
          className="mb-[52px] md:mb-[79px]"
        >
          <div className="w-[91%] max-w-[1270px] mx-auto">
            <h2
              id="founders-heading"
              className="text-[25px] md:text-[35px] font-bold leading-[1.3] text-[#1c1c1c] mb-[30px] tracking-[-0.01em]"
            >
              <span className="block text-[#d69f38] text-[14px] md:text-[18px] font-semibold uppercase mb-[10px] tracking-[0.02em]">
                founders
              </span>
              Co-Founders
              <br />
              &amp; Leadership
            </h2>

            <ul className="flex flex-col gap-[40px] lg:gap-[50px] list-none m-0 p-0">
              {FOUNDERS.map((founder, idx) => {
                const isEven = idx % 2 === 1;
                const linkClasses =
                  "inline-flex items-center bg-transparent text-[#d69f38] hover:text-black underline underline-offset-4 text-[14px] md:text-[15px] font-semibold py-1.5 pl-0 transition-colors duration-200";
                const linkContent = (
                  <>
                    <span>View {founder.name}&apos;s Profile</span>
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
                  </>
                );
                return (
                  <li
                    key={founder.name}
                    className={`flex flex-col ${isEven ? "lg:flex-row-reverse" : "lg:flex-row"
                      } justify-between items-center gap-[24px] lg:gap-0`}
                  >
                    <div className="w-full lg:w-[41.4%]">
                      <div className="w-full lg:max-w-[83%] rounded-[15px] overflow-hidden border border-[#dededb] bg-white">
                        <Image
                          src={founder.image}
                          alt={founder.alt}
                          width={600}
                          height={600}
                          className="w-full h-auto block object-cover"
                        />
                      </div>
                    </div>

                    <div className="w-full lg:w-[54%]">
                      <h3 className="text-[26px] md:text-[35px] font-bold leading-[1.15] text-[#d69f38] mb-[14px]">
                        {founder.name}
                        <span className="block font-semibold text-[16px] md:text-[19px] text-black mt-1.5">
                          {founder.role}
                        </span>
                      </h3>
                      <p className="text-[15px] md:text-[16px] leading-[1.7] text-[#3d3d3d] font-normal">
                        {founder.bio}
                      </p>
                      {founder.profile_link.startsWith("/") ? (
                        <Link href={founder.profile_link} className={linkClasses}>
                          {linkContent}
                        </Link>
                      ) : (
                        <a
                          href={founder.profile_link}
                          rel="noopener noreferrer"
                          className={linkClasses}
                        >
                          {linkContent}
                        </a>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
