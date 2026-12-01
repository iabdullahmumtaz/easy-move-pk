import { Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { PageHero } from "../components/PageHero";
import { ServiceIcon } from "../components/icons";
import { company, services } from "../data/site";
import { useSeo } from "../lib/useSeo";

const order = [
  "ac-uninstallation",
  "ac-installation",
  "ac-shifting",
  "ac-service-cleaning",
  "ac-troubleshooting",
  "ac-buy-sell",
];

const waText = encodeURIComponent("Hi Easy Move PK, I need an AC technician in Lahore.");

export function AcServices() {
  useSeo(
    "AC Services in Lahore | Easy Move PK",
    "AC uninstallation, installation, shifting, service and cleaning, troubleshooting, and buy and sell inquiries in Lahore. Call 0304-4361861.",
  );
  const items = order.map((slug) => services.find((service) => service.slug === slug)!);

  return (
    <>
      <PageHero
        eyebrow="Add-on service"
        title="Moving house? We'll take care of your AC too."
        text="Easy Move PK can uninstall your AC before the move, help relocate it with your household belongings, and arrange installation at your new property. Standalone AC services are also available across Lahore."
      />
      <section className="mx-auto max-w-6xl px-5 py-14">
        <p className="font-urdu text-right text-2xl text-navy" dir="rtl" lang="ur">
          گھر شفٹ کر رہے ہیں؟ اے سی سروسز کے لیے ہم سے رابطہ کریں
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((service) => (
            <Link
              key={service.slug}
              to={`/services/${service.slug}`}
              className="group rounded-3xl border border-line bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-[#f0b08c] hover:shadow-[0_16px_40px_rgba(8,45,79,0.08)]"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sand text-brand transition group-hover:bg-brand group-hover:text-white">
                <ServiceIcon name={service.icon} size={22} />
              </span>
              <h2 className="mt-4 text-2xl font-extrabold text-navy">{service.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-copy">{service.short}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="bg-navy">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-14 text-white lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-xs font-extrabold tracking-[0.18em] text-[#ffb088] uppercase">AC service · Lahore</p>
            <h2 className="mt-3 text-4xl font-extrabold">Need an AC technician?</h2>
            <p className="mt-3 max-w-xl text-white/80">
              Installation, uninstallation, servicing, shifting, and AC buy and sell inquiries.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={`https://wa.me/${company.whatsapp}?text=${waText}`} className="btn-wa inline-flex h-12 items-center rounded-xl px-5 font-bold" target="_blank" rel="noreferrer">
              WhatsApp AC team
            </a>
            <a href={`tel:${company.phoneTel}`} className="btn-light inline-flex h-12 items-center gap-2 rounded-full px-5 font-bold">
              <Phone size={16} /> {company.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
