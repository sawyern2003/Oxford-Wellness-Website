import type { VercelRequest, VercelResponse } from "@vercel/node";
import { randomUUID } from "node:crypto";

const CUSTOM_AMOUNT_MIN_GBP = 50;
const CUSTOM_AMOUNT_MAX_GBP = 2000;
const SUMUP_CHECKOUTS_URL = "https://api.sumup.com/v0.1/checkouts";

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

function siteOrigin(req: VercelRequest): string {
  const forwardedHost = req.headers["x-forwarded-host"];
  const hostHeader = Array.isArray(forwardedHost)
    ? forwardedHost[0]
    : forwardedHost || req.headers.host;
  const host = (hostHeader || "www.theoxfordwellnessdoctor.com").split(",")[0].trim();
  const protoHeader = req.headers["x-forwarded-proto"];
  const proto = (
    Array.isArray(protoHeader) ? protoHeader[0] : protoHeader || "https"
  )
    .split(",")[0]
    .trim();
  return `${proto}://${host}`;
}

function wantsJson(req: VercelRequest): boolean {
  const accept = String(req.headers.accept || "");
  const contentType = String(req.headers["content-type"] || "");
  return (
    contentType.includes("application/json") ||
    accept.includes("application/json") ||
    req.method === "POST"
  );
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

/**
 * Create a SumUp Hosted Checkout for a custom gift voucher amount (GBP).
 * POST JSON { amount } → { checkoutUrl } or error.
 * GET ?amount= → 302 redirect to hosted checkout, or JSON error when Accept prefers JSON.
 */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "GET" && req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    res.status(405).json({ message: "Method not allowed" });
    return;
  }

  const amountRaw =
    req.method === "GET" ? req.query.amount : readBodyAmount(req);
  const amount = parseAmount(amountRaw);

  if (amount == null) {
    res.status(400).json({
      message: `Enter a whole-pound amount between £${CUSTOM_AMOUNT_MIN_GBP} and £${CUSTOM_AMOUNT_MAX_GBP.toLocaleString("en-GB")}.`,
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

  const origin = siteOrigin(req);
  const redirectUrl = `${origin}/gift-vouchers?paid=1`;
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
        description: `Gift voucher £${amount} — The Oxford Wellness Doctor`,
        redirect_url: redirectUrl,
        hosted_checkout: { enabled: true },
      }),
    });
  } catch {
    res.status(502).json({ message: "Could not reach SumUp." });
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

  if (!sumUpResponse.ok || !hostedUrl) {
    res.status(502).json({
      message: "SumUp could not create a checkout.",
      fallback: "whatsapp",
    });
    return;
  }

  if (req.method === "GET" && !wantsJson(req)) {
    res.writeHead(302, { Location: hostedUrl });
    res.end();
    return;
  }

  res.status(200).json({ checkoutUrl: hostedUrl });
}
