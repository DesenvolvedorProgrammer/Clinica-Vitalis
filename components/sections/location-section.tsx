import { Car, Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AnimatedSection } from "@/components/shared/animated-section";
import { SectionHeading } from "@/components/shared/section-heading";
import { siteConfig } from "@/lib/constants";

export function LocationSection() {
  return (
    <AnimatedSection id="contato" className="section-padding section-cream-to-sage">
      <div className="container">
        <SectionHeading
          badge="Localização"
          title="Estamos em uma localização de fácil acesso."
          description="Encontre a clínica, confira horários de funcionamento e escolha o melhor canal para falar com nossa recepção."
        />
        <div className="mt-14 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <Card className="border-white/80 bg-white/90 shadow-card backdrop-blur-sm">
            <CardContent className="space-y-6 p-6 md:p-8">
              <div className="flex gap-4">
                <MapPin className="mt-1 h-6 w-6 text-sage-700" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold text-slate-950">Endereço</h3>
                  <p className="mt-2 leading-7 text-slate-600">{siteConfig.address}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Clock className="mt-1 h-6 w-6 text-sage-700" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold text-slate-950">Horário de funcionamento</h3>
                  <p className="mt-2 leading-7 text-slate-600">Segunda a sexta: 08h às 19h<br />Sábado: 08h às 13h</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone className="mt-1 h-6 w-6 text-sage-700" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold text-slate-950">Telefone e WhatsApp</h3>
                  <p className="mt-2 leading-7 text-slate-600">{siteConfig.phone}<br />{siteConfig.whatsapp}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Mail className="mt-1 h-6 w-6 text-sage-700" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold text-slate-950">E-mail</h3>
                  <p className="mt-2 leading-7 text-slate-600">{siteConfig.email}</p>
                </div>
              </div>
              <div className="flex gap-4 rounded-3xl bg-sage-50 p-5">
                <Car className="mt-1 h-6 w-6 text-sage-700" aria-hidden="true" />
                <p className="text-sm leading-7 text-sage-900">Há opções de estacionamento na região e acesso facilitado para embarque e desembarque próximo à entrada.</p>
              </div>
              <Button asChild className="w-full" size="lg">
                <a href={siteConfig.googleMapsHref} target="_blank" rel="noreferrer">
                  <Navigation className="h-5 w-5" aria-hidden="true" />
                  Abrir no Google Maps
                </a>
              </Button>
            </CardContent>
          </Card>

          <div className="relative min-h-[420px] overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white shadow-glow">
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,23,42,0.06)_1px,transparent_1px),linear-gradient(rgba(15,23,42,0.06)_1px,transparent_1px)] bg-[size:42px_42px]" />
            <div className="absolute inset-10 rounded-[2rem] border border-sage-200 bg-sage-50/80" />
            <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center">
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-slate-950 text-white shadow-glow">
                <MapPin className="h-9 w-9 text-gold-300" aria-hidden="true" />
              </span>
              <h3 className="mt-6 font-serif text-3xl font-semibold text-slate-950">Mapa da Clínica Vitalis</h3>
              <p className="mt-3 max-w-sm text-sm leading-7 text-slate-600">Placeholder visual elegante. Em produção, substitua por iframe do Google Maps ou componente de mapa aprovado.</p>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
