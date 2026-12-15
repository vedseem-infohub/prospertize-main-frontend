import Image from "next/image";
import Header from "./Header";
import Footer from "./Footer";
import JsonLd from "./JsonLd";
import { buildWebPageSchema } from "../lib/structured-data";

export interface LeaderProfileProps {
  path: string;
  name: string;
  role: string;
  description: string;
  image: string;
  imageAlt: string;
  paragraphs: string[];
}

/** Shared two-column leadership profile layout matching prospertize.com .leadership. */
export default function LeaderProfileLayout({
  path,
  name,
  role,
  description,
  image,
  imageAlt,
  paragraphs,
}: LeaderProfileProps) {
  const schema = buildWebPageSchema({
    path,
    name: `${name} | ProsPertize`,
    description,
    pageType: "ProfilePage",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about" },
      { name, path },
    ],
    image,
    imageWidth: 600,
    imageHeight: 600,
    mainEntityId: `${path}/#person`,
  });

  return (
    <div className="min-h-screen bg-white text-[#3d3d3d] flex flex-col overflow-x-hidden">
      <JsonLd data={schema} />
      <Header />
      <main id="main" className="flex-1">
        <section
          aria-labelledby="leader-name"
          className="pt-[118px] sm:pt-[140px] xl:pt-[160px] mb-[40px] sm:mb-[79px]"
        >
          <div className="w-[91%] max-w-[1270px] mx-auto flex flex-col sm:flex-row justify-between items-start">
            <aside className="w-full sm:w-[40%] rounded-[10px] overflow-hidden leading-none">
              <Image
                src={image}
                alt={imageAlt}
                width={600}
                height={600}
                priority
                className="w-full h-auto block"
              />
            </aside>

            <aside className="w-full sm:w-[53%] mt-[30px] sm:mt-0">
              <h1
                id="leader-name"
                className="text-[30px] sm:text-[50px] font-bold leading-[1.23] text-[#d69f38] tracking-[-0.01em]"
                style={{
                  fontFamily:
                    "var(--font-heading), Montserrat, ui-sans-serif, system-ui, sans-serif",
                }}
              >
                {name}
              </h1>
              <h2 className="text-[20px] sm:text-[24px] font-semibold leading-[1.05] text-[#3d3d3d] mb-[9px] mt-1">
                {role}
              </h2>
              {paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-[15px] sm:text-[16px] leading-[1.7] text-[#3d3d3d] font-normal mb-[9px]"
                >
                  {paragraph}
                </p>
              ))}
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
