import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { company, navLinks, services } from "@/data/site";
import { Icon } from "./icons";

// Update this each year. (It is written out by hand because pages are
// pre-rendered at build time, so a live date could go stale.)
const COPYRIGHT_YEAR = 2026;


export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white/70">
      {/* Thin red line along the top */}
      <div className="h-1 bg-linear-to-r from-brand-red via-brand-red-light to-brand-red" />

      <div className="container-page grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-20">
        {/* Brand column */}
        <div className="sm:col-span-2 lg:col-span-4">
          <Link href="/" aria-label={`${company.name} home`} className="inline-block">
            <Image src="/images/logo-mark-white.png" alt={company.name} width={600} height={171} className="h-10 w-auto" />
            <span className="mt-3 block text-xs font-semibold tracking-[0.25em] text-white uppercase">
              Concept Limited
            </span>
          </Link>
          <p className="mt-6 max-w-sm text-sm leading-relaxed">
            Engineering, procurement, maintenance, petroleum haulage, marine
            services, HSE and branding for businesses across Nigeria.
          </p>
          <a href={company.profilePdf} download className="btn btn-outline-light mt-7 px-5 py-3">
            <Icon name="download" className="size-4" />
            Download Company Profile
          </a>
        </div>

        {/* Page links */}
        <div className="lg:col-span-2">
          <h3 className="text-sm font-semibold text-white">Company</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <FooterLink href={link.href}>{link.label}</FooterLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Services links */}
        <div className="lg:col-span-3">
          <h3 className="text-sm font-semibold text-white">Services</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {services.map((service) => (
              <li key={service.slug}>
                <FooterLink href={`/services/${service.slug}`}>{service.title}</FooterLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="lg:col-span-3">
          <h3 className="text-sm font-semibold text-white">Contact</h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li>
              <a href={company.mapLink} target="_blank" rel="noopener noreferrer" className="flex gap-3 transition-colors hover:text-white">
                <Icon name="mapPin" className="mt-0.5 size-4 shrink-0 text-brand-red-light" />
                {company.address}
              </a>
            </li>
            <li>
              <a href={company.phoneLink} className="flex gap-3 transition-colors hover:text-white">
                <Icon name="phone" className="mt-0.5 size-4 shrink-0 text-brand-red-light" />
                {company.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${company.email}`} className="flex gap-3 break-all transition-colors hover:text-white">
                <Icon name="mail" className="mt-0.5 size-4 shrink-0 text-brand-red-light" />
                {company.email}
              </a>
            </li>
            <li>
              <a href={company.whatsappLink} target="_blank" rel="noopener noreferrer" className="flex gap-3 transition-colors hover:text-white">
                <Icon name="chat" className="mt-0.5 size-4 shrink-0 text-brand-red-light" />
                Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {COPYRIGHT_YEAR} {company.name}. RC {company.rcNumber}. All rights reserved.
          </p>
          <a href="#main" className="group inline-flex items-center gap-2 self-start transition-colors hover:text-white sm:self-auto">
            Back to top
            <span className="grid size-7 place-items-center rounded-full border border-white/20 transition-colors group-hover:border-brand-red group-hover:bg-brand-red">
              <Icon name="arrowRight" className="size-3.5 -rotate-90" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}

// Footer link with a small arrow that slides in on hover
function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-1.5 transition-colors hover:text-white">
      <Icon name="arrowRight" className="size-3 -translate-x-2 text-brand-red-light opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
      <span className="-ml-4 transition-all duration-300 group-hover:ml-0">{children}</span>
    </Link>
  );
}
