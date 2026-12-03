import Reveal from "./Reveal";
import { howItWorks } from "../data/homeContent";

export default function HowItWorks() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {howItWorks.map((s, i) => (
        <Reveal key={s.title} delay={i * 0.1}>
          <div className="h-full rounded-2xl border border-line bg-white p-6">
            <div className="mb-4 grid h-12 w-12 place-items-center rounded-full bg-accent font-heading text-lg font-bold text-navy">
              {i + 1}
            </div>
            <h3 className="font-heading text-lg font-semibold text-navy">{s.title}</h3>
            <p className="mt-2 text-slate">{s.text}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}