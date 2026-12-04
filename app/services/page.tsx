import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import PageBanner from "@/components/PageBanner";
import ServiceRows from "@/components/ServiceRows";
import servicesFile from "@/content/services.json";


const page = servicesFile.servicesPage;

export const metadata: Metadata = {
  title: page.seoTitle,
  description: page.seoDescription,
};

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        eyebrow={page.banner.eyebrow}
        title={page.banner.title}
        text={page.banner.text}
        image={page.banner.image}
        crumbs={[{ label: page.seoTitle }]}
      />
      <ServiceRows />
      <CtaBand />
    </>
  );
}
