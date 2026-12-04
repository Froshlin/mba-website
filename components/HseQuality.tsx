import Link from "next/link";
import hseQuality from "@/content/hse-quality.json";
import { Icon, type IconName } from "./icons";
import Reveal from "./Reveal";

/*
  HSE & Quality: two side-by-side cards, one for each commitment.
  Used on the home page, the About page and the HSE & Quality page.
  All words come from content/hse-quality.json (section, hse, quality).
*/
export default function HseQuality({ showLink = true }: { showLink?: boolean }) {
  return (
    <section id="hse-quality" className="bg-navy-50 py-20 sm:py-28 lg:py-32">
      <div className="container-page">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">{hseQuality.section.eyebrow}</span>
            <h2 className="section-title mt-5">{hseQuality.section.title}</h2>
          </div>
          {showLink && (
            <Link href="/hse-quality" className="link-underline self-start text-navy-900 lg:self-auto">
              {hseQuality.section.linkLabel}
              <Icon name="arrowRight" className="size-4 text-brand-red" />
            </Link>
          )}
        </Reveal>

        <div className="mt-14 grid gap-6 lg:mt-16 lg:grid-cols-2">
          <Reveal className="h-full">
            <CommitmentCard
              dark
              icon="shield"
              title={hseQuality.hse.title}
              intro={hseQuality.hse.intro}
              points={hseQuality.hse.points}
            />
          </Reveal>
          <Reveal delay={120} className="h-full">
            <CommitmentCard
              icon="badge"
              title={hseQuality.quality.title}
              intro={hseQuality.quality.intro}
              points={hseQuality.quality.points}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function CommitmentCard({
  dark = false,
  icon,
  title,
  intro,
  points,
}: {
  dark?: boolean;
  icon: IconName;
  title: string;
  intro: string;
  points: { title: string; text: string }[];
}) {
  return (
    <div
      className={`relative h-full overflow-hidden rounded-sm p-8 sm:p-10 ${
        dark ? "bg-navy-900 text-white" : "border border-navy-100 bg-white"
      }`}
    >
      {/* Slowly spinning dashed circle in the corner, for a bit of movement */}
      <div
        aria-hidden="true"
        className={`absolute -top-16 -right-16 size-48 animate-spin-slow rounded-full border-2 border-dashed ${
          dark ? "border-white/15" : "border-brand-red/20"
        }`}
      />

      <span className="relative grid size-14 place-items-center rounded-full bg-brand-red text-white">
        <Icon name={icon} className="size-7" />
      </span>
      <h3 className="relative mt-6 font-display text-2xl font-bold">{title}</h3>
      <p className={`relative mt-3 leading-relaxed ${dark ? "text-white/75" : "text-navy-900/70"}`}>{intro}</p>

      <ul className="relative mt-8 space-y-5">
        {points.map((point) => (
          <li key={point.title} className="flex gap-4">
            <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand-red text-white">
              <Icon name="check" className="size-3.5" />
            </span>
            <span>
              <span className="block font-semibold">{point.title}</span>
              <span className={`mt-1 block text-[0.95rem] leading-relaxed ${dark ? "text-white/70" : "text-navy-900/70"}`}>
                {point.text}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
