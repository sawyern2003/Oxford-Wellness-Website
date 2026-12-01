import { cn } from "@/lib/utils";
import type { ShopProductVisual } from "@/data/shopProducts";

type ProductFaceProps = {
  visual: ShopProductVisual;
  className?: string;
  /**
   * Catalogue tile: fixed 4:5 frame matching every other tile.
   * Product page: taller navy presentation for the voucher only.
   */
  compact?: boolean;
};

/** Shared product visual: navy face, real photo, or cream typographic tile. */
export function ProductFace({ visual, className, compact }: ProductFaceProps) {
  if (visual.kind === "photo") {
    return (
      <div className={cn("overflow-hidden rounded-2xl bg-muted aspect-[4/5]", className)}>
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
          "relative overflow-hidden rounded-2xl bg-[#F5ECDC] border border-[#293C56]/12 aspect-[4/5]",
          "flex flex-col items-center justify-center text-center px-4 py-5",
          className,
        )}
        aria-hidden="true"
      >
        <p className="m-0 text-[11px] font-medium tracking-normal text-[#293C56]/60 mb-2">
          {visual.brand}
        </p>
        <p className="m-0 font-serif text-[1.05rem] sm:text-lg leading-snug tracking-tight text-[#293C56] max-w-[11rem]">
          {visual.title}
        </p>
      </div>
    );
  }

  // Gift voucher typographic face.
  if (compact) {
    return (
      <div
        className={cn(
          "flex flex-col items-center justify-center text-center rounded-2xl bg-[#293C56] text-[#F5ECDC] aspect-[4/5] px-4 py-5",
          className,
        )}
        aria-hidden="true"
      >
        <p className="m-0 text-[11px] font-medium tracking-normal text-[#F5ECDC]/75 mb-2">
          The Oxford Wellness Doctor
        </p>
        <p className="m-0 font-serif text-[1.05rem] sm:text-lg leading-snug tracking-tight text-[#F5ECDC] max-w-[11rem]">
          {visual.title}
        </p>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex flex-col items-start justify-center rounded-3xl bg-[#293C56] text-[#F5ECDC]",
        "min-h-64 px-8 py-9 min-[900px]:min-h-[22rem] min-[900px]:px-10 min-[900px]:py-11",
        className,
      )}
      aria-hidden="true"
    >
      <img
        src="/brand/lockup-compact-cream.svg"
        alt=""
        width={212}
        height={48}
        className="block h-12 w-[212px] mb-7"
      />
      <p className="m-0 font-serif text-[2rem] min-[900px]:text-[2.5rem] leading-[1.15] tracking-tight text-[#F5ECDC]">
        {visual.title}
      </p>
    </div>
  );
}
