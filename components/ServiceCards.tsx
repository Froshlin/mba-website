import Image from "next/image";
import Link from "next/link";
import servicesFile from "@/content/services.json";
import { services } from "@/lib/content";
import { Icon } from "./icons";
import Reveal from "./Reveal";

// Home page: the services as clickable cards. Words: content/services.json -> homeSection
export default function ServiceCards() {
  const section = servicesFile.homeSection;

  return (
    <section id="services" className="bg-navy-50 py-20 sm:py-28 lg:py-32">
      <div className="container-page">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">{section.eyebrow}</span>
            <h2 className="section-title mt-5">{section.title}</h2>
          </div>
          <Link href="/services" className="link-underline self-start text-navy-900 lg:self-auto">
            {section.viewAllLabel}
            <Icon name="arrowRight" className="size-4 text-brand-red" />
          </Link>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={(index % 3) * 120}>
              <Link
                href={`/services/${service.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-sm bg-white shadow-[0_1px_2px_rgba(2,22,65,0.06)] transition-[box-shadow,translate] duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(2,22,65,0.45)]"
              >
                <div className="relative aspect-16/9 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(min-width: 1280px) 600px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-navy-950/60 to-transparent" />
                  <span className="absolute bottom-4 left-5 font-display text-5xl font-bold text-white/90">
                    {service.number}
                  </span>
                </div>

                <div className="relative flex flex-1 flex-col p-7 sm:p-8">
                  {/* Red line that grows across the top of the text on hover */}
                  <span className="absolute top-0 left-0 h-1 w-0 bg-brand-red transition-all duration-500 group-hover:w-full" />
                  <h3 className="font-display text-xl leading-snug font-bold sm:text-2xl">{service.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-navy-900/70">{service.summary}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-red">
                    {section.cardLinkLabel}
                    <Icon name="arrowRight" className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
