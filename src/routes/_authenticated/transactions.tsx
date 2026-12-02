import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { transactionsQuery, FINANCE_KEYS } from "@/lib/queries";
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES, formatTRY, monthStart, type TxType } from "@/lib/finance";
import { MonthPicker, PageHeader } from "@/components/MonthPicker";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const Route = createFileRoute("/_authenticated/transactions")({
  head: () => ({ meta: [{ title: "İşlemler — Finansİz" }, { name: "description", content: "Gelir ve giderlerini ekle ve yönet." }, { property: "og:title", content: "İşlemler — Finansİz" }, { property: "og:description", content: "Gelir ve giderlerini ekle ve yönet." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: TransactionsPage,
});

const today = () => new Date().toISOString().slice(0, 10);

function TransactionsPage() {
  const qc = useQueryClient();
  const [month, setMonth] = useState(monthStart());
  const [type, setType] = useState<TxType>("expense");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<string>("Market");
  const [date, setDate] = useState(today());
  const [note, setNote] = useState("");
  const txs = useQuery(transactionsQuery(month));
  const cats = type === "expense" ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  const refresh = () => FINANCE_KEYS.forEach((k) => qc.invalidateQueries({ queryKey: [...k] }));

  const add = useMutation({
    mutationFn: async () => {
      const value = Number(amount.replace(",", "."));
      if (!(value > 0)) throw new Error("Geçerli bir tutar gir.");
      const { error } = await supabase.from("transactions").insert({ type, amount: value, category, occurred_on: date, note: note || null });
      if (error) throw error;
    },
    onSuccess: () => { toast.success(type === "income" ? "Gelir eklendi" : "Gider eklendi"); setAmount(""); setNote(""); refresh(); },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Kaydedilemedi"),
  });

  const del = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("transactions").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => { toast.success("Silindi"); refresh(); },
  });

  return (
    <div>
      <PageHeader title="Gelir & giderler" subtitle="Yeni işlem ekle, geçmişini görüntüle"><MonthPicker month={month} onChange={setMonth} /></PageHeader>
      <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
        <form className="h-fit space-y-4 rounded-xl border bg-card p-5" onSubmit={(e) => { e.preventDefault(); add.mutate(); }}>
          <Tabs value={type} onValueChange={(v) => { const t = v as TxType; setType(t); setCategory(t === "expense" ? "Market" : "Maaş"); }}>
            <TabsList className="grid w-full grid-cols-2"><TabsTrigger value="expense">Gider</TabsTrigger><TabsTrigger value="income">Gelir</TabsTrigger></TabsList>
          </Tabs>
          <div className="space-y-1.5"><Label htmlFor="amount">Tutar (TL)</Label><Input id="amount" inputMode="decimal" placeholder="0" value={amount} onChange={(e) => setAmount(e.target.value)} required /></div>
          <div className="space-y-1.5">
            <Label>Kategori</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>{cats.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5"><Label htmlFor="date">Tarih</Label><Input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} required /></div>
          <div className="space-y-1.5"><Label htmlFor="note">Not</Label><Input id="note" placeholder="İsteğe bağlı" value={note} onChange={(e) => setNote(e.target.value)} /></div>
          <Button type="submit" className="w-full" disabled={add.isPending}>Ekle</Button>
        </form>

        <div className="rounded-xl border bg-card">
          {txs.isLoading ? <p className="p-8 text-center text-sm text-muted-foreground">Yükleniyor…</p> :
            (txs.data ?? []).length === 0 ? <p className="p-8 text-center text-sm text-muted-foreground">Bu ay işlem yok.</p> : (
            <ul className="divide-y">
              {(txs.data ?? []).map((t) => (
                <li key={t.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-5 py-3">
                  <div className="min-w-0">
                    <p className="truncate font-medium">{t.category}{t.note && <span className="font-normal text-muted-foreground"> · {t.note}</span>}</p>
                    <p className="text-xs text-muted-foreground">{new Date(t.occurred_on).toLocaleDateString("tr-TR")}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className={`font-display font-semibold ${t.type === "income" ? "text-income" : "text-expense"}`}>{t.type === "income" ? "+" : "−"}{formatTRY(Number(t.amount))}</span>
                    <Button size="icon" variant="ghost" aria-label="Sil" onClick={() => del.mutate(t.id)}><Trash2 className="h-4 w-4" /></Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
