import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Brain, FileText, Loader2, Printer } from "lucide-react";
import { analyzeHabits, generateMonthlyReport } from "@/lib/ai.functions";
import { reportsQuery, summaryQuery } from "@/lib/queries";
import { monthLabel, monthStart, previousMonthStart } from "@/lib/finance";
import { MonthPicker, PageHeader } from "@/components/MonthPicker";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/reports")({
  head: () => ({ meta: [{ title: "AI & Raporlar — Finansİz" }, { name: "description", content: "AI harcama analizi ve aylık raporlar." }, { property: "og:title", content: "AI & Raporlar — Finansİz" }, { property: "og:description", content: "AI harcama analizi ve aylık raporlar." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: ReportsPage,
});

function ReportsPage() {
  const qc = useQueryClient();
  const analyze = useServerFn(analyzeHabits);
  const generate = useServerFn(generateMonthlyReport);
  const [month, setMonth] = useState(previousMonthStart(monthStart()));
  const [analysis, setAnalysis] = useState<string | null>(null);
  const reports = useQuery(reportsQuery());
  const summary = useQuery(summaryQuery(12));

  const analysisMut = useMutation({
    mutationFn: () => analyze(),
    onSuccess: (r) => setAnalysis(r.text),
    onError: (e) => toast.error(e instanceof Error ? e.message : "Analiz yapılamadı"),
  });
  const reportMut = useMutation({
    mutationFn: (m: string) => generate({ data: { month: m } }),
    onSuccess: (r) => {
      if (!r.content) toast.info("Bu ayda işlem olmadığı için rapor oluşturulmadı.");
      else toast.success("Aylık rapor hazır");
      qc.invalidateQueries({ queryKey: ["reports"] });
    },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Rapor oluşturulamadı"),
  });

  // Automatic monthly report: when last month ended with transactions but has no report yet, create it once.
  const autoRan = useRef(false);
  useEffect(() => {
    if (autoRan.current || !reports.data || !summary.data) return;
    const last = previousMonthStart(monthStart());
    const hasData = summary.data.some((s) => s.month === last && s.income + s.expense > 0);
    const hasReport = reports.data.some((r) => r.month === last);
    if (hasData && !hasReport) {
      autoRan.current = true;
      toast.info(`${monthLabel(last)} raporu otomatik hazırlanıyor…`);
      reportMut.mutate(last);
    }
  }, [reports.data, summary.data, reportMut]);

  return (
    <div>
      <PageHeader title="AI analizi & aylık raporlar" subtitle="Biten her ayın raporu bu sayfayı açtığında otomatik hazırlanır" />
      <section className="rounded-xl border bg-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3"><Brain className="h-6 w-6 shrink-0 text-primary" /><div><h2 className="font-display text-lg font-semibold">Harcama alışkanlığı analizi</h2><p className="text-sm text-muted-foreground">Son 90 günün verisi yapay zekâ ile yorumlanır.</p></div></div>
          <Button onClick={() => analysisMut.mutate()} disabled={analysisMut.isPending}>{analysisMut.isPending && <Loader2 className="h-4 w-4 animate-spin" />}Analiz et</Button>
        </div>
        {analysisMut.isPending && <p className="mt-4 text-sm text-muted-foreground">Alışkanlıkların inceleniyor, bu birkaç saniye sürebilir…</p>}
        {analysis && <div className="mt-5 whitespace-pre-wrap rounded-lg bg-muted p-5 text-sm leading-relaxed">{analysis}</div>}
      </section>

      <section className="mt-6 rounded-xl border bg-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3"><FileText className="h-6 w-6 shrink-0 text-primary" /><h2 className="font-display text-lg font-semibold">Aylık rapor oluştur</h2></div>
          <div className="flex flex-wrap items-center gap-2">
            <MonthPicker month={month} onChange={setMonth} />
            <Button onClick={() => reportMut.mutate(month)} disabled={reportMut.isPending}>{reportMut.isPending && <Loader2 className="h-4 w-4 animate-spin" />}Rapor oluştur</Button>
          </div>
        </div>
      </section>

      <div className="mt-6 space-y-4">
        {(reports.data ?? []).map((r) => (
          <article key={r.id} className="rounded-xl border bg-card p-6">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display text-lg font-semibold capitalize">{monthLabel(r.month)} raporu</h3>
              <Button size="sm" variant="ghost" onClick={() => window.print()}><Printer className="h-4 w-4" />Yazdır</Button>
            </div>
            <p className="text-xs text-muted-foreground">Oluşturulma: {new Date(r.created_at).toLocaleString("tr-TR")}</p>
            <div className="mt-4 whitespace-pre-wrap text-sm leading-relaxed">{r.content}</div>
          </article>
        ))}
        {reports.data?.length === 0 && <p className="text-center text-sm text-muted-foreground">Henüz rapor yok.</p>}
      </div>
    </div>
  );
}
