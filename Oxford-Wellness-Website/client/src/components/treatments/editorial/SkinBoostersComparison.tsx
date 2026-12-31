import portrait from "@/assets/treatments/skin-boosters-portrait.webp";
import { privateComparisonUrl } from "@/lib/privateComparisonUrls";
import { WatercolourComparison, WatercolourPortrait } from "./WatercolourComparison";

const FALLBACK_CAPTION =
  "Illustration only. This does not show a patient result or predict how your skin will respond.";

/** Private local-preview comparison. Do not import this module from production pages. */
export default function SkinBoostersComparison() {
  const overlay = privateComparisonUrl("skin-boosters-overlay.webp");

  if (!overlay) {
    return (
      <WatercolourPortrait
        src={portrait}
        alt="Watercolour of a woman with dark curly hair in a high bun, gold hoops and a cream blouse"
        caption={FALLBACK_CAPTION}
      />
    );
  }

  return (
    <WatercolourComparison
      original={portrait}
      overlay={overlay}
      treatment="Skin boosters"
      initial={15}
      focus={[46.5, 45.6]}
      handleY={57}
      closeUpHandleY={86}
      zoomScale={3.32}
      labels={["Skin concern", "Softer texture"]}
      description="Watercolour of a woman with dark curly hair in a high bun and a cream blouse. Move right to explore softer illustrated texture. Move left to restore the starting illustration."
    />
  );
}
