import { cn } from "@/lib/utils";
import type { ShopProductVisual } from "@/data/shopProducts";

type ProductFaceProps = {
  visual: ShopProductVisual;
  className?: string;
  /** Tighter padding for catalogue cards. */
  compact?: boolean;
};

/** Shared product visual: navy face, real photo, or cream/navy placeholder. */
export function ProductFace({ visual, className, compact }: ProductFaceProps) {
  if (visual.kind === "photo") {
    return (
      <div className={cn("overflow-hidden rounded-3xl bg-muted aspect-[4/5]", className)}>
        <img
          src={visual.src}
          alt={visual.alt}
          width={visual.width}
          height={visual.height}
          className="block h-full w-full object-cover"
          decoding="async"
        />
      </div>
    );
  }

  if (visual.kind === "placeholder") {
    return (
      <div
        className={cn(
          "relative overflow-hidden rounded-3xl bg-[#F5ECDC] border border-[#293C56]/15 aspect-[4/5]",
          "flex flex-col items-start justify-end",
          compact ? "px-6 py-6" : "px-8 py-8",
          className,
        )}
        aria-hidden="true"
      >
        <img
          src="/brand/shop-product-placeholder.svg"
          alt=""
          width={640}
          height={800}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-90"
          decoding="async"
        />
        <div className="relative z-[1]">
          <p className="m-0 text-[11px] font-medium tracking-normal text-[#293C56]/70 mb-2">
            {visual.brand}
          </p>
          <p className="m-0 font-serif text-xl leading-snug tracking-tight text-[#293C56]">
            {visual.title}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex flex-col items-start justify-center rounded-3xl bg-[#293C56] text-[#F5ECDC]",
        compact
          ? "min-h-52 px-6 py-7 aspect-[4/5]"
          : "min-h-64 px-8 py-9 min-[900px]:min-h-[22rem] min-[900px]:px-10 min-[900px]:py-11",
        className,
      )}
      aria-hidden="true"
    >
      <img
        src="/brand/lockup-compact-cream.svg"
        alt=""
        width={212}
        height={48}
        className={cn("block h-12 w-[212px]", compact ? "mb-5" : "mb-7")}
      />
      <p
        className={cn(
          "m-0 font-serif leading-[1.15] tracking-tight text-[#F5ECDC]",
          compact ? "text-[1.75rem]" : "text-[2rem] min-[900px]:text-[2.5rem]",
        )}
      >
        {visual.title}
      </p>
    </div>
  );
}
