import type { SVGProps } from "react";
import { WalnutIcon } from "./peelArt";

type IconProps = SVGProps<SVGSVGElement>;

export function FirmnessIcon(props: IconProps) {
  return (
    <WalnutIcon {...props}>
      <path d="M16 10Q12 22 14 34Q16 48 28 54Q40 56 48 46Q54 36 52 22" />
      <path d="M18 28Q28 34 40 26" />
      <path d="M20 40Q30 46 42 38" />
      <path d="M24 16Q34 12 44 18" />
    </WalnutIcon>
  );
}

export function JawlineIcon(props: IconProps) {
  return (
    <WalnutIcon {...props}>
      <path d="M14 14Q12 30 18 42Q26 54 32 56Q40 52 48 40Q54 28 50 14" />
      <path d="M20 30Q32 38 44 30" />
      <path d="M26 42Q32 48 38 42" />
    </WalnutIcon>
  );
}

export function NeckIcon(props: IconProps) {
  return (
    <WalnutIcon {...props}>
      <path d="M22 8Q20 20 24 26Q14 32 12 44Q18 56 32 56Q46 56 52 44Q50 32 40 26Q44 20 42 8" />
      <path d="M20 38Q32 44 44 38" />
      <path d="M18 46Q32 52 46 46" />
    </WalnutIcon>
  );
}

export function RednessIcon(props: IconProps) {
  return (
    <WalnutIcon {...props}>
      <path d="M18 8Q12 22 14 36Q16 50 28 56Q42 54 48 40Q52 26 46 12" />
      <path d="M22 24Q30 28 36 22" />
      <circle cx="26" cy="34" r="1.5" />
      <circle cx="33" cy="38" r="1.4" />
      <circle cx="29" cy="43" r="1.3" />
      <circle cx="38" cy="34" r="1.2" />
    </WalnutIcon>
  );
}

export function PigmentIcon(props: IconProps) {
  return (
    <WalnutIcon {...props}>
      <path d="M16 10Q10 24 13 40Q16 54 30 56Q46 52 50 36Q54 20 44 10" />
      <circle cx="24" cy="28" r="2.2" />
      <circle cx="34" cy="24" r="1.6" />
      <circle cx="39" cy="33" r="2.4" />
      <circle cx="28" cy="40" r="1.7" />
      <circle cx="36" cy="44" r="1.4" />
    </WalnutIcon>
  );
}

export function VesselsIcon(props: IconProps) {
  return (
    <WalnutIcon {...props}>
      <path d="M16 12Q10 26 13 40Q16 54 30 56Q46 52 50 36Q54 20 44 10" />
      <path d="M24 46Q26 36 22 28" />
      <path d="M22 28Q28 24 30 18" />
      <path d="M30 30Q36 28 40 22" />
      <path d="M28 34Q34 36 38 42" />
      <path d="M34 36Q40 34 46 38" />
    </WalnutIcon>
  );
}

export function ScarIcon(props: IconProps) {
  return (
    <WalnutIcon {...props}>
      <path d="M18 8Q12 24 15 40Q18 54 30 56Q44 52 50 36Q54 20 44 10" />
      <path d="M24 20L26 44" />
      <path d="M34 18L32 46" />
      <path d="M22 28H28M30 34H36" />
    </WalnutIcon>
  );
}

export function NumbingIcon(props: IconProps) {
  return (
    <WalnutIcon {...props}>
      <path d="M22 16H42L40 26H24Z" />
      <path d="M24 26V50Q32 54 40 50V26" />
      <path d="M28 12H36V16H28Z" />
      <path d="M28 36H36" />
      <path d="M28 43H36" />
    </WalnutIcon>
  );
}

export function FormaPassIcon(props: IconProps) {
  return (
    <WalnutIcon {...props}>
      <path d="M10 42Q22 28 34 34Q46 40 56 26" />
      <path d="M36 16L52 30L45 37L29 23Z" />
      <path d="M33 24L40 30" />
      <path d="M18 48Q30 44 42 48" />
    </WalnutIcon>
  );
}

export function LightPulseIcon(props: IconProps) {
  return (
    <WalnutIcon {...props}>
      <rect x="12" y="20" width="40" height="16" rx="3" />
      <path d="M18 28H46" />
      <path d="M24 14L28 20M40 14L36 20" />
      <path d="M24 50L28 44M40 50L36 44" />
    </WalnutIcon>
  );
}

export function EyeShieldIcon(props: IconProps) {
  return (
    <WalnutIcon {...props}>
      <path d="M7 32Q20 16 32 16Q44 16 57 32Q44 48 32 48Q20 48 7 32Z" />
      <circle cx="32" cy="32" r="7" />
      <path d="M18 20Q32 12 46 20" />
    </WalnutIcon>
  );
}

export function AftercareSunIcon(props: IconProps) {
  return (
    <WalnutIcon {...props}>
      <circle cx="32" cy="32" r="10" />
      <path d="M32 10V15M32 49V54M10 32H15M49 32H54M16 16L20 20M44 44L48 48M16 48L20 44M44 20L48 16" />
      <path d="M27 32Q32 28 37 32" />
    </WalnutIcon>
  );
}
