import { b as useNavigate, h as Outlet, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as supabase } from "./client-Bx5ez5Dp.mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-yw3cVVff.mjs";
import { a as useQueryClient } from "../_libs/tanstack__react-query.mjs";
import { b as ArrowLeftRight, c as PiggyBank, d as LayoutDashboard, f as FileText, l as LogOut } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/route-BxK4AmTQ.js
var import_jsx_runtime = require_jsx_runtime();
var nav = [
	{
		to: "/dashboard",
		label: "Panel",
		icon: LayoutDashboard
	},
	{
		to: "/transactions",
		label: "İşlemler",
		icon: ArrowLeftRight
	},
	{
		to: "/budgets",
		label: "Bütçe & Limitler",
		icon: PiggyBank
	},
	{
		to: "/reports",
		label: "AI & Raporlar",
		icon: FileText
	}
];
function AppLayout() {
	const queryClient = useQueryClient();
	const navigate = useNavigate();
	async function signOut() {
		await queryClient.cancelQueries();
		queryClient.clear();
		await supabase.auth.signOut();
		navigate({
			to: "/auth",
			replace: true
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background md:grid md:grid-cols-[240px_1fr]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "flex flex-col bg-sidebar p-4 text-sidebar-foreground md:min-h-screen",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "mb-6 px-2 font-display text-xl font-bold",
					children: ["Finans", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sidebar-primary",
						children: "İz"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "flex gap-1 overflow-x-auto md:flex-col",
					children: nav.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: n.to,
						className: "flex shrink-0 items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-sidebar-accent",
						activeProps: { className: "bg-sidebar-accent text-sidebar-primary font-medium" },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(n.icon, { className: "h-4 w-4" }), n.label]
					}, n.to))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "ghost",
					onClick: signOut,
					className: "mt-4 justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground md:mt-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "h-4 w-4" }), "Çıkış yap"]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
			className: "min-w-0 p-4 md:p-8",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
		})]
	});
}
//#endregion
export { AppLayout as component };
