import { i as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-Bx5ez5Dp.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-yw3cVVff.mjs";
import { n as Label, t as Input } from "./label-BlEdEv3K.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as useQueryClient, r as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { a as Trash2 } from "../_libs/lucide-react.mjs";
import { a as PageHeader, c as budgetsQuery, d as monthStart, i as MonthPicker, l as formatTRY, n as FINANCE_KEYS, o as breakdownQuery, s as budgetStatus, t as EXPENSE_CATEGORIES } from "./MonthPicker-CKul4shK.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-IlwsC7mc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/budgets-Bk8F9Gko.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var barColor = {
	ok: "bg-primary",
	warning: "bg-warning",
	over: "bg-destructive"
};
function BudgetsPage() {
	const qc = useQueryClient();
	const [month, setMonth] = (0, import_react.useState)(monthStart());
	const [category, setCategory] = (0, import_react.useState)("Market");
	const [limit, setLimit] = (0, import_react.useState)("");
	const budgets = useQuery(budgetsQuery(month));
	const breakdown = useQuery(breakdownQuery(month));
	const refresh = () => FINANCE_KEYS.forEach((k) => qc.invalidateQueries({ queryKey: [...k] }));
	const save = useMutation({
		mutationFn: async () => {
			const value = Number(limit.replace(",", "."));
			if (!(value > 0)) throw new Error("Geçerli bir limit gir.");
			const { data: u } = await supabase.auth.getUser();
			const { error } = await supabase.from("budgets").upsert({
				user_id: u.user?.id ?? "",
				month,
				category,
				limit_amount: value
			}, { onConflict: "user_id,month,category" });
			if (error) throw error;
		},
		onSuccess: () => {
			toast.success("Limit kaydedildi");
			setLimit("");
			refresh();
		},
		onError: (e) => toast.error(e instanceof Error ? e.message : "Kaydedilemedi")
	});
	const copyPrev = useMutation({
		mutationFn: async () => {
			const [y, m] = month.split("-").map(Number);
			const prev = monthStart(new Date(y ?? 2e3, (m ?? 1) - 2, 1));
			const { data, error } = await supabase.from("budgets").select("category, limit_amount, user_id").eq("month", prev);
			if (error) throw error;
			if (!data?.length) throw new Error("Önceki ayda bütçe yok.");
			const { error: e2 } = await supabase.from("budgets").upsert(data.map((b) => ({
				...b,
				month
			})), { onConflict: "user_id,month,category" });
			if (e2) throw e2;
		},
		onSuccess: () => {
			toast.success("Önceki ayın bütçesi kopyalandı");
			refresh();
		},
		onError: (e) => toast.error(e instanceof Error ? e.message : "Kopyalanamadı")
	});
	const del = useMutation({
		mutationFn: async (id) => {
			const { error } = await supabase.from("budgets").delete().eq("id", id);
			if (error) throw error;
		},
		onSuccess: refresh
	});
	const spentBy = new Map((breakdown.data ?? []).map((b) => [b.category, b.total]));
	const list = budgets.data ?? [];
	const totalLimit = list.reduce((s, b) => s + Number(b.limit_amount), 0);
	const totalSpent = list.reduce((s, b) => s + (spentBy.get(b.category) ?? 0), 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "Bütçe & harcama limitleri",
		subtitle: "Her kategori için aylık limit belirle",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonthPicker, {
			month,
			onChange: setMonth
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-6 lg:grid-cols-[360px_1fr]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "h-fit space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "space-y-4 rounded-xl border bg-card p-5",
					onSubmit: (e) => {
						e.preventDefault();
						save.mutate();
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Kategori" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: category,
								onValueChange: setCategory,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: EXPENSE_CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: c,
									children: c
								}, c)) })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "limit",
								children: "Aylık limit (TL)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "limit",
								inputMode: "decimal",
								value: limit,
								onChange: (e) => setLimit(e.target.value),
								required: true
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							className: "w-full",
							disabled: save.isPending,
							children: "Limiti kaydet"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					className: "w-full",
					onClick: () => copyPrev.mutate(),
					disabled: copyPrev.isPending,
					children: "Önceki ayın bütçesini kopyala"
				}),
				list.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border bg-card p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "Toplam bütçe"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-display text-2xl font-bold",
						children: [
							formatTRY(totalSpent),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-base font-normal text-muted-foreground",
								children: ["/ ", formatTRY(totalLimit)]
							})
						]
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-3",
			children: [list.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-xl border bg-card p-8 text-center text-sm text-muted-foreground",
				children: "Bu ay için henüz limit yok."
			}), list.map((b) => {
				const spent = spentBy.get(b.category) ?? 0;
				const lim = Number(b.limit_amount);
				const st = budgetStatus(spent, lim);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border bg-card p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate font-medium",
								children: b.category
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted-foreground",
								children: [
									formatTRY(spent),
									" / ",
									formatTRY(lim),
									" · ",
									st === "over" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-destructive",
										children: [formatTRY(spent - lim), " aşıldı"]
									}) : `${formatTRY(lim - spent)} kaldı`
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "icon",
							variant: "ghost",
							"aria-label": "Limiti sil",
							onClick: () => del.mutate(b.id),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 h-2.5 overflow-hidden rounded-full bg-muted",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `h-full rounded-full ${barColor[st]}`,
							style: { width: `${Math.min(100, spent / lim * 100)}%` }
						})
					})]
				}, b.id);
			})]
		})]
	})] });
}
//#endregion
export { BudgetsPage as component };
