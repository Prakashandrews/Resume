/**
 * Server-side proxy to the profile agent service. The browser only calls this
 * same-site route; the service's AWS address and client key stay on the server.
 *
 * Environment (server only, never NEXT_PUBLIC_):
 * - PROFILE_AGENT_URL: base URL of profile-agent-service
 * - PROFILE_AGENT_KEY: client key the service expects in `x-client-key`
 */

const UPSTREAM_TIMEOUT_MS = 29_000;
const MAX_MESSAGE_LENGTH = 1000;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
/** Upstream headers worth passing back to the browser. */
const PASS_THROUGH = ["x-request-id", "retry-after", "retry-after-minute", "retry-after-day"];

type ChatBody = { sessionId: string; message: string };

function problem(status: number, title: string, detail: string) {
  return Response.json(
    { type: "about:blank", title, status, detail, instance: "/api/chat" },
    { status, headers: { "content-type": "application/problem+json", "cache-control": "no-store" } },
  );
}

function parseBody(value: unknown): ChatBody | undefined {
  if (typeof value !== "object" || value === null) return undefined;
  const { sessionId, message } = value as Record<string, unknown>;
  if (typeof sessionId !== "string" || !UUID.test(sessionId)) return undefined;
  if (typeof message !== "string") return undefined;
  const text = message.trim();
  if (!text || text.length > MAX_MESSAGE_LENGTH) return undefined;
  return { sessionId, message: text };
}

/** The visitor's IP as the hosting edge reports it (Vercel sets x-forwarded-for). */
function visitorIp(request: Request): string | undefined {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip")?.trim() || undefined;
}

export async function POST(request: Request) {
  const baseUrl = process.env.PROFILE_AGENT_URL;
  const key = process.env.PROFILE_AGENT_KEY;
  if (!baseUrl || !key) {
    console.error("Chat proxy is not configured: set PROFILE_AGENT_URL and PROFILE_AGENT_KEY");
    return problem(503, "Service Unavailable", "The assistant is unavailable right now. Please try again later.");
  }

  const body = parseBody(await request.json().catch(() => undefined));
  if (!body) {
    return problem(400, "Bad Request", `Send a sessionId (UUID) and a message of 1–${MAX_MESSAGE_LENGTH} characters.`);
  }

  const headers: Record<string, string> = { "content-type": "application/json", "x-client-key": key };
  const ip = visitorIp(request);
  if (ip) headers["x-visitor-ip"] = ip;

  let upstream: Response;
  try {
    upstream = await fetch(new URL("/v1/agent/chat", baseUrl), {
      method: "POST",
      headers,
      body: JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    });
  } catch (error) {
    const timedOut = error instanceof DOMException && error.name === "TimeoutError";
    console.error("Chat proxy upstream call failed", { error: (error as Error).name });
    return timedOut
      ? problem(504, "Gateway Timeout", "The assistant took too long to answer. Please try again.")
      : problem(502, "Bad Gateway", "The assistant is unavailable right now. Please try again later.");
  }

  const responseHeaders = new Headers({
    "content-type": upstream.headers.get("content-type") ?? "application/json",
    "cache-control": "no-store",
  });
  for (const name of PASS_THROUGH) {
    const value = upstream.headers.get(name);
    if (value) responseHeaders.set(name, value);
  }
  // A 401 means this server's key is wrong: a configuration fault, not the visitor's.
  if (upstream.status === 401) {
    console.error("Chat proxy was refused by the service: check PROFILE_AGENT_KEY");
    return problem(503, "Service Unavailable", "The assistant is unavailable right now. Please try again later.");
  }
  return new Response(upstream.body, { status: upstream.status, headers: responseHeaders });
}
