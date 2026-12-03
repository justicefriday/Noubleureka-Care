import { Phone } from "lucide-react";
import { site } from "../data/siteConfig";

export default function FloatingCallButton() {
  return (
    <a
      href={site.phoneHref}
      className="fixed bottom-4 right-4 z-30 flex items-center gap-2 rounded-full bg-accent px-5 py-3.5 font-bold text-navy shadow-xl transition hover:scale-105 lg:hidden"
      aria-label={`Call ${site.phone}`}
    >
      <Phone size={20} aria-hidden="true" />
      Call now
    </a>
  );
}