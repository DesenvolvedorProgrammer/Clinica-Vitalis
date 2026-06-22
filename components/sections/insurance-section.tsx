import { CheckCircle2, CreditCard, FileCheck2, MonitorSmartphone, WalletCards } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AnimatedSection } from "@/components/shared/animated-section";
import { SectionHeading } from "@/components/shared/section-heading";
import { insuranceOptions } from "@/lib/data";

const icons = [WalletCards, FileCheck2, CheckCircle2, MonitorSmartphone, CreditCard];

export function InsuranceSection() {
  return (
    <AnimatedSection id="convenios" className="section-padding section-sage-mist">
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionHeading
            align="left"
            badge="Convênios e atendimento"
            title="Formas de atendimento flexíveis para diferentes necessidades."
            description="Nossa recepção orienta sobre disponibilidade de convênios, atendimento particular, modalidades e formas de pagamento conforme especialidade."
          />
          <Card className="border-white/80 bg-white/90 shadow-glow backdrop-blur-sm">
            <CardContent className="p-6 md:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                {insuranceOptions.map((option, index) => {
                  const Icon = icons[index] ?? CheckCircle2;
                  return (
                    <div key={option} className="flex items-start gap-3 rounded-2xl border border-sage-100 bg-sage-50/70 p-4 shadow-sm">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage-50 text-sage-700">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="text-sm font-semibold leading-6 text-slate-700">{option}</span>
                    </div>
                  );
                })}
              </div>
              <p className="mt-6 text-sm leading-7 text-slate-500">
                A disponibilidade de convênios e modalidades de atendimento pode variar conforme especialidade e profissional.
              </p>
              <Button asChild className="mt-6">
                <a href="#agendamento">Consultar disponibilidade</a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </AnimatedSection>
  );
}
