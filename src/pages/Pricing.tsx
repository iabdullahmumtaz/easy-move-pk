import { Link } from "react-router-dom";
import { PageHero } from "../components/PageHero";
import { useContent } from "../lib/content";
import { useSeo } from "../lib/useSeo";

export function Pricing() {
  const { pricingFactors } = useContent();
  useSeo(
    "How moving quotes work | Easy Move PK",
    "Easy Move PK confirms a quote after reviewing distance, volume, packing, access, and any AC, storage, or car-carrier work.",
  );

  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="The quote follows the move, not a menu of guessed prices."
        text="We do not publish a flat rate for every home in Lahore. Two apartments on the same road can be different jobs if one is on the fifth floor and the other needs an AC taken down."
      />
      <section className="mx-auto grid max-w-6xl gap-4 px-5 py-14 md:grid-cols-2 lg:grid-cols-3">
        {pricingFactors.map((factor, index) => (
          <article key={factor.title} className="rounded-3xl border border-line p-6">
            <p className="font-display text-sm font-extrabold text-brand">0{index + 1}</p>
            <h2 className="mt-3 text-2xl font-extrabold text-navy">{factor.title}</h2>
            <p className="mt-2 leading-relaxed text-copy">{factor.text}</p>
          </article>
        ))}
      </section>
      <section className="bg-navy">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-14 text-white md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-extrabold">Send the details. We reply with the quote.</h2>
            <p className="mt-2 max-w-xl text-white/75">Pickup, drop-off, date, property type, and anything heavy or fragile.</p>
          </div>
          <Link to="/contact" className="inline-flex h-12 items-center rounded-xl bg-brand px-5 font-bold text-white">
            Get a free quote
          </Link>
        </div>
      </section>
    </>
  );
}
