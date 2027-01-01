import { ragApiUrl } from "../config/site";

export type AssistantSource = {
  kind?: unknown;
  slug?: unknown;
};

export type AssistantResponse = {
  answer?: unknown;
  sources?: AssistantSource[];
};

export class AssistantApiError extends Error {
  readonly code: string;

  constructor(code: string) {
    super(code);
    this.name = "AssistantApiError";
    this.code = code;
  }
}

export const assistantConfigured = Boolean(ragApiUrl);

export async function queryAssistant(
  question: string,
  options: { signal?: AbortSignal } = {},
): Promise<AssistantResponse> {
  if (!ragApiUrl) throw new AssistantApiError("not_configured");

  const url = `${ragApiUrl.replace(/\/$/, "")}/api/query`;
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 12_000);
  const abortFromCaller = () => controller.abort();
  if (options.signal?.aborted) controller.abort();
  else options.signal?.addEventListener("abort", abortFromCaller, { once: true });
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ q: question.slice(0, 1000) }),
      signal: controller.signal,
    });
    if (!response.ok) {
      let code = "unknown";
      try {
        const body = await response.json();
        if (
          body?.detail &&
          typeof body.detail === "object" &&
          typeof body.detail.code === "string"
        ) {
          code = body.detail.code;
        }
      } catch {
        // Keep the generic error path when a response is not JSON.
      }
      throw new AssistantApiError(code);
    }
    return await response.json() as AssistantResponse;
  } finally {
    window.clearTimeout(timeout);
    options.signal?.removeEventListener("abort", abortFromCaller);
  }
}

export function dailyLimitMessage(now = new Date()) {
  const resetAt = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1),
  );
  const resetDate = resetAt.toISOString().slice(0, 10);
  const localTime = resetAt.toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const localReset = timeZone ? `${localTime} ${timeZone}` : localTime;

  return `Alright, I’m calling it a day. Even my digital self needs a breather. Let’s pick this up again soon.\nAI chat is available again at ${resetDate} 00:00 UTC (5:30 AM IST; your local time: ${localReset}). Local résumé and notes commands still work.`;
}
