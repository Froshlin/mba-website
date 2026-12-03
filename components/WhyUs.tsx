import Image from "next/image";
import { reasons } from "@/data/site";
import { Icon } from "./icons";
import Reveal from "./Reveal";

// "Why work with us": photo on one side, four reasons on the other
export default function WhyUs() {
  return (
    <section className="overflow-hidden py-20 sm:py-28 lg:py-32">
      <div className="container-page grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Photo with a framed offset border behind it */}
        <Reveal className="relative mx-auto w-full max-w-xl">
          <div aria-hidden="true" className="absolute -top-5 -left-5 h-full w-full border-2 border-brand-red" />
          <div className="relative aspect-4/5 overflow-hidden rounded-sm sm:aspect-4/3 lg:aspect-4/5">
            <Image
              src="/images/stock/site-team.jpg"
              alt="Engineers in hard hats reviewing a construction site"
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>

          {/* Floating card on the photo */}
          <div className="absolute -right-3 -bottom-6 max-w-60 bg-navy-900 p-6 text-white shadow-2xl sm:-right-6">
            <p className="font-display text-lg leading-snug font-bold">One brief. One team. One point of contact.</p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="eyebrow">Why M.B.A Concept</span>
            <h2 className="section-title mt-5">Built to make getting things done simpler.</h2>
            <p className="mt-5 max-w-xl leading-relaxed text-navy-900/70">
              Our approach is straightforward: understand the brief, clarify
              the scope, coordinate suitable resources and keep you informed
              all the way through delivery.
            </p>
          </Reveal>

          <ul className="mt-10 grid gap-x-8 gap-y-9 sm:grid-cols-2">
            {reasons.map((reason, index) => (
              <li key={reason.title}>
                <Reveal delay={index * 90}>
                  <span className="grid size-12 place-items-center rounded-sm bg-brand-red/10 text-brand-red transition-colors duration-300 hover:bg-brand-red hover:text-white">
                    <Icon name={reason.icon} className="size-6" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold">{reason.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-navy-900/70">{reason.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
