import type { Metadata } from "next";
import Image from "next/image";
import CtaBand from "@/components/CtaBand";
import HseQuality from "@/components/HseQuality";
import { Icon } from "@/components/icons";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "HSE & Quality",
  description:
    "How M.B.A. Concept Limited approaches health, safety, the environment and quality on every job.",
};

// Short statements shown beside the photo
const principles = [
  "Every job is planned with safety in mind",
  "Client site rules and permits are always followed",
  "Work is checked against the agreed scope before handover",
  "Anyone can stop work they believe is unsafe",
];

export default function HseQualityPage() {
  return (
    <>
      <PageBanner
        eyebrow="HSE & Quality"
        title="Safety and quality are part of the job, not extras."
        text="How we protect people, respect the environment and make sure what we deliver meets the agreed standard."
        image="/images/stock/construction.jpg"
        crumbs={[{ label: "HSE & Quality" }]}
      />

      {/* Intro: photo and our position */}
      <section className="overflow-hidden py-20 sm:py-28 lg:py-32">
        <div className="container-page grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative mx-auto w-full max-w-xl">
            <div aria-hidden="true" className="absolute -top-5 -left-5 h-full w-full border-2 border-brand-red" />
            <div className="relative aspect-4/3 overflow-hidden rounded-sm">
              <Image
                src="/images/stock/welding.jpg"
                alt="Worker in protective gear welding steel"
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <span className="eyebrow">Our position</span>
            <h2 className="section-title mt-5">No job is worth an injury.</h2>
            <p className="mt-5 leading-relaxed text-navy-900/70">
              We work in oil and gas, marine, industrial and construction
              environments where the risks are real. Health, safety, the
              environment and quality are planned into every scope from the
              first conversation, and they apply to our own people, our
              partners and everyone on site.
            </p>
            <ul className="mt-8 space-y-4">
              {principles.map((principle) => (
                <li key={principle} className="flex items-start gap-3 font-medium">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand-red text-white">
                    <Icon name="check" className="size-3.5" />
                  </span>
                  {principle}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <HseQuality showLink={false} />

      <CtaBand
        title="Have an HSE or quality requirement?"
        text="Share your site rules, standards or vendor requirements and we will work to them."
      />
    </>
  );
}
