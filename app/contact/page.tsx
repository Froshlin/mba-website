import type { Metadata } from "next";
import Contact from "@/components/Contact";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import contact from "@/content/contact.json";
import { company } from "@/lib/content";

const page = contact.page;

export const metadata: Metadata = {
  title: page.seoTitle,
  description: page.seoDescription,
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        eyebrow={page.banner.eyebrow}
        title={page.banner.title}
        text={page.banner.text}
        image={page.banner.image}
        crumbs={[{ label: page.banner.eyebrow }]}
      />

      <Contact />

      {/* Map */}
      <section className="pb-20 sm:pb-28">
        <div className="container-page">
          <Reveal>
            <div className="overflow-hidden rounded-sm border border-navy-100">
              <iframe
                src={company.mapEmbed}
                title={`Map showing ${company.address}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-80 w-full grayscale-[0.4] sm:h-105"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
