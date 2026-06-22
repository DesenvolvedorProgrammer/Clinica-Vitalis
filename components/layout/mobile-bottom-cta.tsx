import { CalendarCheck, MapPin, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/constants";

export function MobileBottomCTA() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-slate-200 bg-white/95 px-2 py-2 shadow-[0_-12px_30px_rgba(15,23,42,0.08)] backdrop-blur-md md:hidden" aria-label="Ações rápidas mobile">
      <a href="#agendamento" className="flex flex-col items-center gap-1 rounded-2xl px-2 py-2 text-xs font-semibold text-slate-700 hover:bg-sage-50 hover:text-sage-700">
        <CalendarCheck className="h-5 w-5" aria-hidden="true" />
        Agendar
      </a>
      <a href={siteConfig.whatsappHref} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-1 rounded-2xl px-2 py-2 text-xs font-semibold text-slate-700 hover:bg-sage-50 hover:text-sage-700">
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        WhatsApp
      </a>
      <a href={siteConfig.googleMapsHref} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-1 rounded-2xl px-2 py-2 text-xs font-semibold text-slate-700 hover:bg-sage-50 hover:text-sage-700">
        <MapPin className="h-5 w-5" aria-hidden="true" />
        Como chegar
      </a>
    </nav>
  );
}
