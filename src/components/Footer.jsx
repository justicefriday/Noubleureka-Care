import { Link } from "react-router-dom";
import { Phone, Mail } from "lucide-react";
import Logo from "./Logo";
import { site } from "../data/siteConfig";
import { navLinks } from "../data/navLinks";
import { services } from "../data/services";

export default function Footer() {
  return (
    <footer className="bg-navy text-white/75">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            {site.tagline}. Dependable, compassionate care delivered in the comfort of home.
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-heading font-semibold text-white">Quick links</h3>
          <ul className="space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-heading font-semibold text-white">Services</h3>
          <ul className="space-y-2 text-sm">
            {services.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`} className="transition hover:text-white">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-heading font-semibold text-white">Contact us</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a href={site.phoneHref} className="flex items-center gap-2 transition hover:text-white">
                <Phone size={16} className="text-accent" aria-hidden="true" />
                {site.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-2 break-all transition hover:text-white"
              >
                <Mail size={16} className="shrink-0 text-accent" aria-hidden="true" />
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-sm sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name} All rights reserved.</p>
          <p>Care you can trust, at home.</p>
        </div>
      </div>
    </footer>
  );
}