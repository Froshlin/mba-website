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
import about from "@/content/about.json";


const page = about.aboutPage;

export const metadata: Metadata = {
  title: page.seoTitle,
  description: page.seoDescription,
};

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow={page.banner.eyebrow}
        title={page.banner.title}
        text={page.banner.text}
        image={page.banner.image}
        crumbs={[{ label: page.seoTitle }]}
      />

      <About />

      {/* Large quote over a wide photo */}
      <section className="relative isolate overflow-hidden py-24 text-white sm:py-32">
        <Image src={page.quote.backgroundImage} alt="" fill sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-navy-950/80" />
        <Reveal className="container-page max-w-4xl text-center">
          <span className="eyebrow text-brand-red-light">{page.quote.eyebrow}</span>
          <p className="mt-6 font-display text-2xl leading-snug font-semibold text-balance sm:text-4xl">
            {page.quote.text}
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
