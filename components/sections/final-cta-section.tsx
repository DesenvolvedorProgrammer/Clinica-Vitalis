import Image from "next/image";
import { CalendarCheck, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/components/shared/animated-section";
import { siteConfig } from "@/lib/constants";

export function FinalCTASection() {
  return (
    <AnimatedSection className="section-warm-linen py-16">
      <div className="container">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-slate-950 p-8 text-white shadow-glow md:p-12 lg:p-16">
          <div className="absolute inset-y-0 right-0 hidden w-1/2 lg:block">
            <Image
              src="https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&w=1100&q=80"
              alt="Equipe de saúde em conversa acolhedora"
              fill
              className="object-cover opacity-35"
              sizes="50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/70 to-transparent" />
          </div>
          <div className="relative max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold-300">Primeiro contato</p>
            <h2 className="mt-5 font-serif text-4xl font-semibold text-white text-balance md:text-6xl">Cuidar da saúde começa com uma primeira conversa.</h2>
            <p className="mt-6 text-lg leading-8 text-slate-200">
              Nossa equipe está pronta para orientar você e ajudar no agendamento da consulta mais adequada para sua necessidade.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" variant="accent">
                <a href="#agendamento">
                  <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                  Agendar consulta
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/30 bg-white/10 text-white hover:bg-white hover:text-slate-950">
                <a href={siteConfig.whatsappHref} target="_blank" rel="noreferrer">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  Falar no WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
