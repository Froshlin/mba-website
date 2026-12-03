import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import PageBanner from "@/components/PageBanner";
import ServiceRows from "@/components/ServiceRows";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Engineering and construction, global procurement and supply, installation and maintenance, petroleum products and haulage, marine services, and HSE, branding and fashion.",
};

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        eyebrow="Our services"
        title="Practical support from engineering to marine."
        text="Six service lines, one team coordinating them. Choose a service to see what it covers."
        image="/images/stock/process-plant.jpg"
        crumbs={[{ label: "Services" }]}
      />
      <ServiceRows />
      <CtaBand />
    </>
  );
}
