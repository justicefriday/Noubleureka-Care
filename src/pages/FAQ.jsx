import SEO from "../components/SEO";
import PageHeader from "../components/PageHeader";
import Section from "../components/Section";
import Accordion from "../components/Accordion";
import CTABanner from "../components/CTABanner";
import { faqs } from "../data/faqs";

export default function FAQ() {
  return (
    <>
      <SEO
        title="FAQ"
        description="Answers to common questions about home care services, getting started and scheduling."
      />
      <PageHeader
        eyebrow="FAQ"
        title="Frequently asked questions"
        text="Can’t find your answer? Call us and we’ll be glad to help."
      />
      <Section>
        <div className="max-w-3xl">
          <Accordion items={faqs} />
        </div>
      </Section>
      <CTABanner />
    </>
  );
}