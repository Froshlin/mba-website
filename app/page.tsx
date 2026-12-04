import About from "@/components/About";
import CtaBand from "@/components/CtaBand";
import Hero from "@/components/Hero";
import HseQuality from "@/components/HseQuality";
import Marquee from "@/components/Marquee";
import PartnersBand from "@/components/PartnersBand";
import PetroleumSpotlight from "@/components/PetroleumSpotlight";
import PortfolioPreview from "@/components/PortfolioPreview";
import Sectors from "@/components/Sectors";
import ServiceCards from "@/components/ServiceCards";
import WhyUs from "@/components/WhyUs";
import hero from "@/content/hero.json";

/*
  The home page, section by section, top to bottom.
  The header and footer come from app/layout.tsx, so every page shares them.
  To change any words or pictures, edit the JSON files in the content/ folder.
*/
export default function Home() {
  return (
    <>
      <Hero />
      <Marquee items={hero.scrollingStrip} />
      <About />
      <ServiceCards />
      <PetroleumSpotlight />
      <WhyUs />
      <HseQuality />
      <Sectors />
      <PortfolioPreview />
      <PartnersBand />
      <CtaBand />
    </>
  );
}
