import { AnimatedSection } from "@/components/shared/animated-section";
import { SectionHeading } from "@/components/shared/section-heading";
import { TestimonialCard } from "@/components/shared/testimonial-card";
import { testimonials } from "@/lib/data";

export function TestimonialsSection() {
  return (
    <AnimatedSection className="section-padding section-warm-linen">
      <div className="container">
        <SectionHeading
          badge="Prova social"
          title="Experiências de cuidado que refletem confiança."
          description="Depoimentos ilustrativos focados em clareza, organização, acolhimento e facilidade no atendimento."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.name} {...testimonial} />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
