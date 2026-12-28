const MAX_EMAIL_LEN = 254;
const MAX_BODY_BYTES = 4096;

export type SubscribePayload = {
  email: string;
  website?: string;
};

export type SubscribeValidation =
  | { ok: true; data: SubscribePayload }
  | { ok: false; status: number; error: string };

/** Strict server-side validation for /api/subscribe. */
export function validateSubscribeRequest(
  body: unknown,
  contentType: string | null,
): SubscribeValidation {
  if (!contentType?.toLowerCase().includes("application/json")) {
    return { ok: false, status: 415, error: "Content-Type must be application/json." };
  }

  if (body === null || typeof body !== "object" || Array.isArray(body)) {
    return { ok: false, status: 400, error: "Invalid request body." };
  }

  const record = body as Record<string, unknown>;
  const keys = Object.keys(record);
  const allowed = new Set(["email", "website"]);
  for (const key of keys) {
    if (!allowed.has(key)) {
      return { ok: false, status: 400, error: "Unexpected field in request." };
    }
  }

  if (typeof record.email !== "string") {
    return { ok: false, status: 400, error: "Please enter a valid email." };
  }

  const email = record.email.trim().toLowerCase();
  if (!email || email.length > MAX_EMAIL_LEN) {
    return { ok: false, status: 400, error: "Please enter a valid email." };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, status: 400, error: "Please enter a valid email." };
  }

  const website =
    record.website === undefined
      ? undefined
      : typeof record.website === "string"
        ? record.website
        : undefined;

  return { ok: true, data: { email, website } };
}

export async function readSubscribeBody(
  request: Request,
): Promise<
  | { ok: true; parsed: unknown }
  | { ok: false; status: number; error: string }
> {
  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return {
      ok: false,
      status: 413,
      error: "Request body too large.",
    };
  }

  try {
    return { ok: true, parsed: JSON.parse(raw) as unknown };
  } catch {
    return {
      ok: false,
      status: 400,
      error: "Invalid request body.",
    };
  }
}
