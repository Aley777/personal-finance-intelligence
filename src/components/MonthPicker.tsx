import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { monthLabel, nextMonthStart, previousMonthStart } from "@/lib/finance";

export function MonthPicker({ month, onChange }: { month: string; onChange: (m: string) => void }) {
  return (
    <div className="flex items-center gap-1 rounded-lg border bg-card p-1">
      <Button size="icon" variant="ghost" aria-label="Önceki ay" onClick={() => onChange(previousMonthStart(month))}><ChevronLeft className="h-4 w-4" /></Button>
      <span className="min-w-36 text-center text-sm font-medium capitalize">{monthLabel(month)}</span>
      <Button size="icon" variant="ghost" aria-label="Sonraki ay" onClick={() => onChange(nextMonthStart(month))}><ChevronRight className="h-4 w-4" /></Button>
    </div>
  );
}

export function PageHeader({ title, subtitle, children }: { title: string; subtitle?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        <h1 className="font-display text-2xl font-bold text-foreground md:text-3xl">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}
