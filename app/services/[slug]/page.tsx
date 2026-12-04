import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import CtaBand from "@/components/CtaBand";
import { Icon } from "@/components/icons";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import sectorsFile from "@/content/sectors.json";
import servicesFile from "@/content/services.json";
import { company, getService, services } from "@/lib/content";


const labels = servicesFile.servicePageLabels;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return { title: service.title, description: service.summary };
}


export default function ServicePage({ params }: PageProps<"/services/[slug]">) {
  return (
    <>
      <Suspense fallback={<ServiceSkeleton />}>
        <ServiceDetails params={params} />
      </Suspense>
      <CtaBand />
    </>
  );
}

async function ServiceDetails({ params }: Pick<PageProps<"/services/[slug]">, "params">) {
  const { slug } = await params;
  const service = getService(slug);

  // Unknown slug, so show the 404 page
  if (!service) notFound();

  const relatedSectors = sectorsFile.sectors.filter((sector) => service.sectors.includes(sector.name));

  return (
    <>
      <PageBanner
        eyebrow={`${labels.eyebrowPrefix} ${service.number}`}
        title={service.title}
        text={service.summary}
        image={service.banner}
        crumbs={[{ label: servicesFile.servicesPage.seoTitle, href: "/services" }, { label: service.shortTitle }]}
      />

      <section className="py-20 sm:py-24">
        <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-12">
          {/* ---------- Main content ---------- */}
          <div className="lg:col-span-8">
            <Reveal>
              <div className="relative aspect-video overflow-hidden rounded-sm">
                <Image src={service.image} alt={service.imageAlt} fill sizes="(min-width: 1024px) 760px, 100vw" className="object-cover" />
              </div>
              <h2 className="mt-10 font-display text-3xl leading-tight font-bold">{labels.overviewHeading}</h2>
              <p className="mt-4 text-lg leading-relaxed text-navy-900/75">{service.intro}</p>
            </Reveal>

            <Reveal>
              <h2 className="mt-14 font-display text-2xl font-bold">{labels.coversHeading}</h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {service.items.map((item, index) => (
                  <li
                    key={item}
                    className="group flex gap-4 rounded-sm border border-navy-100 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-red hover:shadow-[0_20px_40px_-24px_rgba(2,22,65,0.4)]"
                  >
                    <span className="font-display text-sm font-bold text-brand-red">{String(index + 1).padStart(2, "0")}</span>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal>
              <h2 className="mt-14 font-display text-2xl font-bold">{labels.sectorsHeading}</h2>
              <ul className="mt-6 flex flex-wrap gap-3">
                {relatedSectors.map((sector) => (
                  <li key={sector.name} className="flex items-center gap-2.5 rounded-full bg-navy-50 py-2 pr-4 pl-2 text-sm font-medium">
                    <span className="grid size-8 place-items-center rounded-full bg-white text-brand-red">
                      <Icon name={sector.icon} className="size-4" />
                    </span>
                    {sector.name}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* ---------- Sidebar ---------- */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="lg:sticky lg:top-28 lg:space-y-6">
              {/* All services, current one highlighted */}
              <nav aria-label="All services" className="overflow-hidden rounded-sm bg-navy-50">
                <h2 className="bg-navy-900 px-6 py-4 font-display font-bold text-white">{labels.sidebarHeading}</h2>
                <ul className="p-2">
                  {services.map((item) => {
                    const current = item.slug === service.slug;
                    return (
                      <li key={item.slug}>
                        <Link
                          href={`/services/${item.slug}`}
                          aria-current={current ? "page" : undefined}
                          className={`group flex items-center justify-between gap-3 rounded-sm px-4 py-3.5 text-sm font-semibold transition-colors ${
                            current ? "bg-brand-red text-white" : "text-navy-900 hover:bg-white hover:text-brand-red"
                          }`}
                        >
                          {item.title}
                          <Icon name="arrowRight" className="size-4 shrink-0 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              {/* Contact card */}
              <div className="relative mt-6 overflow-hidden rounded-sm bg-brand-red p-7 text-white lg:mt-0">
                <div aria-hidden="true" className="absolute -top-10 -right-10 size-36 animate-spin-slow rounded-full border-2 border-dashed border-white/25" />
                <h2 className="font-display text-xl font-bold">{labels.contactCard.title}</h2>
                <p className="mt-2 text-sm text-white/85">{labels.contactCard.text}</p>
                <div className="mt-6 space-y-3">
                  <Link href="/contact" className="btn btn-white w-full">
                    {labels.contactCard.buttonLabel}
                  </Link>
                  <a href={company.phoneLink} className="btn btn-outline-light w-full">
                    <Icon name="phone" className="size-4" />
                    {company.phoneDisplay}
                  </a>
                </div>
              </div>

              <a
                href={company.profilePdf}
                download
                className="group mt-6 flex items-center gap-4 rounded-sm border border-navy-100 p-5 transition-colors hover:border-navy-900 lg:mt-0"
              >
                <span className="grid size-12 place-items-center rounded-sm bg-navy-900 text-white transition-colors group-hover:bg-brand-red">
                  <Icon name="download" className="size-5" />
                </span>
                <span>
                  <span className="block font-semibold">{labels.profileCardTitle}</span>
                  <span className="text-sm text-navy-900/60">{company.profileInfo}</span>
                </span>
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}


function ServiceSkeleton() {
  return (
    <div aria-hidden="true" className="animate-pulse">
      <div className="bg-navy-900 py-24 sm:py-32">
        <div className="container-page">
          <div className="h-3 w-28 rounded-sm bg-white/15" />
          <div className="mt-6 h-10 w-full max-w-xl rounded-sm bg-white/15" />
          <div className="mt-4 h-4 w-full max-w-md rounded-sm bg-white/10" />
        </div>
      </div>
      <div className="container-page grid gap-14 py-20 sm:py-24 lg:grid-cols-12 lg:gap-12">
        <div className="aspect-video rounded-sm bg-navy-50 lg:col-span-8" />
        <div className="h-80 rounded-sm bg-navy-50 lg:col-span-4" />
      </div>
    </div>
  );
}
