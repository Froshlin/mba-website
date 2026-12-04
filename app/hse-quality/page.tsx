import type { Metadata } from "next";
import Image from "next/image";
import CtaBand from "@/components/CtaBand";
import HseQuality from "@/components/HseQuality";
import { Icon } from "@/components/icons";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import hseQuality from "@/content/hse-quality.json";

const page = hseQuality.page;

export const metadata: Metadata = {
  title: page.seoTitle,
  description: page.seoDescription,
};

export default function HseQualityPage() {
  return (
    <>
      <PageBanner
        eyebrow={page.banner.eyebrow}
        title={page.banner.title}
        text={page.banner.text}
        image={page.banner.image}
        crumbs={[{ label: page.seoTitle }]}
      />

      {/* Intro: photo and our position */}
      <section className="overflow-hidden py-20 sm:py-28 lg:py-32">
        <div className="container-page grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative mx-auto w-full max-w-xl">
            <div aria-hidden="true" className="absolute -top-5 -left-5 h-full w-full border-2 border-brand-red" />
            <div className="relative aspect-4/3 overflow-hidden rounded-sm">
              <Image
                src={page.intro.image}
                alt={page.intro.imageAlt}
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <span className="eyebrow">{page.intro.eyebrow}</span>
            <h2 className="section-title mt-5">{page.intro.title}</h2>
            <p className="mt-5 leading-relaxed text-navy-900/70">{page.intro.text}</p>
            <ul className="mt-8 space-y-4">
              {page.intro.principles.map((principle) => (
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

      <CtaBand title={page.cta.title} text={page.cta.text} />
    </>
  );
}
