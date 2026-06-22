import Image from "next/image";
import { CalendarCheck, CheckCircle2, MapPin, MessageCircle, ShieldCheck, Star, Stethoscope } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { siteConfig } from "@/lib/constants";
import { TrustItem } from "@/components/shared/trust-item";

const trustLabels = [
  { icon: CalendarCheck, label: "Atendimento com hora marcada" },
  { icon: Stethoscope, label: "Especialistas qualificados" },
  { icon: MapPin, label: "Localização de fácil acesso" },
  { icon: MessageCircle, label: "Recepção pelo WhatsApp" }
];

export function HeroSection() {
  return (
    <section id="inicio" className="relative overflow-hidden section-cream-to-sage">
      <div className="absolute inset-x-0 top-0 -z-10 h-96 bg-gradient-to-b from-sage-50/80 to-transparent" />
      <div className="container grid gap-12 pb-20 pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pb-28 lg:pt-20">
        <div>
          <Badge variant="accent" className="mb-6">Clínica integrada • Atendimento humanizado</Badge>
          <h1 className="max-w-3xl font-serif text-[2.35rem] font-semibold leading-[1.08] tracking-tight text-slate-950 text-balance md:text-[3.6rem] lg:text-[4.35rem]">
  Sua saúde{" "}
  <span className="inline-block rounded-2xl bg-sky-100/90 px-3 py-1 text-slate-950 shadow-[inset_0_-1px_0_rgba(14,165,233,0.18)]">
    em foco
  </span>
  , com atendimento{" "}
  <span className="text-[#476A6F]">
    claro, humano e especializado.
  </span>
</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Na Clínica Vitalis, você encontra especialistas preparados, estrutura moderna e uma jornada de cuidado pensada para oferecer segurança desde o primeiro contato.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <a href="#agendamento">
                <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                Agendar consulta
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#especialidades">Conhecer especialidades</a>
            </Button>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {trustLabels.map((item) => (
              <TrustItem key={item.label} icon={item.icon} label={item.label} />
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-slate-100 shadow-glow lg:aspect-[5/6]">
            <Image
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1100&q=80"
              alt="Profissional de saúde conversando com paciente em consultório moderno"
              fill
              priority
              className="object-cover"
              sizes="(min-width: 1024px) 48vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/25 via-transparent to-transparent" />
          </div>

          <Card className="absolute -left-2 bottom-8 max-w-[260px] bg-white/90 shadow-glow backdrop-blur-md md:-left-8">
            <CardContent className="p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sage-50 text-sage-700">
                  <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-950">Agenda organizada</p>
                  <p className="text-xs text-slate-500">Confirmação pela recepção</p>
                </div>
              </div>
              <Button asChild variant="secondary" size="sm" className="mt-4 w-full">
                <a href={siteConfig.whatsappHref} target="_blank" rel="noreferrer">Falar com a recepção</a>
              </Button>
            </CardContent>
          </Card>

          <Card className="absolute -right-2 top-8 max-w-[245px] bg-white/90 shadow-glow backdrop-blur-md md:-right-6">
            <CardContent className="p-5">
              <div className="flex items-center gap-1 text-gold-500" aria-label="Avaliação ilustrativa de cinco estrelas">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <p className="mt-3 text-sm font-semibold leading-6 text-slate-950">Atendimento acolhedor, pontual e com explicações claras.</p>
              <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                <ShieldCheck className="h-4 w-4 text-sage-700" aria-hidden="true" />
                Depoimento ilustrativo
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
