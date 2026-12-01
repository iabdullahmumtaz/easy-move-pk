import { Link } from "react-router-dom";
import { Button } from "rizzui/button";
import { OfficeCard } from "../components/OfficeCard";
import { PageHero } from "../components/PageHero";
import { company } from "../data/site";
import { useContent } from "../lib/content";
import { useSeo } from "../lib/useSeo";

export function About() {
  const { reasons, areas } = useContent();
  useSeo(
    "About Easy Move PK | Packers & Movers in Lahore",
    "Easy Move PK packs and moves homes and offices from Township, Lahore. Careful handling, clear quotes, and 24/7 support.",
  );

  return (
    <>
      <PageHero
        eyebrow="About"
        title="A Lahore moving company that stays through the stressful part."
        text={company.about}
      />
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h2 className="text-3xl font-extrabold text-navy">What clients can expect</h2>
          <p className="mt-4 leading-relaxed text-copy">
            The work is practical: pack what needs packing, load it in an order that travels well, and place it in the new room. House and office shifting sit alongside luggage packing, kitchen packing, loading, unloading, unpacking, storage, bed assembly, AC work, car carrier, and goods transport.
          </p>
          <p className="mt-4 leading-relaxed text-copy">
            The office is at {company.address}. Service is only inside Lahore, across almost every area of the city.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {reasons.map((reason) => (
              <article key={reason.title} className="rounded-2xl border border-line p-5">
                <h3 className="text-lg font-extrabold text-navy">{reason.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-copy">{reason.text}</p>
              </article>
            ))}
          </div>
          <Button as={Link} to="/contact" className="btn-brand mt-8 h-11 px-5">
            Request a quote
          </Button>
        </div>
        <div className="space-y-5">
          <figure className="overflow-hidden rounded-[28px] ring-1 ring-line">
            <img src="/crew/fridge-ramp.jpg" alt="Easy Move PK crew loading a wrapped fridge into the truck" className="aspect-[4/3] w-full object-cover" />
          </figure>
          <OfficeCard />
        </div>
      </section>
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="text-3xl font-extrabold text-navy">Major parts of Lahore, and almost everywhere else in the city</h2>
          <div className="mt-6 flex flex-wrap gap-2">
            {areas.map((area) => (
              <Link key={area.slug} to={`/areas/${area.slug}`} className="rounded-full bg-white px-4 py-2 text-sm font-bold text-navy">
                {area.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
