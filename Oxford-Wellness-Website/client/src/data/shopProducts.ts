/**
 * Shop catalogue for /gift-vouchers.
 *
 * Obagi prices are Skin Station everyday prices (not Healthxchange RRP).
 * Pack photos: none are in the repo yet. Cards use a cream/navy placeholder
 * until Nicholas supplies compressed official pack shots (do not hotlink).
 */

import { formatGbp } from "@/data/giftVouchers";

export type ShopProductId =
  | "gift-voucher"
  | "obagi-hydrate-48g"
  | "obagi-daily-hydro-drops-30ml"
  | "obagi-rebalance-barrier-48g"
  | "obagi-professional-c-15-30ml"
  | "obagi-elastiderm-eye-15g"
  | "obagi-sun-shield-mineral-spf50-85g";

export type ShopProductFace = {
  kind: "navy-lockup";
  title: string;
};

export type ShopProductPhoto = {
  kind: "photo";
  src: string;
  alt: string;
  width: number;
  height: number;
};

/** Cream/navy card art when no pack shot has been supplied yet. */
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
  /** One short line under the name on the catalogue card. */
  shortLine: string;
  /** Catalogue price line. */
  priceLabel: string;
  href: string;
  visual: ShopProductVisual;
  kind: ShopProductKind;
  /** Fixed retail price in GBP. Null for gift-voucher (amount chosen on product page). */
  priceGbp: number | null;
  /** Supplier SKU when known. */
  sku: string | null;
  /** When true, amount is chosen on the product page before Add to basket. */
  requiresAmountChoice: boolean;
}

function obagiPlaceholder(title: string): ShopProductPlaceholder {
  return {
    kind: "placeholder",
    brand: "Obagi",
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
    shortLine: "Credit towards consultations and treatments at The Oxford Wellness Doctor.",
    priceLabel: `From ${formatGbp(100)}`,
    href: "/gift-vouchers/gift-voucher",
    visual: {
      kind: "navy-lockup",
      title: "Gift voucher",
    },
    kind: "gift-voucher",
    priceGbp: null,
    sku: null,
    requiresAmountChoice: true,
  },
  {
    id: "obagi-hydrate-48g",
    slug: "obagi-hydrate-48g",
    name: "Obagi Hydrate 48g",
    shortLine: "A light moisturiser for everyday comfort.",
    priceLabel: formatShopPrice(59.8),
    href: "/gift-vouchers#obagi-hydrate-48g",
    visual: obagiPlaceholder("Hydrate 48g"),
    kind: "fixed",
    priceGbp: 59.8,
    sku: "HYD048OBA01",
    requiresAmountChoice: false,
  },
  {
    id: "obagi-daily-hydro-drops-30ml",
    slug: "obagi-daily-hydro-drops-30ml",
    name: "Obagi Daily Hydro-Drops Facial Serum 30ml",
    shortLine: "A hydrating serum for morning or evening.",
    priceLabel: formatShopPrice(92),
    href: "/gift-vouchers#obagi-daily-hydro-drops-30ml",
    visual: obagiPlaceholder("Hydro-Drops 30ml"),
    kind: "fixed",
    priceGbp: 92,
    sku: "HYDROPOBA04",
    requiresAmountChoice: false,
  },
  {
    id: "obagi-rebalance-barrier-48g",
    slug: "obagi-rebalance-barrier-48g",
    name: "Obagi Rebalance Skin Barrier Cream 48g",
    shortLine: "A cream for comfort when skin feels unsettled.",
    priceLabel: formatShopPrice(92),
    href: "/gift-vouchers#obagi-rebalance-barrier-48g",
    visual: obagiPlaceholder("Rebalance 48g"),
    kind: "fixed",
    priceGbp: 92,
    sku: "REBOBA02",
    requiresAmountChoice: false,
  },
  {
    id: "obagi-professional-c-15-30ml",
    slug: "obagi-professional-c-15-30ml",
    name: "Obagi Professional-C Serum 15% 30ml",
    shortLine: "A vitamin C serum for daytime use.",
    priceLabel: formatShopPrice(133.4),
    href: "/gift-vouchers#obagi-professional-c-15-30ml",
    visual: obagiPlaceholder("Professional-C 15%"),
    kind: "fixed",
    priceGbp: 133.4,
    sku: "PRO015OBA03",
    requiresAmountChoice: false,
  },
  {
    id: "obagi-elastiderm-eye-15g",
    slug: "obagi-elastiderm-eye-15g",
    name: "Obagi ELASTIderm Eye Cream 15g",
    shortLine: "An eye cream for the delicate eye area.",
    priceLabel: formatShopPrice(115),
    href: "/gift-vouchers#obagi-elastiderm-eye-15g",
    visual: obagiPlaceholder("ELASTIderm Eye 15g"),
    kind: "fixed",
    priceGbp: 115,
    sku: "EYE015OBA02",
    requiresAmountChoice: false,
  },
  {
    id: "obagi-sun-shield-mineral-spf50-85g",
    slug: "obagi-sun-shield-mineral-spf50-85g",
    name: "Obagi Sun Shield Mineral SPF50 85g",
    shortLine: "A mineral sunscreen for everyday wear.",
    priceLabel: formatShopPrice(69),
    href: "/gift-vouchers#obagi-sun-shield-mineral-spf50-85g",
    visual: obagiPlaceholder("Sun Shield SPF50"),
    kind: "fixed",
    priceGbp: 69,
    sku: "SUNMINOBA02",
    requiresAmountChoice: false,
  },
];

export function getShopProduct(id: ShopProductId): ShopProduct | undefined {
  return SHOP_PRODUCTS.find((p) => p.id === id);
}

export function getShopProductBySlug(slug: string): ShopProduct | undefined {
  return SHOP_PRODUCTS.find((p) => p.slug === slug);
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
