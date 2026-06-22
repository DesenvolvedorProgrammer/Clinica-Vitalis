import type { LucideIcon } from "lucide-react";

export function TrustItem({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/80 bg-white/90 px-4 py-3 shadow-sm backdrop-blur-sm">
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sage-50 text-sage-700">
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="text-sm font-medium text-slate-700">{label}</span>
    </div>
  );
}
