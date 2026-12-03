import Link from "next/link";
import { company } from "@/data/site";
import { Icon } from "./icons";
import Reveal from "./Reveal";

// The four parts of "our approach" from the company profile
const approach = [
  "Understand the brief",
  "Clarify the scope",
  "Coordinate suitable resources",
  "Communicate clearly through delivery",
];

// Quick facts shown at the bottom of this section
const facts = [
  { label: "Headquarters", value: "Mushin, Lagos" },
  { label: "Incorporated", value: company.incorporated },
  { label: "RC Number", value: company.rcNumber },
  { label: "Sectors served", value: "8 industries" },
];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 lg:py-32">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: heading */}
          <Reveal className="lg:col-span-6">
            <span className="eyebrow">Who we are</span>
            <h2 className="section-title mt-5">
              A diversified Nigerian business built on{" "}
              <span className="text-brand-red">responsive service</span> and
              coordinated delivery.
            </h2>
          </Reveal>

          {/* Right: description + approach */}
          <Reveal delay={120} className="lg:col-span-6 lg:pt-12">
            <p className="text-lg leading-relaxed text-navy-900/75">
              {company.name} provides business support across engineering
              and construction, global procurement and supply, installation
              and maintenance, petroleum products and haulage, marine
              services, and HSE, branding and fashion. One point of contact for requirements that would
              usually take several suppliers.
            </p>

            <Link href="/about" className="link-underline mt-6 text-navy-900">
              More about us
              <Icon name="arrowRight" className="size-4 text-brand-red" />
            </Link>

            <h3 className="mt-10 text-xs font-semibold tracking-[0.18em] text-navy-900/50 uppercase">
              Our approach
            </h3>
            <ol className="mt-4 grid gap-px overflow-hidden rounded-sm border border-navy-100 bg-navy-100 sm:grid-cols-2">
              {approach.map((step, index) => (
                <li key={step} className="flex items-start gap-4 bg-white p-5">
                  <span className="font-display text-sm font-bold text-brand-red">
                    0{index + 1}
                  </span>
                  <span className="font-medium">{step}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        {/* Facts row */}
        <Reveal>
          <dl className="mt-16 grid grid-cols-2 gap-y-8 border-t border-navy-100 pt-10 lg:mt-24 lg:grid-cols-4">
            {facts.map((fact) => (
              <div key={fact.label} className="border-l-2 border-brand-red pl-4 sm:pl-5">
                <dt className="text-xs font-medium tracking-wider text-navy-900/55 uppercase">
                  {fact.label}
                </dt>
                <dd className="mt-1.5 font-display text-lg font-bold sm:text-xl">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
