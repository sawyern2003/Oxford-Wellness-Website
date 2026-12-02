import { useMemo, useState } from "react";
import { Link } from "wouter";
import FadeIn from "@/components/animations/FadeIn";
import { ProductFace } from "@/components/shop/ProductFace";
import {
  featuredSortIndex,
  SHOP_BRAND_FILTERS,
  SHOP_PRODUCTS,
  sortPriceGbp,
  type ShopBrandGroup,
  type ShopProduct,
} from "@/data/shopProducts";
import { useBreadcrumbSchema } from "@/hooks/useBreadcrumbSchema";
import { useSEO } from "@/hooks/useSEO";
import { cn } from "@/lib/utils";

type SortKey = "featured" | "price-asc" | "price-desc" | "name-asc";

function CatalogueCard({ product }: { product: ShopProduct }) {
  const brandLine =
    product.visual.kind === "placeholder"
      ? product.visual.brand
      : product.brandGroup === "Gift voucher"
        ? "The Oxford Wellness Doctor"
        : product.brandGroup;

  return (
    <li className="min-w-0">
      <Link
        href={product.href}
        className={cn(
          "group block focus-visible:outline-none",
          "focus-visible:ring-2 focus-visible:ring-[#7EA4CD] focus-visible:ring-offset-4",
        )}
      >
        <ProductFace visual={product.visual} compact />
        <div className="mt-4 px-1 text-center">
          <p className="m-0 mb-1 text-[11px] font-medium tracking-normal text-muted-foreground">
            {brandLine}
          </p>
          <h2 className="m-0 text-[13px] sm:text-sm text-foreground tracking-tight leading-snug font-normal">
            {product.name}
          </h2>
          <p className="m-0 mt-1.5 text-[13px] sm:text-sm text-muted-foreground">
            {product.priceLabel}
          </p>
        </div>
      </Link>
    </li>
  );
}

function sortProducts(products: ShopProduct[], sort: SortKey): ShopProduct[] {
  const next = [...products];
  switch (sort) {
    case "price-asc":
      return next.sort((a, b) => sortPriceGbp(a) - sortPriceGbp(b) || a.name.localeCompare(b.name));
    case "price-desc":
      return next.sort((a, b) => sortPriceGbp(b) - sortPriceGbp(a) || a.name.localeCompare(b.name));
    case "name-asc":
      return next.sort((a, b) => a.name.localeCompare(b.name));
    case "featured":
    default:
      return next.sort((a, b) => featuredSortIndex(a) - featuredSortIndex(b));
  }
}

export default function GiftVouchers() {
  const [sort, setSort] = useState<SortKey>("featured");
  const [brand, setBrand] = useState<"All" | ShopBrandGroup>("All");

  useBreadcrumbSchema([{ name: "Shop", path: "/gift-vouchers" }]);
  useSEO({
    title: "Shop | The Oxford Wellness Doctor",
    description:
      "Shop from The Oxford Wellness Doctor. Gift vouchers, Skinade, and Obagi skincare.",
    canonical: "https://www.theoxfordwellnessdoctor.com/gift-vouchers",
  });

  const visible = useMemo(() => {
    const filtered =
      brand === "All"
        ? SHOP_PRODUCTS
        : SHOP_PRODUCTS.filter((product) => product.brandGroup === brand);
    return sortProducts(filtered, sort);
  }, [brand, sort]);

  const countLabel = `${visible.length} product${visible.length === 1 ? "" : "s"}`;

  return (
    <div className="pt-28 min-h-screen bg-background">
      <div className="container-page pb-20 md:pb-24">
        <FadeIn className="max-w-xl pt-10 md:pt-12 pb-8 md:pb-10">
          <h1 className="text-3xl md:text-4xl text-foreground tracking-tight leading-[1.18]">
            Shop
          </h1>
        </FadeIn>

        <FadeIn>
          <div className="mb-10 md:mb-12 flex flex-col gap-4 border-y border-border/60 py-3.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <p className="text-sm text-muted-foreground tabular-nums">{countLabel}</p>
              <label className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                <span className="sr-only">Filter by brand</span>
                <select
                  value={brand}
                  onChange={(e) => setBrand(e.target.value as "All" | ShopBrandGroup)}
                  className={cn(
                    "h-9 appearance-none rounded-none border-0 bg-transparent pr-6 text-sm text-foreground",
                    "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7EA4CD] focus-visible:ring-offset-2",
                  )}
                  aria-label="Filter by brand"
                >
                  {SHOP_BRAND_FILTERS.map((option) => (
                    <option key={option} value={option}>
                      {option === "All" ? "All brands" : option}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="inline-flex items-center gap-2 text-sm text-muted-foreground sm:justify-end">
              <span>Sort</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className={cn(
                  "h-9 appearance-none rounded-none border-0 bg-transparent pr-6 text-sm text-foreground",
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7EA4CD] focus-visible:ring-offset-2",
                )}
                aria-label="Sort products"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price, low to high</option>
                <option value="price-desc">Price, high to low</option>
                <option value="name-asc">A to Z</option>
              </select>
            </label>
          </div>
        </FadeIn>

        <FadeIn>
          {visible.length === 0 ? (
            <p className="text-sm text-muted-foreground">No products in this filter.</p>
          ) : (
            <ul
              className="grid grid-cols-2 gap-x-5 gap-y-12 sm:gap-x-8 sm:gap-y-14 lg:grid-cols-4 lg:gap-x-10 lg:gap-y-16"
              aria-label="Shop products"
            >
              {visible.map((product) => (
                <CatalogueCard key={product.id} product={product} />
              ))}
            </ul>
          )}
        </FadeIn>
      </div>
    </div>
  );
}
