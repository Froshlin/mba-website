import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import { Icon } from "@/components/icons";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import { engagementTypes, partnerPromises, partnerTypes } from "@/data/site";

export const metadata: Metadata = {
  title: "Partners",
  description:
    "Partner with M.B.A. Concept Limited as a manufacturer, stockist, marine operator, contractor, professional or creative studio.",
};

export default function PartnersPage() {
  return (
    <>
      <PageBanner
        eyebrow="Partners"
        title="Partner with us to serve industry better."
        text="We bring together suppliers, operators, contractors and professionals to deliver what our clients need."
        image="/images/stock/port-aerial.jpg"
        crumbs={[{ label: "Partners" }]}
      />

      {/* Partner types */}
      <section className="py-20 sm:py-28">
        <div className="container-page">
          <Reveal className="max-w-2xl">
            <span className="eyebrow">Who we work with</span>
            <h2 className="section-title mt-5">The partners behind our delivery.</h2>
          </Reveal>

          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {partnerTypes.map((type, index) => (
              <li key={type.title}>
                <Reveal delay={(index % 3) * 100} className="h-full">
                  <div className="group relative h-full overflow-hidden rounded-sm border border-navy-100 bg-white p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-transparent hover:shadow-[0_30px_60px_-30px_rgba(2,22,65,0.45)]">
                    {/* Navy fill that rises from the bottom on hover */}
                    <span className="absolute inset-0 -z-0 translate-y-full bg-navy-900 transition-transform duration-500 ease-out group-hover:translate-y-0" />
                    <div className="relative">
                      <span className="grid size-14 place-items-center rounded-full bg-brand-red/10 text-brand-red transition-colors duration-300 group-hover:bg-brand-red group-hover:text-white">
                        <Icon name={type.icon} className="size-7" />
                      </span>
                      <h3 className="mt-6 font-display text-xl font-bold transition-colors duration-300 group-hover:text-white">
                        {type.title}
                      </h3>
                      <p className="mt-3 leading-relaxed text-navy-900/70 transition-colors duration-300 group-hover:text-white/75">
                        {type.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What partners can expect */}
      <section className="bg-navy-50 py-20 sm:py-28">
        <div className="container-page grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <div className="relative aspect-4/3 overflow-hidden rounded-sm">
              <Image src="/images/stock/construction.jpg" alt="Workers on a construction site in safety gear" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
            </div>
            <div aria-hidden="true" className="absolute -right-4 -bottom-4 -z-10 h-full w-full bg-brand-red sm:-right-6 sm:-bottom-6" />
          </Reveal>

          <Reveal delay={120}>
            <span className="eyebrow">Working together</span>
            <h2 className="section-title mt-5">What our partners can expect.</h2>
            <ul className="mt-8 space-y-4">
              {partnerPromises.map((promise) => (
                <li key={promise} className="flex gap-4 rounded-sm bg-white p-5 shadow-[0_1px_2px_rgba(2,22,65,0.06)]">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-red text-white">
                    <Icon name="check" className="size-4" />
                  </span>
                  <span className="font-medium">{promise}</span>
                </li>
              ))}
            </ul>

            <h3 className="mt-10 text-xs font-semibold tracking-[0.18em] text-navy-900/50 uppercase">We also handle</h3>
            <p className="mt-3 text-navy-900/75">{engagementTypes.join(" · ")}</p>

            <Link href="/contact" className="btn btn-primary mt-8">
              Register as a Partner
              <Icon name="arrowRight" className="size-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBand title="Ready to work together?" text="Send us your company details and what you supply. We will be in touch." />
    </>
  );
}
