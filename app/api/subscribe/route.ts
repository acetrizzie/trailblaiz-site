import { NextResponse } from "next/server";

import { logSecurityEvent } from "@/lib/security/audit-log";
import { isAllowedMutationOrigin } from "@/lib/security/origin";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { createCircuitBreaker } from "@/lib/security/circuit-breaker";
import {
  readSubscribeBody,
  validateSubscribeRequest,
} from "@/lib/security/validate-subscribe";

const kitCircuit = createCircuitBreaker({ failureThreshold: 5, coolDownMs: 30_000 });

const KIT_API_BASE = "https://api.kit.com";

type KitForm = { id: number; uid: string };

const formIdCache = new Map<string, { id: number; expiresAt: number }>();
const FORM_ID_TTL_MS = 60 * 60 * 1000;

async function resolveFormId(
  apiKey: string,
  formUid: string,
): Promise<number | null> {
  const cached = formIdCache.get(formUid);
  if (cached && Date.now() < cached.expiresAt) return cached.id;

  try {
    const res = await fetch(`${KIT_API_BASE}/v4/forms?per_page=100`, {
      headers: { "X-Kit-Api-Key": apiKey },
      cache: "no-store",
      signal: AbortSignal.timeout(8_000),
    });

    if (!res.ok) return null;

    const data = (await res.json()) as { forms?: KitForm[] };
    const match = data.forms?.find((f) => f.uid === formUid);
    if (match?.id) {
      formIdCache.set(formUid, {
        id: match.id,
        expiresAt: Date.now() + FORM_ID_TTL_MS,
      });
      return match.id;
    }
    return null;
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  const ip = getClientIp(request);

  if (!isAllowedMutationOrigin(request)) {
    logSecurityEvent("subscribe_origin_rejected", { ip });
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }

  const ipLimit = checkRateLimit(`subscribe:ip:${ip}`, 10, 60 * 60 * 1000);
  if (!ipLimit.allowed) {
    logSecurityEvent("subscribe_rate_limited", { ip, scope: "ip" });
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      {
        status: 429,
        headers: { "Retry-After": String(ipLimit.retryAfterSec) },
      },
    );
  }

  const apiKey = process.env.KIT_API_KEY;
  const formUid = process.env.KIT_FORM_UID ?? "15f93600a5";
  const formIdEnv = process.env.KIT_FORM_ID;

  if (!apiKey) {
    return NextResponse.json(
      { error: "Subscribe is not configured." },
      { status: 503 },
    );
  }

  const bodyResult = await readSubscribeBody(request);
  if (!bodyResult.ok) {
    logSecurityEvent("subscribe_validation_failed", {
      ip,
      reason: bodyResult.error,
    });
    return NextResponse.json(
      { error: bodyResult.error },
      { status: bodyResult.status },
    );
  }

  const validated = validateSubscribeRequest(
    bodyResult.parsed,
    request.headers.get("content-type"),
  );
  if (!validated.ok) {
    logSecurityEvent("subscribe_validation_failed", {
      ip,
      reason: validated.error,
    });
    return NextResponse.json(
      { error: validated.error },
      { status: validated.status },
    );
  }

  const { email, website } = validated.data;

  if (website && website.trim().length > 0) {
    logSecurityEvent("subscribe_honeypot", { ip });
    return NextResponse.json({ ok: true });
  }

  const emailLimit = checkRateLimit(
    `subscribe:email:${email}`,
    3,
    60 * 60 * 1000,
  );
  if (!emailLimit.allowed) {
    logSecurityEvent("subscribe_rate_limited", { ip, scope: "email", email });
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      {
        status: 429,
        headers: { "Retry-After": String(emailLimit.retryAfterSec) },
      },
    );
  }

  let formId = formIdEnv ? Number.parseInt(formIdEnv, 10) : NaN;
  if (!Number.isFinite(formId)) {
    const resolved = await resolveFormId(apiKey, formUid);
    if (!resolved) {
      return NextResponse.json(
        { error: "Subscribe is temporarily unavailable." },
        { status: 503 },
      );
    }
    formId = resolved;
  }

  if (!kitCircuit.allow()) {
    return NextResponse.json(
      { error: "Subscribe is temporarily unavailable. Please try again shortly." },
      { status: 503 },
    );
  }

  let kitRes: Response;
  try {
    kitRes = await fetch(`${KIT_API_BASE}/v4/forms/${formId}/subscribers`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Kit-Api-Key": apiKey,
      },
      body: JSON.stringify({
        email_address: email,
        referrer: process.env.NEXT_PUBLIC_SITE_URL ?? "https://trailblaiz.me",
      }),
      signal: AbortSignal.timeout(10_000),
    });
  } catch {
    kitCircuit.failure();
    return NextResponse.json(
      { error: "Subscription timed out. Please try again." },
      { status: 504 },
    );
  }

  const kitData = (await kitRes.json().catch(() => ({}))) as {
    subscriber?: unknown;
    errors?: string[];
  };

  if (kitRes.ok) {
    kitCircuit.success();
    logSecurityEvent("subscribe_success", { ip, email });
    return NextResponse.json(
      { ok: true },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, private",
        },
      },
    );
  }

  kitCircuit.failure();
  logSecurityEvent("subscribe_kit_error", {
    ip,
    status: kitRes.status,
  });

  const errors = Array.isArray(kitData.errors)
    ? kitData.errors.join(" ")
    : "Subscription failed.";
  return NextResponse.json(
    { error: errors },
    { status: kitRes.status >= 400 && kitRes.status < 600 ? kitRes.status : 502 },
  );
}
