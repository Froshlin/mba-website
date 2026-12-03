import Link from "next/link";
import { company } from "@/data/site";
import { Icon } from "./icons";
import Reveal from "./Reveal";

// Red "let's talk" band used near the bottom of most pages
export default function CtaBand({
  title = "Have a requirement? Let’s talk about it.",
  text = "Send us the details and we will come back with clear next steps, a proposal or a quotation.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="py-16 sm:py-20">
      <div className="container-page">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-sm bg-brand-red px-7 py-12 text-white sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:px-16 lg:py-14">
            {/* Decorative circles */}
            <div aria-hidden="true" className="absolute -top-24 -right-16 -z-10 size-72 rounded-full border-[40px] border-white/10" />
            <div aria-hidden="true" className="absolute -bottom-28 left-1/3 -z-10 size-56 animate-spin-slow rounded-full border-2 border-dashed border-white/20" />

            <div className="max-w-2xl">
              <h2 className="font-display text-3xl leading-tight font-bold text-balance sm:text-4xl">{title}</h2>
              <p className="mt-3 text-white/85">{text}</p>
            </div>

            <div className="mt-8 flex shrink-0 flex-col gap-3 sm:flex-row lg:mt-0">
              <Link href="/contact" className="btn btn-white">
                Get a Quote
                <Icon name="arrowRight" className="size-4" />
              </Link>
              <a href={company.phoneLink} className="btn btn-outline-light">
                <Icon name="phone" className="size-4" />
                {company.phoneDisplay}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
