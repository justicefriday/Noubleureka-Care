import { MessageCircle } from "lucide-react";
import { site } from "../data/siteConfig";

export default function FloatingContact() {
  return (
    <div className="fixed bottom-4 right-4 z-30">
      <a
        href={site.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="flex items-center gap-2 rounded-full bg-[#1EBE5A] px-5 py-3.5 font-bold text-white shadow-xl transition hover:scale-105"
      >
        <MessageCircle size={20} aria-hidden="true" />
        
      </a>
    </div>
  );
}