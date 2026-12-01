import { useState } from "react";
import { Link, useLocation } from "wouter";
import FadeIn from "@/components/animations/FadeIn";
import { ProductFace } from "@/components/shop/ProductFace";
import { SHOP_PRODUCTS, type ShopProduct } from "@/data/shopProducts";
import { useBreadcrumbSchema } from "@/hooks/useBreadcrumbSchema";
import { useSEO } from "@/hooks/useSEO";
import { useBasket } from "@/lib/basket";
import { cn } from "@/lib/utils";

function CatalogueCard({ product }: { product: ShopProduct }) {
  const { addFixedProduct } = useBasket();
  const [, setLocation] = useLocation();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isVoucher = product.requiresAmountChoice;

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    setError(null);
    setPending(true);
    const result = addFixedProduct(product.id);
    setPending(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setLocation("/gift-vouchers/basket");
  }

  return (
    <li id={product.slug} className="min-w-0 scroll-mt-28">
      <article className="group flex h-full flex-col">
        {isVoucher ? (
          <Link
            href={product.href}
            className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7EA4CD] focus-visible:ring-offset-2 rounded-2xl"
          >
            <ProductFace visual={product.visual} compact />
          </Link>
        ) : (
          <div className="rounded-2xl">
            <ProductFace visual={product.visual} compact />
          </div>
        )}

        <div className="mt-3 flex flex-1 flex-col min-w-0">
          <h2 className="text-[13px] sm:text-sm text-foreground tracking-tight leading-snug mb-1">
            {isVoucher ? (
              <Link href={product.href} className="hover:text-primary/90">
                {product.name}
              </Link>
            ) : (
              product.name
            )}
          </h2>
          <p className="text-[13px] sm:text-sm text-foreground/80 mb-2">{product.priceLabel}</p>

          <div className="mt-auto">
            {isVoucher ? (
              <Link
                href={product.href}
                className={cn(
                  "inline-block text-[12px] sm:text-[13px] font-medium text-[#293C56]",
                  "underline underline-offset-4 decoration-[#293C56]/35 hover:decoration-[#293C56]",
                  "py-1",
                )}
              >
                Choose amount
              </Link>
            ) : (
              <button
                type="button"
                disabled={pending}
                onClick={handleAdd}
                className={cn(
                  "text-left text-[12px] sm:text-[13px] font-medium text-[#293C56]",
                  "underline underline-offset-4 decoration-[#293C56]/35 hover:decoration-[#293C56]",
                  "py-1 disabled:opacity-60",
                )}
              >
                {pending ? "Adding…" : "Add to basket"}
              </button>
            )}
            {error ? (
              <p className="mt-1 text-xs text-destructive" role="alert">
                {error}
              </p>
            ) : null}
          </div>
        </div>
      </article>
    </li>
  );
}

export default function GiftVouchers() {
  useBreadcrumbSchema([{ name: "Shop", path: "/gift-vouchers" }]);
  useSEO({
    title: "Shop | The Oxford Wellness Doctor",
    description:
      "Shop from The Oxford Wellness Doctor. Gift vouchers and Obagi skincare, for you or to give.",
    canonical: "https://www.theoxfordwellnessdoctor.com/gift-vouchers",
  });

  return (
    <div className="pt-28 min-h-screen bg-background">
      <div className="container-page pb-16 md:pb-20">
        <FadeIn className="max-w-xl pt-8 md:pt-10 pb-6 md:pb-8">
          <h1 className="text-3xl md:text-4xl text-foreground tracking-tight mb-2 leading-[1.18]">
            Shop
          </h1>
          <p className="text-[14px] md:text-[15px] text-muted-foreground leading-relaxed">
            Gift vouchers and Obagi skincare from The Oxford Wellness Doctor.
          </p>
        </FadeIn>

        {/*
          Collection grid: 2 cols phone/tablet, 4 cols desktop.
          Even tiles; add further products in SHOP_PRODUCTS only.
        */}
        <FadeIn>
          <ul
            className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-8 sm:gap-x-5 sm:gap-y-10 lg:gap-x-6 lg:gap-y-12"
            aria-label="Shop products"
          >
            {SHOP_PRODUCTS.map((product) => (
              <CatalogueCard key={product.id} product={product} />
            ))}
          </ul>
        </FadeIn>
      </div>
    </div>
  );
}
