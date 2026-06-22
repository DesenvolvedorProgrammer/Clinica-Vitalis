import { CalendarClock, Clock, Phone } from "lucide-react";
import { siteConfig } from "@/lib/constants";

export function TopBar() {
  return (
    <div className="hidden border-b border-slate-100 bg-slate-950 text-white md:block">
      <div className="container flex h-10 items-center justify-between text-xs">
        <div className="flex items-center gap-5 text-slate-200">
          <span className="inline-flex items-center gap-2">
            <CalendarClock className="h-3.5 w-3.5 text-gold-300" aria-hidden="true" />
            Atendimento particular e convênios selecionados
          </span>
          <span className="inline-flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 text-gold-300" aria-hidden="true" />
            Segunda a sexta: 08h às 19h
          </span>
        </div>
        <a href={siteConfig.whatsappHref} className="inline-flex items-center gap-2 font-medium text-white hover:text-gold-300">
          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
          {siteConfig.whatsapp} · Atendimento com hora marcada
        </a>
      </div>
    </div>
  );
}
