import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import { services } from "../data/services";

export default function ServicesGrid({ limit }) {
  const [openSlug, setOpenSlug] = useState(null);
  const list = limit ? services.slice(0, limit) : services;

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {list.map((s, i) => {
        const open = openSlug === s.slug;
        return (
          <Reveal key={s.slug} delay={i * 0.05}>
            <article className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition hover:-translate-y-1 hover:border-primary hover:shadow-xl">
              <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-mist font-heading font-bold text-primary">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="font-heading text-lg font-semibold text-navy">{s.title}</h3>
              <p className="mt-2 text-slate">{s.short}</p>

              <AnimatePresence initial={false}>
                {open && (
                  <motion.ul
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="mt-4 list-disc space-y-1 overflow-hidden pl-5 text-sm text-slate"
                  >
                    {s.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>

              <div className="mt-auto flex items-center justify-between pt-5">
                <button
                  type="button"
                  onClick={() => setOpenSlug(open ? null : s.slug)}
                  aria-expanded={open}
                  className="flex min-h-11 items-center gap-1 text-sm font-semibold text-primary"
                >
                  What’s included
                  <ChevronDown
                    size={16}
                    className={`transition-transform ${open ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>
                <Link
                  to={`/services/${s.slug}`}
                  aria-label={`Learn more about ${s.title}`}
                  className="grid h-11 w-11 place-items-center rounded-full text-primary transition hover:bg-mist"
                >
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}