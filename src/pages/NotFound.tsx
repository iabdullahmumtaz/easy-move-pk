import { Link } from "react-router-dom";
import { useSeo } from "../lib/useSeo";

export function NotFound() {
  useSeo("Page not found | Easy Move PK", "That page is not on the Easy Move PK site.");

  return (
    <section className="mx-auto max-w-3xl px-5 py-24 text-center">
      <p className="text-xs font-extrabold tracking-[0.18em] text-brand uppercase">404</p>
      <h1 className="mt-3 text-5xl font-extrabold text-navy">This page has already moved.</h1>
      <p className="mt-4 text-copy">The address is not on the site. Head home or ask for a quote.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link to="/" className="inline-flex h-12 items-center rounded-xl bg-navy px-5 font-bold text-white">
          Home
        </Link>
        <Link to="/contact" className="inline-flex h-12 items-center rounded-xl bg-brand px-5 font-bold text-white">
          Get a quote
        </Link>
      </div>
    </section>
  );
}
