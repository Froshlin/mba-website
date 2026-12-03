import type { Metadata } from "next";
import Contact from "@/components/Contact";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import { company } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Request a quote, register as a vendor or ask a question. Call, WhatsApp, email or visit us in Mushin, Lagos.",
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        eyebrow="Contact"
        title="Let’s talk about your requirement."
        text="Quotes, vendor registration, partnerships or a quick question: we are easy to reach."
        image="/images/stock/refinery-dusk.jpg"
        crumbs={[{ label: "Contact" }]}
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
                className="block h-80 w-full grayscale-[0.4] sm:h-[420px]"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
