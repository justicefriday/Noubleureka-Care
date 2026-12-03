import Button from "./Button";
import Reveal from "./Reveal";
import { site } from "../data/siteConfig";

export default function CTABanner() {
  return (
    <section className="bg-canvas py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="rounded-3xl bg-linear-to-br from-navy to-primary px-6 py-14 text-center text-white md:px-12">
            <h2 className="font-heading text-3xl font-bold md:text-4xl">
              Let’s talk about your family’s care needs
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/85">
              Speak with our team today. No pressure, just helpful answers.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button to="/request-care" variant="ghost">Request care online</Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}