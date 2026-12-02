import { t as supabase } from "./client-Bx5ez5Dp.mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-yw3cVVff.mjs";
import { n as queryOptions } from "../_libs/tanstack__react-query.mjs";
import { h as ChevronLeft, m as ChevronRight } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/MonthPicker-CKul4shK.js
var import_jsx_runtime = require_jsx_runtime();
var EXPENSE_CATEGORIES = [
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
	"Diğer"
];
var INCOME_CATEGORIES = [
	"Maaş",
	"Serbest Çalışma",
	"Yatırım",
	"Hediye",
	"Diğer"
];
var tryFmt = new Intl.NumberFormat("tr-TR", {
	style: "currency",
	currency: "TRY",
	maximumFractionDigits: 0
});
var formatTRY = (n) => tryFmt.format(n);
/** First day of the month for a date, as YYYY-MM-DD. */
function monthStart(d = /* @__PURE__ */ new Date()) {
	return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-01`;
}
/** Exclusive end of the month (first day of next month), as YYYY-MM-DD. */
function nextMonthStart(month) {
	const [y, m] = month.split("-").map(Number);
	return monthStart(new Date(y ?? 2e3, m ?? 1, 1));
}
function previousMonthStart(month) {
	const [y, m] = month.split("-").map(Number);
	return monthStart(new Date(y ?? 2e3, (m ?? 1) - 2, 1));
}
function monthLabel(month) {
	const [y, m] = month.split("-").map(Number);
	return new Date(y ?? 2e3, (m ?? 1) - 1, 1).toLocaleDateString("tr-TR", {
		month: "long",
		year: "numeric"
	});
}
/** Under 80% of the limit is ok, 80–100% is a warning, above 100% is over. */
function budgetStatus(spent, limit) {
	if (limit <= 0) return "over";
	const ratio = spent / limit;
	if (ratio > 1) return "over";
	if (ratio >= .8) return "warning";
	return "ok";
}
/** Share of income left after expenses, in percent (0 when there is no income). */
function savingsRate(income, expense) {
	if (income <= 0) return 0;
	return Math.round((income - expense) / income * 100);
}
var summaryQuery = (months = 6) => queryOptions({
	queryKey: ["summary", months],
	queryFn: async () => {
		const { data, error } = await supabase.rpc("monthly_summary", { p_months: months });
		if (error) throw error;
		return (data ?? []).map((r) => ({
			month: r.month,
			income: Number(r.income),
			expense: Number(r.expense)
		}));
	}
});
var breakdownQuery = (month) => queryOptions({
	queryKey: ["breakdown", month],
	queryFn: async () => {
		const { data, error } = await supabase.rpc("category_breakdown", { p_month: month });
		if (error) throw error;
		return (data ?? []).map((r) => ({
			category: r.category,
			total: Number(r.total),
			count: Number(r.tx_count),
			budget: r.budget == null ? null : Number(r.budget)
		}));
	}
});
var transactionsQuery = (month) => queryOptions({
	queryKey: ["transactions", month],
	queryFn: async () => {
		const { data, error } = await supabase.from("transactions").select("*").gte("occurred_on", month).lt("occurred_on", nextMonthStart(month)).order("occurred_on", { ascending: false }).order("created_at", { ascending: false });
		if (error) throw error;
		return data ?? [];
	}
});
var budgetsQuery = (month) => queryOptions({
	queryKey: ["budgets", month],
	queryFn: async () => {
		const { data, error } = await supabase.from("budgets").select("*").eq("month", month).order("category");
		if (error) throw error;
		return data ?? [];
	}
});
var reportsQuery = () => queryOptions({
	queryKey: ["reports"],
	queryFn: async () => {
		const { data, error } = await supabase.from("monthly_reports").select("*").order("month", { ascending: false });
		if (error) throw error;
		return data ?? [];
	}
});
/** Keys to refresh after any change to transactions or budgets. */
var FINANCE_KEYS = [
	["summary"],
	["breakdown"],
	["transactions"],
	["budgets"]
];
function MonthPicker({ month, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-1 rounded-lg border bg-card p-1",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "icon",
				variant: "ghost",
				"aria-label": "Önceki ay",
				onClick: () => onChange(previousMonthStart(month)),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "h-4 w-4" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "min-w-36 text-center text-sm font-medium capitalize",
				children: monthLabel(month)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "icon",
				variant: "ghost",
				"aria-label": "Sonraki ay",
				onClick: () => onChange(nextMonthStart(month)),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4" })
			})
		]
	});
}
function PageHeader({ title, subtitle, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-6 flex flex-wrap items-end justify-between gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-2xl font-bold text-foreground md:text-3xl",
				children: title
			}), subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted-foreground",
				children: subtitle
			})]
		}), children]
	});
}
//#endregion
export { PageHeader as a, budgetsQuery as c, monthStart as d, previousMonthStart as f, transactionsQuery as g, summaryQuery as h, MonthPicker as i, formatTRY as l, savingsRate as m, FINANCE_KEYS as n, breakdownQuery as o, reportsQuery as p, INCOME_CATEGORIES as r, budgetStatus as s, EXPENSE_CATEGORIES as t, monthLabel as u };
