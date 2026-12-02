import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { c as PiggyBank, i as TrendingDown, n as TriangleAlert, r as TrendingUp, t as Wallet } from "../_libs/lucide-react.mjs";
import { a as PageHeader, d as monthStart, h as summaryQuery, i as MonthPicker, l as formatTRY, m as savingsRate, o as breakdownQuery, s as budgetStatus } from "./MonthPicker-CKul4shK.mjs";
import { a as XAxis, c as Bar, d as ResponsiveContainer, f as Tooltip, i as YAxis, l as Pie, n as BarChart, o as Line, p as Legend, r as LineChart, s as CartesianGrid, t as PieChart, u as Cell } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/dashboard-BnVcEajz.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var COLORS = [
	"var(--chart-1)",
	"var(--chart-2)",
	"var(--chart-3)",
	"var(--chart-4)",
	"var(--chart-5)",
	"var(--muted-foreground)"
];
var shortMonth = (m) => new Date(m).toLocaleDateString("tr-TR", { month: "short" });
function Dashboard() {
	const [month, setMonth] = (0, import_react.useState)(monthStart());
	const summary = useQuery(summaryQuery(12));
	const breakdown = useQuery(breakdownQuery(month));
	const cur = summary.data?.find((r) => r.month === month) ?? {
		income: 0,
		expense: 0
	};
	const cats = (breakdown.data ?? []).filter((c) => c.total > 0);
	const alerts = (breakdown.data ?? []).filter((c) => c.budget != null && budgetStatus(c.total, c.budget) !== "ok");
	let running = 0;
	const trend = (summary.data ?? []).map((r) => {
		running += r.income - r.expense;
		return {
			...r,
			label: shortMonth(r.month),
			net: r.income - r.expense,
			cumulative: running
		};
	});
	const stats = [
		{
			label: "Gelir",
			value: formatTRY(cur.income),
			icon: TrendingUp,
			cls: "text-income"
		},
		{
			label: "Gider",
			value: formatTRY(cur.expense),
			icon: TrendingDown,
			cls: "text-expense"
		},
		{
			label: "Net",
			value: formatTRY(cur.income - cur.expense),
			icon: Wallet,
			cls: "text-foreground"
		},
		{
			label: "Tasarruf oranı",
			value: `%${savingsRate(cur.income, cur.expense)}`,
			icon: PiggyBank,
			cls: "text-primary"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Finansal panel",
			subtitle: "Seçili ayın özeti ve son 12 ayın eğilimi",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonthPicker, {
				month,
				onChange: setMonth
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
			children: stats.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl border bg-card p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between text-sm text-muted-foreground",
					children: [s.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(s.icon, { className: `h-4 w-4 ${s.cls}` })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: `mt-2 font-display text-2xl font-bold ${s.cls}`,
					children: s.value
				})]
			}, s.label))
		}),
		alerts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 rounded-xl border border-warning bg-warning/10 p-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "flex items-center gap-2 font-medium text-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-4 w-4 text-warning" }), "Limit uyarıları"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-2 space-y-1 text-sm",
				children: alerts.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: a.category }),
					": ",
					formatTRY(a.total),
					" / ",
					formatTRY(a.budget ?? 0),
					" —",
					" ",
					budgetStatus(a.total, a.budget ?? 0) === "over" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-destructive",
						children: "limit aşıldı"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "limite yaklaşıldı" })
				] }, a.category))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid gap-6 lg:grid-cols-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Aylık gelir & gider",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
						width: "100%",
						height: 280,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
							data: trend,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
									strokeDasharray: "3 3",
									stroke: "var(--border)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
									dataKey: "label",
									fontSize: 12
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
									fontSize: 12,
									tickFormatter: (v) => `${Math.round(v / 1e3)}k`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { formatter: (v) => formatTRY(Number(v)) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
									dataKey: "income",
									name: "Gelir",
									fill: "var(--income)",
									radius: [
										4,
										4,
										0,
										0
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
									dataKey: "expense",
									name: "Gider",
									fill: "var(--expense)",
									radius: [
										4,
										4,
										0,
										0
									]
								})
							]
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Kategorilere göre harcama",
					children: cats.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
						width: "100%",
						height: 280,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
								data: cats,
								dataKey: "total",
								nameKey: "category",
								innerRadius: 60,
								outerRadius: 100,
								paddingAngle: 2,
								children: cats.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: COLORS[i % COLORS.length] }, c.category))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { formatter: (v) => formatTRY(Number(v)) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {})
						] })
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Birikimli net bakiye",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
						width: "100%",
						height: 260,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
							data: trend,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
									strokeDasharray: "3 3",
									stroke: "var(--border)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
									dataKey: "label",
									fontSize: 12
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
									fontSize: 12,
									tickFormatter: (v) => `${Math.round(v / 1e3)}k`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { formatter: (v) => formatTRY(Number(v)) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
									type: "monotone",
									dataKey: "cumulative",
									name: "Birikimli",
									stroke: "var(--primary)",
									strokeWidth: 2.5,
									dot: false
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
									type: "monotone",
									dataKey: "net",
									name: "Aylık net",
									stroke: "var(--chart-2)",
									strokeWidth: 2
								})
							]
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Kategori detayı",
					children: cats.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "text-left text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "pb-2",
									children: "Kategori"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "pb-2 text-right",
									children: "İşlem"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "pb-2 text-right",
									children: "Toplam"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "pb-2 text-right",
									children: "Pay"
								})
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: cats.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-t",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-2",
									children: c.category
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-2 text-right",
									children: c.count
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-2 text-right font-medium",
									children: formatTRY(c.total)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "py-2 text-right text-muted-foreground",
									children: ["%", cur.expense ? Math.round(c.total / cur.expense * 100) : 0]
								})
							]
						}, c.category)) })]
					})
				})
			]
		})
	] });
}
function Card({ title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl border bg-card p-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mb-4 font-display font-semibold text-card-foreground",
			children: title
		}), children]
	});
}
function Empty() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "py-16 text-center text-sm text-muted-foreground",
		children: "Bu ay için henüz gider yok."
	});
}
//#endregion
export { Dashboard as component };
