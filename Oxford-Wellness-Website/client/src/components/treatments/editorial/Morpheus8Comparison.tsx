import portrait from "@/assets/treatments/morpheus8-portrait.webp";
import { privateComparisonUrl } from "@/lib/privateComparisonUrls";
import { WatercolourComparison, WatercolourPortrait } from "./WatercolourComparison";

const FALLBACK_CAPTION =
  "Illustration only. This does not show a patient result or predict how your skin will respond.";

/** Private local-preview comparison. Do not import this module from production pages. */
export default function Morpheus8Comparison() {
  const overlay = privateComparisonUrl("morpheus8-overlay.webp");

  if (!overlay) {
    return (
      <WatercolourPortrait
        src={portrait}
        alt="Watercolour profile of a woman with silver-streaked hair"
        caption={FALLBACK_CAPTION}
      />
    );
  }

  return (
    <WatercolourComparison
      original={portrait}
      overlay={overlay}
      treatment="Morpheus8"
      initial={15}
      focus={[34, 46]}
      handleY={62}
      closeUpHandleY={86}
      zoomScale={1.85}
      labels={["Current texture", "Smoother appearance"]}
      description="Watercolour profile of a woman with silver-streaked hair. Move right to explore a smoother lower-face and skin-texture appearance. Move left to restore the original illustration."
    />
  );
}
