import { Heart } from "lucide-react";
import SEO from "../components/SEO";
import PageHeader from "../components/PageHeader";
import Section from "../components/Section";
import Reveal from "../components/Reveal";
import CTABanner from "../components/CTABanner";
import { about } from "../data/aboutContent";

export default function About() {
  return (
    <>
      <SEO
        title="About Us"
        description="Learn about Nobleureka Care Matters Corp. and our commitment to compassionate home health care."
      />
      <PageHeader eyebrow="About us" title="Care that matters, at home" text={about.intro} />

      <Section eyebrow="Our story" title="Who we are">
        <div className="max-w-3xl space-y-4 text-lg text-slate">
          {about.story.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Section>

      <Section tone="white" eyebrow="Our values" title="What guides our care">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {about.values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.07}>
              <div className="h-full rounded-2xl border border-line bg-canvas p-6">
                <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-primary text-white">
                  <Heart size={22} aria-hidden="true" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-navy">{v.title}</h3>
                <p className="mt-2 text-slate">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTABanner />
    </>
  );
}