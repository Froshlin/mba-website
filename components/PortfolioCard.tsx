import Image from "next/image";
import Link from "next/link";
import portfolio from "@/content/portfolio.json";
import { getService } from "@/lib/content";
import { Icon } from "./icons";

type Props = {
  title: string;
  service: string; // service slug
  image: string;
  text: string;
};

// One portfolio tile. The description slides up over the photo on hover.
export default function PortfolioCard({ title, service, image, text }: Props) {
  const serviceInfo = getService(service);

  return (
    <Link
      href={`/services/${service}`}
      className="group relative block aspect-4/5 overflow-hidden rounded-sm bg-navy-900 sm:aspect-square lg:aspect-4/5"
    >
      <Image
        src={image}
        alt={title}
        fill
        sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-linear-to-t from-navy-950 via-navy-950/40 to-transparent transition-opacity duration-500 group-hover:via-navy-950/70" />

      <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-7">
        <span className="inline-block bg-brand-red px-2.5 py-1 text-[0.68rem] font-semibold tracking-wider uppercase">
          {serviceInfo?.shortTitle}
        </span>
        <h3 className="mt-3 font-display text-xl leading-snug font-bold">{title}</h3>

        {/* On large screens this is hidden until hover (the grid-rows trick animates
            the height). Phones and tablets have no hover, so it is always shown there. */}
        <div className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-500 lg:grid-rows-[0fr] lg:group-hover:grid-rows-[1fr] lg:group-focus-visible:grid-rows-[1fr]">
          <div className="overflow-hidden">
            <p className="pt-3 text-sm leading-relaxed text-white/80">{text}</p>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">
              {portfolio.page.cardLinkLabel}
              <Icon name="arrowUpRight" className="size-4 text-brand-red-light" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
