import portrait from "@/assets/treatments/lumecca-portrait.webp";
import { privateComparisonUrl } from "@/lib/privateComparisonUrls";
import { WatercolourComparison, WatercolourPortrait } from "./WatercolourComparison";

const FALLBACK_CAPTION =
  "Illustration only. This does not show a patient result or predict how your skin will respond.";

/** Private local-preview comparison. Do not import this module from production pages. */
export default function LumeccaComparison() {
  const overlay = privateComparisonUrl("lumecca-overlay.webp");

  if (!overlay) {
    return (
      <WatercolourPortrait
        src={portrait}
        alt="Watercolour of a woman with auburn hair and natural freckles"
        caption={FALLBACK_CAPTION}
      />
    );
  }

  return (
    <WatercolourComparison
      original={portrait}
      overlay={overlay}
      treatment="Lumecca IPL"
      initial={15}
      focus={[46, 42]}
      handleY={60}
      closeUpHandleY={84}
      zoomScale={1.9}
      labels={["Visible pigmentation", "Clearer appearance"]}
      description="Watercolour of a woman with auburn hair and natural freckles. Move right to explore a clearer cheek and pigmentation appearance. Move left to restore the original illustration."
    />
  );
}
