import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Line, LineChart } from "recharts";
import { TrendingUp, TrendingDown, Wallet, PiggyBank, AlertTriangle } from "lucide-react";
import { breakdownQuery, summaryQuery } from "@/lib/queries";
import { budgetStatus, formatTRY, monthStart, savingsRate } from "@/lib/finance";
import { MonthPicker, PageHeader } from "@/components/MonthPicker";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({ meta: [{ title: "Panel — Finansİz" }, { name: "description", content: "Finansal özetin ve grafiklerin." }, { property: "og:title", content: "Panel — Finansİz" }, { property: "og:description", content: "Finansal özetin ve grafiklerin." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Dashboard,
});

const COLORS = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)", "var(--muted-foreground)"];
const shortMonth = (m: string) => new Date(m).toLocaleDateString("tr-TR", { month: "short" });

function Dashboard() {
  const [month, setMonth] = useState(monthStart());
  const summary = useQuery(summaryQuery(12));
  const breakdown = useQuery(breakdownQuery(month));

  const cur = summary.data?.find((r) => r.month === month) ?? { income: 0, expense: 0 };
  const cats = (breakdown.data ?? []).filter((c) => c.total > 0);
  const alerts = (breakdown.data ?? []).filter((c) => c.budget != null && budgetStatus(c.total, c.budget) !== "ok");
  let running = 0;
  const trend = (summary.data ?? []).map((r) => {
    running += r.income - r.expense;
    return { ...r, label: shortMonth(r.month), net: r.income - r.expense, cumulative: running };
  });

  const stats = [
    { label: "Gelir", value: formatTRY(cur.income), icon: TrendingUp, cls: "text-income" },
    { label: "Gider", value: formatTRY(cur.expense), icon: TrendingDown, cls: "text-expense" },
    { label: "Net", value: formatTRY(cur.income - cur.expense), icon: Wallet, cls: "text-foreground" },
    { label: "Tasarruf oranı", value: `%${savingsRate(cur.income, cur.expense)}`, icon: PiggyBank, cls: "text-primary" },
  ];

  return (
    <div>
      <PageHeader title="Finansal panel" subtitle="Seçili ayın özeti ve son 12 ayın eğilimi"><MonthPicker month={month} onChange={setMonth} /></PageHeader>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border bg-card p-5">
            <div className="flex items-center justify-between text-sm text-muted-foreground">{s.label}<s.icon className={`h-4 w-4 ${s.cls}`} /></div>
            <p className={`mt-2 font-display text-2xl font-bold ${s.cls}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {alerts.length > 0 && (
        <div className="mt-4 rounded-xl border border-warning bg-warning/10 p-4">
          <p className="flex items-center gap-2 font-medium text-foreground"><AlertTriangle className="h-4 w-4 text-warning" />Limit uyarıları</p>
          <ul className="mt-2 space-y-1 text-sm">
            {alerts.map((a) => (
              <li key={a.category}>
                <b>{a.category}</b>: {formatTRY(a.total)} / {formatTRY(a.budget ?? 0)} —{" "}
                {budgetStatus(a.total, a.budget ?? 0) === "over" ? <span className="text-destructive">limit aşıldı</span> : <span>limite yaklaşıldı</span>}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card title="Aylık gelir & gider">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={trend}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="label" fontSize={12} />
              <YAxis fontSize={12} tickFormatter={(v: number) => `${Math.round(v / 1000)}k`} />
              <Tooltip formatter={(v) => formatTRY(Number(v))} />
              <Legend />
              <Bar dataKey="income" name="Gelir" fill="var(--income)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expense" name="Gider" fill="var(--expense)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card title="Kategorilere göre harcama">
          {cats.length === 0 ? <Empty /> : (
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={cats} dataKey="total" nameKey="category" innerRadius={60} outerRadius={100} paddingAngle={2}>
                  {cats.map((c, i) => <Cell key={c.category} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip formatter={(v) => formatTRY(Number(v))} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </Card>
        <Card title="Birikimli net bakiye">
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={trend}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="label" fontSize={12} />
              <YAxis fontSize={12} tickFormatter={(v: number) => `${Math.round(v / 1000)}k`} />
              <Tooltip formatter={(v) => formatTRY(Number(v))} />
              <Line type="monotone" dataKey="cumulative" name="Birikimli" stroke="var(--primary)" strokeWidth={2.5} dot={false} />
              <Line type="monotone" dataKey="net" name="Aylık net" stroke="var(--chart-2)" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
        <Card title="Kategori detayı">
          {cats.length === 0 ? <Empty /> : (
            <table className="w-full text-sm">
              <thead><tr className="text-left text-muted-foreground"><th className="pb-2">Kategori</th><th className="pb-2 text-right">İşlem</th><th className="pb-2 text-right">Toplam</th><th className="pb-2 text-right">Pay</th></tr></thead>
              <tbody>
                {cats.map((c) => (
                  <tr key={c.category} className="border-t">
                    <td className="py-2">{c.category}</td>
                    <td className="py-2 text-right">{c.count}</td>
                    <td className="py-2 text-right font-medium">{formatTRY(c.total)}</td>
                    <td className="py-2 text-right text-muted-foreground">%{cur.expense ? Math.round((c.total / cur.expense) * 100) : 0}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Card>
      </div>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return <div className="rounded-xl border bg-card p-5"><h2 className="mb-4 font-display font-semibold text-card-foreground">{title}</h2>{children}</div>;
}
function Empty() {
  return <p className="py-16 text-center text-sm text-muted-foreground">Bu ay için henüz gider yok.</p>;
}
