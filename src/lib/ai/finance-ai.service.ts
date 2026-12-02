import { createTextResponse } from "./openai.provider";

const FINANCE_ASSISTANT_INSTRUCTIONS =
  "Sen deneyimli, samimi bir kişisel finans danışmanısın. Türkçe yaz. Markdown sembolleri (#, *, **) kullanma; " +
  "başlıkları BÜYÜK HARFLE ayrı satıra yaz, maddeler için '• ' kullan. Rakamları TL olarak belirt. " +
  "Somut, uygulanabilir öneriler ver. Kesin yatırım getirisi veya garanti vaat etme.";

export async function runFinanceAI(prompt: string): Promise<string> {
  return createTextResponse({
    instructions: FINANCE_ASSISTANT_INSTRUCTIONS,
    prompt,
    maxOutputTokens: 900,
  });
}
