import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export type SpecialtyCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export function SpecialtyCard({ icon: Icon, title, description }: SpecialtyCardProps) {
  return (
    <Card className="group h-full overflow-hidden border-white/80 bg-white/90 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-sage-200 hover:shadow-glow">
      <CardContent className="flex h-full flex-col p-6">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-sage-50 text-sage-700 transition-transform duration-300 group-hover:scale-105">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="text-lg font-semibold text-slate-950">{title}</h3>
        <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">{description}</p>
        <a
          href="#agendamento"
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-sage-700 hover:text-sage-900"
        >
          Saiba mais
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </a>
      </CardContent>
    </Card>
  );
}
