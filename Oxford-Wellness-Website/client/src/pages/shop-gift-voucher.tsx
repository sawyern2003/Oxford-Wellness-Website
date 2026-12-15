import { useId, useMemo, useState } from "react";
import { Link, useLocation } from "wouter";
import FadeIn from "@/components/animations/FadeIn";
import { ProductMediaStack } from "@/components/shop/ProductFace";
import { Button } from "@/components/ui/button";
import {
  CUSTOM_AMOUNT_MAX_GBP,
  CUSTOM_AMOUNT_MIN_GBP,
  DEFAULT_GIFT_AMOUNT_ID,
  formatGbp,
  getGiftAmountOption,
  GIFT_AMOUNT_OPTIONS,
  parseCustomAmountGbp,
  type GiftAmountOptionId,
} from "@/data/giftVouchers";
import { getShopProduct } from "@/data/shopProducts";
import { useBreadcrumbSchema } from "@/hooks/useBreadcrumbSchema";
import { useSEO } from "@/hooks/useSEO";
import { useBasket } from "@/lib/basket";
import { cn } from "@/lib/utils";

const CLINIC_EMAIL = "info@theoxfordwellnessdoctor.com";

const CREDIT_DESCRIPTION =
  "Credit towards consultations and treatments at The Oxford Wellness Doctor.";
const CONSULTATION_DESCRIPTION =
  "A private consultation with Dr Inga Taganova: time to be heard, and a plan that considers skin, intimate health and women's health together.";

const HOW_IT_WORKS = [
  {
    title: "Choose an amount",
    body: "Select a fixed amount, a custom amount, or a consultation voucher, then add it to your basket.",
  },
  {
    title: "Checkout",
    body: "When card payment is set up, you will pay securely with SumUp from the basket. Until then, checkout opens WhatsApp so the clinic can take payment.",
  },
  {
    title: "Add a personal note",
    body: `Include the recipient’s name and an optional short message by WhatsApp or email to ${CLINIC_EMAIL}.`,
  },
  {
    title: "We send the voucher",
    body: `The clinic emails the voucher from ${CLINIC_EMAIL} within one working day. The recipient books when ready and mentions the voucher.`,
  },
];

const product = getShopProduct("gift-voucher")!;

export default function ShopGiftVoucher() {
  const amountSelectId = useId();
  const customInputId = useId();
  const [, setLocation] = useLocation();
  const { addGiftVoucher } = useBasket();
  const [selectedId, setSelectedId] = useState<GiftAmountOptionId>(DEFAULT_GIFT_AMOUNT_ID);
  const [customRaw, setCustomRaw] = useState("");
  const [customTouched, setCustomTouched] = useState(false);
  const [addError, setAddError] = useState<string | null>(null);

  useBreadcrumbSchema([
    { name: "Shop", path: "/gift-vouchers" },
    { name: "Gift voucher", path: "/gift-vouchers/gift-voucher" },
  ]);
  useSEO({
    title: "Gift voucher | Shop | The Oxford Wellness Doctor",
    description: CREDIT_DESCRIPTION,
    canonical: "https://www.theoxfordwellnessdoctor.com/gift-vouchers/gift-voucher",
  });

  const option = useMemo(() => getGiftAmountOption(selectedId), [selectedId]);
  const customAmount = parseCustomAmountGbp(customRaw);
  const customInvalid =
    option.kind === "custom" && customTouched && customAmount == null;
  const consultationPending =
    option.kind === "consultation" && option.amountGbp == null;
  const amountBlockOpen = option.kind === "custom" || option.kind === "consultation";

  const description =
    option.kind === "consultation" ? CONSULTATION_DESCRIPTION : CREDIT_DESCRIPTION;

  function handleAddToBasket() {
    setAddError(null);
    if (option.kind === "custom") {
      setCustomTouched(true);
    }
    const result = addGiftVoucher({
      amountOptionId: selectedId,
      customAmountGbp: option.kind === "custom" ? customAmount : null,
    });
    if (!result.ok) {
      setAddError(result.error);
      return;
    }
    setLocation("/gift-vouchers/basket");
  }

  return (
    <div className="pt-28 min-h-screen bg-background">
      <div className="container-page pb-16 md:pb-20">
        <FadeIn className="pt-10 md:pt-12 pb-8">
          <p className="text-sm text-muted-foreground mb-6">
            <Link href="/gift-vouchers" className="hover:text-foreground">
              Shop
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="text-foreground">Gift voucher</span>
          </p>
        </FadeIn>

        <FadeIn>
          <article
            className="grid gap-8 max-[899px]:pb-16 min-[900px]:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] min-[900px]:gap-16 min-[900px]:items-center min-[900px]:pb-[5.5rem]"
            aria-labelledby="gift-voucher-name"
          >
            <ProductMediaStack visual={product.visual} gallery={product.gallery} />

            <div className="min-w-0">
              <p className="mb-2 text-[11px] font-medium tracking-normal text-muted-foreground">
                The Oxford Wellness Doctor
              </p>
              <h1
                id="gift-voucher-name"
                className="text-3xl md:text-4xl text-foreground tracking-tight mb-3 leading-[1.15]"
              >
                Gift voucher
              </h1>
              <p className="text-lg text-foreground mb-7">{product.priceLabel}</p>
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
                      setAddError(null);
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

              {/* PR #22: no reserved empty slot. */}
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
                        if (next === "" || /^\d*$/.test(next)) {
                          setCustomRaw(next);
                          setAddError(null);
                          return;
                        }
                        setCustomRaw(next);
                        setCustomTouched(true);
                        setAddError(
                          `Enter a whole-pound amount between ${formatGbp(CUSTOM_AMOUNT_MIN_GBP)} and ${formatGbp(CUSTOM_AMOUNT_MAX_GBP)}.`,
                        );
                      }}
                      onBlur={() => setCustomTouched(true)}
                      aria-invalid={customInvalid || Boolean(addError && option.kind === "custom")}
                      aria-describedby={`${customInputId}-hint`}
                      className={cn(
                        "w-full h-11 rounded-full border bg-white pl-7 pr-4 text-sm text-foreground",
                        "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7EA4CD] focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                        customInvalid || (addError && option.kind === "custom")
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
                      customInvalid || (addError && option.kind === "custom")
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

              {addError ? (
                <p className="text-sm text-destructive mb-4" role="alert">
                  {addError}
                </p>
              ) : null}

              <Button
                type="button"
                onClick={handleAddToBasket}
                className="w-full max-w-sm rounded-none bg-[#293C56] text-white hover:bg-[#293C56]/90 h-12 text-sm font-medium"
              >
                Add to basket
              </Button>
            </div>
          </article>
        </FadeIn>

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
              From basket to booking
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
