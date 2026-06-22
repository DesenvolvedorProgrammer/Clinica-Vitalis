import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/constants";

export function FloatingWhatsApp() {
  return (
    <a
      href={siteConfig.whatsappHref}
      target="_blank"
      rel="noreferrer"
      aria-label="Enviar mensagem no WhatsApp da Clínica Vitalis"
      className="fixed bottom-24 right-5 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-sage-700 text-white shadow-glow transition-transform hover:-translate-y-1 hover:bg-sage-900 md:flex"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
    </a>
  );
}
