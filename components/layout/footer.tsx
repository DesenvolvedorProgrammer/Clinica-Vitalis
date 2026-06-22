import { ArrowUp, Facebook, HeartPulse, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { navLinks, siteConfig } from "@/lib/constants";
import { specialties } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-slate-950 pb-24 pt-16 text-white md:pb-10">
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1fr]">
          <div>
            <a href="#inicio" className="inline-flex items-center gap-3" aria-label="Voltar ao início">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-slate-950">
                <HeartPulse className="h-5 w-5 text-gold-500" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-serif text-2xl font-semibold">Vitalis</span>
                <span className="block text-xs uppercase tracking-[0.2em] text-slate-400">Saúde Integrada</span>
              </span>
            </a>
            <p className="mt-6 max-w-sm text-sm leading-7 text-slate-300">
              Clínica fictícia criada para representar uma experiência digital premium, clara e humanizada para serviços de saúde.
            </p>
            <p className="mt-5 text-xs leading-6 text-slate-500">
              As informações desta página têm caráter informativo e não substituem avaliação profissional. Em caso de urgência ou emergência, procure atendimento imediato pelos canais adequados.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-white">Navegação</h3>
            <ul className="mt-5 space-y-3 text-sm text-slate-300">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-gold-300">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white">Especialidades</h3>
            <ul className="mt-5 space-y-3 text-sm text-slate-300">
              {specialties.slice(0, 8).map((specialty) => (
                <li key={specialty.title}>{specialty.title}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white">Contato</h3>
            <ul className="mt-5 space-y-4 text-sm text-slate-300">
              <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 text-gold-300" aria-hidden="true" />{siteConfig.address}</li>
              <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 text-gold-300" aria-hidden="true" />{siteConfig.phone} · {siteConfig.whatsapp}</li>
              <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 text-gold-300" aria-hidden="true" />{siteConfig.email}</li>
            </ul>
            <div className="mt-6 flex gap-3">
              {[Instagram, Facebook, Linkedin].map((Icon, index) => (
                <a key={index} href="#" aria-label="Rede social da Clínica Vitalis" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-slate-300 hover:border-gold-300 hover:text-gold-300">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-white/10" />

        <div className="flex flex-col gap-4 text-xs text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Clínica Vitalis — Saúde Integrada. Dados, registros, CRM e convênios devem ser substituídos antes da publicação.</p>
          <div className="flex flex-wrap gap-4">
            <a href="#" className="hover:text-gold-300">Política de privacidade</a>
            <a href="#" className="hover:text-gold-300">Termos de uso</a>
            <a href="#inicio" className="inline-flex items-center gap-1 hover:text-gold-300">
              Voltar ao topo <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
