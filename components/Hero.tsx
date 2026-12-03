import Image from "next/image";
import Link from "next/link";
import { company, serviceAreas } from "@/data/site";
import { Icon } from "./icons";
import SpinningBadge from "./SpinningBadge";

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-150 items-center overflow-hidden bg-navy-950 text-white lg:min-h-[calc(100svh-7.5rem)]">
      {/* ---------- Background photo with a slow zoom ---------- */}
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <Image
          src="/images/stock/hero-offshore.jpg"
          alt=""
          fill
          preload
          sizes="100vw"
          className="animate-ken-burns object-cover object-[65%_center]"
        />
      </div>

      {/* Navy gradient so the text stays readable over the photo */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-r from-navy-950 via-navy-950/85 to-navy-950/20"
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-navy-950/80 to-transparent" />

      {/* Red slash in the corner, taken from the stroke between the "M" and "B" in the logo */}
      <div
        aria-hidden="true"
        className="absolute -right-10 -bottom-10 -z-10 hidden h-64 w-24 skew-x-[-24deg] bg-brand-red/90 lg:block"
      />

      <div className="container-page grid items-end gap-12 py-20 sm:py-24 lg:grid-cols-[1fr_auto] lg:py-28">
        {/* ---------- Text ---------- */}
        <div className="max-w-3xl">
          {/* Each line has a growing `animation-delay` so they rise one after another */}
          <p className="flex animate-rise items-center gap-3 text-xs font-semibold tracking-[0.2em] text-white/75 uppercase">
            <span className="h-px w-8 bg-brand-red-light" />
            Lagos, Nigeria · RC {company.rcNumber}
          </p>

          <h1 className="mt-6 font-display text-[2.7rem] leading-[1.02] font-bold tracking-tight sm:text-6xl lg:text-7xl">
            <span className="block animate-rise [animation-delay:120ms]">Integrated solutions.</span>
            <span className="block animate-rise text-brand-red-light [animation-delay:240ms]">
              Practical delivery.
            </span>
          </h1>

          <p className="mt-7 max-w-xl animate-rise text-base leading-relaxed text-white/80 [animation-delay:360ms] sm:text-lg">
            Engineering, procurement, maintenance, petroleum haulage, marine
            services and HSE for industrial, energy and commercial clients,
            coordinated by one responsive team.
          </p>

          <div className="mt-10 flex animate-rise flex-col gap-3 [animation-delay:480ms] sm:flex-row">
            <Link href="/contact" className="btn btn-primary">
              Start an Enquiry
              <Icon name="arrowRight" className="size-4" />
            </Link>
            <Link href="/services" className="btn btn-outline-light">
              Explore Our Services
            </Link>
          </div>

          <ul className="mt-12 flex animate-rise flex-wrap gap-x-5 gap-y-2 border-t border-white/15 pt-6 text-sm text-white/70 [animation-delay:600ms]">
            {serviceAreas.map((area) => (
              <li key={area} className="flex items-center gap-2">
                <span className="size-1.5 rotate-45 bg-brand-red-light" />
                {area}
              </li>
            ))}
          </ul>
        </div>

        {/* ---------- Spinning circle (tablet and up) ---------- */}
        <div className="hidden animate-rise [animation-delay:700ms] sm:block">
          <SpinningBadge href="#about" />
        </div>
      </div>
    </section>
  );
}
