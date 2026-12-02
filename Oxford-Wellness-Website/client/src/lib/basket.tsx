import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  CUSTOM_AMOUNT_MAX_GBP,
  CUSTOM_AMOUNT_MIN_GBP,
  formatGbp,
  getGiftAmountOption,
  type GiftAmountOptionId,
} from "@/data/giftVouchers";
import {
  formatShopGbp,
  getShopProduct,
  type ShopProductId,
} from "@/data/shopProducts";
import { whatsappHref } from "@/lib/whatsapp";

const STORAGE_KEY = "owd-shop-basket-v2";

export type BasketLine = {
  /** Stable key for merge: product + amount choice. */
  lineKey: string;
  productId: ShopProductId;
  productName: string;
  /** Shown under the name (e.g. £100, 48g, SKU). */
  variantLabel: string;
  sku: string | null;
  /** Gift voucher amount option when applicable. */
  amountOptionId: GiftAmountOptionId | null;
  /** Unit amount in GBP, or null when price is still to be confirmed. */
  amountGbp: number | null;
  quantity: number;
};

type BasketContextValue = {
  lines: BasketLine[];
  itemCount: number;
  /** Sum of priced lines only; null if any line has no price. */
  pricedTotalGbp: number | null;
  hasUnpricedLine: boolean;
  /** True when total is a whole-pound sum (SumUp custom checkout can accept it). */
  totalIsWholePounds: boolean;
  hydrated: boolean;
  addGiftVoucher: (args: {
    amountOptionId: GiftAmountOptionId;
    customAmountGbp?: number | null;
  }) => { ok: true } | { ok: false; error: string };
  addFixedProduct: (
    productId: ShopProductId,
    quantity?: number,
  ) => { ok: true } | { ok: false; error: string };
  setQuantity: (lineKey: string, quantity: number) => void;
  removeLine: (lineKey: string) => void;
  clear: () => void;
  whatsappCheckoutHref: () => string;
};

const BasketContext = createContext<BasketContextValue | null>(null);

function giftLineKey(amountOptionId: GiftAmountOptionId, amountGbp: number | null): string {
  if (amountOptionId === "custom" && amountGbp != null) {
    return `gift-voucher:custom:${amountGbp}`;
  }
  return `gift-voucher:${amountOptionId}`;
}

function readStoredLines(): BasketLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isBasketLine);
  } catch {
    return [];
  }
}

function isBasketLine(value: unknown): value is BasketLine {
  if (!value || typeof value !== "object") return false;
  const row = value as Record<string, unknown>;
  return (
    typeof row.lineKey === "string" &&
    typeof row.productId === "string" &&
    typeof row.productName === "string" &&
    typeof row.variantLabel === "string" &&
    (typeof row.sku === "string" || row.sku === null || row.sku === undefined) &&
    (typeof row.amountOptionId === "string" ||
      row.amountOptionId === null ||
      row.amountOptionId === undefined) &&
    (typeof row.amountGbp === "number" || row.amountGbp === null) &&
    typeof row.quantity === "number" &&
    row.quantity >= 1
  );
}

function normalizeLine(line: BasketLine): BasketLine {
  return {
    ...line,
    sku: line.sku ?? null,
    amountOptionId: line.amountOptionId ?? null,
  };
}

function writeStoredLines(lines: BasketLine[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lines.map(normalizeLine)));
  } catch {
    // Ignore quota / private mode.
  }
}

function roundMoney(n: number): number {
  return Math.round(n * 100) / 100;
}

