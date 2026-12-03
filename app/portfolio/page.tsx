import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import PageBanner from "@/components/PageBanner";
import PortfolioGrid from "@/components/PortfolioGrid";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "The kind of work M.B.A. Concept Limited delivers across its six service lines.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageBanner
        eyebrow="Portfolio"
        title="Capabilities in action."
        text="A look at the kind of work we deliver across engineering, supply, maintenance, petroleum, marine, HSE and branding."
        image="/images/stock/container-ship.jpg"
        crumbs={[{ label: "Portfolio" }]}
      />

      <section className="py-20 sm:py-24">
        <div className="container-page">
          <Reveal className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow">Our work</span>
              <h2 className="section-title mt-5">Filter by service to see what we cover.</h2>
            </div>
            <p className="max-w-sm text-sm text-navy-900/60 lg:text-right">
              Detailed project references are available on request for vendor
              and pre-qualification reviews.
            </p>
          </Reveal>

          <PortfolioGrid />
        </div>
      </section>

      <CtaBand title="Have a project in mind?" text="Tell us the scope and we will show you how we would deliver it." />
    </>
  );
}
