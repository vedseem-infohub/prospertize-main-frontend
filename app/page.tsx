import Header from "../components/Header";
import Hero from "../components/Hero";
import HowWeWork from "../components/HowWeWork";
import WhoWeSupport from "../components/WhoWeSupport";
import OurMethodSection from "../components/OurMethodSection";
import SelectedInsights from "../components/SelectedInsights";
import PeopleBehindWork from "../components/PeopleBehindWork";
import PreFooterCta from "../components/PreFooterCta";
import Footer from "../components/Footer";
import JsonLd from "../components/JsonLd";
import { buildWebPageSchema } from "../lib/structured-data";

export default function Home() {
  const homeSchema = buildWebPageSchema({
    path: "/",
    name: "ProsPertize | Founder-side operating partner for restaurant-led F&B brands",
    description:
      "ProsPertize helps restaurant founders and founder-led restaurant brands diagnose operating reality, build restaurant operating strategy, execute boardroom-to-floor, protect unit economics, and scale with control.",
    pageType: "CollectionPage",
    breadcrumbs: [{ name: "Home", path: "/" }],
    image: "/prospertize-hero-banner.jpg",
  });

  return (
    <div className="min-h-screen bg-white text-[#3d3d3d] flex flex-col overflow-x-hidden">
      <JsonLd data={homeSchema} />
      <Header />
      <main id="main" className="flex-1">
        <Hero />
        <HowWeWork />
        <WhoWeSupport />
        <OurMethodSection />
        <PeopleBehindWork />
        <SelectedInsights />
        <PreFooterCta />
      </main>
      <Footer />
    </div>
  );
}
