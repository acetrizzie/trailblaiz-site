"use client";

import { FormEvent, useState } from "react";

import { siteConfig } from "@/lib/site";

const kitDirect = process.env.NEXT_PUBLIC_KIT_DIRECT === "true";
const kitFormId = process.env.NEXT_PUBLIC_KIT_FORM_ID ?? "";
/** Kit v3 public form key: safe in browser; do NOT use server KIT_API_KEY here. */
const kitApiKey = process.env.NEXT_PUBLIC_KIT_API_KEY ?? "";
/** Numeric Kit tag id for "referred": find via `npm run kit:tags`. Required for referral tagging. */
const referralTagId = process.env.NEXT_PUBLIC_KIT_REFERRAL_TAG_ID ?? "";
/** Numeric form id from Kit embed (uid 15f93600a5, form 9328929 "Trailblaiz.me Sign Up"). */
const kitFormPostId = process.env.NEXT_PUBLIC_KIT_FORM_POST_ID || "9328929";
const useApiRoute = process.env.NEXT_PUBLIC_SUBSCRIBE_MODE === "api";

const REF_STORAGE_KEY = "trailblaiz_ref";

type Status = "idle" | "loading" | "success" | "error";

function getStoredReferral(): string | null {
  try {
    return sessionStorage.getItem(REF_STORAGE_KEY);
  } catch {
    return null;
  }
}

function shouldApplyReferralTag(): boolean {
  return !!(getStoredReferral() && referralTagId);
}

async function subscribe(email: string, honeypot: string): Promise<string | null> {
  if (kitDirect) {
    if (!kitFormId || !kitApiKey) {
      return "Signup is temporarily unavailable. Please try again later.";
    }
    const payload: {
      api_key: string;
      email: string;
      tags?: number[];
    } = { api_key: kitApiKey, email };
    if (shouldApplyReferralTag()) {
      payload.tags = [Number.parseInt(referralTagId, 10)];
    }
    const res = await fetch(
      `https://api.convertkit.com/v3/forms/${encodeURIComponent(kitFormId)}/subscribe`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify(payload),
      },
    );
    const data = await res.json().catch(() => ({}));
    if (data?.subscription) return null;
    return (
      (typeof data?.error === "string" && data.error) ||
      (typeof data?.message === "string" && data.message) ||
      "Something went wrong. Please try again."
    );
  }

  if (useApiRoute) {
    const res = await fetch("/api/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, website: honeypot }),
    });
    const data = await res.json().catch(() => ({}));
    if (data?.ok) return null;
    return (
      (typeof data?.error === "string" && data.error) ||
      "Something went wrong. Please try again."
    );
  }

  const params = new URLSearchParams();
  params.append("email_address", email);
  if (shouldApplyReferralTag()) params.append("tags[]", referralTagId);

  const res = await fetch(
    `https://app.kit.com/forms/${encodeURIComponent(kitFormPostId)}/subscriptions`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Accept: "application/json",
      },
      body: params.toString(),
    },
  );
  const data = await res.json().catch(() => ({}));
  if (data?.status === "success") return null;
  return (
    (typeof data?.error === "string" && data.error) ||
    (typeof data?.message === "string" && data.message) ||
    "Something went wrong. Please try again."
  );
}

export function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setStatus("error");
      setMessage("Please enter an email.");
      return;
    }

    setStatus("loading");
    setMessage("Joining\u2026");

    try {
      const error = await subscribe(trimmed, honeypot);
      if (error) {
        setStatus("error");
        setMessage(error);
        return;
      }
      setStatus("success");
      setMessage("");
      setEmail("");
      try {
        window.dispatchEvent(new CustomEvent("trailblaiz:joined"));
      } catch {
        /* ignore */
      }
    } catch {
      setStatus("error");
      setMessage(
        navigator.onLine === false
          ? "You appear to be offline. Check your connection and try again."
          : "Network error. Please try again.",
      );
    }
  }

  const inputId = "newsletter-email";
  const succeeded = status === "success";

  return (
    <div className="rounded-tb-input border border-border-strong bg-surface-overlay p-4 text-foreground shadow-tb-card sm:p-5">
      {succeeded ? (
        <p
          id={`${inputId}-success`}
          role="status"
          aria-live="polite"
          className="py-2 text-center text-lg font-semibold tracking-tight text-success"
        >
          You&apos;re in.
        </p>
      ) : (
        <>
          {message ? (
            <p
              id={`${inputId}-msg`}
              role={status === "error" ? "alert" : "status"}
              className={`mb-3 text-sm ${
                status === "error" ? "text-danger" : "text-secondary"
              }`}
            >
              {message}
            </p>
          ) : null}
          <form
            className="flex flex-col gap-2 sm:flex-row sm:items-center"
            onSubmit={onSubmit}
            noValidate
          >
            <label className="sr-only" htmlFor={inputId}>
              Email
            </label>
            <input
              id={inputId}
              type="email"
              name="email_address"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status === "error") setMessage("");
              }}
              onBlur={() => {
                if (!email) return;
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                  setStatus("error");
                  setMessage("Please enter a valid email like name@example.com");
                }
              }}
              placeholder="Enter your email"
              disabled={status === "loading"}
              aria-invalid={status === "error"}
              aria-describedby={message ? `${inputId}-msg` : undefined}
              className="min-h-11 h-11 w-full min-w-0 flex-1 rounded-tb-input border border-border bg-surface-input px-3 text-sm text-primary outline-none placeholder:text-faint focus:border-white/25 disabled:opacity-70"
            />
            <input
              type="text"
              name="website"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute left-[-9999px] h-px w-px opacity-0"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="tb-btn min-h-11 h-11 shrink-0 rounded-tb-button border border-border-strong bg-white/10 px-4 text-sm font-semibold text-primary hover:bg-white/16"
            >
              {status === "loading" ? "Joining\u2026" : "Join the newsletter"}
            </button>
          </form>
        </>
      )}
      <p className="mt-3 text-xs text-muted">
        Unsubscribe anytime. See our{" "}
        <a href={siteConfig.privacyUrl} className="underline hover:text-primary">
          Privacy Policy
        </a>
        .
      </p>
    </div>
  );
}
