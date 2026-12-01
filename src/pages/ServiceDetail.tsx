import { Link, useParams } from "react-router-dom";
import { FaqList } from "../components/FaqList";
import { PageHero } from "../components/PageHero";
import { QuoteForm } from "../components/QuoteForm";
import { ServiceIcon } from "../components/icons";
import { photosFor } from "../data/photos";
import { useContent } from "../lib/content";
import { useSeo } from "../lib/useSeo";
import { NotFound } from "./NotFound";

export function ServiceDetail() {
  const { slug } = useParams();
  const { services } = useContent();
  const service = services.find((item) => item.slug === slug);
  useSeo(
    service ? `${service.title} in Lahore | Easy Move PK` : "Service | Easy Move PK",
    service?.summary ?? "Moving services from Easy Move PK in Lahore.",
  );

  if (!service) return <NotFound />;

  const others = services.filter((item) => item.slug !== service.slug).slice(0, 4);
  const photos = photosFor(service.slug);

  return (
    <>
      <PageHero eyebrow="Service" title={service.title} text={service.summary} />
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 lg:grid-cols-[1fr_0.9fr]">
        <div>
          {photos.length > 0 ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {photos.slice(0, 2).map((photo) => (
                <figure key={photo.src} className="overflow-hidden rounded-3xl ring-1 ring-line">
                  <img src={photo.src} alt={photo.alt} className="aspect-[4/3] w-full object-cover" />
                  <figcaption className="bg-white px-4 py-3 text-sm font-semibold text-navy">{photo.caption}</figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-sand text-brand">
              <ServiceIcon name={service.icon} />
            </span>
          )}
          <h2 className="mt-6 text-3xl font-extrabold text-navy">What is included</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {service.included.map((item) => (
              <li key={item} className="rounded-xl bg-cream px-3 py-3 text-sm font-semibold text-navy">
                {item}
              </li>
            ))}
          </ul>
          <h2 className="mt-10 text-3xl font-extrabold text-navy">How the job runs</h2>
          <ol className="mt-4 space-y-3">
            {service.steps.map((step, index) => (
              <li key={step.title} className="rounded-2xl border border-line p-4">
                <p className="text-xs font-extrabold text-brand">0{index + 1}</p>
                <h3 className="mt-1 text-lg font-extrabold text-navy">{step.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-copy">{step.text}</p>
              </li>
            ))}
          </ol>
          <h2 className="mt-10 text-3xl font-extrabold text-navy">Questions</h2>
          <div className="mt-4">
            <FaqList items={service.faqs} />
          </div>
        </div>
        <div className="h-fit rounded-[28px] border border-line bg-white p-5 shadow-[0_16px_40px_rgba(8,45,79,0.06)] lg:sticky lg:top-32">
          <QuoteForm presetSlug={service.slug} />
        </div>
      </section>
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-5 py-12">
          <h2 className="text-2xl font-extrabold text-navy">Other services</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {others.map((item) => (
              <Link key={item.slug} to={`/services/${item.slug}`} className="rounded-full bg-white px-4 py-2 text-sm font-bold text-navy">
                {item.title}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
