"use client";

import { useEffect, useState } from "react";
import { HeartPulse } from "lucide-react";
import { Button } from "@/components/ui/button";
import { navLinks } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { MobileNav } from "@/components/layout/mobile-nav";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={cn("sticky top-0 z-40 border-b bg-white/90 backdrop-blur-xl transition-all", scrolled ? "border-sage-200/70 shadow-sm" : "border-transparent")}> 
      <div className="container flex h-20 items-center justify-between gap-6">
        <a href="#inicio" className="flex items-center gap-3" aria-label="Ir para o início da Clínica Vitalis">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-white shadow-soft">
            <HeartPulse className="h-5 w-5 text-gold-300" aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block font-serif text-xl font-semibold text-slate-950">Vitalis</span>
            <span className="block text-xs font-medium uppercase tracking-[0.2em] text-slate-500">Saúde Integrada</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegação principal">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button asChild className="hidden sm:inline-flex">
            <a href="#agendamento">Agendar consulta</a>
          </Button>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
