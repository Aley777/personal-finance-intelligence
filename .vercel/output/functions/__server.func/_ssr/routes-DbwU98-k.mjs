import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-yw3cVVff.mjs";
import { c as PiggyBank, f as FileText, o as Target, t as Wallet, v as ChartColumn, y as Brain } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DbwU98-k.js
var import_jsx_runtime = require_jsx_runtime();
var features = [
	{
		icon: Wallet,
		title: "Gelir & gider",
		text: "Her işlemi saniyeler içinde kategoriyle kaydet."
	},
	{
		icon: ChartColumn,
		title: "Kategori analizi",
		text: "Paranın nereye gittiğini grafiklerle gör."
	},
	{
		icon: PiggyBank,
		title: "Aylık bütçe",
		text: "Her kategori için aylık bütçe oluştur."
	},
	{
		icon: Target,
		title: "Harcama limitleri",
		text: "Limite yaklaşınca ve aşınca anında uyarı al."
	},
	{
		icon: Brain,
		title: "AI alışkanlık analizi",
		text: "Harcama alışkanlıklarını yapay zekâ yorumlasın."
	},
	{
		icon: FileText,
		title: "Otomatik aylık rapor",
		text: "Her ay biten dönemin raporu kendiliğinden hazırlanır."
	}
];
function Index() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "mx-auto flex max-w-6xl items-center justify-between px-6 py-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "font-display text-xl font-bold text-foreground",
				children: ["Finans", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-primary",
					children: "İz"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "outline",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/auth",
					children: "Giriş yap"
				})
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto max-w-6xl px-6 pb-24",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "py-16 md:py-24",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-4 inline-block rounded-full bg-accent px-3 py-1 text-sm font-medium text-accent-foreground",
						children: "Kişisel Finans Zekâsı"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "max-w-3xl font-display text-4xl font-bold leading-tight text-foreground md:text-6xl",
						children: [
							"Paranı takip et, alışkanlıklarını ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-primary",
								children: "anla"
							}),
							"."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 max-w-xl text-lg text-muted-foreground",
						children: "Gelir ve giderlerini kaydet, bütçe limitleri koy, grafiklerle raporla ve yapay zekâdan kişisel öneriler al."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							size: "lg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/auth",
								children: "Ücretsiz başla"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							size: "lg",
							variant: "ghost",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/dashboard",
								children: "Panele git"
							})
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
				children: features.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border bg-card p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(f.icon, { className: "h-6 w-6 text-primary" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-4 font-display text-lg font-semibold text-card-foreground",
							children: f.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: f.text
						})
					]
				}, f.title))
			})]
		})]
	});
}
//#endregion
export { Index as component };
