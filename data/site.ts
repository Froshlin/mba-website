/*
  All the text and content for the website lives in this one file.

  To change a phone number, add a service or reword a sentence,
  edit it here. You should not need to touch the components.
*/

export const company = {
  name: "M.B.A. Concept Limited",
  shortName: "M.B.A Concept",
  tagline: "Integrated solutions. Practical delivery.",
  rcNumber: "8860589",
  tin: "33561685-0001",
  legalStatus: "Private Company Limited by Shares",
  incorporated: "2025",
  address: "71 Agege Motor Road, Mushin, Lagos State, Nigeria",
  phoneDisplay: "0806 525 7324",
  phoneLink: "tel:+2348065257324",
  whatsappLink: "https://wa.me/2348065257324",
  email: "mbaconcept6@gmail.com",
  mapLink:
    "https://www.google.com/maps/search/?api=1&query=71+Agege+Motor+Road+Mushin+Lagos",
  // Used by the map on the Contact page (no API key needed)
  mapEmbed:
    "https://www.google.com/maps?q=71+Agege+Motor+Road,+Mushin,+Lagos&output=embed",
  profilePdf: "/downloads/mba-concept-company-profile.pdf",
};

// The five headline service areas, as listed on the company profile cover
export const serviceAreas = [
  "Engineering & Construction",
  "Procurement & Supply",
  "Installation & Maintenance",
  "Petroleum & Haulage",
  "Marine Services",
  "HSE & Branding",
];

/* ------------------------------------------------------------------ */
/*  Services                                                           */
/* ------------------------------------------------------------------ */

export type Service = {
  slug: string; // used in the URL: /services/<slug>
  number: string;
  title: string;
  shortTitle: string; // used in menus where space is tight
  summary: string;
  intro: string; // longer paragraph for the service's own page
  image: string; // photo from the company profile
  banner: string; // wide photo for the top of the service page
  imageAlt: string;
  items: string[];
  sectors: string[]; // names must match the `sectors` list below
};

export const services: Service[] = [
  {
    slug: "engineering-construction",
    number: "01",
    title: "Engineering & Construction",
    shortTitle: "Engineering & Construction",
    summary:
      "Engineering input and project coordination for industrial, energy and construction work, onshore and offshore.",
    intro:
      "We support projects from design input through to delivery on site: engineering support, project management and coordination, construction and site support, and drilling engineering support for oil and gas operations.",
    image: "/images/stock/engineering-design.jpg",
    banner: "/images/stock/construction.jpg",
    imageAlt: "Engineer working on technical drawings at a desk",
    items: [
      "Design and engineering support",
      "Project management and coordination",
      "Construction and site support",
      "Drilling engineering support",
    ],
    sectors: ["Oil & Gas", "Construction & Infrastructure", "Energy & Power", "Industrial & Manufacturing"],
  },
  {
    slug: "global-procurement-supply",
    number: "02",
    title: "Global Procurement & Supply",
    shortTitle: "Procurement & Supply",
    summary:
      "Sourcing and supply coordination for industrial, energy and project requirements: the right specification, delivered when the job needs it.",
    intro:
      "We source and coordinate the supply of equipment, consumables and products for industrial, energy and project requirements. Every request starts with the specification, so what arrives on site is what the job actually needs.",
    image: "/images/procurement.jpg",
    banner: "/images/stock/warehouse.jpg",
    imageAlt: "Warehouse stocked with pipes, flanges, valves and industrial pumps",
    items: [
      "Mechanical equipment, spares and fittings",
      "Electrical and instrumentation products",
      "Laboratory products, chemicals and lubricants",
      "Consumables for site and plant operations",
    ],
    sectors: ["Oil & Gas", "Energy & Power", "Industrial & Manufacturing", "Construction & Infrastructure"],
  },
  {
    slug: "installation-maintenance",
    number: "03",
    title: "Installation & Maintenance",
    shortTitle: "Installation & Maintenance",
    summary:
      "Installation, maintenance and integrity support that keeps equipment and assets working safely.",
    intro:
      "We support the installation of equipment and the ongoing care of operating assets, from routine maintenance and integrity management to automated tank cleaning and residue recovery.",
    image: "/images/stock/electrician.jpg",
    banner: "/images/stock/process-plant.jpg",
    imageAlt: "Technician in a hard hat working on an electrical panel",
    items: [
      "Equipment installation support",
      "Maintenance and integrity management",
      "Automated tank cleaning and recovery",
      "Tank residue removal and recovery support",
    ],
    sectors: ["Oil & Gas", "Energy & Power", "Industrial & Manufacturing", "Marine & Offshore"],
  },
  {
    slug: "petroleum-products-haulage",
    number: "04",
    title: "Petroleum Products & Haulage",
    shortTitle: "Petroleum & Haulage",
    summary:
      "Supply of petroleum products, with haulage coordinated to get them where they are needed.",
    intro:
      "We supply petroleum products and related requirements, and coordinate haulage so deliveries reach depots, sites and facilities when the job needs them.",
    image: "/images/stock/refinery-dusk.jpg",
    banner: "/images/stock/port-night.jpg",
    imageAlt: "Refinery towers lit up at dusk",
    items: [
      "Petroleum products supply",
      "Lubricants and related products",
      "Haulage and delivery coordination",
      "Supply to sites, depots and facilities",
    ],
    sectors: ["Oil & Gas", "Energy & Power", "Industrial & Manufacturing", "Construction & Infrastructure"],
  },
  {
    slug: "marine-services",
    number: "05",
    title: "Marine Services",
    shortTitle: "Marine Services",
    summary:
      "Vessel support for offshore and coastal operations, from crew boats and supply vessels to tugs and barges.",
    intro:
      "We support offshore and coastal operations with the vessels they depend on, coordinating crew boats, supply vessels, platform supply vessels (PSVs), tugs and barges.",
    image: "/images/offshore.jpg",
    banner: "/images/stock/offshore-platform.jpg",
    imageAlt: "Offshore supply vessel beside an oil platform at sea",
    items: [
      "Crew boats",
      "Supply vessels and PSVs",
      "Tugs and barge support",
      "Marine logistics coordination",
    ],
    sectors: ["Marine & Offshore", "Oil & Gas", "Energy & Power"],
  },
  {
    slug: "hse-branding-fashion",
    number: "06",
    title: "HSE, Branding & Fashion",
    shortTitle: "HSE, Branding & Fashion",
    summary:
      "Safety support and PPE alongside corporate wear, uniforms and brand identity, so teams work safely and look professional.",
    intro:
      "We help teams work safely and present themselves well: safety and environmental engineering support and PPE, together with corporate wear, uniforms, brand identity, merchandise and graphic design.",
    image: "/images/fashion.jpg",
    banner: "/images/stock/site-team.jpg",
    imageAlt: "Designer measuring fabric beside corporate shirts and a tailored garment",
    items: [
      "Safety and environmental engineering support",
      "PPE, workwear and safety items",
      "Corporate wear, uniforms and customised apparel",
      "Fashion design concepts and apparel services",
      "Brand identity and brand presentation",
      "Promotional merchandise and graphic design",
    ],
    sectors: ["Oil & Gas", "Construction & Infrastructure", "Corporate & Commercial", "Fashion & Retail"],
  },
];

