import Image from "next/image";
import Link from "next/link";
import partners from "@/content/partners.json";
import { Icon } from "./icons";
import Reveal from "./Reveal";

// Home page: invites suppliers and specialists to partner with us. Words: content/partners.json -> homeBand
export default function PartnersBand() {
  const band = partners.homeBand;

  return (
    <section className="relative isolate overflow-hidden bg-navy-950 py-20 text-white sm:py-28">
      <Image src={band.backgroundImage} alt="" fill sizes="100vw" className="-z-20 object-cover opacity-25" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-navy-950 via-navy-950/90 to-navy-950/60" />

      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <span className="eyebrow text-brand-red-light">{band.eyebrow}</span>
          <h2 className="section-title mt-5">{band.title}</h2>
          <p className="mt-5 max-w-lg leading-relaxed text-white/70">
            {band.text}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href={band.primaryButton.href} className="btn btn-primary">
              {band.primaryButton.label}
              <Icon name="arrowRight" className="size-4" />
            </Link>
            <Link href={band.secondaryButton.href} className="btn btn-outline-light">
              {band.secondaryButton.label}
            </Link>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-sm bg-white/10 sm:grid-cols-3">
            {partners.partnerTypes.map((type) => (
              <li
                key={type.title}
                className="group flex flex-col items-start gap-4 bg-navy-950/80 p-5 backdrop-blur-sm transition-colors duration-300 hover:bg-brand-red sm:p-6"
              >
                <Icon name={type.icon} className="size-7 text-brand-red-light transition-colors group-hover:text-white" />
                <span className="text-sm leading-snug font-semibold">{type.title}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
