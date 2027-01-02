import { apiBase } from "@/lib/api";

const FIELDS = ["name", "email", "phone", "message", "locale", "website"] as const;

/**
 * Forwards the contact form to the KeyBank API, server to server, so the browser
 * never needs cross-origin access to the API.
 */
export async function POST(request: Request) {
  let input: Record<string, unknown>;
  try {
    input = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ success: false, message: "Invalid request" }, { status: 400 });
  }

  const body: Record<string, string> = {};
  for (const field of FIELDS) {
    const value = input[field];
    if (typeof value === "string" && value.length <= 6000) body[field] = value;
  }
  if (!body.phone?.trim()) delete body.phone;
  if (!body.website) delete body.website;

  try {
    const response = await fetch(`${apiBase}/site-content/enquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });
    const data = (await response.json().catch(() => ({}))) as { message?: string; errors?: Record<string, string> };
    return Response.json(
      { success: response.ok, message: data.message, errors: data.errors },
      { status: response.status },
    );
  } catch {
    return Response.json({ success: false, message: "Service unavailable" }, { status: 502 });
  }
}
