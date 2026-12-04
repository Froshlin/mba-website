import Link from "next/link";
import about from "@/content/about.json";
import HighlightText from "./HighlightText";
import { Icon } from "./icons";
import Reveal from "./Reveal";

// "Who we are" section (Home and About pages). Words come from content/about.json -> homeSection
export default function About() {
  const section = about.homeSection;

  return (
    <section id="about" className="py-20 sm:py-28 lg:py-32">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: heading */}
          <Reveal className="lg:col-span-6">
            <span className="eyebrow">{section.eyebrow}</span>
            <h2 className="section-title mt-5">
              <HighlightText text={section.title} highlight={section.highlight} />
            </h2>
          </Reveal>

          {/* Right: description + approach */}
          <Reveal delay={120} className="lg:col-span-6 lg:pt-12">
            <p className="text-lg leading-relaxed text-navy-900/75">{section.text}</p>

            <Link href="/about" className="link-underline mt-6 text-navy-900">
              {section.linkLabel}
              <Icon name="arrowRight" className="size-4 text-brand-red" />
            </Link>

            <h3 className="mt-10 text-xs font-semibold tracking-[0.18em] text-navy-900/50 uppercase">
              {section.approachHeading}
            </h3>
            <ol className="mt-4 grid gap-px overflow-hidden rounded-sm border border-navy-100 bg-navy-100 sm:grid-cols-2">
              {section.approach.map((step, index) => (
                <li key={step} className="flex items-start gap-4 bg-white p-5">
                  <span className="font-display text-sm font-bold text-brand-red">
                    {String(index + 1).padStart(2, "0")}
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
            {section.facts.map((fact) => (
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
