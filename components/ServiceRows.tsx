import Image from "next/image";
import Link from "next/link";
import { services } from "@/data/site";
import { Icon } from "./icons";
import Reveal from "./Reveal";

// Services page: every service group as a large alternating row
export default function ServiceRows() {
  return (
    <section className="bg-navy-50 py-20 sm:py-28 lg:py-32">
      <div className="container-page">
        {/* Section heading */}
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">What we do</span>
            <h2 className="section-title mt-5">Our Services</h2>
          </div>
          <p className="max-w-md text-navy-900/70 lg:text-right">
            From sourcing a flange to hauling fuel or kitting out a team, each
            request is scoped, coordinated and delivered by the same people.
          </p>
        </Reveal>

        {/* Service rows */}
        <div className="mt-14 space-y-6 sm:mt-20 lg:space-y-10">
          {services.map((service, index) => {
            // Every second row flips so the image sits on the right
            const flipped = index % 2 === 1;

            return (
              <Reveal key={service.slug}>
                <article
                  id={service.slug}
                  className="group grid overflow-hidden rounded-sm bg-white shadow-[0_1px_2px_rgba(2,22,65,0.06)] lg:grid-cols-2"
                >
                  {/* Image */}
                  <div
                    className={`relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[440px] ${
                      flipped ? "lg:order-2" : ""
                    }`}
                  >
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 640px, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <span className="absolute top-0 left-0 bg-brand-red px-4 py-2.5 font-display text-sm font-bold text-white">
                      {service.number}
                    </span>
                  </div>

                  {/* Text */}
                  <div className="flex flex-col p-7 sm:p-10 lg:p-14">
                    <h3 className="font-display text-2xl leading-tight font-bold sm:text-3xl">
                      {service.title}
                    </h3>
                    <p className="mt-4 leading-relaxed text-navy-900/70">
                      {service.summary}
                    </p>

                    <ul className="mt-8 grid gap-3 border-t border-navy-100 pt-8">
                      {service.items.map((item) => (
                        <li key={item} className="flex gap-3 text-[0.95rem]">
                          <Icon name="check" className="mt-0.5 size-5 shrink-0 text-brand-red" />
                          {item}
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={`/services/${service.slug}`}
                      className="mt-10 inline-flex items-center gap-2 self-start text-sm font-semibold text-navy-900 transition-colors hover:text-brand-red lg:mt-auto lg:pt-10"
                    >
                      Explore this service
                      <Icon name="arrowRight" className="size-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
