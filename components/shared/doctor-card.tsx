import Image from "next/image";
import { CalendarCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export type DoctorCardProps = {
  name: string;
  specialty: string;
  registry: string;
  image: string;
  description: string;
  areas: string[];
};

export function DoctorCard({ name, specialty, registry, image, description, areas }: DoctorCardProps) {
  return (
    <Card className="group overflow-hidden border-white/80 bg-white/90 shadow-card backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-glow">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <Image
          src={image}
          alt={`Foto profissional de ${name}, especialista em ${specialty}`}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        />
      </div>
      <CardContent className="p-6">
        <p className="text-sm font-medium text-sage-700">{specialty} — {registry}</p>
        <h3 className="mt-2 text-xl font-semibold text-slate-950">{name}</h3>
        <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {areas.map((area) => (
            <span key={area} className="rounded-full bg-sage-50 px-3 py-1 text-xs font-medium text-sage-900">
              {area}
            </span>
          ))}
        </div>
        <Button asChild variant="outline" className="mt-6 w-full">
          <a href="#agendamento">
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            Agendar com este especialista
          </a>
        </Button>
      </CardContent>
    </Card>
  );
}
