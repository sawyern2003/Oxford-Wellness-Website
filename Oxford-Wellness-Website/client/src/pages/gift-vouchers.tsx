import { useEffect, useId, useMemo, useState } from "react";
import FadeIn from "@/components/animations/FadeIn";
import { Button } from "@/components/ui/button";
import {
  CUSTOM_AMOUNT_MAX_GBP,
  CUSTOM_AMOUNT_MIN_GBP,
  DEFAULT_GIFT_AMOUNT_ID,
  formatGbp,
  getGiftAmountOption,
  giftOptionSumUpHref,
  giftOptionWhatsAppHref,
  GIFT_AMOUNT_OPTIONS,
  parseCustomAmountGbp,
  type GiftAmountOptionId,
} from "@/data/giftVouchers";
import { useBreadcrumbSchema } from "@/hooks/useBreadcrumbSchema";
import { useSEO } from "@/hooks/useSEO";
import { cn } from "@/lib/utils";

const CLINIC_EMAIL = "info@theoxfordwellnessdoctor.com";

const CREDIT_DESCRIPTION =
  "Credit towards consultations and treatments at The Oxford Wellness Doctor.";
const CONSULTATION_DESCRIPTION =
  "A private consultation with Dr Inga Taganova: time to be heard, and a plan that considers skin, intimate health and women's health together.";

const HOW_IT_WORKS = [
  {
    title: "Choose and pay",
    body: "Select an amount and pay securely with SumUp. While payment is being set up, you can message us on WhatsApp instead.",
  },
  {
    title: "Add a personal note",
    body: `Include the recipient’s name and an optional short message in the SumUp payment note, or send them by WhatsApp or email to ${CLINIC_EMAIL}.`,
  },
  {
    title: "We send the voucher",
    body: `The clinic emails the voucher from ${CLINIC_EMAIL} within one working day.`,
  },
  {
    title: "They book when ready",
    body: "The recipient books online or by WhatsApp and mentions the voucher when they arrange their visit.",
  },
];

function paidFromSearch(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return new URLSearchParams(window.location.search).get("paid") === "1";
  } catch {
    return false;
  }
}

