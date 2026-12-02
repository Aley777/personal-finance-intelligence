import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { breakdownQuery, budgetsQuery, FINANCE_KEYS } from "@/lib/queries";
import { EXPENSE_CATEGORIES, budgetStatus, formatTRY, monthStart } from "@/lib/finance";
import { MonthPicker, PageHeader } from "@/components/MonthPicker";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export const Route = createFileRoute("/_authenticated/budgets")({
  head: () => ({ meta: [{ title: "Bütçe — Finansİz" }, { name: "description", content: "Aylık bütçe ve harcama limitleri." }, { property: "og:title", content: "Bütçe — Finansİz" }, { property: "og:description", content: "Aylık bütçe ve harcama limitleri." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: BudgetsPage,
});

const barColor = { ok: "bg-primary", warning: "bg-warning", over: "bg-destructive" } as const;

function BudgetsPage() {
  const qc = useQueryClient();
  const [month, setMonth] = useState(monthStart());
  const [category, setCategory] = useState<string>("Market");
  const [limit, setLimit] = useState("");
  const budgets = useQuery(budgetsQuery(month));
  const breakdown = useQuery(breakdownQuery(month));
  const refresh = () => FINANCE_KEYS.forEach((k) => qc.invalidateQueries({ queryKey: [...k] }));

  const save = useMutation({
    mutationFn: async () => {
      const value = Number(limit.replace(",", "."));
      if (!(value > 0)) throw new Error("Geçerli bir limit gir.");
      const { data: u } = await supabase.auth.getUser();
      const { error } = await supabase.from("budgets").upsert({ user_id: u.user?.id ?? "", month, category, limit_amount: value }, { onConflict: "user_id,month,category" });
      if (error) throw error;
    },
    onSuccess: () => { toast.success("Limit kaydedildi"); setLimit(""); refresh(); },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Kaydedilemedi"),
  });

  const copyPrev = useMutation({
    mutationFn: async () => {
      const [y, m] = month.split("-").map(Number);
      const prev = monthStart(new Date(y ?? 2000, (m ?? 1) - 2, 1));
      const { data, error } = await supabase.from("budgets").select("category, limit_amount, user_id").eq("month", prev);
      if (error) throw error;
      if (!data?.length) throw new Error("Önceki ayda bütçe yok.");
      const { error: e2 } = await supabase.from("budgets").upsert(data.map((b) => ({ ...b, month })), { onConflict: "user_id,month,category" });
      if (e2) throw e2;
    },
    onSuccess: () => { toast.success("Önceki ayın bütçesi kopyalandı"); refresh(); },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Kopyalanamadı"),
  });

  const del = useMutation({
    mutationFn: async (id: string) => { const { error } = await supabase.from("budgets").delete().eq("id", id); if (error) throw error; },
    onSuccess: refresh,
  });

  const spentBy = new Map((breakdown.data ?? []).map((b) => [b.category, b.total]));
  const list = budgets.data ?? [];
  const totalLimit = list.reduce((s, b) => s + Number(b.limit_amount), 0);
  const totalSpent = list.reduce((s, b) => s + (spentBy.get(b.category) ?? 0), 0);

  return (
    <div>
      <PageHeader title="Bütçe & harcama limitleri" subtitle="Her kategori için aylık limit belirle"><MonthPicker month={month} onChange={setMonth} /></PageHeader>
      <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
        <div className="h-fit space-y-4">
          <form className="space-y-4 rounded-xl border bg-card p-5" onSubmit={(e) => { e.preventDefault(); save.mutate(); }}>
            <div className="space-y-1.5"><Label>Kategori</Label>
              <Select value={category} onValueChange={setCategory}><SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{EXPENSE_CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent></Select>
            </div>
            <div className="space-y-1.5"><Label htmlFor="limit">Aylık limit (TL)</Label><Input id="limit" inputMode="decimal" value={limit} onChange={(e) => setLimit(e.target.value)} required /></div>
            <Button type="submit" className="w-full" disabled={save.isPending}>Limiti kaydet</Button>
          </form>
          <Button variant="outline" className="w-full" onClick={() => copyPrev.mutate()} disabled={copyPrev.isPending}>Önceki ayın bütçesini kopyala</Button>
          {list.length > 0 && (
            <div className="rounded-xl border bg-card p-5">
              <p className="text-sm text-muted-foreground">Toplam bütçe</p>
              <p className="font-display text-2xl font-bold">{formatTRY(totalSpent)} <span className="text-base font-normal text-muted-foreground">/ {formatTRY(totalLimit)}</span></p>
            </div>
          )}
        </div>
        <div className="space-y-3">
          {list.length === 0 && <p className="rounded-xl border bg-card p-8 text-center text-sm text-muted-foreground">Bu ay için henüz limit yok.</p>}
          {list.map((b) => {
            const spent = spentBy.get(b.category) ?? 0;
            const lim = Number(b.limit_amount);
            const st = budgetStatus(spent, lim);
            return (
              <div key={b.id} className="rounded-xl border bg-card p-5">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                  <div className="min-w-0">
                    <p className="truncate font-medium">{b.category}</p>
                    <p className="text-sm text-muted-foreground">{formatTRY(spent)} / {formatTRY(lim)} · {st === "over" ? <span className="text-destructive">{formatTRY(spent - lim)} aşıldı</span> : `${formatTRY(lim - spent)} kaldı`}</p>
                  </div>
                  <Button size="icon" variant="ghost" aria-label="Limiti sil" onClick={() => del.mutate(b.id)}><Trash2 className="h-4 w-4" /></Button>
                </div>
                <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-muted">
                  <div className={`h-full rounded-full ${barColor[st]}`} style={{ width: `${Math.min(100, (spent / lim) * 100)}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
