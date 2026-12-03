import { Phone, Mail, Clock } from "lucide-react";
import SEO from "../components/SEO";
import PageHeader from "../components/PageHeader";
import Section from "../components/Section";
import CareRequestForm from "../components/CareRequestForm";
import { site } from "../data/siteConfig";

export default function RequestCare() {
  return (
    <>
      <SEO
        title="Request Care"
        description="Request home care in four quick steps. We'll contact you to arrange a free assessment."
      />
      <PageHeader
        eyebrow="Request care"
        title="Tell us what you need"
        text="Four quick steps. We’ll call you to arrange a free assessment."
      />

      <Section>
        <div className="grid items-start gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <CareRequestForm />
          </div>

          <aside className="rounded-2xl border border-line bg-white p-6">
            <h2 className="font-heading text-lg font-semibold text-navy">Prefer to talk?</h2>
            <p className="mt-2 text-slate">Our team is happy to answer your questions.</p>
            <ul className="mt-5 space-y-4">
              <li>
                <a href={site.phoneHref} className="flex items-center gap-3 font-semibold text-primary">
                  <Phone size={18} aria-hidden="true" />
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-3 break-all font-semibold text-primary"
                >
                  <Mail size={18} className="shrink-0" aria-hidden="true" />
                  {site.email}
                </a>
              </li>
              <li className="flex items-center gap-3 text-slate">
                <Clock size={18} aria-hidden="true" />
                Free assessment, no obligation
              </li>
            </ul>
          </aside>
        </div>
      </Section>
    </>
  );
}