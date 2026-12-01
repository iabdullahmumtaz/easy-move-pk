import { useEffect, useState, type ReactNode } from "react";
import { ArrowRight, ChevronDown, ChevronRight, Clock, Mail, Menu, Phone, X } from "lucide-react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Button } from "rizzui/button";
import { company, services, areas } from "../data/site";
import { ServiceIcon } from "./icons";

const links = [
  { to: "/projects", label: "Projects" },
  { to: "/pricing", label: "Pricing" },
  { to: "/about", label: "About" },
  { to: "/faq", label: "FAQ" },
];

const explore = [
  { to: "/projects", label: "Projects", note: "Crew photos from real Lahore moves" },
  { to: "/pricing", label: "How quotes work", note: "What changes the price" },
  { to: "/guides", label: "Moving guides", note: "Packing and shifting notes" },
  { to: "/about", label: "About us", note: "How the crew works" },
  { to: "/faq", label: "FAQ", note: "Areas, timing, and packing" },
  { to: "/contact", label: "Contact", note: "Call, WhatsApp, or the form" },
];

type MenuName = "services" | "areas";

export function Header() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<MenuName | null>(null);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    setMenu(null);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return () => {
      document.body.style.overflow = "";
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-white">
      <div className="bg-[#061f38] text-[13px] text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-2.5">
          <p className="inline-flex items-center gap-2 font-medium text-white/90">
            <span className="h-2 w-2 rounded-full bg-[#3ddc84]" aria-hidden="true" />
            {company.hours}
          </p>
          <div className="flex items-center gap-5">
            <a className="footer-link inline-flex items-center gap-1.5 font-semibold" href={`tel:${company.phoneTel}`}>
              <Phone size={14} /> {company.phoneDisplay}
            </a>
            <a className="footer-link hidden items-center gap-1.5 font-semibold sm:inline-flex" href={`mailto:${company.email}`}>
              <Mail size={14} /> {company.email}
            </a>
          </div>
        </div>
      </div>
      <div className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <Link to="/" className="shrink-0" aria-label="Easy Move PK home">
            <img src="/logo-tight.jpg" alt="Easy Move PK" className="h-14 w-auto md:h-16" />
          </Link>
          <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary">
            <NavLink to="/" end className={({ isActive }) => navClass(isActive)}>Home</NavLink>
            <MenuTrigger
              label="Services"
              to="/services"
              name="services"
              open={menu === "services"}
              onOpen={() => setMenu("services")}
              onClose={() => setMenu(null)}
            >
              <div className="grid w-[min(92vw,680px)] grid-cols-2 gap-1 p-2">
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    to={`/services/${service.slug}`}
                    className="group flex items-start gap-3 rounded-xl px-3 py-2.5 transition hover:bg-sand"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-sand text-navy ring-1 ring-[#eadfd4] group-hover:bg-brand group-hover:text-white">
                      <ServiceIcon name={service.icon} size={16} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-extrabold text-navy group-hover:text-brand">{service.title}</span>
                      <span className="mt-0.5 block text-xs leading-snug text-copy">{service.short}</span>
                    </span>
                  </Link>
                ))}
              </div>
              <div className="grid border-t border-line sm:grid-cols-2">
                <Link to="/services" className="block px-4 py-3 text-sm font-extrabold text-navy hover:text-brand">
                  All services
                </Link>
                <Link to="/ac-services" className="block px-4 py-3 text-sm font-extrabold text-navy hover:text-brand">
                  AC services in Lahore
                </Link>
              </div>
            </MenuTrigger>
            <MenuTrigger
              label="Areas"
              to="/areas"
              name="areas"
              open={menu === "areas"}
              onOpen={() => setMenu("areas")}
              onClose={() => setMenu(null)}
            >
              <div className="grid w-[min(92vw,520px)] grid-cols-2 gap-1 p-2">
                {areas.map((area) => (
                  <Link
                    key={area.slug}
                    to={`/areas/${area.slug}`}
                    className="group rounded-xl p-3 hover:bg-sand"
                  >
                    <span className="block text-sm font-extrabold text-navy group-hover:text-brand">{area.name}</span>
                    <span className="mt-0.5 block text-xs leading-snug text-copy">{area.blurb}</span>
                  </Link>
                ))}
              </div>
              <Link to="/areas" className="block border-t border-line px-4 py-3 text-sm font-extrabold text-navy hover:text-brand">
                All Lahore areas
              </Link>
            </MenuTrigger>
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} className={({ isActive }) => navClass(isActive)}>
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a href={`https://wa.me/${company.whatsapp}`} className="btn-wa hidden h-11 items-center rounded-full px-5 text-sm font-bold xl:inline-flex" target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            <Button as={Link} to="/contact" className="btn-brand hidden h-11 rounded-full px-5 text-sm font-bold xl:inline-flex">
              Get quote
            </Button>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-white xl:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <Menu />
            </button>
          </div>
        </div>
      </div>

      <div className={`fixed inset-0 z-[80] xl:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`} aria-hidden={!open} inert={!open}>
        <button
          type="button"
          aria-label="Close menu"
          className={`absolute inset-0 bg-navy/70 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
          onPointerDown={() => setOpen(false)}
        />
        <div
          role="dialog"
          aria-modal={open}
          aria-label="Site menu"
          className={`absolute top-0 right-0 flex h-full w-[min(92vw,28rem)] flex-col bg-[#fffaf6] shadow-2xl transition-transform duration-300 ease-out ${open ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="sticky top-0 z-10 border-b border-line/80 bg-[#fffaf6]/95 backdrop-blur">
            <div className="flex h-16 items-center justify-between px-4">
              <Link to="/" className="flex items-center gap-2.5" aria-label="Easy Move PK home" onClick={() => setOpen(false)}>
                <img src="/logo-mark.png" alt="" className="h-9 w-9 rounded-md bg-white p-1 shadow-sm ring-1 ring-line" />
                <span className="font-display text-base leading-none font-extrabold text-navy">Easy Move</span>
              </Link>
              <button type="button" aria-label="Close menu" className="grid h-10 w-10 place-items-center rounded-lg text-navy hover:bg-white" onClick={() => setOpen(false)}>
                <X size={20} />
              </button>
            </div>
          </div>
          <div className="menu-panel flex-1 overflow-y-auto">
            <section className="px-5 pt-6 pb-5">
              <Link to="/contact" className="group flex items-center justify-between gap-3 rounded-2xl bg-navy p-5 text-white transition hover:bg-navy-2" onClick={() => setOpen(false)}>
                <span>
                  <span className="text-[10px] font-extrabold tracking-[0.18em] text-brand uppercase">Get started</span>
                  <span className="mt-1 block font-display text-xl leading-tight font-extrabold">Free moving quote</span>
                  <span className="mt-1 block text-xs text-white/70">No fee to ask. We reply on call or WhatsApp.</span>
                </span>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand text-white transition group-hover:bg-[#d85a16]">
                  <ArrowRight size={16} />
                </span>
              </Link>
            </section>
            <section className="px-5 pb-5">
              <p className="text-xs font-extrabold tracking-[0.16em] text-brand uppercase">Services</p>
              <ul className="mt-4 grid gap-1.5">
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link to={`/services/${service.slug}`} className="group flex items-center gap-3 rounded-xl px-3 py-2.5 transition hover:bg-white" onClick={() => setOpen(false)}>
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white text-navy ring-1 ring-line transition group-hover:bg-brand group-hover:text-white group-hover:ring-brand">
                        <ServiceIcon name={service.icon} size={16} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm leading-tight font-extrabold text-navy">{service.title}</span>
                        <span className="mt-0.5 block truncate text-[11px] leading-tight text-copy">{service.short}</span>
                      </span>
                      <ChevronRight size={14} className="shrink-0 text-slate-300 transition group-hover:text-brand" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
            <section className="px-5 pb-5">
              <p className="text-xs font-extrabold tracking-[0.16em] text-brand uppercase">Lahore areas</p>
              <ul className="mt-4 grid grid-cols-2 gap-1.5">
                {areas.map((area) => (
                  <li key={area.slug}>
                    <Link to={`/areas/${area.slug}`} className="block rounded-lg bg-white px-3 py-2 text-sm font-bold text-navy ring-1 ring-line transition hover:bg-brand hover:text-white hover:ring-brand" onClick={() => setOpen(false)}>
                      {area.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link to="/areas" className="mt-2 flex items-center justify-between rounded-lg bg-white px-3 py-2 text-sm font-extrabold text-navy ring-1 ring-line transition hover:bg-brand hover:text-white hover:ring-brand" onClick={() => setOpen(false)}>
                <span>Every area we cover</span>
                <ArrowRight size={14} />
              </Link>
            </section>
            <section className="px-5 pb-5">
              <p className="text-xs font-extrabold tracking-[0.16em] text-brand uppercase">Explore</p>
              <ul className="mt-4 grid gap-px overflow-hidden rounded-xl bg-line ring-1 ring-line">
                {explore.map((item) => (
                  <li key={item.to} className="bg-white">
                    <Link to={item.to} className="flex items-center justify-between gap-3 px-4 py-3 transition hover:bg-sand" onClick={() => setOpen(false)}>
                      <span>
                        <span className="block text-sm font-extrabold text-navy">{item.label}</span>
                        <span className="mt-0.5 block text-[11px] text-copy">{item.note}</span>
                      </span>
                      <ChevronRight size={14} className="shrink-0 text-slate-300" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
            <section className="px-5 pb-5">
              <p className="text-xs font-extrabold tracking-[0.16em] text-brand uppercase">Follow us</p>
              <a
                href={company.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="mt-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-navy ring-1 ring-line transition hover:bg-brand hover:text-white hover:ring-brand"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
            </section>
            <section className="px-5 pb-6">
              <p className="inline-flex items-center gap-2 text-[11px] text-copy">
                <Clock size={14} />
                {company.hours}
              </p>
            </section>
          </div>
          <div className="sticky bottom-0 z-10 border-t border-line/80 bg-white/95 backdrop-blur pb-[env(safe-area-inset-bottom)]">
            <div className="grid grid-cols-2 gap-2 px-4 py-3">
              <a href={`tel:${company.phoneTel}`} className="btn-brand flex h-12 flex-col items-center justify-center gap-0.5 rounded-lg text-xs font-extrabold">
                <span className="inline-flex items-center gap-1.5"><Phone size={14} /> Call</span>
                <span className="text-[10px] font-semibold opacity-90">{company.phoneDisplay}</span>
              </a>
              <a href={`https://wa.me/${company.whatsapp}`} className="btn-wa flex h-12 flex-col items-center justify-center gap-0.5 rounded-lg text-xs font-extrabold" target="_blank" rel="noreferrer">
                <span>WhatsApp</span>
                <span className="text-[10px] font-semibold opacity-90">{company.phoneDisplay}</span>
              </a>
            </div>
            <div className="px-4 pb-3">
              <a href={`mailto:${company.email}`} className="inline-flex items-center gap-1.5 text-[11px] text-copy hover:text-navy">
                <Mail size={12} />
                {company.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function MenuTrigger({
  label,
  to,
  open,
  onOpen,
  onClose,
  children,
}: {
  label: string;
  to: string;
  name: MenuName;
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  children: ReactNode;
}) {
  return (
    <div className="relative" onMouseEnter={onOpen} onMouseLeave={onClose}>
      <div className="flex items-center">
        <NavLink to={to} className={({ isActive }) => navClass(isActive || open)}>{label}</NavLink>
        <button
          type="button"
          aria-expanded={open}
          aria-label={`${open ? "Hide" : "Show"} ${label}`}
          className="grid h-8 w-6 place-items-center text-navy"
          onClick={() => (open ? onClose() : onOpen())}
        >
          <ChevronDown size={14} className={`transition ${open ? "rotate-180" : ""}`} />
        </button>
      </div>
      <div className={`absolute top-full left-1/2 z-50 -translate-x-1/2 pt-3 ${open ? "visible" : "invisible pointer-events-none"}`}>
        <div className="menu-panel max-h-[calc(100vh-7.5rem)] overflow-y-auto rounded-2xl bg-white shadow-[0_24px_60px_rgba(8,45,79,0.16)] ring-1 ring-line">
          {children}
        </div>
      </div>
    </div>
  );
}

function navClass(active: boolean) {
  return `rounded-lg px-2.5 py-2 text-sm font-semibold ${active ? "text-brand" : "text-navy hover:text-brand"}`;
}
