import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  badge?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({ badge, title, description, align = "center", className }: SectionHeadingProps) {
  return (
    <div className={cn("mx-auto max-w-3xl", align === "center" ? "text-center" : "text-left", className)}>
      {badge ? <Badge variant="accent" className="mb-5">{badge}</Badge> : null}
      <h2 className="font-serif text-4xl font-semibold tracking-tight text-slate-950 text-balance md:text-5xl">
        {title}
      </h2>
      <span
        className={cn(
          "mt-5 block h-px w-24 bg-gradient-to-r from-transparent via-gold-500 to-transparent",
          align === "center" ? "mx-auto" : ""
        )}
        aria-hidden="true"
      />
      {description ? <p className="mt-5 text-base leading-8 text-slate-600 md:text-lg">{description}</p> : null}
    </div>
  );
}
