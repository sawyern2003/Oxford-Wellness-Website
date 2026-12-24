import { Link } from "wouter";
import { ShoppingBag } from "lucide-react";
import { useBasket } from "@/lib/basket";
import { cn } from "@/lib/utils";

type BasketNavLinkProps = {
  className?: string;
  focusClassName?: string;
  onNavigate?: () => void;
  /** Show the word Basket next to the icon (mobile menu). */
  withLabel?: boolean;
};

export function BasketNavLink({
  className,
  focusClassName,
  onNavigate,
  withLabel,
}: BasketNavLinkProps) {
  const { itemCount, hydrated } = useBasket();
  const count = hydrated ? itemCount : 0;
  const label =
    count > 0 ? `Basket, ${count} ${count === 1 ? "item" : "items"}` : "Basket";

  return (
    <Link
      href="/gift-vouchers/basket"
      aria-label={label}
      onClick={onNavigate}
      className={cn(
        "relative inline-flex items-center justify-center rounded-sm",
        focusClassName,
        className,
      )}
    >
      <ShoppingBag size={withLabel ? 18 : 22} strokeWidth={1.75} aria-hidden />
      {withLabel ? <span className="ml-2 text-sm font-medium">Basket</span> : null}
      {count > 0 ? (
        <span
          className={cn(
            "absolute -top-1.5 -right-1.5 min-w-[1.125rem] h-[1.125rem] px-1",
            "rounded-full bg-[#7EA4CD] text-[#293C56]",
            "text-[10px] font-semibold leading-[1.125rem] text-center",
          )}
          aria-hidden
        >
          {count > 99 ? "99+" : count}
        </span>
      ) : null}
    </Link>
  );
}
