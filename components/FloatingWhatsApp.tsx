import { MessageCircle } from "lucide-react";

const whatsappUrl = `https://wa.me/923201469571?text=${encodeURIComponent("I need a project plan")}`;

export default function FloatingWhatsApp() {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with HelixCore on WhatsApp"
      title="Chat on WhatsApp"
      className="group fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-[0_14px_35px_-12px_rgba(37,211,102,0.8)] transition hover:-translate-y-0.5 hover:bg-[#20bd5a] focus:outline-none focus:ring-4 focus:ring-[#25D366]/30 sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-5 w-5" strokeWidth={2.2} aria-hidden />
      <span className="hidden sm:inline">Get a project plan</span>
    </a>
  );
}
