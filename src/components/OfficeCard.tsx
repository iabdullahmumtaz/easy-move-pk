import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { company } from "../data/site";

export function OfficeCard() {
  return (
    <aside className="rounded-[28px] bg-navy p-7 text-white shadow-[0_18px_50px_rgba(8,45,79,0.18)] md:p-8">
      <p className="text-[11px] font-extrabold tracking-[0.18em] text-[#ffb088] uppercase">Head office</p>
      <h2 className="mt-3 text-3xl font-extrabold">Contact the moving team in Lahore</h2>
      <p className="mt-4 text-sm leading-relaxed text-white/75">
        {company.legal}. Share the pickup, the destination, and the date — we will reply with a quote.
      </p>
      <ul className="mt-6 space-y-3 text-sm">
        <li className="flex gap-3">
          <MapPin size={18} className="mt-0.5 shrink-0 text-brand" />
          <span>{company.address}</span>
        </li>
        <li className="flex gap-3">
          <Phone size={18} className="mt-0.5 shrink-0 text-brand" />
          <a href={`tel:${company.phoneTel}`} className="footer-link font-semibold">
            {company.phoneDisplay}
          </a>
        </li>
        <li className="flex gap-3">
          <Mail size={18} className="mt-0.5 shrink-0 text-brand" />
          <a href={`mailto:${company.email}`} className="footer-link">{company.email}</a>
        </li>
        <li className="flex gap-3">
          <Clock3 size={18} className="mt-0.5 shrink-0 text-brand" />
          <span>{company.hours}</span>
        </li>
      </ul>
      <a
        href={company.maps}
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-flex rounded-xl bg-brand px-4 py-3 text-sm font-extrabold text-white"
      >
        Open in Google Maps
      </a>
    </aside>
  );
}