// Find one service by its URL slug (returns undefined if not found)
export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

/* ------------------------------------------------------------------ */
/*  Navigation                                                         */
/* ------------------------------------------------------------------ */

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
};

export const navLinks: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Services",
    href: "/services",
    // The dropdown under "Services" is built from the services list above
    children: services.map((service) => ({
      label: service.title,
      href: `/services/${service.slug}`,
      description: service.items.slice(0, 2).join(" · "),
    })),
  },
  { label: "HSE & Quality", href: "/hse-quality" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Partners", href: "/partners" },
  { label: "Contact", href: "/contact" },
];

/* ------------------------------------------------------------------ */
/*  HSE & Quality                                                      */
/*  Our commitments. Review these against the company's own HSE and    */
/*  quality policies, and add certifications here once they are held.  */
/* ------------------------------------------------------------------ */

export const hsePoints = [
  {
    title: "Safety before schedule",
    text: "Hazards are identified and controls agreed before work starts. No job is worth an injury.",
  },
  {
    title: "Right PPE, right briefing",
    text: "People we deploy are equipped and briefed for the site, and follow the client’s site rules and permit-to-work systems.",
  },
  {
    title: "Care for the environment",
    text: "Waste, chemicals and tank residues are handled, stored and disposed of responsibly, in line with applicable regulations.",
  },
  {
    title: "Report and learn",
    text: "Near misses and incidents are reported openly and followed up, so the same thing does not happen twice.",
  },
];

export const qualityPoints = [
  {
    title: "Specification first",
    text: "Every request starts with a clear specification, so what is quoted is what the job actually needs.",
  },
  {
    title: "Known sources",
    text: "We source from established manufacturers and stockists, with certificates and data sheets supplied where the job requires them.",
  },
  {
    title: "Checked before handover",
    text: "Products and completed work are checked against the agreed scope before they are delivered or signed off.",
  },
  {
    title: "Feedback that counts",
    text: "Client feedback is reviewed after each job and used to improve how we deliver the next one.",
  },
];

/* ------------------------------------------------------------------ */
/*  Sectors, process, reasons to choose us                             */
/* ------------------------------------------------------------------ */

// Industries we support. `icon` matches a key in components/icons.tsx
export const sectors = [
  { name: "Oil & Gas", icon: "flame" },
  { name: "Energy & Power", icon: "bolt" },
  { name: "Marine & Offshore", icon: "anchor" },
  { name: "Industrial & Manufacturing", icon: "factory" },
  { name: "Construction & Infrastructure", icon: "crane" },
  { name: "Corporate & Commercial", icon: "building" },
  { name: "Fashion & Retail", icon: "hanger" },
  { name: "Professional Services", icon: "briefcase" },
] as const;

