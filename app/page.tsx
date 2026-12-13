import Header from "../components/Header";
import Hero from "../components/Hero";
import HowWeWork from "../components/HowWeWork";
import AboutSection from "../components/AboutSection";
import WhoWeSupport from "../components/WhoWeSupport";
import OurMethodSection from "../components/OurMethodSection";
import SelectedInsights from "../components/SelectedInsights";
import PeopleBehindWork from "../components/PeopleBehindWork";
import PreFooterCta from "../components/PreFooterCta";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-[#3d3d3d] flex flex-col overflow-x-hidden">
      <Header />
      <main id="main" className="flex-1">
        <Hero />
        <HowWeWork />
        <AboutSection />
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
