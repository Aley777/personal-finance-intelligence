import { i as __toESM } from "../_runtime.mjs";
import { Bt as isRedirect, x as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as TSS_SERVER_FUNCTION, l as createServerFn } from "./createServerFn-2udDiHDd.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-4rHPtlDg.mjs";
import { n as string, t as object } from "../_libs/zod.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-yw3cVVff.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as useQueryClient, r as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { f as FileText, s as Printer, u as LoaderCircle, y as Brain } from "../_libs/lucide-react.mjs";
import { a as PageHeader, d as monthStart, f as previousMonthStart, h as summaryQuery, i as MonthPicker, p as reportsQuery, u as monthLabel } from "./MonthPicker-CKul4shK.mjs";
import { t as getServerFnById } from "../__23tanstack-start-server-fn-resolver-DZGMRMme.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/reports-D_SkHhcr.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function useServerFn(serverFn) {
	const router = useRouter();
	return import_react.useCallback(async (...args) => {
		try {
			const res = await serverFn(...args);
			if (isRedirect(res)) throw res;
			return res;
		} catch (err) {
			if (isRedirect(err)) {
				err.options._fromLocation = router.stores.location.get();
				return router.navigate(router.resolveRedirect(err).options);
			}
			throw err;
		}
	}, [router, serverFn]);
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var monthSchema = object({ month: string().regex(/^\d{4}-\d{2}-01$/) });
var analyzeHabits = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).handler(createSsrRpc("a8f166ba6b16303b485b46821c666bfd4a43784a8160d1d86c2f4b21d727d8d6"));
var generateMonthlyReport = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => monthSchema.parse(d)).handler(createSsrRpc("5342c6ae613c94cd6ebf823e1ef7446cb724b95c94b598477c5d0b8e5e7855e8"));
function ReportsPage() {
	const qc = useQueryClient();
	const analyze = useServerFn(analyzeHabits);
	const generate = useServerFn(generateMonthlyReport);
	const [month, setMonth] = (0, import_react.useState)(previousMonthStart(monthStart()));
	const [analysis, setAnalysis] = (0, import_react.useState)(null);
	const reports = useQuery(reportsQuery());
	const summary = useQuery(summaryQuery(12));
	const analysisMut = useMutation({
		mutationFn: () => analyze(),
		onSuccess: (r) => setAnalysis(r.text),
		onError: (e) => toast.error(e instanceof Error ? e.message : "Analiz yapılamadı")
	});
	const reportMut = useMutation({
		mutationFn: (m) => generate({ data: { month: m } }),
		onSuccess: (r) => {
			if (!r.content) toast.info("Bu ayda işlem olmadığı için rapor oluşturulmadı.");
			else toast.success("Aylık rapor hazır");
			qc.invalidateQueries({ queryKey: ["reports"] });
		},
		onError: (e) => toast.error(e instanceof Error ? e.message : "Rapor oluşturulamadı")
	});
	const autoRan = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		if (autoRan.current || !reports.data || !summary.data) return;
		const last = previousMonthStart(monthStart());
		const hasData = summary.data.some((s) => s.month === last && s.income + s.expense > 0);
		const hasReport = reports.data.some((r) => r.month === last);
		if (hasData && !hasReport) {
			autoRan.current = true;
			toast.info(`${monthLabel(last)} raporu otomatik hazırlanıyor…`);
			reportMut.mutate(last);
		}
	}, [
		reports.data,
		summary.data,
		reportMut
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "AI analizi & aylık raporlar",
			subtitle: "Biten her ayın raporu bu sayfayı açtığında otomatik hazırlanır"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "rounded-xl border bg-card p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brain, { className: "h-6 w-6 shrink-0 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-lg font-semibold",
							children: "Harcama alışkanlığı analizi"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "Son 90 günün verisi yapay zekâ ile yorumlanır."
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: () => analysisMut.mutate(),
						disabled: analysisMut.isPending,
						children: [analysisMut.isPending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }), "Analiz et"]
					})]
				}),
				analysisMut.isPending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm text-muted-foreground",
					children: "Alışkanlıkların inceleniyor, bu birkaç saniye sürebilir…"
				}),
				analysis && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-5 whitespace-pre-wrap rounded-lg bg-muted p-5 text-sm leading-relaxed",
					children: analysis
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mt-6 rounded-xl border bg-card p-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-w-0 items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-6 w-6 shrink-0 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-lg font-semibold",
						children: "Aylık rapor oluştur"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonthPicker, {
						month,
						onChange: setMonth
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: () => reportMut.mutate(month),
						disabled: reportMut.isPending,
						children: [reportMut.isPending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }), "Rapor oluştur"]
					})]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 space-y-4",
			children: [(reports.data ?? []).map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "rounded-xl border bg-card p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "font-display text-lg font-semibold capitalize",
							children: [monthLabel(r.month), " raporu"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							variant: "ghost",
							onClick: () => window.print(),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "h-4 w-4" }), "Yazdır"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted-foreground",
						children: ["Oluşturulma: ", new Date(r.created_at).toLocaleString("tr-TR")]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 whitespace-pre-wrap text-sm leading-relaxed",
						children: r.content
					})
				]
			}, r.id)), reports.data?.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-center text-sm text-muted-foreground",
				children: "Henüz rapor yok."
			})]
		})
	] });
}
//#endregion
export { ReportsPage as component };
