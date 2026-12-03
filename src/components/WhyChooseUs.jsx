import * as Icons from "lucide-react";
import Reveal from "./Reveal";
import { whyUs } from "../data/homeContent";

export default function WhyChooseUs() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {whyUs.map((w, i) => {
        const Icon = Icons[w.icon] || Icons.Heart;
        return (
          <Reveal key={w.title} delay={i * 0.07}>
            <div className="h-full rounded-2xl border border-line bg-canvas p-6">
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-primary text-white">
                <Icon size={22} aria-hidden="true" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-navy">{w.title}</h3>
              <p className="mt-2 text-slate">{w.text}</p>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}