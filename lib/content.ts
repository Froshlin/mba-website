/*
  Small helpers that sit between the JSON files in content/ and the components.

  You do NOT edit text here: all words, pictures and links live in the
  content/ folder (one JSON file per section). This file only does the bits
  of logic that JSON cannot, like finding a service by its slug or building
  the Services dropdown in the menu.
*/
import company from "@/content/company.json";
import navigation from "@/content/navigation.json";
import servicesFile from "@/content/services.json";

export { company };

// The services, in the order they appear in services.json
export const services = servicesFile.services;
export type Service = (typeof services)[number];

// Find one service by its slug (returns undefined if there is no match)
export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

// Menu links. The link marked "dropdown": "services" gets a list of services.
export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
};

export const navLinks: NavItem[] = navigation.links.map((link) =>
  "dropdown" in link && link.dropdown === "services"
    ? {
        label: link.label,
        href: link.href,
        children: services.map((service) => ({
          label: service.title,
          href: `/services/${service.slug}`,
          description: service.items.slice(0, 2).join(" · "),
        })),
      }
    : { label: link.label, href: link.href },
);
