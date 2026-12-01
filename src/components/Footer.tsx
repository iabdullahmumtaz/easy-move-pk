import { Form } from "antd";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "rizzui/button";
import { Input } from "rizzui/input";
import { areas, company } from "../data/site";
import { CACHE_DAY, memoryCache } from "../lib/memory-cache";

export function Footer() {
  const [savedEmail, setSavedEmail] = useState(() => memoryCache.peek<string>("newsletter-email") ?? "");

  return (
    <footer className="mt-8 pb-24 xl:pb-0">
      <div className="bg-sand">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-12 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-extrabold tracking-[0.18em] text-brand uppercase">Ready to move?</p>
            <h2 className="mt-2 max-w-xl text-3xl font-extrabold text-navy md:text-4xl">
              Tell us the pickup, the drop-off, and the date.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="inline-flex h-12 items-center rounded-xl bg-brand px-5 font-bold text-white">
              Get a free quote
            </Link>
            <a href={`tel:${company.phoneTel}`} className="inline-flex h-12 items-center rounded-xl bg-navy px-5 font-bold text-white">
              Call {company.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
      <div className="bg-navy text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_0.9fr_1fr]">
          <div>
            <Link to="/" className="inline-flex rounded-2xl bg-white p-3">
              <img src="/footer-logo-tight.jpg" alt="Easy Move PK — Moving made simple" className="h-auto w-56" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">{company.about}</p>
          </div>
          <div>
            <h3 className="text-sm font-extrabold tracking-wide uppercase">Company</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link className="footer-link" to="/about">About</Link></li>
              <li><Link className="footer-link" to="/services">Services</Link></li>
              <li><Link className="footer-link" to="/ac-services">AC services</Link></li>
              <li><Link className="footer-link" to="/projects">Projects</Link></li>
              <li><Link className="footer-link" to="/pricing">How quotes work</Link></li>
              <li><Link className="footer-link" to="/guides">Guides</Link></li>
              <li><Link className="footer-link" to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-extrabold tracking-wide uppercase">Lahore areas</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {areas.map((area) => (
                <li key={area.slug}>
                  <Link className="footer-link" to={`/areas/${area.slug}`}>{area.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-extrabold tracking-wide uppercase">Newsletter</h3>
            <p className="mt-4 text-sm text-white/75">Signup notes stay on this device and open an email to our office.</p>
            {savedEmail ? <p className="mt-2 text-sm text-[#ffb088]">Saved for {savedEmail}</p> : null}
            <Form
              className="footer-newsletter mt-4"
              onFinish={(values: { email: string }) => {
                memoryCache.set("newsletter-email", values.email, CACHE_DAY * 30);
                setSavedEmail(values.email);
                window.location.href = `mailto:${company.email}?subject=${encodeURIComponent("Newsletter")}&body=${encodeURIComponent(`Please add ${values.email} to Easy Move PK updates.`)}`;
              }}
            >
              <Form.Item name="email" rules={[{ required: true, type: "email", message: "Enter a valid email" }]}>
                <Input type="email" placeholder="Email address" size="lg" variant="outline" />
              </Form.Item>
              <Button type="submit" className="btn-brand mt-3 h-11 px-5">
                Subscribe
              </Button>
            </Form>
            <p className="mt-6 text-sm">
              Any help?{" "}
              <a href={`tel:${company.phoneTel}`} className="footer-link font-extrabold">
                {company.phoneIntl}
              </a>
            </p>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4 text-xs text-white/70">
            <p>© {new Date().getFullYear()} Easy Move PK. All rights reserved.</p>
            <a
              href={company.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              title="Instagram"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-brand"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
