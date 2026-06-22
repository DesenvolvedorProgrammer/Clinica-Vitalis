import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { AnimatedSection } from "@/components/shared/animated-section";
import { SectionHeading } from "@/components/shared/section-heading";
import { faqs } from "@/lib/data";

export function FAQSection() {
  return (
    <AnimatedSection id="duvidas" className="section-padding section-soft-bands">
      <div className="container max-w-4xl">
        <SectionHeading
          badge="Perguntas frequentes"
          title="Dúvidas comuns antes de agendar."
          description="Respostas curtas para ajudar você a se preparar com tranquilidade antes do atendimento."
        />
        <Accordion type="single" collapsible className="mt-12 rounded-3xl border border-sage-100 bg-white/90 px-6 shadow-glow backdrop-blur-sm">
          {faqs.map((faq, index) => (
            <AccordionItem key={faq.question} value={`item-${index}`}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent>{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </AnimatedSection>
  );
}
