import { useId, useState } from "react";
import { Link, useLocation, useRoute } from "wouter";
import FadeIn from "@/components/animations/FadeIn";
import { ProductFace } from "@/components/shop/ProductFace";
import { Button } from "@/components/ui/button";
import {
  getShopProductBySlug,
  SHOP_DELIVERY_COPY,
  type ShopProduct,
} from "@/data/shopProducts";
import { useBreadcrumbSchema } from "@/hooks/useBreadcrumbSchema";
import { useSEO } from "@/hooks/useSEO";
import { useBasket } from "@/lib/basket";
import { cn } from "@/lib/utils";
import NotFound from "@/pages/not-found";
import ShopGiftVoucher from "@/pages/shop-gift-voucher";

function QuantityStepper({
  id,
  value,
  onChange,
}: {
  id: string;
  value: number;
  onChange: (next: number) => void;
}) {
  return (
    <div className="inline-flex items-stretch border border-border">
      <button
        type="button"
        aria-label="Decrease quantity"
        className="h-11 w-11 text-sm text-foreground hover:bg-muted/60 disabled:opacity-40"
        disabled={value <= 1}
        onClick={() => onChange(Math.max(1, value - 1))}
      >
        −
      </button>
      <input
        id={id}
        type="number"
        min={1}
        max={20}
        value={value}
        onChange={(e) => {
          const next = Math.floor(Number(e.target.value));
          if (!Number.isFinite(next) || next < 1) {
            onChange(1);
            return;
          }
          onChange(Math.min(20, next));
        }}
        className={cn(
          "h-11 w-14 border-x border-border bg-white text-center text-sm text-foreground",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7EA4CD] focus-visible:ring-offset-2",
        )}
        aria-label="Quantity"
      />
      <button
        type="button"
        aria-label="Increase quantity"
        className="h-11 w-11 text-sm text-foreground hover:bg-muted/60 disabled:opacity-40"
        disabled={value >= 20}
        onClick={() => onChange(Math.min(20, value + 1))}
      >
        +
      </button>
    </div>
  );
}

function FixedProductPage({ product }: { product: ShopProduct }) {
  const qtyId = useId();
  const [, setLocation] = useLocation();
  const { addFixedProduct } = useBasket();
  const [quantity, setQuantity] = useState(1);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const brandLine =
    product.visual.kind === "placeholder" ? product.visual.brand : product.brandGroup;

  useBreadcrumbSchema([
    { name: "Shop", path: "/gift-vouchers" },
    { name: product.name, path: product.href },
  ]);
  useSEO({
    title: `${product.name} | Shop | The Oxford Wellness Doctor`,
    description: product.shortLine,
    canonical: `https://www.theoxfordwellnessdoctor.com${product.href}`,
  });

  function handleAdd() {
    setError(null);
    setPending(true);
    const result = addFixedProduct(product.id, quantity);
    setPending(false);
    if (!result.ok) {
      setError(result.error);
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
            <span className="text-foreground">{product.name}</span>
          </p>
        </FadeIn>

        <FadeIn>
          <article
            className="grid gap-10 max-[899px]:pb-12 min-[900px]:grid-cols-2 min-[900px]:gap-16 min-[900px]:items-start min-[900px]:pb-16"
            aria-labelledby="product-name"
          >
            <ProductFace visual={product.visual} />

            <div className="min-w-0">
              <p className="mb-2 text-[11px] font-medium tracking-normal text-muted-foreground">
                {brandLine}
              </p>
              <h1
                id="product-name"
                className="text-3xl md:text-4xl text-foreground tracking-tight mb-3 leading-[1.15]"
              >
                {product.name}
              </h1>
              <p className="text-lg text-foreground mb-2">{product.priceLabel}</p>
              {product.sizeLine ? (
                <p className="text-sm text-muted-foreground mb-7">{product.sizeLine}</p>
              ) : (
                <div className="mb-7" />
              )}

              <div className="mb-5">
                <label htmlFor={qtyId} className="mb-2 block text-sm font-medium text-foreground">
                  Quantity
                </label>
                <QuantityStepper id={qtyId} value={quantity} onChange={setQuantity} />
              </div>

              {error ? (
                <p className="mb-4 text-sm text-destructive" role="alert">
                  {error}
                </p>
              ) : null}

              <Button
                type="button"
                disabled={pending}
                onClick={handleAdd}
                className="mb-8 h-12 w-full rounded-none bg-[#293C56] text-sm font-medium text-white hover:bg-[#293C56]/90"
              >
                {pending ? "Adding…" : "Add to basket"}
              </Button>

              <p className="mb-8 max-w-md text-[15px] leading-relaxed text-muted-foreground">
                {product.description}
              </p>

              {product.howToUse ? (
                <section className="border-t border-border/70 pt-6 mb-6">
                  <h2 className="mb-2 text-sm font-medium text-foreground">How to use</h2>
                  <p className="text-[15px] leading-relaxed text-muted-foreground">
                    {product.howToUse}
                  </p>
                </section>
              ) : null}

              <section className="border-t border-border/70 pt-6">
                <h2 className="mb-2 text-sm font-medium text-foreground">Delivery and collection</h2>
                <p className="text-[15px] leading-relaxed text-muted-foreground">
                  {SHOP_DELIVERY_COPY}
                </p>
              </section>
            </div>
          </article>
        </FadeIn>
      </div>
    </div>
  );
}

export default function ShopProductPage({ slug: slugProp }: { slug?: string }) {
  const [, params] = useRoute("/gift-vouchers/:slug");
  const slug = slugProp ?? params?.slug ?? "";

  if (slug === "gift-voucher") {
    return <ShopGiftVoucher />;
  }
  if (slug === "basket") {
    return <NotFound />;
  }

  const product = getShopProductBySlug(slug);
  if (!product || product.kind !== "fixed") {
    return <NotFound />;
  }

  return <FixedProductPage product={product} />;
}
