import { Activity, Apple, Baby, Bone, Brain, ClipboardCheck, Dumbbell, Flower2, HeartPulse, ListChecks, Sparkles, Stethoscope } from "lucide-react";
import { AnimatedSection } from "@/components/shared/animated-section";
import { SectionHeading } from "@/components/shared/section-heading";
import { SpecialtyCard } from "@/components/shared/specialty-card";
import { specialties } from "@/lib/data";

const icons = {
  Stethoscope,
  HeartPulse,
  Flower2,
  Baby,
  Sparkles,
  Bone,
  Activity,
  Apple,
  Brain,
  Dumbbell,
  ClipboardCheck,
  ListChecks
};

export function SpecialtiesSection() {
  return (
    <AnimatedSection id="especialidades" className="section-padding section-warm-linen">
      <div className="container">
        <SectionHeading
          badge="Especialidades"
          title="Especialidades para cuidar da sua saúde com precisão e acolhimento."
          description="Conheça áreas de atendimento pensadas para prevenção, acompanhamento e orientação responsável."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {specialties.map((specialty) => {
            const Icon = icons[specialty.icon as keyof typeof icons];
            return <SpecialtyCard key={specialty.title} icon={Icon} title={specialty.title} description={specialty.description} />;
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
