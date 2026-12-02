export const EXPENSE_CATEGORIES = [
  "Market",
  "Kira",
  "Faturalar",
  "Ulaşım",
  "Yeme-İçme",
  "Eğlence",
  "Sağlık",
  "Giyim",
  "Eğitim",
  "Abonelikler",
  "Diğer",
] as const;

export const INCOME_CATEGORIES = ["Maaş", "Serbest Çalışma", "Yatırım", "Hediye", "Diğer"] as const;

export type TxType = "income" | "expense";

const tryFmt = new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY", maximumFractionDigits: 0 });
export const formatTRY = (n: number) => tryFmt.format(n);

/** First day of the month for a date, as YYYY-MM-DD. */
export function monthStart(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  return `${y}-${m}-01`;
}

/** Exclusive end of the month (first day of next month), as YYYY-MM-DD. */
export function nextMonthStart(month: string): string {
  const [y, m] = month.split("-").map(Number);
  const d = new Date(y ?? 2000, m ?? 1, 1);
  return monthStart(d);
}

export function previousMonthStart(month: string): string {
  const [y, m] = month.split("-").map(Number);
  return monthStart(new Date(y ?? 2000, (m ?? 1) - 2, 1));
}

export function monthLabel(month: string): string {
  const [y, m] = month.split("-").map(Number);
  return new Date(y ?? 2000, (m ?? 1) - 1, 1).toLocaleDateString("tr-TR", { month: "long", year: "numeric" });
}

export type BudgetStatus = "ok" | "warning" | "over";

/** Under 80% of the limit is ok, 80–100% is a warning, above 100% is over. */
export function budgetStatus(spent: number, limit: number): BudgetStatus {
  if (limit <= 0) return "over";
  const ratio = spent / limit;
  if (ratio > 1) return "over";
  if (ratio >= 0.8) return "warning";
  return "ok";
}

/** Share of income left after expenses, in percent (0 when there is no income). */
export function savingsRate(income: number, expense: number): number {
  if (income <= 0) return 0;
  return Math.round(((income - expense) / income) * 100);
}
