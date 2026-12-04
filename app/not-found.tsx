import Link from "next/link";
import { Icon } from "@/components/icons";
import notFound from "@/content/not-found.json";

// Shown for any URL that does not exist. Words: content/not-found.json
export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 py-28 text-white sm:py-36">
      <div aria-hidden="true" className="absolute top-1/2 left-1/2 -z-10 size-130 -translate-x-1/2 -translate-y-1/2 animate-spin-slow rounded-full border-2 border-dashed border-white/10" />
      <div className="container-page text-center">
        <p className="font-display text-8xl font-bold text-brand-red-light sm:text-9xl">404</p>
        <h1 className="mt-4 font-display text-3xl font-bold sm:text-4xl">{notFound.title}</h1>
        <p className="mx-auto mt-4 max-w-md text-white/70">{notFound.text}</p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn btn-primary">
            {notFound.homeButton}
            <Icon name="arrowRight" className="size-4" />
          </Link>
          <Link href="/contact" className="btn btn-outline-light">
            {notFound.contactButton}
          </Link>
        </div>
      </div>
    </section>
  );
}
