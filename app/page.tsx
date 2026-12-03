import About from "@/components/About";
import CtaBand from "@/components/CtaBand";
import HseQuality from "@/components/HseQuality";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import PartnersBand from "@/components/PartnersBand";
import PortfolioPreview from "@/components/PortfolioPreview";
import Sectors from "@/components/Sectors";
import ServiceCards from "@/components/ServiceCards";
import WhyUs from "@/components/WhyUs";
import { sectors, serviceAreas } from "@/data/site";

/*
  The home page, section by section, top to bottom.
  The header and footer come from app/layout.tsx, so every page shares them.
*/
export default function Home() {
  return (
    <>
      <Hero />
      <Marquee items={[...serviceAreas, ...sectors.map((sector) => sector.name)]} />
      <About />
      <ServiceCards />
      <WhyUs />
      <HseQuality />
      <Sectors />
      <PortfolioPreview />
      <PartnersBand />
      <CtaBand />
    </>
  );
}