export const processSteps = [
  {
    title: "Understand",
    text: "We start with the requirement and clarify specifications, quantities and timelines before anything moves.",
  },
  {
    title: "Coordinate",
    text: "We line up the right products, personnel or service resources for the scope.",
  },
  {
    title: "Propose",
    text: "You receive a clear proposal or quotation to review and agree before work begins.",
  },
  {
    title: "Deliver",
    text: "We execute against the agreed scope, keep you updated, and close out professionally.",
  },
];

// "Why M.B.A Concept" points
export const reasons = [
  {
    icon: "briefcase",
    title: "Our Partners",
    text: "Manufacturers, stockists, operators and specialists we bring together to deliver each requirement.",
  },
  {
    icon: "shield",
    title: "HSE",
    text: "Health, safety and the environment are planned into every job from the start, not added at the end.",
  },
  {
    icon: "badge",
    title: "Quality",
    text: "Products and services are checked against the agreed specification before they reach you.",
  },
  {
    icon: "users",
    title: "Coordinated Resources",
    text: "Engineering, supply, maintenance, petroleum, marine and branding through one point of contact.",
  },
] as const;

export const engagementTypes = [
  "Vendor registration",
  "Service provider onboarding",
  "Project enquiries",
  "Strategic engagements",
];

/* ------------------------------------------------------------------ */
/*  Portfolio                                                          */
/* ------------------------------------------------------------------ */

/*
  These cards show the kind of work we deliver in each service area.
  As real projects are completed, replace them with actual case studies
  (title, client sector, short result) and real project photos.
*/
export const portfolio = [
  {
    title: "Engineering & design input",
    service: "engineering-construction",
    image: "/images/stock/engineering-design.jpg",
    text: "Design and engineering support alongside project coordination.",
  },
  {
    title: "Construction & site support",
    service: "engineering-construction",
    image: "/images/stock/construction.jpg",
    text: "Site and project support for construction and infrastructure work.",
  },
  {
    title: "Valves, flanges & pump packages",
    service: "global-procurement-supply",
    image: "/images/procurement.jpg",
    text: "Sourcing mechanical equipment, spares and fittings to project specification.",
  },
  {
    title: "Maintenance & integrity",
    service: "installation-maintenance",
    image: "/images/stock/welding.jpg",
    text: "Maintenance and integrity management for operating assets.",
  },
  {
    title: "Storage tank cleaning",
    service: "installation-maintenance",
    image: "/images/tank-cleaning.jpg",
    text: "Automated tank cleaning, residue removal and recovery support.",
  },
  {
    title: "Petroleum products supply",
    service: "petroleum-products-haulage",
    image: "/images/stock/refinery-dusk.jpg",
    text: "Petroleum products and lubricants, with haulage coordinated to site.",
  },
  {
    title: "Offshore vessel support",
    service: "marine-services",
    image: "/images/offshore.jpg",
    text: "Crew boats, supply vessels, PSVs, tugs and barges for offshore operations.",
  },
  {
    title: "PPE & safety items",
    service: "hse-branding-fashion",
    image: "/images/stock/site-team.jpg",
    text: "Personal protective equipment, workwear and safety items for site teams.",
  },
  {
    title: "Corporate wear & uniforms",
    service: "hse-branding-fashion",
    image: "/images/fashion.jpg",
    text: "Customised apparel and uniforms that present a team professionally.",
  },
];

/* ------------------------------------------------------------------ */
/*  Partners                                                           */
/* ------------------------------------------------------------------ */

// The kinds of businesses and people we work with to deliver
export const partnerTypes = [
  {
    icon: "factory",
    title: "Manufacturers & OEMs",
    text: "Original equipment makers supplying mechanical, electrical and instrumentation products.",
  },
  {
    icon: "box",
    title: "Distributors & stockists",
    text: "Suppliers of spares, consumables, chemicals, lubricants and PPE.",
  },
  {
    icon: "anchor",
    title: "Marine operators",
    text: "Owners and operators of crew boats, supply vessels, PSVs, tugs and barges.",
  },
  {
    icon: "crane",
    title: "Technical contractors",
    text: "Specialists in engineering, maintenance, integrity and tank cleaning.",
  },
  {
    icon: "truck",
    title: "Haulage operators",
    text: "Tanker and truck operators for petroleum products and equipment deliveries.",
  },
  {
    icon: "hanger",
    title: "Creative & apparel studios",
    text: "Garment producers, printers and designers for uniforms, merchandise and branding.",
  },
] as const;

// What partners can expect from working with us
export const partnerPromises = [
  "Clear scopes and specifications before work is placed",
  "Prompt, honest communication throughout delivery",
  "Professional close-out on every engagement",
  "Repeat work across our service lines when it goes well",
];
