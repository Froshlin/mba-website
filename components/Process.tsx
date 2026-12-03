import { processSteps } from "@/data/site";
import Reveal from "./Reveal";

/*
  "How we work" section.
  HIDDEN FOR NOW: it is not used on any page yet. To show it again, import it
  on a page and place <Process /> where you want it, e.g. in app/page.tsx:
    import Process from "@/components/Process";
*/
export default function Process() {
  return (
    <section id="process" className="py-20 sm:py-28 lg:py-32">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">How we work</span>
          <h2 className="section-title mt-5">A simple process, handled properly from start to close-out.</h2>
        </Reveal>

        <div className="relative mt-16 lg:mt-20">
          {/* Connecting line behind the circles (large screens only) */}
          <div aria-hidden="true" className="absolute top-12 right-[12.5%] left-[12.5%] hidden h-px bg-linear-to-r from-navy-100 via-brand-red/40 to-navy-100 lg:block" />

          <ol className="relative grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {processSteps.map((step, index) => (
              <li key={step.title} className="group text-left lg:text-center">
                <Reveal delay={index * 120}>
                  {/* The circle: a dashed ring that slowly spins, with the number inside */}
                  <div className="relative grid size-24 place-items-center lg:mx-auto">
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 animate-spin-slow rounded-full border-2 border-dashed border-brand-red/35"
                      style={{ animationDuration: `${14 + index * 3}s` }}
                    />
                    {/* Pulse ring that appears on hover */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-3 rounded-full bg-brand-red/20 opacity-0 group-hover:animate-pulse-ring"
                    />
                    <span className="relative grid size-16 place-items-center rounded-full bg-white font-display text-xl font-bold text-brand-red shadow-[0_10px_30px_-10px_rgba(2,22,65,0.35)] transition-colors duration-300 group-hover:bg-brand-red group-hover:text-white">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-bold">{step.title}</h3>
                  <p className="mt-3 leading-relaxed text-navy-900/70 lg:mx-auto lg:max-w-60">{step.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
