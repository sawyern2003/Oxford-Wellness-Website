import { whatsappHref } from "@/lib/whatsapp";

/**
 * Gift voucher amount options for the shop product page
 * (/gift-vouchers/gift-voucher) and basket checkout.
 *
 * TODO (Nicholas):
 * 1. Set CONSULTATION_VOUCHER_PRICE once the consultation voucher fee is confirmed.
 * 2. Paste each SumUp payment-link URL into sumUpPaymentLink below for fixed amounts.
 *    Leave null until the real link exists; checkout falls back to WhatsApp.
 * 3. For basket totals / custom amounts, set SUMUP_API_KEY and SUMUP_MERCHANT_CODE
 *    on Vercel (serverless /api/sumup-checkout). If those are missing, checkout
 *    falls back to WhatsApp.
 * Do NOT invent SumUp URLs.
 */

/** Consultation voucher fee in GBP. null = show “Price to be confirmed”. */
export const CONSULTATION_VOUCHER_PRICE: number | null = null;

export const CUSTOM_AMOUNT_MIN_GBP = 50;
export const CUSTOM_AMOUNT_MAX_GBP = 2000;

export type GiftAmountOptionId =
  | "gbp100"
  | "gbp200"
  | "gbp500"
  | "custom"
  | "consultation";

export type GiftAmountKind = "fixed" | "custom" | "consultation";

export interface GiftAmountOption {
  id: GiftAmountOptionId;
  /** Sentence-case chip / radio label. */
  label: string;
  /** Phrase after “Hello, I'd like to buy …” in the WhatsApp prefill. */
  whatsappLabel: string;
  kind: GiftAmountKind;
  /** Fixed amount in GBP, or null for custom / unconfirmed consultation. */
  amountGbp: number | null;
  /**
   * SumUp Online payment link for fixed / consultation options.
   * null → Buy uses WhatsApp (or the SumUp checkout API for custom).
   */
  sumUpPaymentLink: string | null;
}

export const GIFT_AMOUNT_OPTIONS: GiftAmountOption[] = [
  {
    id: "gbp100",
    label: "£100",
    whatsappLabel: "a £100 gift voucher",
    kind: "fixed",
    amountGbp: 100,
    // TODO: paste SumUp payment link for the £100 voucher
    sumUpPaymentLink: null,
  },
  {
    id: "gbp200",
    label: "£200",
    whatsappLabel: "a £200 gift voucher",
    kind: "fixed",
    amountGbp: 200,
    // TODO: paste SumUp payment link for the £200 voucher
    sumUpPaymentLink: null,
  },
  {
    id: "gbp500",
    label: "£500",
    whatsappLabel: "a £500 gift voucher",
    kind: "fixed",
    amountGbp: 500,
    // TODO: paste SumUp payment link for the £500 voucher
    sumUpPaymentLink: null,
  },
  {
    id: "custom",
    label: "Custom amount",
    whatsappLabel: "a custom amount gift voucher",
    kind: "custom",
    amountGbp: null,
    sumUpPaymentLink: null,
  },
  {
    id: "consultation",
    label: "Consultation with Dr Inga",
    whatsappLabel: "a consultation voucher with Dr Inga",
    kind: "consultation",
    amountGbp: CONSULTATION_VOUCHER_PRICE,
    // TODO: paste SumUp payment link for the consultation voucher
    sumUpPaymentLink: null,
  },
];

export const DEFAULT_GIFT_AMOUNT_ID: GiftAmountOptionId = "gbp100";

export function getGiftAmountOption(id: GiftAmountOptionId): GiftAmountOption {
  const found = GIFT_AMOUNT_OPTIONS.find((o) => o.id === id);
  if (!found) return GIFT_AMOUNT_OPTIONS[0];
  return found;
}

/** Whole pounds only, inclusive min/max. Returns null when invalid. */
export function parseCustomAmountGbp(raw: string): number | null {
  const trimmed = raw.trim();
  if (!/^\d+$/.test(trimmed)) return null;
  const n = Number(trimmed);
  if (!Number.isInteger(n)) return null;
  if (n < CUSTOM_AMOUNT_MIN_GBP || n > CUSTOM_AMOUNT_MAX_GBP) return null;
  return n;
}

export function formatGbp(amount: number): string {
  return `£${amount.toLocaleString("en-GB")}`;
}

/** WhatsApp prefill for the chosen option (and custom amount when applicable). */
export function giftOptionWhatsAppHref(
  option: GiftAmountOption,
  customAmountGbp?: number | null,
): string {
  if (option.kind === "custom" && customAmountGbp != null) {
    return whatsappHref(
      `Hello, I'd like to buy a ${formatGbp(customAmountGbp)} gift voucher.`,
    );
  }
  return whatsappHref(`Hello, I'd like to buy ${option.whatsappLabel}.`);
}

/** SumUp payment link when set; otherwise null (caller uses API or WhatsApp). */
export function giftOptionSumUpHref(option: GiftAmountOption): string | null {
  return option.sumUpPaymentLink;
}
