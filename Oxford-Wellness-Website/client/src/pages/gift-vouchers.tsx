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
import { whatsappHref } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const CLINIC_EMAIL = "info@theoxfordwellnessdoctor.com";
const QUESTIONS_WHATSAPP = whatsappHref(
  "Hello, I have a question about gift vouchers",
);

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
  const groupName = useId();
  const customInputId = useId();
  const [selectedId, setSelectedId] = useState<GiftAmountOptionId>(DEFAULT_GIFT_AMOUNT_ID);
  const [customRaw, setCustomRaw] = useState("");
  const [customTouched, setCustomTouched] = useState(false);
  const [buying, setBuying] = useState(false);
  const [buyError, setBuyError] = useState<string | null>(null);
  const [showPaidNote, setShowPaidNote] = useState(false);

  useBreadcrumbSchema([{ name: "Gift vouchers", path: "/gift-vouchers" }]);
  useSEO({
    title: "Gift vouchers | The Oxford Wellness Doctor",
    description:
      "Gift a consultation with Dr Inga Taganova, or credit towards consultations and treatments at The Oxford Wellness Doctor in Oxford.",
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

  const description =
    option.kind === "consultation"
      ? "A private consultation with Dr Inga Taganova: time to be heard, and a plan that considers skin, intimate health and women’s health together."
      : "Credit towards consultations and treatments at The Oxford Wellness Doctor.";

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
      <div className="container-page py-12 md:py-16">
        <FadeIn className="max-w-2xl mb-14 md:mb-16">
          <p className="text-[11px] font-medium tracking-normal text-muted-foreground mb-4">
            A gift of care
          </p>
          <h1 className="font-sans font-semibold text-4xl md:text-5xl text-foreground tracking-tight mb-5 leading-snug">
            Gift vouchers
          </h1>
          <p className="text-[15px] md:text-base text-muted-foreground leading-relaxed mb-4">
            Skin, intimate and women’s health are rarely separate. A voucher from The Oxford Wellness
            Doctor gives someone time with Dr Inga Taganova, GP, or credit they can put towards the
            care that fits them.
          </p>
          <p className="text-[15px] text-muted-foreground leading-relaxed">
            Quietly suited to Christmas, or any moment when you want to offer something thoughtful
            rather than hurried.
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

        <FadeIn className="max-w-xl mb-20 md:mb-24">
          <article className="rounded-3xl bg-muted/40 p-7 md:p-8">
            <p className="text-[11px] font-medium tracking-normal text-muted-foreground mb-3">
              Gift voucher
            </p>
            <h2 className="text-3xl md:text-4xl text-foreground tracking-tight mb-3">
              The Oxford Wellness Doctor
            </h2>
            <p className="text-[15px] text-muted-foreground leading-relaxed mb-7">
              {description}
            </p>

            <fieldset className="mb-2">
              <legend className="text-sm font-medium text-foreground mb-3">
                Choose an amount
              </legend>
              <div
                role="radiogroup"
                aria-label="Gift voucher amount"
                className="flex flex-wrap gap-2"
              >
                {GIFT_AMOUNT_OPTIONS.map((opt) => {
                  const itemId = `${groupName}-${opt.id}`;
                  const selected = selectedId === opt.id;
                  return (
                    <label
                      key={opt.id}
                      htmlFor={itemId}
                      className={cn(
                        "inline-flex items-center justify-center rounded-full border px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer",
                        "min-h-10",
                        "has-[:focus-visible]:outline-none has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2",
                        selected
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background text-foreground hover:border-primary/40",
                      )}
                    >
                      <input
                        type="radio"
                        id={itemId}
                        name={groupName}
                        value={opt.id}
                        checked={selected}
                        onChange={() => {
                          setSelectedId(opt.id);
                          setBuyError(null);
                        }}
                        className="sr-only"
                      />
                      {opt.label}
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* Reserved slot so chip → custom/consultation does not shift the Buy button. */}
            <div className="min-h-[5.25rem] mt-4 mb-6">
              {option.kind === "custom" ? (
                <div>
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
                        "w-full h-11 rounded-full border bg-background pl-7 pr-4 text-sm text-foreground",
                        "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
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
              ) : consultationPending ? (
                <p className="text-sm font-medium text-muted-foreground pt-1">
                  Price to be confirmed
                </p>
              ) : option.amountGbp != null ? (
                <p className="text-sm text-muted-foreground pt-1">
                  {formatGbp(option.amountGbp)}
                </p>
              ) : null}
            </div>

            {buyError ? (
              <p className="text-sm text-destructive mb-4" role="alert">
                {buyError}
              </p>
            ) : null}

            <Button
              type="button"
              onClick={() => void handleBuy()}
              disabled={buying}
              className="w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90 h-11 text-sm font-medium"
            >
              {buying ? "Opening checkout…" : "Buy"}
            </Button>
          </article>
        </FadeIn>

        <FadeIn className="max-w-2xl mb-16 md:mb-20">
          <p className="text-[11px] font-medium tracking-normal text-muted-foreground mb-4">
            How it works
          </p>
          <h2 className="font-sans font-semibold text-2xl md:text-3xl text-foreground tracking-tight mb-8">
            Simple from purchase to booking
          </h2>
          <ol className="space-y-6">
            {HOW_IT_WORKS.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="shrink-0 w-7 h-7 rounded-full bg-muted flex items-center justify-center text-xs font-medium text-primary">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-sans font-semibold text-base text-foreground tracking-tight mb-1">
                    {step.title}
                  </h3>
                  <p className="text-[15px] text-muted-foreground leading-relaxed">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </FadeIn>

        <FadeIn className="max-w-2xl mb-16 md:mb-20">
          <h2 className="font-sans font-semibold text-2xl text-foreground tracking-tight mb-4">
            Terms
          </h2>
          <ul className="space-y-2 text-[15px] text-muted-foreground leading-relaxed list-disc pl-5">
            <li>Valid for 12 months from the date of purchase</li>
            <li>Transferable</li>
            <li>Non-refundable</li>
            <li>Cannot be exchanged for cash</li>
            <li>Valid for consultations and treatments at The Oxford Wellness Doctor.</li>
          </ul>
        </FadeIn>

        <FadeIn>
          <div className="rounded-3xl bg-primary text-primary-foreground p-8 md:p-10 max-w-2xl">
            <h2 className="font-sans font-semibold text-2xl tracking-tight mb-3">
              Questions before you buy?
            </h2>
            <p className="text-primary-foreground/75 text-[15px] mb-6 leading-relaxed max-w-xl">
              Message us on WhatsApp, or email{" "}
              <a
                href={`mailto:${CLINIC_EMAIL}`}
                className="underline underline-offset-2 hover:text-white"
              >
                {CLINIC_EMAIL}
              </a>
              .
            </p>
            <a
              href={QUESTIONS_WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="js-whatsapp-cta inline-block"
            >
              <Button className="rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/90 px-7 h-11 text-sm font-medium">
                WhatsApp the clinic
              </Button>
            </a>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
