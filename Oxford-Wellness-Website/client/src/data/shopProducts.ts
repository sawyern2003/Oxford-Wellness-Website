/**
 * Shop catalogue for /gift-vouchers.
 *
 * Obagi prices are Skin Station everyday prices (not Healthxchange RRP).
 * Skinade 30 Day Supply is listed at Skinade's own UK price (£129.99).
 * Gift voucher uses real product photos. Obagi / Skinade cards still use
 * cream typographic placeholders until compressed official pack shots
 * are supplied (do not hotlink or scrape).
 */

import { formatGbp } from "@/data/giftVouchers";

export type ShopProductId =
  | "gift-voucher"
  | "skinade-30-day-supply"
  | "obagi-hydrate-48g"
  | "obagi-daily-hydro-drops-30ml"
  | "obagi-rebalance-barrier-48g"
  | "obagi-professional-c-15-30ml"
  | "obagi-elastiderm-eye-15g"
  | "obagi-sun-shield-mineral-spf50-85g";

export type ShopBrandGroup = "Gift voucher" | "Obagi" | "Skinade";

export type ShopProductFace = {
  kind: "navy-lockup";
  title: string;
};

export type ShopProductPhoto = {
  kind: "photo";
  /** Fallback WebP (usually the 600px file). */
  src: string;
  alt: string;
  width: number;
  height: number;
  avifSrcSet?: string;
  webpSrcSet?: string;
  sizes?: string;
};

/** Cream typographic tile when no pack shot has been supplied yet. */
export type ShopProductPlaceholder = {
  kind: "placeholder";
  brand: string;
  title: string;
};

export type ShopProductVisual = ShopProductFace | ShopProductPhoto | ShopProductPlaceholder;

export type ShopProductKind = "gift-voucher" | "fixed";

export interface ShopProduct {
  id: ShopProductId;
  slug: string;
  name: string;
  /** Brand / group label for filters and the small line above the name. */
  brandGroup: ShopBrandGroup;
  /** One short line under the name on the product page. */
  shortLine: string;
  /** Size / pack line on the product page (e.g. "30 x 150ml bottles"). */
  sizeLine: string | null;
  /** Longer factual description for the product page. */
  description: string;
  /** Optional how-to-use copy when we have real data. */
  howToUse: string | null;
  /** Catalogue price line. */
  priceLabel: string;
  href: string;
  visual: ShopProductVisual;
  /** Extra photos on the product page (after the main visual). */
  gallery?: ShopProductPhoto[];
  kind: ShopProductKind;
  /** Fixed retail price in GBP. Null for gift-voucher (amount chosen on product page). */
  priceGbp: number | null;
  /** Supplier SKU when known. */
  sku: string | null;
  /** When true, amount is chosen on the product page before Add to basket. */
  requiresAmountChoice: boolean;
}

const GIFT_VOUCHER_ENVELOPE: ShopProductPhoto = {
  kind: "photo",
  src: "/images/shop/gift-voucher-envelope-600.webp",
  alt: "The Oxford Wellness Doctor gift voucher in a navy envelope",
  width: 1200,
  height: 1200,
  avifSrcSet:
    "/images/shop/gift-voucher-envelope-600.avif 600w, /images/shop/gift-voucher-envelope-1200.avif 1200w",
  webpSrcSet:
    "/images/shop/gift-voucher-envelope-600.webp 600w, /images/shop/gift-voucher-envelope-1200.webp 1200w",
  sizes: "(min-width: 900px) 36vw, 92vw",
};

const GIFT_VOUCHER_CARD_HELD: ShopProductPhoto = {
  kind: "photo",
  src: "/images/shop/gift-voucher-card-held-600.webp",
  alt: "The Oxford Wellness Doctor gift voucher card held in a navy envelope",
  width: 1200,
  height: 1200,
  avifSrcSet:
    "/images/shop/gift-voucher-card-held-600.avif 600w, /images/shop/gift-voucher-card-held-1200.avif 1200w",
  webpSrcSet:
    "/images/shop/gift-voucher-card-held-600.webp 600w, /images/shop/gift-voucher-card-held-1200.webp 1200w",
  sizes: "(min-width: 900px) 36vw, 92vw",
};

