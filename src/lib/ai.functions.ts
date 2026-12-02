import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { runFinanceAI } from "./ai.server";

const monthSchema = z.object({ month: z.string().regex(/^\d{4}-\d{2}-01$/) });

function nextMonth(month: string) {
  const [y, m] = month.split("-").map(Number);
  const d = new Date(Date.UTC(y ?? 2000, m ?? 1, 1));
  return d.toISOString().slice(0, 10);
}

export const analyzeHabits = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase } = context;
    const [summaryResult, transactionsResult] = await Promise.all([
      supabase.rpc("monthly_summary", { p_months: 6 }),
      supabase
        .from("transactions")
        .select("type, amount, category, occurred_on")
        .gte("occurred_on", new Date(Date.now() - 90 * 864e5).toISOString().slice(0, 10))
        .order("occurred_on", { ascending: false })
        .limit(500),
    ]);
    if (summaryResult.error || transactionsResult.error) {
      console.error("[AI] Finance data query failed", {
        summaryError: summaryResult.error?.message,
        transactionsError: transactionsResult.error?.message,
      });
      throw new Error("Finansal veriler analiz için alınamadı. Lütfen tekrar deneyin.");
    }
    const summary = summaryResult.data;
    const txs = transactionsResult.data;
    if (!txs || txs.length === 0) return { text: "Analiz için henüz yeterli işlem yok. Birkaç gelir ve gider ekleyin." };

    const byCat: Record<string, number> = {};
    const byWeekday: Record<string, number> = {};
    const days = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
    for (const t of txs) {
      if (t.type !== "expense") continue;
      byCat[t.category] = (byCat[t.category] ?? 0) + Number(t.amount);
      const wd = days[new Date(t.occurred_on).getDay()] ?? "?";
      byWeekday[wd] = (byWeekday[wd] ?? 0) + Number(t.amount);
    }
    const prompt = `Kullanıcının son 6 ayın aylık özeti (gelir/gider): ${JSON.stringify(summary ?? [])}
Son 90 günde kategori bazlı giderler: ${JSON.stringify(byCat)}
Haftanın gününe göre giderler: ${JSON.stringify(byWeekday)}
İşlem sayısı: ${txs.length}

Harcama alışkanlıklarını analiz et: GENEL DURUM, DİKKAT ÇEKEN ALIŞKANLIKLAR, RİSKLER, TASARRUF ÖNERİLERİ başlıklarıyla. Kısa ve net ol (en fazla 250 kelime).`;
    return { text: await runFinanceAI(prompt) };
  });

export const generateMonthlyReport = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => monthSchema.parse(d))
  .handler(async ({ context, data }) => {
    const { supabase, userId } = context;
    const end = nextMonth(data.month);
    const [transactionsResult, breakdownResult] = await Promise.all([
      supabase.from("transactions").select("type, amount, category").gte("occurred_on", data.month).lt("occurred_on", end),
      supabase.rpc("category_breakdown", { p_month: data.month }),
    ]);
    if (transactionsResult.error || breakdownResult.error) {
      console.error("[AI] Monthly report data query failed", {
        transactionsError: transactionsResult.error?.message,
        breakdownError: breakdownResult.error?.message,
      });
      throw new Error("Aylık rapor için finansal veriler alınamadı.");
    }
    const txs = transactionsResult.data;
    const breakdown = breakdownResult.data;
    const income = (txs ?? []).filter((t) => t.type === "income").reduce((s, t) => s + Number(t.amount), 0);
    const expense = (txs ?? []).filter((t) => t.type === "expense").reduce((s, t) => s + Number(t.amount), 0);
    if (!txs || txs.length === 0) return { content: null };

    const prompt = `${data.month.slice(0, 7)} ayı için aylık finans raporu hazırla.
Toplam gelir: ${income} TL, toplam gider: ${expense} TL, net: ${income - expense} TL.
Kategori bazlı giderler ve bütçe limitleri (budget null ise limit yok): ${JSON.stringify(breakdown ?? [])}

Başlıklar: AYIN ÖZETİ, KATEGORİ ANALİZİ, BÜTÇE PERFORMANSI, GELECEK AY İÇİN ÖNERİLER. En fazla 300 kelime.`;
    const content = await runFinanceAI(prompt);
    const { error } = await supabase
      .from("monthly_reports")
      .upsert({ user_id: userId, month: data.month, content }, { onConflict: "user_id,month" });
    if (error) throw new Error("Rapor kaydedilemedi.");
    return { content };
  });
