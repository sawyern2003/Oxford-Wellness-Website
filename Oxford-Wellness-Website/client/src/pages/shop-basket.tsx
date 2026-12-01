import { useEffect, useState } from "react";
import { Link } from "wouter";
import FadeIn from "@/components/animations/FadeIn";
import { Button } from "@/components/ui/button";
import {
  CUSTOM_AMOUNT_MAX_GBP,
  CUSTOM_AMOUNT_MIN_GBP,
  giftOptionSumUpHref,
  getGiftAmountOption,
} from "@/data/giftVouchers";
import { formatShopGbp } from "@/data/shopProducts";
import { useBreadcrumbSchema } from "@/hooks/useBreadcrumbSchema";
import { useSEO } from "@/hooks/useSEO";
import { useBasket } from "@/lib/basket";
import { cn } from "@/lib/utils";

function paidFromSearch(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return new URLSearchParams(window.location.search).get("paid") === "1";
  } catch {
    return false;
  }
}

export default function ShopBasket() {
  const {
    lines,
    itemCount,
    pricedTotalGbp,
    hasUnpricedLine,
    totalIsWholePounds,
    hydrated,
    setQuantity,
    removeLine,
    clear,
    whatsappCheckoutHref,
  } = useBasket();
  const [checkingOut, setCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [showPaidNote, setShowPaidNote] = useState(false);

  useBreadcrumbSchema([
    { name: "Shop", path: "/gift-vouchers" },
    { name: "Basket", path: "/gift-vouchers/basket" },
  ]);
  useSEO({
    title: "Basket | Shop | The Oxford Wellness Doctor",
    description: "Your basket at The Oxford Wellness Doctor shop.",
    canonical: "https://www.theoxfordwellnessdoctor.com/gift-vouchers/basket",
  });

  useEffect(() => {
    setShowPaidNote(paidFromSearch());
  }, []);

  async function handleCheckout() {
    setCheckoutError(null);
    if (lines.length === 0) return;

    // Unpriced lines (e.g. consultation until fee is set) cannot take card payment.
    if (hasUnpricedLine || pricedTotalGbp == null) {
      window.location.href = whatsappCheckoutHref();
      return;
    }

    // Single fixed gift voucher with a SumUp payment link and qty 1: use that link.
    if (lines.length === 1 && lines[0].quantity === 1) {
      const only = lines[0];
      if (
        only.productId === "gift-voucher" &&
        only.amountOptionId &&
        only.amountOptionId !== "custom"
      ) {
        const option = getGiftAmountOption(only.amountOptionId);
        const sumUp = giftOptionSumUpHref(option);
        if (sumUp) {
          window.location.href = sumUp;
          return;
        }
      }
    }

    // Hosted Checkout API currently accepts whole pounds only (custom voucher path).
    // Obagi prices include pence, so fall back honestly to WhatsApp for those totals.
    if (
      !totalIsWholePounds ||
      pricedTotalGbp < CUSTOM_AMOUNT_MIN_GBP ||
      pricedTotalGbp > CUSTOM_AMOUNT_MAX_GBP
    ) {
      window.location.href = whatsappCheckoutHref();
      return;
    }

    setCheckingOut(true);
    try {
      const res = await fetch("/api/sumup-checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ amount: pricedTotalGbp }),
      });
      if (res.ok) {
        const data = (await res.json()) as { checkoutUrl?: string };
        if (data.checkoutUrl) {
          clear();
          window.location.href = data.checkoutUrl;
          return;
        }
      }
    } catch {
      // Fall through to WhatsApp.
    } finally {
      setCheckingOut(false);
    }

    setCheckoutError(
      "Card payment is not available yet. Continue on WhatsApp and the clinic will take payment.",
    );
    window.location.href = whatsappCheckoutHref();
  }

  return (
    <div className="pt-28 min-h-screen bg-background">
      <div className="container-page pb-16 md:pb-20">
        <FadeIn className="max-w-2xl pt-12 md:pt-16 pb-10">
          <p className="text-sm text-muted-foreground mb-6">
            <Link href="/gift-vouchers" className="hover:text-foreground">
              Shop
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="text-foreground">Basket</span>
          </p>
          <h1 className="text-4xl md:text-5xl text-foreground tracking-tight mb-4 leading-[1.18]">
            Basket
          </h1>
          <p className="text-[15px] text-muted-foreground leading-relaxed">
            {hydrated
              ? itemCount === 0
                ? "Your basket is empty."
                : `${itemCount} ${itemCount === 1 ? "item" : "items"}`
              : "Loading your basket…"}
          </p>
        </FadeIn>

        {showPaidNote ? (
          <FadeIn className="max-w-2xl mb-10">
            <div
              role="status"
              className="rounded-3xl border border-border bg-muted/40 px-6 py-5 text-[15px] text-foreground leading-relaxed"
            >
              Thank you. Your payment was received. We will email the voucher from
              info@theoxfordwellnessdoctor.com within one working day.
            </div>
          </FadeIn>
        ) : null}

        <FadeIn className="max-w-2xl">
          {!hydrated ? null : lines.length === 0 ? (
            <div className="pb-8">
              <Link href="/gift-vouchers">
                <Button className="rounded-full bg-[#293C56] text-white hover:bg-[#293C56]/90 h-11 px-7 text-sm font-medium">
                  Continue shopping
                </Button>
              </Link>
            </div>
          ) : (
            <>
              <ul className="divide-y divide-border border-t border-border">
                {lines.map((line) => (
                  <li
                    key={line.lineKey}
                    className="py-6 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-lg text-foreground tracking-tight mb-1">
                        {line.productName}
                      </p>
                      <p className="text-sm text-muted-foreground mb-1">
                        {line.variantLabel}
                        {line.amountGbp == null ? " · Price to be confirmed" : null}
                      </p>
                      <p className="text-sm font-medium text-foreground">
                        {line.amountGbp == null
                          ? "To be confirmed"
                          : formatShopGbp(line.amountGbp * line.quantity)}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <label className="sr-only" htmlFor={`qty-${line.lineKey}`}>
                        Quantity for {line.productName} {line.variantLabel}
                      </label>
                      <input
                        id={`qty-${line.lineKey}`}
                        type="number"
                        min={1}
                        max={99}
                        value={line.quantity}
                        onChange={(e) => {
                          const n = Number(e.target.value);
                          if (!Number.isFinite(n)) return;
                          setQuantity(line.lineKey, n);
                        }}
                        className={cn(
                          "w-16 h-10 rounded-full border border-border bg-white px-3 text-sm text-center text-foreground",
                          "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7EA4CD] focus-visible:ring-offset-2",
                        )}
                      />
                      <button
                        type="button"
                        onClick={() => removeLine(line.lineKey)}
                        className="text-sm text-muted-foreground hover:text-foreground underline-offset-2 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="border-t border-border pt-6 mt-2 mb-8">
                <div className="flex justify-between items-baseline gap-4 mb-2">
                  <p className="text-sm font-medium text-foreground">Total</p>
                  <p className="text-lg font-medium text-foreground">
                    {pricedTotalGbp == null
                      ? "To be confirmed"
                      : formatShopGbp(pricedTotalGbp)}
                  </p>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed max-w-md mb-6">
                  {hasUnpricedLine
                    ? "One or more items need a price confirmed with the clinic. Checkout continues on WhatsApp."
                    : "Card payment opens when SumUp is configured for the basket total. Until then, checkout continues on WhatsApp."}
                </p>

                {checkoutError ? (
                  <p className="text-sm text-destructive mb-4" role="alert">
                    {checkoutError}
                  </p>
                ) : null}

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    type="button"
                    onClick={() => void handleCheckout()}
                    disabled={checkingOut}
                    className="rounded-full bg-[#293C56] text-white hover:bg-[#293C56]/90 h-11 px-7 text-sm font-medium"
                  >
                    {checkingOut ? "Opening checkout…" : "Checkout"}
                  </Button>
                  <Link href="/gift-vouchers">
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full sm:w-auto rounded-full h-11 px-7 text-sm font-medium"
                    >
                      Continue shopping
                    </Button>
                  </Link>
                </div>
              </div>
            </>
          )}
        </FadeIn>
      </div>
    </div>
  );
}
