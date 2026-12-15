import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import JsonLd from "../../../components/JsonLd";
import { buildWebPageSchema } from "../../../lib/structured-data";

export const metadata: Metadata = {
  title:
    "Revenue Quality » Restaurant Operating Advisory & Franchise Systems",
  description:
    "ProsPertize works alongside restaurant founders, franchisors and independent franchisees to strengthen operating systems, execution and restaurant performance.",
};

const REVENUE_QUALITY_POSTS = [
  {
    date: "December 26, 2025",
    title:
      "Systems Over Struggle: How Successful Restaurants Run on Processes, Not Pressure",
    image: "/blog-5.jpg",
    href: "/news/systems-over-struggle-how-successful-restaurants-run-on-processes-not-pressure",
  },
  {
    date: "December 26, 2025",
    title:
      "From Passion to Profit: Turning a Restaurant Dream into a Sustainable Business",
    image: "/blog-2.jpg",
    href: "/news/from-passion-to-profit-turning-a-restaurant-dream-into-a-sustainable-business",
  },
];

export default function RevenueQualityCategoryPage() {
  const categorySchema = buildWebPageSchema({
    path: "/category/revenue-quality",
    name: "Revenue Quality | ProsPertize Insights",
    description:
      "ProsPertize works alongside restaurant founders, franchisors and independent franchisees to strengthen operating systems, execution and restaurant performance.",
    pageType: "CollectionPage",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Insights", path: "/insights" },
      { name: "Revenue Quality", path: "/category/revenue-quality" },
    ],
  });

  return (
    <div className="min-h-screen bg-white text-[#3d3d3d] flex flex-col overflow-x-hidden">
      <JsonLd data={categorySchema} />
      <Header />
      <main id="main" className="flex-1">
        <section
          aria-labelledby="category-revenue-quality-heading"
          className="pt-[110px] sm:pt-[122px] xl:pt-[150px] mb-[52px] md:mb-[79px]"
        >
          <div className="w-[91%] max-w-[1270px] mx-auto">
            <h1
              id="category-revenue-quality-heading"
              className="text-[25px] md:text-[35px] font-bold leading-[1.3] text-[#1c1c1c] mb-[30px] tracking-[-0.01em]"
            >
              Insights That Make
              <br /> Operations Better
            </h1>

            <ul className="w-full lg:w-[70%] grid grid-cols-1 md:grid-cols-2 gap-[20px] list-none m-0 p-0">
              {REVENUE_QUALITY_POSTS.map((post) => (
                <li key={post.href} className="flex">
                  <Link
                    href={post.href}
                    className="group w-full flex flex-col bg-[#f2f2f2] rounded-[10px] overflow-hidden hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
                  >
                    <div className="w-full overflow-hidden rounded-[10px] bg-black">
                      <Image
                        src={post.image}
                        alt={post.title}
                        width={1000}
                        height={680}
                        className="w-full h-auto aspect-[25/17] object-cover rounded-[10px] block group-hover:scale-[1.02] transition-transform duration-300"
                      />
                    </div>

                    <div className="px-[17px] py-[15px]">
                      <span className="block text-black text-[14px] leading-normal mb-[6px]">
                        {post.date}
                      </span>
                      <p className="text-black text-[16px] leading-[1.4] font-medium line-clamp-2">
                        {post.title}
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
