import type { Metadata } from "next";
import Image from "next/image";
import About from "@/components/About";
import CompanyInfo from "@/components/CompanyInfo";
import CtaBand from "@/components/CtaBand";
import HseQuality from "@/components/HseQuality";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import Sectors from "@/components/Sectors";
import WhyUs from "@/components/WhyUs";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Who M.B.A. Concept Limited is, how we work, and our corporate registration details.",
};

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="About us"
        title="A diversified Nigerian business focused on coordinated delivery."
        text="Engineering and construction, procurement and supply, installation and maintenance, petroleum products and haulage, marine services, and HSE, branding and fashion under one roof."
        image="/images/stock/refinery-dusk.jpg"
        crumbs={[{ label: "About Us" }]}
      />

      <About />

      {/* Mission-style statement over a wide photo */}
      <section className="relative isolate overflow-hidden py-24 text-white sm:py-32">
        <Image src="/images/stock/port-night.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-navy-950/80" />
        <Reveal className="container-page max-w-4xl text-center">
          <span className="eyebrow text-brand-red-light">Our approach</span>
          <p className="mt-6 font-display text-2xl leading-snug font-semibold text-balance sm:text-4xl">
            “Understand the brief, clarify the scope, coordinate suitable
            resources and maintain clear communication through delivery.”
          </p>
        </Reveal>
      </section>

      <WhyUs />
      <HseQuality />
      <Sectors />
      <CompanyInfo />
      <CtaBand />
    </>
  );
}
