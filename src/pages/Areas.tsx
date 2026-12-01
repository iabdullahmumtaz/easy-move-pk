import { Link } from "react-router-dom";
import { PageHero } from "../components/PageHero";
import { useContent } from "../lib/content";
import { useSeo } from "../lib/useSeo";

export function Areas() {
  const { areas } = useContent();
  useSeo(
    "Moving areas in Lahore | Easy Move PK",
    "Easy Move PK moves homes only inside Lahore, across almost every area, including DHA, Bahria Town, Johar Town, Model Town, Wapda Town, Gulberg, Garden Town, Askari, and Cantt.",
  );

  return (
    <>
      <PageHero
        eyebrow="Lahore only"
        title="House shifting in all major parts of Lahore."
        text="We provide house shifting in DHA (all phases), Bahria Town, Johar Town, Model Town, Wapda Town, Gulberg, Garden Town, Askari colonies, and Cantt. Service is only inside Lahore city, and it covers almost every area. Send the address even if it is not named here."
      />
      <section className="mx-auto grid max-w-6xl gap-4 px-5 py-14 md:grid-cols-2 lg:grid-cols-3">
        {areas.map((area, index) => (
          <Link key={area.slug} to={`/areas/${area.slug}`} className="rounded-3xl border border-line bg-white p-6 transition hover:-translate-y-1 hover:border-[#f0b08c]">
            <p className="font-display text-sm font-extrabold text-brand">0{index + 1}</p>
            <h2 className="mt-3 text-2xl font-extrabold text-navy">{area.name}</h2>
            <p className="mt-2 text-sm leading-relaxed text-copy">{area.blurb}</p>
          </Link>
        ))}
      </section>
      <section className="bg-navy">
        <div className="mx-auto max-w-6xl px-5 py-14 text-white">
          <h2 className="text-3xl font-extrabold">Only inside Lahore</h2>
          <p className="mt-3 max-w-2xl text-white/75">
            Pickup and drop-off both stay in Lahore. The areas above are the ones people name most. The crew also works in almost every other part of the city.
          </p>
        </div>
      </section>
    </>
  );
}
