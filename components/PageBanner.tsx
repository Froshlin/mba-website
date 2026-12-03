import Image from "next/image";
import Link from "next/link";
import { Icon } from "./icons";

/*
  The banner at the top of every inner page (About, Services, Contact...).
  Shows a background photo, the page title and a breadcrumb trail.

  Example:
    <PageBanner
      title="About Us"
      image="/images/stock/refinery-dusk.jpg"
      crumbs={[{ label: "About Us" }]}
    />
*/
type Crumb = { label: string; href?: string };

export default function PageBanner({
  eyebrow,
  title,
  text,
  image,
  crumbs,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  image: string;
  crumbs: Crumb[];
}) {
  const trail: Crumb[] = [{ label: "Home", href: "/" }, ...crumbs];

  return (
    <section className="relative isolate overflow-hidden bg-navy-950 text-white">
      <Image
        src={image}
        alt=""
        fill
        preload
        sizes="100vw"
        className="-z-20 animate-ken-burns object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-navy-950/95 via-navy-950/80 to-navy-950/40" />
      <div
        aria-hidden="true"
        className="absolute -right-10 -bottom-16 -z-10 hidden h-56 w-20 skew-x-[-24deg] bg-brand-red/90 md:block"
      />

      <div className="container-page py-20 sm:py-24 lg:py-28">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="animate-rise">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-white/65">
            {trail.map((crumb, index) => (
              <li key={crumb.label} className="flex items-center gap-2">
                {index > 0 && <Icon name="chevronDown" className="size-3.5 -rotate-90 text-brand-red-light" />}
                {crumb.href ? (
                  <Link href={crumb.href} className="transition-colors hover:text-white">
                    {crumb.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-white">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        {eyebrow && (
          <p className="mt-8 animate-rise text-xs font-semibold tracking-[0.2em] text-brand-red-light uppercase [animation-delay:100ms]">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-3 max-w-3xl animate-rise font-display text-4xl leading-[1.05] font-bold tracking-tight text-balance [animation-delay:150ms] sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {text && (
          <p className="mt-5 max-w-2xl animate-rise text-base leading-relaxed text-white/75 [animation-delay:250ms] sm:text-lg">
            {text}
          </p>
        )}
      </div>
    </section>
  );
}
