import { company } from "@/data/site";
import ContactForm from "./ContactForm";
import { Icon, type IconName } from "./icons";
import Reveal from "./Reveal";

// Ways to reach the company, shown in the navy panel
const contactMethods: { icon: IconName; label: string; value: string; href: string }[] = [
  { icon: "phone", label: "Call us", value: company.phoneDisplay, href: company.phoneLink },
  { icon: "chat", label: "WhatsApp", value: "Chat with us", href: company.whatsappLink },
  { icon: "mail", label: "Email", value: company.email, href: `mailto:${company.email}` },
  { icon: "mapPin", label: "Visit", value: company.address, href: company.mapLink },
];

export default function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-28 lg:py-32">
      <div className="container-page">
        <Reveal>
          <div className="grid overflow-hidden rounded-sm shadow-[0_30px_80px_-40px_rgba(2,22,65,0.45)] lg:grid-cols-12">
            {/* Left: navy panel with direct contact details */}
            <div className="relative isolate overflow-hidden bg-navy-900 p-8 text-white sm:p-12 lg:col-span-5">
              {/* Red slash decoration, same idea as the hero */}
              <div
                aria-hidden="true"
                className="absolute -right-16 -bottom-24 -z-10 h-72 w-32 skew-x-[-24deg] bg-brand-red/90"
              />

              <span className="eyebrow text-brand-red-light">Get in touch</span>
              <h2 className="mt-5 font-display text-3xl leading-tight font-bold sm:text-4xl">
                Let&apos;s build a productive partnership.
              </h2>
              <p className="mt-4 text-white/65">
                Share your requirement and we will come back with clear next
                steps, a proposal or a quotation.
              </p>

              <ul className="mt-10 space-y-6">
                {contactMethods.map((method) => (
                  <li key={method.label}>
                    <a
                      href={method.href}
                      target={method.href.startsWith("http") ? "_blank" : undefined}
                      rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="group flex items-start gap-4"
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-sm bg-white/10 transition-colors group-hover:bg-brand-red">
                        <Icon name={method.icon} className="size-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs tracking-wider text-white/50 uppercase">
                          {method.label}
                        </span>
                        <span className="mt-0.5 block font-medium break-words group-hover:underline group-hover:underline-offset-4">
                          {method.value}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: form */}
            <div className="bg-white p-8 sm:p-12 lg:col-span-7">
              <h3 className="font-display text-2xl font-bold">Send us your requirement</h3>
              <p className="mt-2 mb-8 text-navy-900/60">
                Vendor registration, project enquiries or a quick quote: tell
                us what you need.
              </p>
              <ContactForm />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
