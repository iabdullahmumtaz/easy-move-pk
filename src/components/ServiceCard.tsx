import { Link } from "react-router-dom";
import type { Service } from "../data/site";
import { ServiceIcon } from "./icons";

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-line bg-white p-6 shadow-[0_12px_32px_rgba(8,45,79,0.05)] transition duration-200 hover:-translate-y-1.5 hover:border-[#f0b08c] hover:shadow-[0_18px_40px_rgba(8,45,79,0.1)]">
      <div className="mb-6 flex items-start justify-between">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-sand text-brand">
          <ServiceIcon name={service.icon} />
        </span>
        <span className="font-display text-5xl leading-none font-extrabold text-[#e8eef3]">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <h3 className="text-2xl font-extrabold text-navy">{service.title}</h3>
      <p className="mt-2 flex-1 leading-relaxed text-copy">{service.short}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        <Link
          to={`/services/${service.slug}`}
          className="inline-flex h-10 items-center rounded-lg bg-sand px-3 text-xs font-extrabold text-brand"
        >
          View details
        </Link>
        <Link
          to={`/contact?service=${service.slug}`}
          className="inline-flex h-10 items-center rounded-lg bg-navy px-3 text-xs font-extrabold text-white"
        >
          Get quote
        </Link>
      </div>
    </article>
  );
}