export default function GiftVouchers() {
  const amountSelectId = useId();
  const customInputId = useId();
  const [selectedId, setSelectedId] = useState<GiftAmountOptionId>(DEFAULT_GIFT_AMOUNT_ID);
  const [customRaw, setCustomRaw] = useState("");
  const [customTouched, setCustomTouched] = useState(false);
  const [buying, setBuying] = useState(false);
  const [buyError, setBuyError] = useState<string | null>(null);
  const [showPaidNote, setShowPaidNote] = useState(false);

  useBreadcrumbSchema([{ name: "Shop", path: "/gift-vouchers" }]);
  useSEO({
    title: "Shop | The Oxford Wellness Doctor",
    description:
      "A gift voucher is available, for consultations and treatments at The Oxford Wellness Doctor. You can use it yourself, or give it.",
    canonical: "https://www.theoxfordwellnessdoctor.com/gift-vouchers",
  });

  useEffect(() => {
    setShowPaidNote(paidFromSearch());
  }, []);

  const option = useMemo(() => getGiftAmountOption(selectedId), [selectedId]);
  const customAmount = parseCustomAmountGbp(customRaw);
  const customInvalid =
    option.kind === "custom" && customTouched && customAmount == null;
  const consultationPending =
    option.kind === "consultation" && option.amountGbp == null;
  const amountBlockOpen = option.kind === "custom" || option.kind === "consultation";

  const description =
    option.kind === "consultation" ? CONSULTATION_DESCRIPTION : CREDIT_DESCRIPTION;

  async function handleBuy() {
    setBuyError(null);

    if (option.kind === "custom") {
      setCustomTouched(true);
      if (customAmount == null) {
        setBuyError(
          `Enter a whole-pound amount between ${formatGbp(CUSTOM_AMOUNT_MIN_GBP)} and ${formatGbp(CUSTOM_AMOUNT_MAX_GBP)}.`,
        );
        return;
      }

      setBuying(true);
      try {
        const res = await fetch("/api/sumup-checkout", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ amount: customAmount }),
        });
        if (res.ok) {
          const data = (await res.json()) as { checkoutUrl?: string };
          if (data.checkoutUrl) {
            window.location.href = data.checkoutUrl;
            return;
          }
        }
      } catch {
        // Fall through to WhatsApp.
      } finally {
        setBuying(false);
      }

      window.location.href = giftOptionWhatsAppHref(option, customAmount);
      return;
    }

    const sumUp = giftOptionSumUpHref(option);
    if (sumUp) {
      window.location.href = sumUp;
      return;
    }

    window.location.href = giftOptionWhatsAppHref(option);
  }

  return (
    <div className="pt-28 min-h-screen bg-background">
      <div className="container-page pb-16 md:pb-20">
        <FadeIn className="max-w-xl pt-12 md:pt-16 pb-10 md:pb-12">
          <h1 className="text-4xl md:text-5xl text-foreground tracking-tight mb-4 leading-[1.18]">
            Shop
          </h1>
          <p className="text-[15px] md:text-base text-muted-foreground leading-relaxed mb-3">
            A gift voucher is available, for consultations and treatments at The Oxford Wellness
            Doctor.
          </p>
          <p className="text-[15px] md:text-base text-muted-foreground leading-relaxed">
            You can use it yourself, or give it.
          </p>
        </FadeIn>

        {showPaidNote ? (
          <FadeIn className="max-w-xl mb-10">
            <div
              role="status"
              className="rounded-3xl border border-border bg-muted/40 px-6 py-5 text-[15px] text-foreground leading-relaxed"
            >
              Thank you. Your payment was received. We will email the voucher from {CLINIC_EMAIL}{" "}
              within one working day.
            </div>
          </FadeIn>
        ) : null}

        {/*
          Product bands stack full-width. Add further <article> siblings later
          without changing the page grid.
        */}
        <section className="flex flex-col" aria-label="Shop products">
          <FadeIn>
            <article
              className="grid gap-8 max-[899px]:pb-16 min-[900px]:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] min-[900px]:gap-16 min-[900px]:items-center min-[900px]:pb-[5.5rem]"
              aria-labelledby="gift-voucher-name"
            >
              <div
                className="flex flex-col items-start justify-center rounded-3xl bg-[#293C56] text-[#F5ECDC] min-h-64 px-8 py-9 min-[900px]:min-h-[22rem] min-[900px]:px-10 min-[900px]:py-11"
                aria-hidden="true"
              >
                <img
                  src="/brand/lockup-compact-cream.svg"
                  alt=""
                  width={212}
                  height={48}
                  className="block h-12 w-[212px] mb-7"
                />
                <p className="m-0 font-serif text-[2rem] min-[900px]:text-[2.5rem] leading-[1.15] tracking-tight text-[#F5ECDC]">
                  Gift voucher
                </p>
              </div>

              <div className="min-w-0">
                <h2
                  id="gift-voucher-name"
                  className="text-4xl md:text-[2.75rem] text-foreground tracking-tight mb-3 leading-[1.15] max-[899px]:sr-only"
                >
                  Gift voucher
                </h2>
                <p className="text-[15px] text-muted-foreground leading-relaxed mb-7 max-w-md">
                  {description}
                </p>

                <div className={cn(amountBlockOpen ? "mb-2" : "mb-6")}>
                  <label
                    htmlFor={amountSelectId}
                    className="block text-sm font-medium text-foreground mb-3"
                  >
                    Choose an amount
                  </label>
                  <div className="relative max-w-sm">
                    <select
                      id={amountSelectId}
                      value={selectedId}
                      onChange={(e) => {
                        setSelectedId(e.target.value as GiftAmountOptionId);
                        setBuyError(null);
                      }}
                      className={cn(
                        "w-full h-11 appearance-none rounded-full border border-border bg-white",
                        "pl-5 pr-11 text-sm text-foreground",
                        "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7EA4CD] focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                      )}
                    >
                      {GIFT_AMOUNT_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <span
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                      aria-hidden
                    >
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path
                          d="M3.5 5.25 7 8.75l3.5-3.5"
                          stroke="currentColor"
                          strokeWidth="1.25"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </div>
                </div>

                {/* PR #22: no reserved empty slot. Custom / consultation only when selected. */}
                {option.kind === "custom" ? (
                  <div className="mt-4 mb-6">
                    <label
                      htmlFor={customInputId}
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Amount in pounds
                    </label>
                    <div className="relative max-w-[12rem]">
                      <span
                        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground"
                        aria-hidden
                      >
                        £
                      </span>
                      <input
                        id={customInputId}
                        type="text"
                        inputMode="numeric"
                        autoComplete="off"
                        value={customRaw}
                        onChange={(e) => {
                          const next = e.target.value;
                          // Keep raw text so decimals like "50.5" stay visible and fail validation
                          // instead of stripping the dot into "505".
                          if (next === "" || /^\d*$/.test(next)) {
                            setCustomRaw(next);
                            setBuyError(null);
                            return;
                          }
                          setCustomRaw(next);
                          setCustomTouched(true);
                          setBuyError(
                            `Enter a whole-pound amount between ${formatGbp(CUSTOM_AMOUNT_MIN_GBP)} and ${formatGbp(CUSTOM_AMOUNT_MAX_GBP)}.`,
                          );
                        }}
                        onBlur={() => setCustomTouched(true)}
                        aria-invalid={customInvalid || Boolean(buyError && option.kind === "custom")}
                        aria-describedby={`${customInputId}-hint`}
                        className={cn(
                          "w-full h-11 rounded-full border bg-white pl-7 pr-4 text-sm text-foreground",
                          "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7EA4CD] focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                          customInvalid || (buyError && option.kind === "custom")
                            ? "border-destructive"
                            : "border-border",
                        )}
                        placeholder={`${CUSTOM_AMOUNT_MIN_GBP}`}
                      />
                    </div>
                    <p
                      id={`${customInputId}-hint`}
                      className={cn(
                        "mt-2 text-xs leading-relaxed",
                        customInvalid || (buyError && option.kind === "custom")
                          ? "text-destructive"
                          : "text-muted-foreground",
                      )}
                    >
                      Whole pounds from {formatGbp(CUSTOM_AMOUNT_MIN_GBP)} to{" "}
                      {formatGbp(CUSTOM_AMOUNT_MAX_GBP)}.
                    </p>
                  </div>
                ) : null}

                {consultationPending ? (
                  <p className="mt-4 mb-6 text-sm font-medium text-muted-foreground">
                    Price to be confirmed
                  </p>
                ) : null}

                {buyError ? (
                  <p className="text-sm text-destructive mb-4" role="alert">
                    {buyError}
                  </p>
                ) : null}

                <Button
                  type="button"
                  onClick={() => void handleBuy()}
                  disabled={buying}
                  className="w-full max-w-sm rounded-full bg-[#293C56] text-white hover:bg-[#293C56]/90 h-11 text-sm font-medium"
                >
                  {buying ? "Opening checkout…" : "Buy"}
                </Button>
              </div>
            </article>
          </FadeIn>
        </section>

        <FadeIn>
          <section
            className="border-t border-border pt-12 md:pt-16 pb-4 md:pb-8 max-w-4xl"
            aria-labelledby="how-heading"
          >
            <p className="text-[11px] font-medium tracking-normal text-muted-foreground mb-4">
              How it works
            </p>
            <h2
              id="how-heading"
              className="text-2xl md:text-3xl text-foreground tracking-tight mb-8 md:mb-10"
            >
              Simple from purchase to booking
            </h2>
            <ol className="grid gap-6 min-[900px]:grid-cols-2 min-[900px]:gap-x-12 min-[900px]:gap-y-8">
              {HOW_IT_WORKS.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span className="shrink-0 mt-0.5 w-7 h-7 rounded-full bg-muted flex items-center justify-center text-xs font-medium text-primary">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-xl text-foreground tracking-tight mb-1">{step.title}</h3>
                    <p className="text-[15px] text-muted-foreground leading-relaxed">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </FadeIn>
      </div>
    </div>
  );
}
