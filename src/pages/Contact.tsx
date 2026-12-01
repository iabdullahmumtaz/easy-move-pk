import { useSearchParams } from "react-router-dom";
import { CacheMeter } from "../components/CacheMeter";
import { OfficeCard } from "../components/OfficeCard";
import { PageHero } from "../components/PageHero";
import { QuoteForm } from "../components/QuoteForm";
import { company } from "../data/site";
import { useSeo } from "../lib/useSeo";

export function Contact() {
  const [params] = useSearchParams();
  const preset = params.get("service") ?? "";
  useSeo(
    "Contact Easy Move PK | Quote and office in Lahore",
    "Request a moving quote from Easy Move PK. Office: 496-2.C.1 Township Lahore near Model Bazar. Call 0304-4361861 or WhatsApp.",
  );

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get a moving quote from Easy Move PK."
        text="The form opens WhatsApp with your details so the team can reply. A copy of the draft stays in this browser if you leave halfway."
      />
      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="rounded-[28px] border border-line p-5 md:p-7">
          <QuoteForm presetSlug={preset} presetTo={params.get("to") ?? ""} />
          <div className="mt-6">
            <CacheMeter />
          </div>
        </div>
        <div className="space-y-5">
          <OfficeCard />
          <iframe
            title="Easy Move PK office on Google Maps"
            src="https://maps.google.com/maps?q=496-2.C.1%20Township%20Lahore%20Near%20Model%20Bazar&z=15&output=embed"
            className="h-72 w-full rounded-[28px] border border-line"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <p className="text-sm text-copy">
            Email <a className="font-semibold text-navy" href={`mailto:${company.email}`}>{company.email}</a> or call{" "}
            <a className="font-semibold text-navy" href={`tel:${company.phoneTel}`}>{company.phoneDisplay}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
