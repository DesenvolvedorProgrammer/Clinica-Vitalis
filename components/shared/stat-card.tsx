import { Card, CardContent } from "@/components/ui/card";

export function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <Card className="bg-white/90 shadow-soft">
      <CardContent className="p-6 text-center">
        <p className="font-serif text-4xl font-semibold text-slate-950">{value}</p>
        <p className="mt-2 text-sm font-medium text-slate-500">{label}</p>
      </CardContent>
    </Card>
  );
}
