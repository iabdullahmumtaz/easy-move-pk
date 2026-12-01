import { Check, ArrowRight, Phone, Snowflake } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "rizzui/badge";
import { Button } from "rizzui/button";
import { crewPhotos } from "../data/photos";
import { company, services } from "../data/site";
import { useContent } from "../lib/content";
import { useSeo } from "../lib/useSeo";
import { FaqList } from "../components/FaqList";
import { QuoteForm } from "../components/QuoteForm";
import { Reveal } from "../components/Reveal";
import { ServiceCard } from "../components/ServiceCard";
import { ServiceIcon } from "../components/icons";

export function Home() {
  const content = useContent();
  useSeo(
    "Easy Move PK | Packers & Movers in Lahore",
    "Professional packers and movers in Lahore only. House shifting across almost every area of the city. Call 0304-4361861.",
  );

  return (
    <>
      <section className="overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#fff6f0_70%,#ffffff_100%)]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:py-16">
          <div>
            <Badge variant="flat" color="primary">
              Packers & movers · Lahore
            </Badge>
            <h1 className="mt-4 text-5xl leading-[0.95] font-extrabold text-navy md:text-7xl">
              Moving made <span className="text-brand">simple.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-copy">
              {company.about} House shifting, office shifting, packing, and storage across almost every area of Lahore, from our Township office.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button as="a" href="#quote" className="btn-brand h-12 px-5">
                Get a free quote <ArrowRight size={16} />
              </Button>
              <Button as="a" href={`tel:${company.phoneTel}`} className="btn-navy h-12 px-5">
                Call {company.phoneDisplay}
              </Button>
            </div>
            <dl className="mt-8 grid grid-cols-2 gap-4 pr-16 sm:grid-cols-4 lg:pr-0">
              {content.trust.map((item) => (
                <div key={item.label}>
                  <dt className="font-display text-2xl font-extrabold text-navy">{item.value}</dt>
                  <dd className="text-sm text-copy">{item.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <figure className="overflow-hidden rounded-[32px] shadow-[0_30px_80px_rgba(8,45,79,0.16)]">
            <img
              src="/crew/sofa-truck.jpg"
              alt="Easy Move PK crew carrying a wrapped sofa beside the company truck"
              className="h-[420px] w-full object-cover md:h-[520px]"
            />
          </figure>
        </div>
      </section>

      <section id="quote" className="relative z-10 mx-auto -mt-6 max-w-6xl px-5 pb-8">
        <div className="rounded-[28px] border border-line bg-white p-5 shadow-[0_24px_70px_rgba(8,45,79,0.1)] md:p-8">
          <QuoteForm />
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-2">
          <Reveal>
            <p className="text-xs font-extrabold tracking-[0.18em] text-brand uppercase">Who we are</p>
            <h2 className="mt-3 text-4xl font-extrabold text-navy md:text-5xl">More than a truck. A crew that stays until the move is finished.</h2>
            <p className="mt-4 text-lg leading-relaxed text-copy">{company.about}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {["Safe handling", "Clear quotes", "Experienced crews", "Lahore city only"].map((item) => (
                <li key={item} className="flex items-center gap-2 rounded-xl bg-white px-3 py-3 text-sm font-bold text-navy">
                  <Check size={16} className="text-brand" /> {item}
                </li>
              ))}
            </ul>
            <Button as={Link} to="/about" className="btn-navy mt-6 h-11 px-5">
              More about us
            </Button>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="rounded-[28px] bg-navy p-8 text-white">
              <p className="text-xs font-extrabold tracking-[0.16em] text-[#ffb088] uppercase">House shifting in Lahore</p>
              <h3 className="mt-3 text-3xl font-extrabold">From the first carton to the last piece of furniture</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                Apartments, portions, and larger family homes. Packing, furniture, loading, transport, unloading, and placement can all sit on one job.
              </p>
              <Link to="/services/house-shifting" className="mt-6 inline-flex font-bold text-brand">
                View house shifting
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <p className="text-xs font-extrabold tracking-[0.18em] text-brand uppercase">On the job</p>
        <h2 className="mt-2 text-4xl font-extrabold text-navy">The crew, on real moves</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {crewPhotos.map((photo) => (
            <figure key={photo.src} className="overflow-hidden rounded-3xl bg-white ring-1 ring-line">
              <img src={photo.src} alt={photo.alt} className="aspect-[4/3] w-full object-cover" loading="lazy" />
              <figcaption className="px-4 py-3 text-sm font-semibold text-navy">{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold tracking-[0.18em] text-brand uppercase">What we do</p>
            <h2 className="mt-2 text-4xl font-extrabold text-navy">Complete moving and packing</h2>
          </div>
          <Button as={Link} to="/services" variant="outline" className="btn-ghost h-11 px-4">
            All services
          </Button>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {content.services.slice(0, 6).map((service, index) => (
            <Reveal key={service.slug} delay={(index % 3) * 0.05}>
              <ServiceCard service={service} index={index} />
            </Reveal>
          ))}
        </div>
      </section>

      <AcAddon />

      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <p className="text-xs font-extrabold tracking-[0.18em] text-brand uppercase">Why Easy Move PK</p>
          <h2 className="mt-2 max-w-2xl text-4xl font-extrabold text-navy">Careful handling, a clear quote, and a number that answers.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-4">
            {content.reasons.map((reason, index) => (
              <article key={reason.title} className="rounded-2xl border border-line bg-white p-5 transition duration-200 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(8,45,79,0.08)]">
                <p className="font-display text-sm font-extrabold text-brand">0{index + 1}</p>
                <h3 className="mt-3 text-xl font-extrabold text-navy">{reason.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-copy">{reason.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <p className="text-xs font-extrabold tracking-[0.18em] text-brand uppercase">How it works</p>
        <h2 className="mt-2 text-4xl font-extrabold text-navy">A simple process for a smooth move</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-5">
          {content.processSteps.map((item, index) => (
            <li key={item.title} className="rounded-2xl bg-navy p-5 text-white transition duration-200 hover:-translate-y-1">
              <span className="font-display text-3xl font-extrabold text-brand">0{index + 1}</span>
              <h3 className="mt-4 text-lg font-extrabold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-[linear-gradient(180deg,#fff,#fff6f0)]">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold tracking-[0.18em] text-brand uppercase">Lahore only</p>
              <h2 className="mt-2 max-w-2xl text-4xl font-extrabold text-navy">House shifting in all major parts of Lahore</h2>
              <p className="mt-3 max-w-2xl text-copy">
                We provide house shifting services in all major parts of Lahore, including the areas below. Service is only inside Lahore city, and it covers almost every area — not only the names on this list.
              </p>
            </div>
            <Link to="/areas" className="font-bold text-navy">View all areas</Link>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {content.areas.map((area) => (
              <li key={area.slug}>
                <Link
                  to={`/areas/${area.slug}`}
                  className="flex items-center gap-3 rounded-2xl bg-white px-4 py-4 text-sm font-extrabold text-navy ring-1 ring-line transition hover:-translate-y-0.5 hover:ring-brand"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sand text-brand">
                    <Check size={16} />
                  </span>
                  {area.name}
                </Link>
              </li>
            ))}
            <li className="flex items-center gap-3 rounded-2xl bg-navy px-4 py-4 text-sm font-extrabold text-white">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/10 text-[#ffb088]">
                <Check size={16} />
              </span>
              And almost every other area
            </li>
          </ul>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-xs font-extrabold tracking-[0.18em] text-brand uppercase">Questions</p>
          <h2 className="mt-2 text-4xl font-extrabold text-navy">Before you book</h2>
          <p className="mt-3 text-copy">Short answers. If yours is not here, call or send the quote form.</p>
          <Button as={Link} to="/faq" className="btn-navy mt-6 h-11 px-5">All questions</Button>
        </div>
        <FaqList items={content.faqs.slice(0, 5)} />
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-4xl font-extrabold text-navy">Notes from the crew</h2>
            <Link to="/guides" className="font-bold text-navy">All guides</Link>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {content.guides.map((guide) => (
              <Link key={guide.slug} to={`/guides/${guide.slug}`} className="rounded-3xl border border-line bg-white p-6">
                <p className="text-xs font-bold tracking-wide text-brand uppercase">{guide.category}</p>
                <h3 className="mt-3 text-2xl font-extrabold text-navy">{guide.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-copy">{guide.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-line bg-white py-4" aria-hidden="true">
        <div className="marquee-track">
          {[...content.areas, ...content.areas].map((area, index) => (
            <span key={`${area.slug}-${index}`} className="font-display text-lg font-extrabold text-navy">
              {area.name} <span className="text-brand">/</span>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}

const acOrder = [
  "ac-uninstallation",
  "ac-installation",
  "ac-shifting",
  "ac-service-cleaning",
  "ac-troubleshooting",
  "ac-buy-sell",
];

function AcAddon() {
  const items = acOrder.map((slug) => services.find((service) => service.slug === slug)!);
  const wa = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent("Hi Easy Move PK, I need an AC technician in Lahore.")}`;

  return (
    <section className="bg-[linear-gradient(180deg,#fff,#f3fbff_45%,#fff)]">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.18em] text-brand uppercase">
              <Snowflake size={14} /> Add-on service for your move
            </p>
            <h2 className="mt-3 max-w-xl text-4xl font-extrabold text-navy md:text-5xl">
              Moving house? We'll take care of your AC too.
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-copy">
              Easy Move PK can uninstall your AC before the move, help relocate it with your household belongings, and arrange installation at your new property. Standalone AC services are also available across Lahore.
            </p>
            <p className="font-urdu mt-6 max-w-xl text-right text-xl text-navy" dir="rtl" lang="ur">
              گھر شفٹ کر رہے ہیں؟ اے سی سروسز کے لیے ہم سے رابطہ کریں
            </p>
          </div>
          <div className="rounded-[28px] bg-navy p-7 text-white shadow-[0_12px_30px_rgba(8,45,79,0.14)]">
            <p className="text-xs font-extrabold tracking-[0.16em] text-[#ffb088] uppercase">AC service · Lahore</p>
            <h3 className="mt-2 text-3xl font-extrabold">Need an AC technician?</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/80">
              Installation, uninstallation, servicing, shifting, and AC buy and sell inquiries.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={wa} className="btn-wa inline-flex h-11 items-center rounded-full px-5 text-sm font-bold" target="_blank" rel="noreferrer">
                WhatsApp AC team
              </a>
              <a href={`tel:${company.phoneTel}`} className="btn-light inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-bold">
                <Phone size={15} /> {company.phoneDisplay}
              </a>
            </div>
            <Link to="/ac-services" className="link-on-navy mt-6 flex w-full border-t border-white/15 pt-5 font-bold">
              View all AC services
            </Link>
          </div>
        </div>
        <div className="mt-14">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((service) => (
            <li key={service.slug}>
              <Link
                to={`/services/${service.slug}`}
                className="group flex h-full items-start gap-3 rounded-2xl bg-white p-4 ring-1 ring-line transition duration-200 hover:-translate-y-0.5 hover:ring-brand"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sand text-brand transition group-hover:bg-brand group-hover:text-white">
                  <ServiceIcon name={service.icon} size={18} />
                </span>
                <span>
                  <span className="block font-extrabold text-navy group-hover:text-brand">{service.title}</span>
                  <span className="mt-1 block text-sm leading-snug text-copy">{service.short}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        </div>
      </div>
    </section>
  );
}
