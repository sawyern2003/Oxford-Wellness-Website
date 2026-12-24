type SupplierLogo = {
  name: string;
  src: string;
  width: number;
  height: number;
};

/** Order and accessible names as approved for the homepage marquee. */
const suppliers: SupplierLogo[] = [
  { name: "InMode", src: "/brand/inmode.png", width: 585, height: 240 },
  { name: "Neauvia", src: "/brand/neauvia.png", width: 720, height: 113 },
  { name: "Obagi Medical", src: "/brand/obagi.png", width: 562, height: 240 },
  {
    name: "Royal College of Surgeons of England",
    src: "/brand/rcs-england.png",
    width: 618,
    height: 240,
  },
  { name: "Cosmetic Insure", src: "/brand/cosmetic-insure.png", width: 720, height: 230 },
];

function LogoRow({ hidden }: { hidden?: boolean }) {
  const row = [...suppliers, ...suppliers, ...suppliers];
  return (
    <ul className="flex shrink-0 items-center">
      {row.map((logo, index) => (
        <li
          key={`${hidden ? "copy" : "live"}-${logo.name}-${index}`}
          className="px-12 md:px-16 lg:px-20"
        >
          <img
            src={logo.src}
            alt=""
            width={logo.width}
            height={logo.height}
            className="h-8 w-auto max-w-[9.5rem] object-contain opacity-60 mix-blend-multiply grayscale md:h-9"
            loading="lazy"
            decoding="async"
          />
        </li>
      ))}
    </ul>
  );
}

export default function SupplierLogos() {
  return (
    <section aria-label="Suppliers used in treatment" className="py-10 md:py-14">
      <p className="mb-2 text-center font-serif text-[17px] italic text-primary/60">
        Equipment, products and standards we work with
      </p>
      <ul className="sr-only">
        {suppliers.map((logo) => (
          <li key={logo.name}>{logo.name}</li>
        ))}
      </ul>
      <div
        className="overflow-hidden py-8 md:py-9"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        }}
      >
        <div className="supplier-marquee-track flex w-max" aria-hidden="true">
          <LogoRow />
          <LogoRow hidden />
        </div>
      </div>
    </section>
  );
}
