import { PageHero } from "../components/PageHero";
import { Reveal } from "../components/Reveal";
import { ServiceCard } from "../components/ServiceCard";
import { useContent } from "../lib/content";
import { useSeo } from "../lib/useSeo";

export function Services() {
  const { services } = useContent();
  useSeo(
    "Moving Services in Lahore | Easy Move PK",
    "House shifting, office shifting, kitchen and luggage packing, loading, storage, AC services, car carrier, and goods transport in Lahore.",
  );

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Professional packers and movers services in Lahore."
        text="Choose the part of the move you need. Each service has its own page with what is included, how the job runs, and a way to ask for a quote."
      />
      <section className="bg-cream">
        <div className="mx-auto grid max-w-6xl gap-5 px-5 py-16 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={(index % 3) * 0.04}>
              <ServiceCard service={service} index={index} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
