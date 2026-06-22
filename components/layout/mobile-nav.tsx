"use client";

import { Menu, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { navLinks, siteConfig } from "@/lib/constants";

export function MobileNav() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Abrir menu de navegação">
          <Menu className="h-5 w-5" aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent className="flex flex-col">
        <SheetHeader>
          <SheetTitle className="font-serif text-2xl">Clínica Vitalis</SheetTitle>
          <SheetDescription>Saúde integrada com atendimento humano e organizado.</SheetDescription>
        </SheetHeader>
        <nav className="mt-8 flex flex-col gap-2" aria-label="Navegação mobile">
          {navLinks.map((link) => (
            <SheetClose asChild key={link.href}>
              <a href={link.href} className="rounded-2xl px-4 py-3 text-base font-medium text-slate-700 hover:bg-sage-50 hover:text-sage-700">
                {link.label}
              </a>
            </SheetClose>
          ))}
        </nav>
        <div className="mt-auto space-y-3 border-t border-slate-100 pt-6">
          <Button asChild className="w-full" size="lg">
            <a href="#agendamento">Agendar consulta</a>
          </Button>
          <Button asChild variant="secondary" className="w-full" size="lg">
            <a href={siteConfig.whatsappHref} target="_blank" rel="noreferrer">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp
            </a>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
