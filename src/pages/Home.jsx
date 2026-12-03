import Hero from "../components/Hero";
import Section from "../components/Section";
import ServicesGrid from "../components/ServicesGrid";
import WhyChooseUs from "../components/WhyChooseUs";
import HowItWorks from "../components/HowItWorks";
import CTABanner from "../components/CTABanner";

export default function Home() {
  return (
    <>
      <Hero />

      <Section
        id="services"
        eyebrow="Our services"
        title="Care that fits every need"
        intro="From daily support to specialized care, everything is delivered at home."
      >
        <ServicesGrid />
      </Section>

      <Section
        tone="white"
        eyebrow="Why choose us"
        title="Trust, built into every visit"
      >
        <WhyChooseUs />
      </Section>

      <Section eyebrow="How it works" title="Getting started is simple">
        <HowItWorks />
      </Section>

      <CTABanner />
    </>
  );
}