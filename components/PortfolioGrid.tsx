"use client";

import { useState } from "react";
import portfolio from "@/content/portfolio.json";
import { services } from "@/lib/content";
import PortfolioCard from "./PortfolioCard";

// Portfolio page: filter buttons + grid of cards
export default function PortfolioGrid() {
  const [filter, setFilter] = useState("all");

  const filters = [
    { value: "all", label: portfolio.page.allFilterLabel },
    ...services.map((service) => ({ value: service.slug, label: service.shortTitle })),
  ];

  const visible = filter === "all" ? portfolio.items : portfolio.items.filter((item) => item.service === filter);

  return (
    <>
      <div role="tablist" aria-label="Filter portfolio" className="flex flex-wrap gap-2">
        {filters.map((f) => {
          const active = f.value === filter;
          return (
            <button
              key={f.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(f.value)}
              className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                active
                  ? "border-brand-red bg-brand-red text-white shadow-[0_10px_25px_-10px_rgba(176,1,11,0.6)]"
                  : "border-navy-100 bg-white text-navy-900 hover:border-navy-900"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* `key={filter}` re-creates the grid on each change, which replays the entrance animation */}
      <div key={filter} className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item, index) => (
          <div key={item.title} className="animate-rise" style={{ animationDelay: `${index * 70}ms` }}>
            <PortfolioCard title={item.title} service={item.service} image={item.image} text={item.text} />
          </div>
        ))}
      </div>
    </>
  );
}
