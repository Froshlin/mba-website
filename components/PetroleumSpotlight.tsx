import Image from "next/image";
import Link from "next/link";
import spotlight from "@/content/petroleum-spotlight.json";
import { getService } from "@/lib/content";
import HighlightText from "./HighlightText";
import { Icon } from "./icons";
import Reveal from "./Reveal";

/*
  Home page spotlight for one major service (Petroleum Products & Haulage).
  All words and the photo come from content/petroleum-spotlight.json.
  A wide photo sits behind a navy overlay, with the text on the left.
*/
export default function PetroleumSpotlight() {
  const service = getService(spotlight.serviceSlug);
  if (!service) return null;

  return (
    <section className="relative isolate overflow-hidden bg-navy-950 py-20 text-white sm:py-28 lg:py-32">
      <Image
        src={spotlight.backgroundImage}
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover object-[70%_center]"
      />
      {/* Navy fade so the text on the left stays readable */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-navy-950 via-navy-950/90 to-navy-950/40" />
      {/* Red slash on the right edge, same as the hero */}
      <div aria-hidden="true" className="absolute -right-10 -bottom-10 -z-10 hidden h-64 w-24 skew-x-[-24deg] bg-brand-red/90 lg:block" />

      <div className="container-page grid items-center gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <span className="eyebrow text-brand-red-light">{spotlight.eyebrow}</span>
          <h2 className="section-title mt-5 text-white">
            <HighlightText text={spotlight.title} highlight={spotlight.highlight} className="text-brand-red-light" />
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">{spotlight.text}</p>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {spotlight.points.map((point) => (
              <li key={point} className="flex items-start gap-3 font-medium">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand-red text-white">
                  <Icon name="check" className="size-3.5" />
                </span>
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href={`/services/${service.slug}`} className="btn btn-primary">
              {spotlight.primaryButtonLabel}
              <Icon name="arrowRight" className="size-4" />
            </Link>
            <Link href={spotlight.secondaryButton.href} className="btn btn-outline-light">
              {spotlight.secondaryButton.label}
            </Link>
          </div>
        </Reveal>

        {/* Truck badge with a slowly spinning dashed ring */}
        <Reveal delay={150} className="hidden justify-self-center lg:col-span-5 lg:block">
          <div className="relative grid size-56 place-items-center">
            <div aria-hidden="true" className="absolute inset-0 animate-spin-slow rounded-full border-2 border-dashed border-white/25" />
            <div className="grid size-40 place-items-center rounded-full bg-brand-red shadow-2xl">
              <Icon name="truck" className="size-20 text-white" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
