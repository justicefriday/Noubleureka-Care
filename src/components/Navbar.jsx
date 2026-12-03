import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import Logo from "./Logo";
import useScrollPosition from "../hooks/useScrollPosition";
import { site } from "../data/siteConfig";
import { navLinks, primaryCta } from "../data/navLinks";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrollPosition();
  const { pathname } = useLocation();

  // Close the menu when the page changes
  useEffect(() => setOpen(false), [pathname]);

  // Lock page scroll and allow Escape to close while the menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const linkClass = ({ isActive }) =>
    `relative py-2 font-medium transition-colors hover:text-primary
     after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:bg-accent after:transition-all
     ${isActive ? "text-primary after:w-full" : "text-slate after:w-0 hover:after:w-full"}`;

  return (
    <header
      className={`sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur-md transition-shadow ${
        scrolled ? "shadow-md" : ""
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between px-5 transition-all duration-200 ${
          scrolled ? "h-16" : "h-20"
        }`}
      >
        <Logo />

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {navLinks.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === "/"} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={site.phoneHref}
            className="flex items-center gap-2 font-semibold text-navy hover:text-primary"
          >
            <Phone size={18} className="text-accent" aria-hidden="true" />
            {site.phone}
          </a>
          <Link
            to={primaryCta.to}
            className="inline-flex min-h-11 items-center rounded-xl bg-primary px-5 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-navy hover:shadow-lg"
          >
            {primaryCta.label}
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="grid h-11 w-11 place-items-center rounded-xl border border-line text-navy lg:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-full max-h-[calc(100vh-5rem)] overflow-y-auto border-b border-line bg-white px-5 pb-6 pt-2 shadow-xl lg:hidden"
          >
            {navLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  `block border-b border-line py-4 text-lg font-medium ${
                    isActive ? "text-primary" : "text-ink"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <div className="mt-5 grid gap-3">
              <Link
                to={primaryCta.to}
                className="flex min-h-12 items-center justify-center rounded-xl bg-primary font-semibold text-white"
              >
                {primaryCta.label}
              </Link>
              <a
                href={site.phoneHref}
                className="flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-primary font-semibold text-primary"
              >
                <Phone size={18} aria-hidden="true" />
                Call {site.phone}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}