import { Link, useParams } from "react-router-dom";
import { Check, ArrowRight } from "lucide-react";
import SEO from "../components/SEO";
import PageHeader from "../components/PageHeader";
import Section from "../components/Section";
import Button from "../components/Button";
import CTABanner from "../components/CTABanner";
import { services } from "../data/services";
import { site } from "../data/siteConfig";
import NotFound from "./NotFound";

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);

  if (!service) return <NotFound />;

  const others = services.filter((s) => s.slug !== slug).slice(0, 4);

  return (
    <>
      <SEO title={service.title} description={service.short} />
      <PageHeader eyebrow="Service" title={service.title} text={service.short} />

      <Section>
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="font-heading text-2xl font-bold text-navy">Overview</h2>
            <p className="mt-3 text-lg text-slate">{service.overview || service.short}</p>

            <h2 className="mt-10 font-heading text-2xl font-bold text-navy">What’s included</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {service.details.map((d) => (
                <li
                  key={d}
                  className="flex items-start gap-3 rounded-xl border border-line bg-white p-4"
                >
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-navy">
                    <Check size={14} strokeWidth={3} aria-hidden="true" />
                  </span>
                  {d}
                </li>
              ))}
            </ul>
          </div>

          {/* Side card */}
          <aside className="h-fit rounded-2xl border border-line bg-white p-6 lg:sticky lg:top-28">
            <h3 className="font-heading text-lg font-semibold text-navy">Ready to get started?</h3>
            <p className="mt-2 text-slate">
              Tell us what you need and we’ll arrange a free assessment.
            </p>
            <div className="mt-5 grid gap-3">
              <Button to="/request-care">Request care</Button>
              <Button href={site.phoneHref} variant="outline">Call {site.phone}</Button>
            </div>
          </aside>
        </div>
      </Section>

      <Section tone="white" eyebrow="Explore more" title="Other services">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((s) => (
            <Link
              key={s.slug}
              to={`/services/${s.slug}`}
              className="group flex items-center justify-between rounded-xl border border-line bg-canvas p-5 font-semibold text-navy transition hover:border-primary hover:shadow-md"
            >
              {s.title}
              <ArrowRight
                size={18}
                className="shrink-0 text-primary transition group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </Section>

      <CTABanner />
    </>
  );
}