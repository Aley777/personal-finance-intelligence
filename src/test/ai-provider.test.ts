import { afterEach, describe, expect, it, vi } from "vitest";
import { AIServiceError, createTextResponse } from "@/lib/ai/openai.provider";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("OpenAI provider adapter", () => {
  it("fails clearly when the server API key is missing", async () => {
    vi.stubEnv("OPENAI_API_KEY", "");
    await expect(
      createTextResponse({ instructions: "test", prompt: "test" }),
    ).rejects.toMatchObject<Partial<AIServiceError>>({
      code: "AI_NOT_CONFIGURED",
    });
  });

  it("extracts the generated text from a successful Responses API response", async () => {
    vi.stubEnv("OPENAI_API_KEY", "test-secret");
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ output_text: "  Analiz hazır.  " }), {
        status: 200,
        headers: { "content-type": "application/json" },
      }),
    );
    vi.stubGlobal("fetch", fetchMock);

    await expect(
      createTextResponse({ instructions: "Türkçe yaz", prompt: "Analiz et" }),
    ).resolves.toBe("Analiz hazır.");

    const init = fetchMock.mock.calls[0]?.[1] as RequestInit | undefined;
    expect(init).toBeDefined();
    const body = JSON.parse(String(init?.body));
    expect(body.store).toBe(false);
    expect(body.model).toBe("gpt-6.2-astra");
    expect(body.input).toBe("Analiz et");
    expect(new Headers(init?.headers).get("Authorization")).toBe("Bearer test-secret");
  });

  it("maps provider rate limits to a safe application error", async () => {
    vi.stubEnv("OPENAI_API_KEY", "test-secret");
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(
          JSON.stringify({ error: { code: "rate_limit_exceeded", type: "requests" } }),
          { status: 429, headers: { "content-type": "application/json" } },
        ),
      ),
    );

    await expect(
      createTextResponse({ instructions: "test", prompt: "test" }),
    ).rejects.toMatchObject<Partial<AIServiceError>>({
      code: "AI_RATE_LIMIT",
    });
  });
});
