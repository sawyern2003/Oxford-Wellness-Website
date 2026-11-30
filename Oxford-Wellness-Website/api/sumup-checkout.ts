import type { VercelRequest, VercelResponse } from "@vercel/node";
import { randomUUID } from "node:crypto";

const CUSTOM_AMOUNT_MIN_GBP = 50;
const CUSTOM_AMOUNT_MAX_GBP = 2000;
const SUMUP_CHECKOUTS_URL = "https://api.sumup.com/v0.1/checkouts";
const PRODUCTION_REDIRECT =
  "https://www.theoxfordwellnessdoctor.com/gift-vouchers?paid=1";

function parseAmount(value: unknown): number | null {
  if (typeof value === "number" && Number.isInteger(value)) {
    if (value < CUSTOM_AMOUNT_MIN_GBP || value > CUSTOM_AMOUNT_MAX_GBP) return null;
    return value;
  }
  if (typeof value === "string" && /^\d+$/.test(value.trim())) {
    const n = Number(value.trim());
    if (!Number.isInteger(n)) return null;
    if (n < CUSTOM_AMOUNT_MIN_GBP || n > CUSTOM_AMOUNT_MAX_GBP) return null;
    return n;
  }
  return null;
}

function readBodyAmount(req: VercelRequest): unknown {
  let body: unknown = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body || "{}") as unknown;
    } catch {
      return undefined;
    }
  }
  if (body && typeof body === "object" && "amount" in body) {
    return (body as { amount: unknown }).amount;
  }
  return undefined;
}

/** Production site, or the current Vercel preview host from VERCEL_URL. Never trust x-forwarded-host. */
function safeRedirectUrl(): string {
  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) {
    const host = vercelUrl.replace(/^https?:\/\//i, "").split("/")[0].toLowerCase();
    if (
      host.endsWith(".vercel.app") ||
      host === "www.theoxfordwellnessdoctor.com" ||
      host === "theoxfordwellnessdoctor.com"
    ) {
      return `https://${host}/gift-vouchers?paid=1`;
    }
  }
  return PRODUCTION_REDIRECT;
}

function isTrustedSumUpCheckoutUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") return false;
    const host = parsed.hostname.toLowerCase();
    return host === "sumup.com" || host.endsWith(".sumup.com");
  } catch {
    return false;
  }
}

/**
 * Create a SumUp Hosted Checkout for a custom gift voucher amount (GBP).
 * POST JSON { amount } → { checkoutUrl } or error. GET is rejected (405).
 */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    res.status(405).json({ message: "Method not allowed", fallback: "whatsapp" });
    return;
  }

  const amount = parseAmount(readBodyAmount(req));

  if (amount == null) {
    res.status(400).json({
      message: `Enter a whole-pound amount between £${CUSTOM_AMOUNT_MIN_GBP} and £${CUSTOM_AMOUNT_MAX_GBP.toLocaleString("en-GB")}.`,
      fallback: "whatsapp",
    });
    return;
  }

  const apiKey = process.env.SUMUP_API_KEY?.trim();
  const merchantCode = process.env.SUMUP_MERCHANT_CODE?.trim();

  if (!apiKey || !merchantCode) {
    res.status(503).json({
      message: "SumUp checkout is not configured.",
      fallback: "whatsapp",
    });
    return;
  }

  const redirectUrl = safeRedirectUrl();
  const checkoutReference = `gift-${amount}-${randomUUID()}`.slice(0, 64);

  let sumUpResponse: Response;
  try {
    sumUpResponse = await fetch(SUMUP_CHECKOUTS_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        checkout_reference: checkoutReference,
        amount,
        currency: "GBP",
        merchant_code: merchantCode,
        description: `Gift voucher £${amount}, The Oxford Wellness Doctor`,
        redirect_url: redirectUrl,
        hosted_checkout: { enabled: true },
      }),
    });
  } catch {
    res.status(502).json({ message: "Could not reach SumUp.", fallback: "whatsapp" });
    return;
  }

  let payload: unknown;
  try {
    payload = await sumUpResponse.json();
  } catch {
    payload = null;
  }

  const hostedUrl =
    payload &&
    typeof payload === "object" &&
    "hosted_checkout_url" in payload &&
    typeof (payload as { hosted_checkout_url: unknown }).hosted_checkout_url ===
      "string"
      ? (payload as { hosted_checkout_url: string }).hosted_checkout_url
      : null;

  if (!sumUpResponse.ok || !hostedUrl || !isTrustedSumUpCheckoutUrl(hostedUrl)) {
    res.status(502).json({
      message: "SumUp could not create a checkout.",
      fallback: "whatsapp",
    });
    return;
  }

  res.status(200).json({ checkoutUrl: hostedUrl });
}
