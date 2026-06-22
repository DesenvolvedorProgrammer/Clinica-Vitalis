import { CheckCircle2 } from "lucide-react";
import { AnimatedSection } from "@/components/shared/animated-section";
import { SectionHeading } from "@/components/shared/section-heading";
import { patientJourney } from "@/lib/data";

export function PatientJourneySection() {
  return (
    <AnimatedSection className="section-padding section-clinical-grid">
      <div className="container">
        <SectionHeading
          badge="Jornada do paciente"
          title="Uma experiência simples, organizada e sem complicações."
          description="Do primeiro contato às orientações finais, cada etapa foi pensada para reduzir dúvidas e tornar o atendimento mais tranquilo."
        />
        <div className="relative mt-16 grid gap-6 lg:grid-cols-5">
          <div className="absolute left-0 right-0 top-10 hidden h-px bg-sage-300/70 lg:block" aria-hidden="true" />
          {patientJourney.map((step, index) => (
            <div key={step.title} className="relative rounded-3xl border border-white/90 bg-white/90 p-6 shadow-card backdrop-blur-sm">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-sage-900 text-white ring-8 ring-white/80">
                <span className="text-sm font-bold">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="text-lg font-semibold text-slate-950">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{step.description}</p>
              <CheckCircle2 className="mt-5 h-5 w-5 text-sage-700" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