function placeholder(brand: string, title: string): ShopProductPlaceholder {
  return {
    kind: "placeholder",
    brand,
    title,
  };
}

function formatShopPrice(amount: number): string {
  return `£${amount.toLocaleString("en-GB", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: "gift-voucher",
    slug: "gift-voucher",
    name: "Gift voucher",
    brandGroup: "Gift voucher",
    shortLine: "Credit towards consultations and treatments at The Oxford Wellness Doctor.",
    sizeLine: null,
    description:
      "Credit towards consultations and treatments at The Oxford Wellness Doctor. Choose an amount on the next step.",
    howToUse: null,
    priceLabel: `From ${formatGbp(100)}`,
    href: "/gift-vouchers/gift-voucher",
    visual: GIFT_VOUCHER_ENVELOPE,
    gallery: [GIFT_VOUCHER_CARD_HELD],
    kind: "gift-voucher",
    priceGbp: null,
    sku: null,
    requiresAmountChoice: true,
  },
  {
    id: "skinade-30-day-supply",
    slug: "skinade-30-day-supply",
    name: "Skinade 30 Day Supply",
    brandGroup: "Skinade",
    shortLine: "Peach and mangosteen flavoured collagen drink.",
    sizeLine: "30 x 150ml bottles",
    description:
      "A peach and mangosteen flavoured collagen drink. Each bottle provides 7000mg hydrolysed marine collagen with vitamin C and B vitamins. One bottle a day. Suitable for pescatarians.",
    howToUse: "Drink one 150ml bottle a day. Best taken chilled.",
    priceLabel: formatShopPrice(129.99),
    href: "/gift-vouchers/skinade-30-day-supply",
    visual: placeholder("Skinade", "30 Day Supply"),
    kind: "fixed",
    priceGbp: 129.99,
    sku: null,
    requiresAmountChoice: false,
  },
  {
    id: "obagi-hydrate-48g",
    slug: "obagi-hydrate-48g",
    name: "Obagi Hydrate 48g",
    brandGroup: "Obagi",
    shortLine: "A light moisturiser for everyday comfort.",
    sizeLine: "48g",
    description: "A light moisturiser for everyday comfort.",
    howToUse: "Apply a small amount to clean skin as needed.",
    priceLabel: formatShopPrice(59.8),
    href: "/gift-vouchers/obagi-hydrate-48g",
    visual: placeholder("Obagi", "Hydrate 48g"),
    kind: "fixed",
    priceGbp: 59.8,
    sku: "HYD048OBA01",
    requiresAmountChoice: false,
  },
  {
    id: "obagi-daily-hydro-drops-30ml",
    slug: "obagi-daily-hydro-drops-30ml",
    name: "Obagi Daily Hydro-Drops Facial Serum 30ml",
    brandGroup: "Obagi",
    shortLine: "A hydrating serum for morning or evening.",
    sizeLine: "30ml",
    description: "A hydrating serum for morning or evening.",
    howToUse: "Apply a few drops to clean skin morning or evening.",
    priceLabel: formatShopPrice(92),
    href: "/gift-vouchers/obagi-daily-hydro-drops-30ml",
    visual: placeholder("Obagi", "Hydro-Drops 30ml"),
    kind: "fixed",
    priceGbp: 92,
    sku: "HYDROPOBA04",
    requiresAmountChoice: false,
  },
  {
    id: "obagi-rebalance-barrier-48g",
    slug: "obagi-rebalance-barrier-48g",
    name: "Obagi Rebalance Skin Barrier Cream 48g",
    brandGroup: "Obagi",
    shortLine: "A cream for comfort when skin feels unsettled.",
    sizeLine: "48g",
    description: "A cream for comfort when skin feels unsettled.",
    howToUse: "Apply a small amount to clean skin as needed.",
    priceLabel: formatShopPrice(92),
    href: "/gift-vouchers/obagi-rebalance-barrier-48g",
    visual: placeholder("Obagi", "Rebalance 48g"),
    kind: "fixed",
    priceGbp: 92,
    sku: "REBOBA02",
    requiresAmountChoice: false,
  },
  {
    id: "obagi-professional-c-15-30ml",
    slug: "obagi-professional-c-15-30ml",
    name: "Obagi Professional-C Serum 15% 30ml",
    brandGroup: "Obagi",
    shortLine: "A vitamin C serum for daytime use.",
    sizeLine: "30ml",
    description: "A vitamin C serum for daytime use.",
    howToUse: "Apply a few drops to clean skin in the morning, then sunscreen.",
    priceLabel: formatShopPrice(133.4),
    href: "/gift-vouchers/obagi-professional-c-15-30ml",
    visual: placeholder("Obagi", "Professional-C 15%"),
    kind: "fixed",
    priceGbp: 133.4,
    sku: "PRO015OBA03",
    requiresAmountChoice: false,
  },
  {
    id: "obagi-elastiderm-eye-15g",
    slug: "obagi-elastiderm-eye-15g",
    name: "Obagi ELASTIderm Eye Cream 15g",
    brandGroup: "Obagi",
    shortLine: "An eye cream for the delicate eye area.",
    sizeLine: "15g",
    description: "An eye cream for the delicate eye area.",
    howToUse: "Pat a small amount around the eye area morning and evening.",
    priceLabel: formatShopPrice(115),
    href: "/gift-vouchers/obagi-elastiderm-eye-15g",
    visual: placeholder("Obagi", "ELASTIderm Eye 15g"),
    kind: "fixed",
    priceGbp: 115,
    sku: "EYE015OBA02",
    requiresAmountChoice: false,
  },
  {
    id: "obagi-sun-shield-mineral-spf50-85g",
    slug: "obagi-sun-shield-mineral-spf50-85g",
    name: "Obagi Sun Shield Mineral SPF50 85g",
    brandGroup: "Obagi",
    shortLine: "A mineral sunscreen for everyday wear.",
    sizeLine: "85g",
    description: "A mineral sunscreen for everyday wear.",
    howToUse: "Apply generously to exposed skin before sun exposure. Reapply as needed.",
    priceLabel: formatShopPrice(69),
    href: "/gift-vouchers/obagi-sun-shield-mineral-spf50-85g",
    visual: placeholder("Obagi", "Sun Shield SPF50"),
    kind: "fixed",
    priceGbp: 69,
    sku: "SUNMINOBA02",
    requiresAmountChoice: false,
  },
];

export const SHOP_BRAND_FILTERS: Array<"All" | ShopBrandGroup> = [
  "All",
  "Gift voucher",
  "Obagi",
  "Skinade",
];

export const SHOP_DELIVERY_COPY =
  "Collection from Belsyre Court, 57 Woodstock Road, Oxford OX2 6HJ, or delivery by arrangement with the clinic after checkout.";

export function getShopProduct(id: ShopProductId): ShopProduct | undefined {
  return SHOP_PRODUCTS.find((p) => p.id === id);
}

export function getShopProductBySlug(slug: string): ShopProduct | undefined {
  return SHOP_PRODUCTS.find((p) => p.slug === slug);
}

export function shopProductPaths(): string[] {
  return SHOP_PRODUCTS.map((p) => p.href);
}

export function formatShopGbp(amount: number): string {
  if (Number.isInteger(amount)) {
    return formatGbp(amount);
  }
  return `£${amount.toLocaleString("en-GB", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/** Sort key for Featured: gift voucher first, then catalogue order. */
export function featuredSortIndex(product: ShopProduct): number {
  return SHOP_PRODUCTS.findIndex((p) => p.id === product.id);
}

/** Price used for sorting; gift voucher sorts as its From amount (100). */
export function sortPriceGbp(product: ShopProduct): number {
  if (product.priceGbp != null) return product.priceGbp;
  return 100;
}
