import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function WalnutIcon({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      width="64"
      height="64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export function BreakoutsIcon(props: IconProps) {
  return (
    <WalnutIcon {...props}>
      <path d="M15 8Q19 20 10 30Q7 34 16 35L15 39Q20 39 23 38M16 43L19 44Q18 54 26 53Q45 50 51 29M36 50L38 58M20 21Q26 25 33 20M19 15Q27 11 35 15" />
      <circle cx="34" cy="32" r="2.6" />
      <circle cx="42" cy="28" r="1.6" />
      <circle cx="39" cy="39" r="1.9" />
    </WalnutIcon>
  );
}

export function ToneIcon(props: IconProps) {
  return (
    <WalnutIcon {...props}>
      <circle cx="32" cy="31" r="16" />
      <path d="M32 15Q16 31 32 47M32 4V10M32 52V59M5 31H11M53 31H59M13 12L17 16M47 46L51 50M13 50L17 46M47 16L51 12M31 24h.1M36 29h.1M30 35h.1M40 36h.1M36 40h.1" />
    </WalnutIcon>
  );
}

export function TextureIcon(props: IconProps) {
  return (
    <WalnutIcon {...props}>
      <path d="M6 25Q16 11 30 22T58 20M6 35Q16 21 30 32T58 30M6 45Q16 31 30 42T58 40M10 51Q17 46 25 50M40 13Q48 16 54 11" />
    </WalnutIcon>
  );
}

export function LinesIcon(props: IconProps) {
  return (
    <WalnutIcon {...props}>
      <path d="M5 34Q21 15 43 30Q26 47 5 34ZM15 26C8 43 39 45 32 25M7 21Q22 8 42 21M43 30L53 25M48 32L59 33M44 36Q52 37 56 42M39 41Q46 42 50 48M14 42Q24 48 33 44" />
      <circle cx="24" cy="31" r="3.5" />
    </WalnutIcon>
  );
}

export function CalendarIcon(props: IconProps) {
  return (
    <WalnutIcon {...props}>
      <rect x="9" y="14" width="46" height="41" rx="5" />
      <path d="M9 25H55M20 8V19M44 8V19M21 40L28 46L42 33" />
    </WalnutIcon>
  );
}

export function PeelBrushIcon(props: IconProps) {
  return (
    <WalnutIcon {...props}>
      <path d="M6 41H46Q42 55 26 55T6 41ZM28 32L48 12Q57 4 58 10Q59 13 34 37ZM29 30L21 30L13 38L32 38L35 35M40 20L45 25" />
    </WalnutIcon>
  );
}

export function AftercareIcon(props: IconProps) {
  return (
    <WalnutIcon {...props}>
      <path d="M9 22H34L31 48H12ZM13 48V56H30V48M9 26H34M17 37H26M39 31A9 9 0 1 0 36 14M43 6V2M55 11L59 7M57 22H62M54 33L58 37M43 37V42" />
    </WalnutIcon>
  );
}

export function ZoomIcon({ zoomed, ...props }: IconProps & { zoomed?: boolean }) {
  return (
    <WalnutIcon {...props}>
      <circle cx="26" cy="26" r="18" />
      <path d="M39 39L56 56M18 26H34" />
      {!zoomed && <path d="M26 18V34" />}
    </WalnutIcon>
  );
}
