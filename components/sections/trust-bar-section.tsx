import { Accessibility, CalendarCheck, HeartHandshake, ShieldCheck, Stethoscope, TabletSmartphone } from "lucide-react";
import { AnimatedSection } from "@/components/shared/animated-section";

const items = [
  { icon: Stethoscope, title: "+15 especialidades" },
  { icon: HeartHandshake, title: "Atendimento humanizado" },
  { icon: TabletSmartphone, title: "Tecnologia diagnóstica" },
  { icon: ShieldCheck, title: "Convênios selecionados" },
  { icon: Accessibility, title: "Ambiente acessível" },
  { icon: CalendarCheck, title: "Agendamento simplificado" }
];

export function TrustBarSection() {
  return (
    <AnimatedSection className="border-y border-sage-200/70 section-warm-linen py-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
      <div className="container grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
        {items.map(({ icon: Icon, title }) => (
          <div key={title} className="flex items-center gap-3 rounded-2xl border border-white/80 bg-white/90 px-4 py-4 shadow-sm backdrop-blur-sm">
            <Icon className="h-5 w-5 text-sage-700" aria-hidden="true" />
            <span className="text-sm font-semibold text-slate-700">{title}</span>
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
}
