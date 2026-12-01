import { Link, useParams } from "react-router-dom";
import { PageHero } from "../components/PageHero";
import { useContent } from "../lib/content";
import { useSeo } from "../lib/useSeo";
import { NotFound } from "./NotFound";

export function Guides() {
  const { guides } = useContent();
  useSeo(
    "Moving guides | Easy Move PK",
    "Practical notes for house shifting in Lahore: what to do before the crew arrives, kitchen packing, and apartment checklists.",
  );

  return (
    <>
      <PageHero
        eyebrow="Guides"
        title="Short notes before moving day."
        text="Written for homes and apartments in Lahore. They sit next to the quote form, not instead of it."
      />
      <section className="mx-auto grid max-w-6xl gap-5 px-5 py-14 md:grid-cols-3">
        {guides.map((guide) => (
          <Link key={guide.slug} to={`/guides/${guide.slug}`} className="rounded-3xl border border-line p-6">
            <p className="text-xs font-bold text-brand uppercase">{guide.category}</p>
            <h2 className="mt-3 text-2xl font-extrabold text-navy">{guide.title}</h2>
            <p className="mt-2 text-sm text-copy">{guide.date}</p>
            <p className="mt-3 text-sm leading-relaxed text-copy">{guide.excerpt}</p>
          </Link>
        ))}
      </section>
    </>
  );
}

export function GuideDetail() {
  const { slug } = useParams();
  const { guides } = useContent();
  const guide = guides.find((item) => item.slug === slug);
  useSeo(guide ? `${guide.title} | Easy Move PK` : "Guide | Easy Move PK", guide?.excerpt ?? "");

  if (!guide) return <NotFound />;

  return (
    <>
      <PageHero eyebrow={guide.category} title={guide.title} text={guide.excerpt} />
      <article className="mx-auto max-w-3xl px-5 py-14">
        <p className="text-sm font-semibold text-copy">{guide.date}</p>
        {guide.sections.map((section) => (
          <section key={section.heading} className="mt-8">
            <h2 className="text-2xl font-extrabold text-navy">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-3 text-lg leading-relaxed text-copy">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
        <Link to="/contact" className="mt-10 inline-flex h-12 items-center rounded-xl bg-brand px-5 font-bold text-white">
          Ask for a quote
        </Link>
      </article>
    </>
  );
}