export function BasketProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<BasketLine[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setLines(readStoredLines().map(normalizeLine));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    writeStoredLines(lines);
  }, [lines, hydrated]);

  const commitLines = useCallback((updater: (prev: BasketLine[]) => BasketLine[]) => {
    setLines((prev) => {
      const next = updater(prev);
      writeStoredLines(next);
      return next;
    });
  }, []);

  const addGiftVoucher = useCallback(
    ({
      amountOptionId,
      customAmountGbp,
    }: {
      amountOptionId: GiftAmountOptionId;
      customAmountGbp?: number | null;
    }): { ok: true } | { ok: false; error: string } => {
      const product = getShopProduct("gift-voucher");
      if (!product) return { ok: false, error: "Product not found." };

      const option = getGiftAmountOption(amountOptionId);
      let amountGbp: number | null = null;
      let variantLabel = option.label;

      if (option.kind === "custom") {
        if (customAmountGbp == null) {
          return {
            ok: false,
            error: `Enter a whole-pound amount between ${formatGbp(CUSTOM_AMOUNT_MIN_GBP)} and ${formatGbp(CUSTOM_AMOUNT_MAX_GBP)}.`,
          };
        }
        amountGbp = customAmountGbp;
        variantLabel = formatGbp(customAmountGbp);
      } else if (option.kind === "consultation") {
        amountGbp = option.amountGbp;
        variantLabel = option.label;
      } else {
        amountGbp = option.amountGbp;
        variantLabel = option.label;
      }

      const lineKey = giftLineKey(amountOptionId, amountGbp);
      const nextLine: BasketLine = {
        lineKey,
        productId: "gift-voucher",
        productName: product.name,
        variantLabel,
        sku: null,
        amountOptionId,
        amountGbp,
        quantity: 1,
      };

      commitLines((prev) => {
        const existing = prev.find((l) => l.lineKey === lineKey);
        if (existing) {
          return prev.map((l) =>
            l.lineKey === lineKey ? { ...l, quantity: l.quantity + 1 } : l,
          );
        }
        return [...prev, nextLine];
      });
      return { ok: true };
    },
    [commitLines],
  );

  const addFixedProduct = useCallback(
    (
      productId: ShopProductId,
      quantity = 1,
    ): { ok: true } | { ok: false; error: string } => {
      const product = getShopProduct(productId);
      if (!product || product.kind !== "fixed" || product.priceGbp == null) {
        return { ok: false, error: "Product not found." };
      }

      const qty = Math.min(20, Math.max(1, Math.floor(quantity)));
      const lineKey = `fixed:${product.id}`;
      const nextLine: BasketLine = {
        lineKey,
        productId: product.id,
        productName: product.name,
        variantLabel: product.sizeLine
          ? product.sizeLine
          : product.sku
            ? `SKU ${product.sku}`
            : product.priceLabel,
        sku: product.sku,
        amountOptionId: null,
        amountGbp: product.priceGbp,
        quantity: qty,
      };

      commitLines((prev) => {
        const existing = prev.find((l) => l.lineKey === lineKey);
        if (existing) {
          return prev.map((l) =>
            l.lineKey === lineKey
              ? { ...l, quantity: Math.min(20, l.quantity + qty) }
              : l,
          );
        }
        return [...prev, nextLine];
      });
      return { ok: true };
    },
    [commitLines],
  );

  const setQuantity = useCallback(
    (lineKey: string, quantity: number) => {
      const next = Math.floor(quantity);
      if (next < 1) {
        commitLines((prev) => prev.filter((l) => l.lineKey !== lineKey));
        return;
      }
      commitLines((prev) =>
        prev.map((l) => (l.lineKey === lineKey ? { ...l, quantity: next } : l)),
      );
    },
    [commitLines],
  );

  const removeLine = useCallback(
    (lineKey: string) => {
      commitLines((prev) => prev.filter((l) => l.lineKey !== lineKey));
    },
    [commitLines],
  );

  const clear = useCallback(() => {
    commitLines(() => []);
  }, [commitLines]);

  const itemCount = useMemo(
    () => lines.reduce((sum, line) => sum + line.quantity, 0),
    [lines],
  );

  const hasUnpricedLine = useMemo(
    () => lines.some((line) => line.amountGbp == null),
    [lines],
  );

  const pricedTotalGbp = useMemo(() => {
    if (lines.length === 0) return 0;
    if (hasUnpricedLine) return null;
    return roundMoney(
      lines.reduce((sum, line) => sum + (line.amountGbp ?? 0) * line.quantity, 0),
    );
  }, [lines, hasUnpricedLine]);

  const totalIsWholePounds = useMemo(() => {
    if (pricedTotalGbp == null) return false;
    return Number.isInteger(pricedTotalGbp);
  }, [pricedTotalGbp]);

  const whatsappCheckoutHref = useCallback(() => {
    if (lines.length === 0) {
      return whatsappHref("Hello, I'd like to ask about the shop.");
    }
    const rows = lines.map((line) => {
      const priceBit =
        line.amountGbp == null
          ? `${line.variantLabel}, price to be confirmed`
          : `${line.variantLabel}, ${formatShopGbp(line.amountGbp)}`;
      return `- ${line.quantity} × ${line.productName} (${priceBit})`;
    });
    const totalBit =
      pricedTotalGbp == null
        ? "Total: to be confirmed with the clinic."
        : `Total: ${formatShopGbp(pricedTotalGbp)}.`;
    return whatsappHref(
      `Hello, I'd like to buy from the shop:\n${rows.join("\n")}\n${totalBit}`,
    );
  }, [lines, pricedTotalGbp]);

  const value = useMemo(
    () => ({
      lines,
      itemCount,
      pricedTotalGbp,
      hasUnpricedLine,
      totalIsWholePounds,
      hydrated,
      addGiftVoucher,
      addFixedProduct,
      setQuantity,
      removeLine,
      clear,
      whatsappCheckoutHref,
    }),
    [
      lines,
      itemCount,
      pricedTotalGbp,
      hasUnpricedLine,
      totalIsWholePounds,
      hydrated,
      addGiftVoucher,
      addFixedProduct,
      setQuantity,
      removeLine,
      clear,
      whatsappCheckoutHref,
    ],
  );

  return <BasketContext.Provider value={value}>{children}</BasketContext.Provider>;
}

export function useBasket(): BasketContextValue {
  const ctx = useContext(BasketContext);
  if (!ctx) {
    throw new Error("useBasket must be used within BasketProvider");
  }
  return ctx;
}
