import { Link, useParams } from "react-router-dom";
import { PageHero } from "../components/PageHero";
import { QuoteForm } from "../components/QuoteForm";
import { useContent } from "../lib/content";
import { useSeo } from "../lib/useSeo";
import { NotFound } from "./NotFound";

export function AreaDetail() {
  const { slug } = useParams();
  const { areas } = useContent();
  const area = areas.find((item) => item.slug === slug);
  useSeo(
    area ? `Movers in ${area.name} | Easy Move PK` : "Area | Easy Move PK",
    area?.detail ?? "Lahore moving coverage from Easy Move PK.",
  );

  if (!area) return <NotFound />;
  const others = areas.filter((item) => item.slug !== area.slug);

  return (
    <>
      <PageHero eyebrow="Lahore area" title={`Movers in ${area.name}`} text={area.detail} />
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="text-2xl font-extrabold text-navy">Useful to mention</h2>
          <ul className="mt-4 space-y-2">
            {area.notes.map((note) => (
              <li key={note} className="rounded-xl bg-cream px-4 py-3 text-sm font-semibold text-navy">
                {note}
              </li>
            ))}
          </ul>
          <h2 className="mt-8 text-2xl font-extrabold text-navy">Nearby coverage</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {others.map((item) => (
              <Link key={item.slug} to={`/areas/${item.slug}`} className="rounded-full border border-line px-3 py-2 text-sm font-bold text-navy">
                {item.name}
              </Link>
            ))}
          </div>
        </div>
        <div className="rounded-[28px] border border-line p-5">
          <QuoteForm />
        </div>
      </section>
    </>
  );
}
