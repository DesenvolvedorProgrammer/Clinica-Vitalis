import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export type TestimonialCardProps = {
  name: string;
  service: string;
  text: string;
};

export function TestimonialCard({ name, service, text }: TestimonialCardProps) {
  return (
    <Card className="h-full border-white/80 bg-white/90 shadow-card backdrop-blur-sm">
      <CardContent className="p-6">
        <div className="flex items-center gap-1 text-gold-500" aria-label="Avaliação de cinco estrelas">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star key={index} className="h-4 w-4 fill-current" aria-hidden="true" />
          ))}
        </div>
        <blockquote className="mt-5 text-base leading-8 text-slate-700">“{text}”</blockquote>
        <div className="mt-6 border-t border-slate-100 pt-5">
          <p className="font-semibold text-slate-950">{name}</p>
          <p className="text-sm text-slate-500">{service} · Depoimento ilustrativo</p>
        </div>
      </CardContent>
    </Card>
  );
}
