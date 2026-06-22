"use client";

import { FormEvent, useState } from "react";
import { CalendarCheck, MessageCircle, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { AnimatedSection } from "@/components/shared/animated-section";
import { SectionHeading } from "@/components/shared/section-heading";
import { siteConfig } from "@/lib/constants";
import { specialties } from "@/lib/data";

export function AppointmentSection() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <AnimatedSection id="agendamento" className="section-padding section-clinical-grid">
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              align="left"
              badge="Agendamento"
              title="Agende sua consulta com praticidade."
              description="Preencha seus dados e nossa equipe retornará para confirmar especialidade, disponibilidade e orientações importantes."
            />
            <div className="mt-8 space-y-4 rounded-3xl border border-white/80 bg-white/90 p-6 shadow-card backdrop-blur-sm">
              <div className="flex gap-3">
                <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-sage-700" aria-hidden="true" />
                <p className="text-sm leading-7 text-slate-600">Seus dados serão usados apenas para contato e organização do atendimento.</p>
              </div>
              <div className="flex gap-3">
                <MessageCircle className="mt-1 h-5 w-5 shrink-0 text-sage-700" aria-hidden="true" />
                <p className="text-sm leading-7 text-slate-600">Prefere falar agora? Use o WhatsApp para conversar com a recepção.</p>
              </div>
              <Button asChild variant="secondary" className="w-full">
                <a href={siteConfig.whatsappHref} target="_blank" rel="noreferrer">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Enviar mensagem no WhatsApp
                </a>
              </Button>
            </div>
          </div>

          <Card className="border-white/80 bg-white/90 shadow-glow backdrop-blur-sm">
            <CardContent className="p-6 md:p-8">
              <form onSubmit={handleSubmit} className="grid gap-5" aria-label="Formulário de solicitação de agendamento">
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-semibold text-slate-700">Nome completo</label>
                    <Input id="name" name="name" placeholder="Seu nome" required autoComplete="name" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-slate-700">Telefone ou WhatsApp</label>
                    <Input id="phone" name="phone" placeholder="(00) 00000-0000" required autoComplete="tel" />
                  </div>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label htmlFor="specialty" className="mb-2 block text-sm font-semibold text-slate-700">Especialidade desejada</label>
                    <Select name="specialty" required>
                      <SelectTrigger id="specialty" aria-label="Selecionar especialidade">
                        <SelectValue placeholder="Selecione uma especialidade" />
                      </SelectTrigger>
                      <SelectContent>
                        {specialties.slice(0, 10).map((specialty) => (
                          <SelectItem key={specialty.title} value={specialty.title}>{specialty.title}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label htmlFor="period" className="mb-2 block text-sm font-semibold text-slate-700">Melhor período</label>
                    <Select name="period" required>
                      <SelectTrigger id="period" aria-label="Selecionar melhor período">
                        <SelectValue placeholder="Escolha um período" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="manha">Manhã</SelectItem>
                        <SelectItem value="tarde">Tarde</SelectItem>
                        <SelectItem value="sabado">Sábado</SelectItem>
                        <SelectItem value="flexivel">Horário flexível</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-semibold text-slate-700">Mensagem opcional</label>
                  <Textarea id="message" name="message" placeholder="Conte brevemente o motivo do contato ou uma preferência de agenda." />
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-sage-100 bg-sage-50/70 p-4">
                  <Checkbox id="privacy" required />
                  <label htmlFor="privacy" className="text-sm leading-6 text-slate-600">
                    Confirmo que desejo ser contatado pela equipe da Clínica Vitalis para organização do atendimento.
                  </label>
                </div>

                <Button type="submit" size="lg" className="w-full">
                  <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                  Solicitar agendamento
                </Button>

                {sent ? (
                  <div role="status" className="rounded-2xl border border-sage-200 bg-sage-50 p-4 text-sm font-medium text-sage-900">
                    Solicitação registrada nesta demonstração. Em produção, conecte este formulário ao WhatsApp, CRM ou serviço de e-mail da clínica.
                  </div>
                ) : null}
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </AnimatedSection>
  );
}
