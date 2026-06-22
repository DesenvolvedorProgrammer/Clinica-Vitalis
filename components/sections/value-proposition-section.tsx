import { CalendarCheck, HeartPulse, ShieldCheck, Stethoscope } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { AnimatedSection } from "@/components/shared/animated-section";
import { SectionHeading } from "@/components/shared/section-heading";
import { valuePropositions } from "@/lib/data";

const icons = { HeartPulse, Stethoscope, ShieldCheck, CalendarCheck };

export function ValuePropositionSection() {
  return (
    <AnimatedSection className="section-padding section-sage-mist">
      <div className="container">
        <SectionHeading
          badge="Cuidado integral"
          title="Cuidado médico pensado para cada etapa da sua jornada."
          description="Unimos organização, escuta e tecnologia para tornar a experiência de cuidado mais simples, clara e acolhedora."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {valuePropositions.map((item) => {
            const Icon = icons[item.icon as keyof typeof icons];
            return (
              <Card key={item.title} className="group h-full border-white/80 bg-white/90 shadow-card backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-glow">
                <CardContent className="p-7">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-sage-50 text-sage-700 transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-950">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{item.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
