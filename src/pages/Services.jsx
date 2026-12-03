import SEO from "../components/SEO";
import PageHeader from "../components/PageHeader";
import Section from "../components/Section";
import ServicesGrid from "../components/ServicesGrid";
import CTABanner from "../components/CTABanner";

export default function Services() {
  return (
    <>
      <SEO
        title="Our Services"
        description="Personal support workers, companionship, meal preparation, hygiene, dementia and nursing support delivered at home."
      />
      <PageHeader
        eyebrow="Our services"
        title="Care that fits every need"
        text="Choose one service or combine several. We build a plan around you."
      />
      <Section>
        <ServicesGrid />
      </Section>
      <CTABanner />
    </>
  );
}