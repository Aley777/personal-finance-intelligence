import { a as TSS_SERVER_FUNCTION, l as createServerFn } from "./createServerFn-2udDiHDd.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-4rHPtlDg.mjs";
import { n as string, t as object } from "../_libs/zod.mjs";
import { n as streamResponse, t as GatewayError } from "../_libs/lovable.dev__ai-gateway.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ai.functions-DI_joZRh.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var INSTRUCTIONS = "Sen deneyimli, samimi bir kişisel finans danışmanısın. Türkçe yaz. Markdown sembolleri (#, *, **) kullanma; başlıkları BÜYÜK HARFLE ayrı satıra yaz, maddeler için '• ' kullan. Rakamları TL olarak belirt. Somut, uygulanabilir öneriler ver.";
async function runFinanceAI(prompt) {
	try {
		const stream = await streamResponse({
			model: "openai/gpt-6-astra",
			instructions: INSTRUCTIONS,
			input: prompt
		});
		let text = "";
		for await (const ev of stream) if (ev.type === "response.output_text.delta") text += ev.delta;
		return text.trim();
	} catch (e) {
		if (e instanceof GatewayError) {
			console.error("AI gateway error", e.code, e.httpStatus);
			if (e.httpStatus === 402) throw new Error("AI kredisi yetersiz. Lütfen daha sonra tekrar deneyin.");
			if (e.httpStatus === 429) throw new Error("Çok fazla istek. Biraz bekleyip tekrar deneyin.");
		}
		throw new Error("AI analizi şu anda yapılamadı.");
	}
}
var monthSchema = object({ month: string().regex(/^\d{4}-\d{2}-01$/) });
function nextMonth(month) {
	const [y, m] = month.split("-").map(Number);
	return new Date(Date.UTC(y ?? 2e3, m ?? 1, 1)).toISOString().slice(0, 10);
}
var analyzeHabits_createServerFn_handler = createServerRpc({
	id: "a8f166ba6b16303b485b46821c666bfd4a43784a8160d1d86c2f4b21d727d8d6",
	name: "analyzeHabits",
	filename: "src/lib/ai.functions.ts"
}, (opts) => analyzeHabits.__executeServer(opts));
var analyzeHabits = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).handler(analyzeHabits_createServerFn_handler, async ({ context }) => {
	const { supabase } = context;
	const [{ data: summary }, { data: txs }] = await Promise.all([supabase.rpc("monthly_summary", { p_months: 6 }), supabase.from("transactions").select("type, amount, category, occurred_on").gte("occurred_on", (/* @__PURE__ */ new Date(Date.now() - 7776e6)).toISOString().slice(0, 10)).order("occurred_on", { ascending: false }).limit(500)]);
	if (!txs || txs.length === 0) return { text: "Analiz için henüz yeterli işlem yok. Birkaç gelir ve gider ekleyin." };
	const byCat = {};
	const byWeekday = {};
	const days = [
		"Pazar",
		"Pazartesi",
		"Salı",
		"Çarşamba",
		"Perşembe",
		"Cuma",
		"Cumartesi"
	];
	for (const t of txs) {
		if (t.type !== "expense") continue;
		byCat[t.category] = (byCat[t.category] ?? 0) + Number(t.amount);
		const wd = days[new Date(t.occurred_on).getDay()] ?? "?";
		byWeekday[wd] = (byWeekday[wd] ?? 0) + Number(t.amount);
	}
	return { text: await runFinanceAI(`Kullanıcının son 6 ayın aylık özeti (gelir/gider): ${JSON.stringify(summary ?? [])}
Son 90 günde kategori bazlı giderler: ${JSON.stringify(byCat)}
Haftanın gününe göre giderler: ${JSON.stringify(byWeekday)}
İşlem sayısı: ${txs.length}

Harcama alışkanlıklarını analiz et: GENEL DURUM, DİKKAT ÇEKEN ALIŞKANLIKLAR, RİSKLER, TASARRUF ÖNERİLERİ başlıklarıyla. Kısa ve net ol (en fazla 250 kelime).`) };
});
var generateMonthlyReport_createServerFn_handler = createServerRpc({
	id: "5342c6ae613c94cd6ebf823e1ef7446cb724b95c94b598477c5d0b8e5e7855e8",
	name: "generateMonthlyReport",
	filename: "src/lib/ai.functions.ts"
}, (opts) => generateMonthlyReport.__executeServer(opts));
var generateMonthlyReport = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => monthSchema.parse(d)).handler(generateMonthlyReport_createServerFn_handler, async ({ context, data }) => {
	const { supabase, userId } = context;
	const end = nextMonth(data.month);
	const [{ data: txs }, { data: breakdown }] = await Promise.all([supabase.from("transactions").select("type, amount, category").gte("occurred_on", data.month).lt("occurred_on", end), supabase.rpc("category_breakdown", { p_month: data.month })]);
	const income = (txs ?? []).filter((t) => t.type === "income").reduce((s, t) => s + Number(t.amount), 0);
	const expense = (txs ?? []).filter((t) => t.type === "expense").reduce((s, t) => s + Number(t.amount), 0);
	if (!txs || txs.length === 0) return { content: null };
	const content = await runFinanceAI(`${data.month.slice(0, 7)} ayı için aylık finans raporu hazırla.
Toplam gelir: ${income} TL, toplam gider: ${expense} TL, net: ${income - expense} TL.
Kategori bazlı giderler ve bütçe limitleri (budget null ise limit yok): ${JSON.stringify(breakdown ?? [])}

Başlıklar: AYIN ÖZETİ, KATEGORİ ANALİZİ, BÜTÇE PERFORMANSI, GELECEK AY İÇİN ÖNERİLER. En fazla 300 kelime.`);
	const { error } = await supabase.from("monthly_reports").upsert({
		user_id: userId,
		month: data.month,
		content
	}, { onConflict: "user_id,month" });
	if (error) throw new Error("Rapor kaydedilemedi.");
	return { content };
});
//#endregion
export { analyzeHabits_createServerFn_handler, generateMonthlyReport_createServerFn_handler };
