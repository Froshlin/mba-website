import { company, engagementTypes } from "@/data/site";
import { Icon } from "./icons";
import Reveal from "./Reveal";

// The rows of the registration table, in display order
const details = [
  { label: "Registered name", value: company.name.toUpperCase() },
  { label: "Legal status", value: company.legalStatus },
  { label: "RC number", value: company.rcNumber },
  { label: "Year of incorporation", value: company.incorporated },
  { label: "TIN", value: company.tin },
  { label: "Registered address", value: company.address },
];

export default function CompanyInfo() {
  return (
    <section id="company" className="bg-navy-50 py-20 sm:py-28 lg:py-32">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: intro */}
        <Reveal className="lg:col-span-5">
          <span className="eyebrow">Corporate information</span>
          <h2 className="section-title mt-5">
            Registered, documented and ready to onboard.
          </h2>
          <p className="mt-5 leading-relaxed text-navy-900/70">
            Procurement and vendor teams can find our registration details
            here. We are happy to provide supporting documents on request.
          </p>

          <h3 className="mt-10 text-xs font-semibold tracking-[0.18em] text-navy-900/50 uppercase">
            Talk to us about
          </h3>
          <ul className="mt-4 space-y-3">
            {engagementTypes.map((type) => (
              <li key={type} className="flex items-center gap-3 font-medium">
                <Icon name="check" className="size-5 text-brand-red" />
                {type}
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Right: details card */}
        <Reveal delay={120} className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-sm bg-white shadow-[0_24px_60px_-30px_rgba(2,22,65,0.35)]">
            {/* Red top edge */}
            <div className="h-1 bg-brand-red" />

            <dl className="divide-y divide-navy-100 px-6 sm:px-10">
              {details.map((row) => (
                <div key={row.label} className="grid gap-1 py-5 sm:grid-cols-[180px_1fr] sm:gap-6 sm:py-6">
                  <dt className="text-xs font-semibold tracking-wider text-brand-red uppercase sm:pt-0.5">
                    {row.label}
                  </dt>
                  <dd className="font-display text-base font-semibold sm:text-lg">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
