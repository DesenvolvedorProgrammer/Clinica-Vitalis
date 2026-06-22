import Image from "next/image";
import { Accessibility, AirVent, ClipboardCheck, MonitorCheck, ShieldCheck, Sofa } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { AnimatedSection } from "@/components/shared/animated-section";
import { SectionHeading } from "@/components/shared/section-heading";

const features = [
  { icon: Sofa, title: "Recepção acolhedora", description: "Ambiente claro, confortável e organizado para receber pacientes e acompanhantes." },
  { icon: MonitorCheck, title: "Equipamentos atualizados", description: "Tecnologia usada como apoio à avaliação profissional e à organização do atendimento." },
  { icon: AirVent, title: "Salas climatizadas", description: "Consultórios preparados para uma experiência mais confortável durante a consulta." },
  { icon: Accessibility, title: "Acessibilidade", description: "Estrutura pensada para facilitar acesso, circulação e atendimento com segurança." },
  { icon: ShieldCheck, title: "Processos seguros", description: "Fluxos claros para cadastro, confirmação, orientação e acompanhamento." },
  { icon: ClipboardCheck, title: "Atendimento organizado", description: "Equipe preparada para orientar horários, documentos e informações importantes." }
];

export function TechnologySection() {
  return (
    <AnimatedSection id="estrutura" className="section-padding overflow-hidden section-soft-bands">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <SectionHeading
              align="left"
              badge="Estrutura e tecnologia"
              title="Estrutura moderna para um atendimento mais confortável e seguro."
              description="Ambientes iluminados, consultórios bem planejados e processos organizados para que sua experiência seja mais clara desde a chegada."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {features.slice(0, 4).map(({ icon: Icon, title, description }) => (
                <div key={title} className="rounded-3xl border border-sage-100 bg-white/90 p-5 shadow-sm backdrop-blur-sm">
                  <Icon className="h-6 w-6 text-sage-700" aria-hidden="true" />
                  <h3 className="mt-4 font-semibold text-slate-950">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2.5rem] shadow-glow">
              <Image
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80"
                alt="Consultório moderno, claro e organizado"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
            <Card className="-mt-16 ml-auto max-w-md bg-white/95 backdrop-blur-md">
              <CardContent className="grid gap-4 p-6 sm:grid-cols-2">
                {features.slice(4).map(({ icon: Icon, title, description }) => (
                  <div key={title}>
                    <Icon className="h-5 w-5 text-gold-500" aria-hidden="true" />
                    <h3 className="mt-3 font-semibold text-slate-950">{title}</h3>
                    <p className="mt-2 text-xs leading-6 text-slate-600">{description}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
