import Link from "next/link";
import portfolio from "@/content/portfolio.json";
import { Icon } from "./icons";
import PortfolioCard from "./PortfolioCard";
import Reveal from "./Reveal";

// Home page: a taste of the portfolio, linking to the full page
export default function PortfolioPreview() {
  const section = portfolio.homeSection;
  // The first 3 items marked "showOnHomePage": true in content/portfolio.json
  const featured = portfolio.items.filter((item) => item.showOnHomePage).slice(0, 3);

  return (
    <section className="bg-navy-50 py-20 sm:py-28 lg:py-32">
      <div className="container-page">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">{section.eyebrow}</span>
            <h2 className="section-title mt-5">{section.title}</h2>
          </div>
          <Link href="/portfolio" className="btn btn-navy self-start lg:self-auto">
            {section.buttonLabel}
            <Icon name="arrowRight" className="size-4" />
          </Link>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((item, index) => (
            <Reveal key={item.title} delay={index * 120} className={index === 2 ? "sm:col-span-2 lg:col-span-1" : ""}>
              <PortfolioCard title={item.title} service={item.service} image={item.image} text={item.text} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
