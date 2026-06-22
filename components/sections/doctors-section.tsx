import { AlertCircle } from "lucide-react";
import { AnimatedSection } from "@/components/shared/animated-section";
import { SectionHeading } from "@/components/shared/section-heading";
import { DoctorCard } from "@/components/shared/doctor-card";
import { doctors } from "@/lib/data";

export function DoctorsSection() {
  return (
    <AnimatedSection id="medicos" className="section-padding section-split-premium">
      <div className="container">
        <SectionHeading
          badge="Corpo clínico"
          title="Especialistas que unem conhecimento, escuta e cuidado."
          description="Profissionais fictícios para demonstração. Substitua fotos, registros e descrições pelos dados reais da clínica antes da publicação."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {doctors.map((doctor) => (
            <DoctorCard key={doctor.name} {...doctor} />
          ))}
        </div>
        <div className="mt-8 flex items-start gap-3 rounded-3xl border border-gold-100 bg-white/90 p-5 text-sm leading-7 text-slate-700 shadow-sm backdrop-blur-sm">
          <AlertCircle className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
          <p>As informações profissionais devem ser substituídas pelos dados reais da clínica antes da publicação.</p>
        </div>
      </div>
    </AnimatedSection>
  );
}
