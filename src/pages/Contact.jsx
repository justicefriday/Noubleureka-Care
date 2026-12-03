import { Phone, Mail, Clock, MapPin, MessageCircle } from "lucide-react";
import SEO from "../components/SEO";
import PageHeader from "../components/PageHeader";
import Section from "../components/Section";
import ContactForm from "../components/ContactForm";
import { site } from "../data/siteConfig";

export default function Contact() {
  const items = [
    { icon: Phone, label: "Call us", value: site.phone, href: site.phoneHref },
  { icon: MessageCircle, label: "WhatsApp", value: "Chat with us on WhatsApp", href: site.whatsappHref },
  { icon: Mail, label: "Email us", value: site.email, href: `mailto:${site.email}` },
  { icon: Clock, label: "Hours", value: site.hours },
  { icon: MapPin, label: "Areas we serve", value: site.areasServed },
  ];

  return (
    <>
      <SEO
        title="Contact"
        description="Contact Nobleureka Care Matters Corp. by phone, email or message form."
      />
      <PageHeader
        eyebrow="Contact"
        title="We’re here to help"
        text="Call, email or send us a message. We’ll respond as soon as we can."
      />

      <Section>
        <div className="grid items-start gap-8 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-2">
            {items.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex items-start gap-4 rounded-2xl border border-line bg-white p-5">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-mist text-primary">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold uppercase tracking-wide text-slate">{label}</p>
                  {href ? (
                    <a href={href} className="break-all font-semibold text-primary hover:underline">
                      {value}
                    </a>
                  ) : (
                    <p className="font-medium text-navy">{value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </Section>
    </>
  );
}