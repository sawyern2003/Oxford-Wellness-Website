import { useState } from "react";
import { Link, useLocation } from "wouter";
import FadeIn from "@/components/animations/FadeIn";
import { ProductFace } from "@/components/shop/ProductFace";
import { Button } from "@/components/ui/button";
import { SHOP_PRODUCTS, type ShopProduct } from "@/data/shopProducts";
import { useBreadcrumbSchema } from "@/hooks/useBreadcrumbSchema";
import { useSEO } from "@/hooks/useSEO";
import { useBasket } from "@/lib/basket";

function CatalogueCard({ product }: { product: ShopProduct }) {
  const { addFixedProduct } = useBasket();
  const [, setLocation] = useLocation();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleAdd() {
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
    <li id={product.slug} className="min-w-0 max-w-[20rem] scroll-mt-32">
      <article className="flex h-full flex-col">
        {product.requiresAmountChoice ? (
          <Link href={product.href} className="block group">
            <ProductFace visual={product.visual} compact />
          </Link>
        ) : (
          <div className="block">
            <ProductFace visual={product.visual} compact />
          </div>
        )}
        <div className="mt-5 flex flex-1 flex-col">
          <h2 className="text-2xl text-foreground tracking-tight mb-2">
            {product.requiresAmountChoice ? (
              <Link href={product.href} className="hover:text-primary/90">
                {product.name}
              </Link>
            ) : (
              product.name
            )}
          </h2>
          <p className="text-[15px] text-muted-foreground leading-relaxed mb-3">
            {product.shortLine}
          </p>
          <p className="text-sm font-medium text-foreground mb-5">{product.priceLabel}</p>
          <div className="mt-auto">
            {product.requiresAmountChoice ? (
              <Link href={product.href}>
                <Button className="w-full rounded-full bg-[#293C56] text-white hover:bg-[#293C56]/90 h-11 text-sm font-medium">
                  Choose amount
                </Button>
              </Link>
            ) : (
              <Button
                type="button"
                disabled={pending}
                onClick={handleAdd}
                className="w-full rounded-full bg-[#293C56] text-white hover:bg-[#293C56]/90 h-11 text-sm font-medium"
              >
                {pending ? "Adding…" : "Add to basket"}
              </Button>
            )}
            {error ? (
              <p className="mt-2 text-sm text-destructive" role="alert">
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
        <FadeIn className="max-w-xl pt-12 md:pt-16 pb-10 md:pb-12">
          <h1 className="text-4xl md:text-5xl text-foreground tracking-tight mb-4 leading-[1.18]">
            Shop
          </h1>
          <p className="text-[15px] md:text-base text-muted-foreground leading-relaxed mb-3">
            Items from The Oxford Wellness Doctor, for you or to give.
          </p>
          <p className="text-[15px] md:text-base text-muted-foreground leading-relaxed">
            A gift voucher and selected Obagi skincare are available now.
          </p>
        </FadeIn>

        {/*
          Catalogue grid: auto-fill capped columns so cards stay card-shaped.
          Add products in SHOP_PRODUCTS without changing this layout.
        */}
        <FadeIn>
          <ul
            className="grid gap-8 sm:gap-10 justify-start"
            style={{
              gridTemplateColumns: "repeat(auto-fill, minmax(17.5rem, 20rem))",
            }}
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
