import { sectors } from "@/data/site";
import { Icon } from "./icons";
import Reveal from "./Reveal";

export default function Sectors() {
  return (
    <section id="sectors" className="relative overflow-hidden bg-navy-900 py-20 text-white sm:py-28 lg:py-32">
      {/* Large faded logo mark in the background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 -right-24 hidden w-[620px] bg-[url('/images/logo-mark-white.png')] bg-contain bg-no-repeat opacity-[0.04] lg:block"
        style={{ aspectRatio: "600 / 171" }}
      />

      <div className="container-page relative">
        <Reveal className="max-w-2xl">
          <span className="eyebrow text-brand-red-light">Who we support</span>
          <h2 className="section-title mt-5">
            A flexible portfolio for many operating environments.
          </h2>
          <p className="mt-5 text-white/65">
            Our service mix is built to be useful wherever operations,
            projects and people meet, from offshore to the office floor.
          </p>
        </Reveal>

        {/* Grid of sectors. Thin lines between cells come from the 1px gap showing the background colour. */}
        <Reveal delay={100}>
          <ul className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-sm bg-white/10 min-[420px]:grid-cols-2 lg:grid-cols-4">
            {sectors.map((sector) => (
              <li
                key={sector.name}
                className="group flex items-center gap-4 bg-navy-900 p-6 transition-colors duration-300 hover:bg-navy-800 sm:flex-col sm:items-start sm:gap-10 sm:p-8"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-sm bg-white/5 text-brand-red-light transition-colors duration-300 group-hover:bg-brand-red group-hover:text-white">
                  <Icon name={sector.icon} className="size-6" />
                </span>
                <span className="font-display text-lg leading-snug font-semibold">
                  {sector.name}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
