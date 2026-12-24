import { cn } from "@/lib/utils";
import type { ShopProductPhoto, ShopProductVisual } from "@/data/shopProducts";

type ProductFaceProps = {
  visual: ShopProductVisual;
  className?: string;
  /**
   * Catalogue tile: square frame on a soft cream ground.
   * Product page: taller presentation for the gift voucher navy face.
   */
  compact?: boolean;
};

function PhotoFrame({
  visual,
  className,
  compact,
}: {
  visual: ShopProductPhoto;
  className?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "media-rounded bg-[#FAF7F1]",
        compact ? "aspect-square" : "aspect-square min-[900px]:aspect-[4/5]",
        className,
      )}
    >
      <picture>
        {visual.avifSrcSet ? (
          <source type="image/avif" srcSet={visual.avifSrcSet} sizes={visual.sizes} />
        ) : null}
        {visual.webpSrcSet ? (
          <source type="image/webp" srcSet={visual.webpSrcSet} sizes={visual.sizes} />
        ) : null}
        <img
          src={visual.src}
          alt={visual.alt}
          width={visual.width}
          height={visual.height}
          className="block h-full w-full object-cover"
          decoding="async"
          loading={compact ? "lazy" : undefined}
        />
      </picture>
    </div>
  );
}

/** Shared product visual: navy face, real photo, or cream typographic tile. */
export function ProductFace({ visual, className, compact }: ProductFaceProps) {
  if (visual.kind === "photo") {
    return <PhotoFrame visual={visual} className={className} compact={compact} />;
  }

  if (visual.kind === "placeholder") {
    return (
      <div
        className={cn(
          "media-rounded relative bg-[#F5ECDC]",
          "flex flex-col items-center justify-center text-center px-5 py-6",
          compact ? "aspect-square" : "aspect-[4/5] min-h-64 min-[900px]:min-h-[22rem]",
          className,
        )}
        aria-hidden="true"
      >
        <p className="m-0 text-[11px] font-medium tracking-normal text-[#293C56]/55 mb-2.5">
          {visual.brand}
        </p>
        <p className="m-0 font-sans font-medium text-[1.05rem] sm:text-lg leading-snug tracking-tight text-[#293C56] max-w-[12rem]">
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
          "media-rounded flex flex-col items-center justify-center text-center bg-[#293C56] text-[#F5ECDC] aspect-square px-5 py-6",
          className,
        )}
        aria-hidden="true"
      >
        <p className="m-0 text-[11px] font-medium tracking-normal text-[#F5ECDC]/75 mb-2.5">
          The Oxford Wellness Doctor
        </p>
        <p className="m-0 font-sans font-medium text-[1.05rem] sm:text-lg leading-snug tracking-tight text-[#F5ECDC] max-w-[12rem]">
          {visual.title}
        </p>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "media-rounded flex flex-col items-start justify-center bg-[#293C56] text-[#F5ECDC]",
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
      <p className="m-0 font-sans font-medium text-[2rem] min-[900px]:text-[2.5rem] leading-[1.15] tracking-tight text-[#F5ECDC]">
        {visual.title}
      </p>
    </div>
  );
}

/** Product-page stack: main visual plus optional gallery photos. */
export function ProductMediaStack({
  visual,
  gallery,
  className,
}: {
  visual: ShopProductVisual;
  gallery?: ShopProductPhoto[];
  className?: string;
}) {
  const extras = gallery ?? [];
  return (
    <div className={cn("flex flex-col gap-3 min-[900px]:gap-4", className)}>
      <ProductFace visual={visual} />
      {extras.map((photo) => (
        <PhotoFrame key={photo.src} visual={photo} />
      ))}
    </div>
  );
}
