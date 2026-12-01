import { FaqList } from "../components/FaqList";
import { PageHero } from "../components/PageHero";
import { useContent } from "../lib/content";
import { useSeo } from "../lib/useSeo";

export function Faq() {
  const { faqs } = useContent();
  useSeo(
    "Moving questions | Easy Move PK",
    "Answers on booking, packing, AC removal, storage, and Lahore-only coverage from Easy Move PK.",
  );

  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Questions people ask before moving day."
        text="If the answer depends on your building or your load, send the quote form. A short note beats a generic price."
      />
      <section className="mx-auto max-w-3xl px-5 py-14">
        <FaqList items={faqs} />
      </section>
    </>
  );
}
