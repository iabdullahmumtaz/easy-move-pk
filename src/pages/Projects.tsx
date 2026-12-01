import { Link } from "react-router-dom";
import { PageHero } from "../components/PageHero";
import { crewPhotos } from "../data/photos";
import { useContent } from "../lib/content";
import { useSeo } from "../lib/useSeo";

export function Projects() {
  const { projects } = useContent();
  useSeo(
    "Moving work we plan | Easy Move PK",
    "Typical Easy Move PK jobs inside Lahore: family house shifts, office relocations, city moves, and storage between homes.",
  );

  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="The kinds of moves we plan."
        text="These are the jobs the crew is built for. They are examples of the work, not a list of named clients."
      />
      <section className="mx-auto grid max-w-6xl gap-5 px-5 py-14 md:grid-cols-2">
        {projects.map((project, index) => {
          const photo = [crewPhotos[0], crewPhotos[6], crewPhotos[2], crewPhotos[9]][index];
          return (
          <article key={project.title} className="overflow-hidden rounded-[28px] border border-line bg-white">
            <img src={photo.src} alt={photo.alt} className="aspect-[16/9] w-full object-cover" />
            <div className="p-7">
            <p className="text-xs font-extrabold tracking-[0.16em] text-brand uppercase">{project.kind}</p>
            <h2 className="mt-3 text-3xl font-extrabold text-navy">{project.title}</h2>
            <p className="mt-1 text-sm font-semibold text-copy">{project.place}</p>
            <p className="mt-4 leading-relaxed text-copy">{project.text}</p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {project.points.map((point) => (
                <li key={point} className="rounded-xl bg-cream px-3 py-2 text-sm font-semibold text-navy">
                  {point}
                </li>
              ))}
            </ul>
            </div>
          </article>
          );
        })}
      </section>
      <div className="mx-auto max-w-6xl px-5 pb-16">
        <Link to="/contact" className="inline-flex h-12 items-center rounded-xl bg-brand px-5 font-bold text-white">
          Plan a move like this
        </Link>
      </div>
    </>
  );
}
