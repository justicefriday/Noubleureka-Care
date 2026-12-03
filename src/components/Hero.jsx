import { useState } from "react";
import { Phone, Check, MessageCircle } from "lucide-react";
import Button from "./Button";
import { site } from "../data/siteConfig";
import { hero } from "../data/homeContent";

export default function Hero() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section className="relative overflow-hidden bg-linear-to-br from-navy to-primary text-white">
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/5" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:py-24 lg:grid-cols-2">
        <div>
          <span className="mb-5 inline-block rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold">
            {hero.badge}
          </span>
          <h1 className="font-heading text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
            {hero.title}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/85">{hero.text}</p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button to="/request-care" variant="light">Request care</Button>
            <Button
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
            >
              <MessageCircle size={18} aria-hidden="true" />
              WhatsApp us
            </Button>
          </div>
        </div>

        {/* Photo, with a fallback card if the image is missing */}
        {!imgFailed ? (
          <div className="relative">
            <img
              src="/images/hero.jpg"
              alt="A caregiver warmly supporting a smiling senior at home"
              width="800"
              height="640"
              fetchPriority="high"
              onError={() => setImgFailed(true)}
              className="aspect-5/4 w-full rounded-3xl object-cover shadow-2xl"
            />
            <div className="absolute -bottom-5 left-4 right-4 rounded-2xl bg-white p-4 text-ink shadow-xl sm:left-6 sm:right-auto sm:max-w-xs">
              <ul className="space-y-2">
                {hero.points.slice(0, 3).map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm font-medium">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent text-navy">
                      <Check size={12} strokeWidth={3} aria-hidden="true" />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className="rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-sm">
            <h2 className="font-heading text-xl font-semibold">Why families choose us</h2>
            <ul className="mt-5 space-y-4">
              {hero.points.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-navy">
                    <Check size={14} strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span className="text-white/90">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}