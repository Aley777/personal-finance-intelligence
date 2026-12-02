const OPENAI_API_URL = "https://api.openai.com/v1/responses";
const REQUEST_TIMEOUT_MS = 60_000;

export type AIErrorCode =
  | "AI_NOT_CONFIGURED"
  | "AI_RATE_LIMIT"
  | "AI_QUOTA"
  | "AI_TIMEOUT"
  | "AI_PROVIDER_ERROR"
  | "AI_EMPTY_RESPONSE";

export class AIServiceError extends Error {
  constructor(message: string, public readonly code: AIErrorCode) {
    super(message);
    this.name = "AIServiceError";
  }
}

type ProviderErrorPayload = {
  error?: { message?: string; type?: string; code?: string };
};

type ProviderResponse = {
  output_text?: string;
  output?: Array<{
    type?: string;
    content?: Array<{ type?: string; text?: string }>;
  }>;
};

function extractText(payload: ProviderResponse): string {
  if (typeof payload.output_text === "string") return payload.output_text.trim();

  return (payload.output ?? [])
    .filter((item) => item.type === "message")
    .flatMap((item) => item.content ?? [])
    .filter((part) => part.type === "output_text" && typeof part.text === "string")
    .map((part) => part.text as string)
    .join("\n")
    .trim();
}

export async function createTextResponse(input: {
  instructions: string;
  prompt: string;
  maxOutputTokens?: number;
}): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new AIServiceError(
      "AI servisi henüz yapılandırılmadı. Sunucu ortamına OPENAI_API_KEY ekleyin.",
      "AI_NOT_CONFIGURED",
    );
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(OPENAI_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-6.2-astra",
        instructions: input.instructions,
        input: input.prompt,
        max_output_tokens: input.maxOutputTokens ?? 900,
        store: false,
      }),
      signal: controller.signal,
    });

    const requestId = response.headers.get("x-request-id");
    const payload = (await response.json().catch(() => ({}))) as
      | ProviderResponse
      | ProviderErrorPayload;

    if (!response.ok) {
      const providerError = "error" in payload ? payload.error : undefined;
      console.error("[AI] Provider request failed", {
        status: response.status,
        requestId,
        code: providerError?.code,
        type: providerError?.type,
      });

      if (response.status === 401 || response.status === 403) {
        throw new AIServiceError(
          "AI servisi kimlik doğrulaması başarısız. API anahtarını kontrol edin.",
          "AI_PROVIDER_ERROR",
        );
      }

      if (response.status === 429) {
        const quotaIssue =
          providerError?.code === "insufficient_quota" ||
          providerError?.type === "insufficient_quota";
        throw new AIServiceError(
          quotaIssue
            ? "AI kullanım kotası veya bakiyesi yetersiz."
            : "AI servisine çok fazla istek gönderildi. Lütfen biraz bekleyin.",
          quotaIssue ? "AI_QUOTA" : "AI_RATE_LIMIT",
        );
      }

      throw new AIServiceError(
        "AI analizi şu anda tamamlanamadı. Lütfen daha sonra tekrar deneyin.",
        "AI_PROVIDER_ERROR",
      );
    }

    const text = extractText(payload as ProviderResponse);
    if (!text) {
      throw new AIServiceError("AI servisi boş bir yanıt döndürdü.", "AI_EMPTY_RESPONSE");
    }
    return text;
  } catch (error) {
    if (error instanceof AIServiceError) throw error;
    if (error instanceof Error && error.name === "AbortError") {
      throw new AIServiceError("AI isteği zaman aşımına uğradı. Lütfen tekrar deneyin.", "AI_TIMEOUT");
    }
    console.error("[AI] Unexpected provider error", error);
    throw new AIServiceError("AI analizi şu anda yapılamadı. Lütfen tekrar deneyin.", "AI_PROVIDER_ERROR");
  } finally {
    clearTimeout(timeout);
  }
}
