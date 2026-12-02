import { streamResponse, GatewayError } from "@lovable.dev/ai-gateway";

const INSTRUCTIONS =
  "Sen deneyimli, samimi bir kişisel finans danışmanısın. Türkçe yaz. Markdown sembolleri (#, *, **) kullanma; " +
  "başlıkları BÜYÜK HARFLE ayrı satıra yaz, maddeler için '• ' kullan. Rakamları TL olarak belirt. Somut, uygulanabilir öneriler ver.";

export async function runFinanceAI(prompt: string): Promise<string> {
  try {
    const stream = await streamResponse({
      model: "openai/gpt-6-astra",
      instructions: INSTRUCTIONS,
      input: prompt,
    });
    let text = "";
    for await (const ev of stream) {
      if (ev.type === "response.output_text.delta") text += ev.delta;
    }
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
