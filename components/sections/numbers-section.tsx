import { AnimatedSection } from "@/components/shared/animated-section";
import { StatCard } from "@/components/shared/stat-card";
import { institutionalNumbers } from "@/lib/data";

export function NumbersSection() {
  return (
    <AnimatedSection className="section-deep-sage py-16 text-white">
      <div className="container">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold-100">Números institucionais</p>
            <h2 className="mt-4 font-serif text-4xl font-semibold text-white md:text-5xl">Informações discretas, claras e fáceis de editar.</h2>
            <p className="mt-5 max-w-xl leading-8 text-sage-50/90">Evite métricas exageradas. Use números reais da clínica para reforçar organização, estrutura e disponibilidade.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {institutionalNumbers.map((stat) => (
              <StatCard key={stat.label} value={stat.value} label={stat.label} />
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
