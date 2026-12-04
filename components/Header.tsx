"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import navigation from "@/content/navigation.json";
import { company, navLinks } from "@/lib/content";
import { Icon } from "./icons";

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Is this link the page we are on? ("/services/x" counts as "Services")
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the mobile menu is open: lock page scroll and let Escape close it.
  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  // Desktop dropdown: open on hover, close shortly after the mouse leaves.
  // The short delay stops it flickering shut while moving into the panel.
  const openDropdown = () => {
    clearTimeout(closeTimer.current);
    setDropdownOpen(true);
  };
  const closeDropdownSoon = () => {
    closeTimer.current = setTimeout(() => setDropdownOpen(false), 150);
  };

  const closeAll = () => {
    setMobileOpen(false);
    setDropdownOpen(false);
  };

  return (
    <>
      {/* ---------- Main sticky bar ---------- */}
      <header
        className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${
          scrolled ? "shadow-[0_8px_30px_-12px_rgba(2,22,65,0.25)]" : "border-b border-navy-100"
        }`}
      >
        <div className="container-page flex h-16 items-center justify-between gap-6 lg:h-20">
          <Link href="/" onClick={closeAll} className="shrink-0" aria-label={`${company.name} home`}>
            <Image
              src="/images/logo-full.png"
              alt={company.name}
              width={720}
              height={231}
              preload
              className="h-10 w-auto xl:h-12"
            />
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Main" className="hidden h-full lg:block">
            <ul className="flex h-full items-center gap-0.5 xl:gap-1">
              {navLinks.map((item) =>
                item.children ? (
                  // Item with a dropdown (Services)
                  <li
                    key={item.href}
                    className="relative flex h-full items-center"
                    onMouseEnter={openDropdown}
                    onMouseLeave={closeDropdownSoon}
                  >
                    <div className="flex items-center">
                      <NavLink href={item.href} active={isActive(item.href)} onClick={closeAll}>
                        {item.label}
                      </NavLink>
                      <button
                        type="button"
                        onClick={() => setDropdownOpen(!dropdownOpen)}
                        aria-expanded={dropdownOpen}
                        aria-label="Show services"
                        className="-ml-2 grid size-7 place-items-center text-navy-900/60 hover:text-brand-red"
                      >
                        <Icon
                          name="chevronDown"
                          className={`size-4 transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}
                        />
                      </button>
                    </div>

                    {dropdownOpen && (
                      <div className="absolute top-full left-1/2 w-160 -translate-x-1/2 pt-2">
                        <div className="animate-dropdown overflow-hidden rounded-sm border-t-2 border-brand-red bg-white shadow-[0_30px_60px_-20px_rgba(2,22,65,0.35)]">
                          <ul className="grid grid-cols-2 gap-1 p-3">
                            {item.children.map((child, index) => (
                              <li key={child.href}>
                                <Link
                                  href={child.href}
                                  onClick={closeAll}
                                  className="group flex gap-4 rounded-sm p-4 transition-colors hover:bg-navy-50"
                                >
                                  <span className="font-display text-sm font-bold text-brand-red">
                                    0{index + 1}
                                  </span>
                                  <span>
                                    <span className="block font-semibold text-navy-900 group-hover:text-brand-red">
                                      {child.label}
                                    </span>
                                    <span className="mt-1 block text-xs leading-relaxed text-navy-900/55">
                                      {child.description}
                                    </span>
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                          <Link
                            href={item.href}
                            onClick={closeAll}
                            className="flex items-center justify-between bg-navy-900 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-brand-red"
                          >
                            {navigation.dropdownFooterLink}
                            <Icon name="arrowRight" className="size-4" />
                          </Link>
                        </div>
                      </div>
                    )}
                  </li>
                ) : (
                  <li key={item.href} className="flex h-full items-center">
                    <NavLink href={item.href} active={isActive(item.href)} onClick={closeAll}>
                      {item.label}
                    </NavLink>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a href={company.profilePdf} download className="btn btn-outline-dark hidden px-4 py-3 xl:inline-flex">
              <Icon name="download" className="size-4" />
              {navigation.profileButton}
            </a>
            <Link href="/contact" onClick={closeAll} className="btn btn-primary py-3">
              {navigation.quoteButton}
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label="Open menu"
            className="-mr-2 grid size-11 place-items-center rounded-sm text-navy-900 lg:hidden"
          >
            <Icon name="menu" className="size-6" />
          </button>
        </div>
      </header>

      {/* ---------- Mobile slide-in menu ---------- */}
      <div className={`fixed inset-0 z-60 lg:hidden ${mobileOpen ? "visible" : "invisible"}`}>
        {/* Dark overlay: clicking it closes the menu */}
        <div
          onClick={() => setMobileOpen(false)}
          className={`absolute inset-0 bg-navy-950/60 backdrop-blur-sm transition-opacity duration-300 ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={`absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex h-16 items-center justify-between border-b border-navy-100 px-5">
            <Image src="/images/logo-full.png" alt="" width={720} height={231} className="h-9 w-auto" />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="-mr-2 grid size-11 place-items-center text-navy-900"
            >
              <Icon name="close" className="size-6" />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-4">
            <ul className="divide-y divide-navy-100">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      onClick={closeAll}
                      className={`flex-1 py-4 font-display text-lg font-semibold ${
                        isActive(item.href) ? "text-brand-red" : "text-navy-900"
                      }`}
                    >
                      {item.label}
                    </Link>
                    {item.children && (
                      <button
                        type="button"
                        onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                        aria-expanded={mobileServicesOpen}
                        aria-label="Show services"
                        className="grid size-10 place-items-center rounded-sm bg-navy-50"
                      >
                        <Icon
                          name="chevronDown"
                          className={`size-5 transition-transform duration-200 ${mobileServicesOpen ? "rotate-180" : ""}`}
                        />
                      </button>
                    )}
                  </div>

                  {/* Services sub-list. The grid-rows trick animates the height smoothly */}
                  {item.children && (
                    <div
                      className={`grid transition-[grid-template-rows] duration-300 ${
                        mobileServicesOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <ul className="overflow-hidden">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={closeAll}
                              className="flex items-center gap-3 border-l-2 border-navy-100 py-2.5 pl-4 text-sm text-navy-900/75 transition-colors hover:border-brand-red hover:text-brand-red"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                        <li className="h-3" />
                      </ul>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-3 border-t border-navy-100 p-5">
            <Link href="/contact" onClick={closeAll} className="btn btn-primary w-full">
              {navigation.quoteButton}
            </Link>
            <a href={company.profilePdf} download className="btn btn-outline-dark w-full">
              <Icon name="download" className="size-4" />
              {navigation.profileButtonMobile}
            </a>
            <a href={company.phoneLink} className="flex items-center justify-center gap-2 pt-2 text-sm font-semibold">
              <Icon name="phone" className="size-4 text-brand-red" />
              {company.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

// One link in the desktop menu, with a red bar under the active/hovered item
function NavLink({
  href,
  active,
  onClick,
  children,
}: {
  href: string;
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`relative px-2 py-2 text-[0.92rem] font-medium whitespace-nowrap transition-colors after:absolute after:right-2 after:-bottom-0.5 after:left-2 xl:px-3 xl:after:right-3 xl:after:left-3 after:h-0.5 after:origin-left after:bg-brand-red after:transition-transform after:duration-300 hover:text-navy-900 hover:after:scale-x-100 ${
        active ? "text-navy-900 after:scale-x-100" : "text-navy-900/70 after:scale-x-0"
      }`}
    >
      {children}
    </Link>
  );
}
