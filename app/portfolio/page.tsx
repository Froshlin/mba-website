import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import PageBanner from "@/components/PageBanner";
import PortfolioGrid from "@/components/PortfolioGrid";
import Reveal from "@/components/Reveal";
import portfolio from "@/content/portfolio.json";

const page = portfolio.page;

export const metadata: Metadata = {
  title: page.seoTitle,
  description: page.seoDescription,
};

export default function PortfolioPage() {
  return (
    <>
      <PageBanner
        eyebrow={page.banner.eyebrow}
        title={page.banner.title}
        text={page.banner.text}
        image={page.banner.image}
        crumbs={[{ label: page.seoTitle }]}
      />

      <section className="py-20 sm:py-24">
        <div className="container-page">
          <Reveal className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow">{page.eyebrow}</span>
              <h2 className="section-title mt-5">{page.title}</h2>
            </div>
            <p className="max-w-sm text-sm text-navy-900/60 lg:text-right">{page.note}</p>
          </Reveal>

          <PortfolioGrid />
        </div>
      </section>

      <CtaBand title={page.cta.title} text={page.cta.text} />
    </>
  );
}
