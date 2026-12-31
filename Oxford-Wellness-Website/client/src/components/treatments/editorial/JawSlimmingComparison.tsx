import portrait from "@/assets/treatments/jaw-slimming-portrait.webp";
import { privateComparisonUrl } from "@/lib/privateComparisonUrls";
import { WatercolourComparison, WatercolourPortrait } from "./WatercolourComparison";

const FALLBACK_CAPTION =
  "Illustration only. This does not show a patient result or predict how your skin will respond.";

/** Private local-preview comparison. Do not import this module from production pages. */
export default function JawSlimmingComparison() {
  const overlay = privateComparisonUrl("jaw-slimming-detail.webp");

  if (!overlay) {
    return (
      <WatercolourPortrait
        src={portrait}
        alt="Watercolour of a woman with long dark hair, pearl earrings and a sage green shirt"
        caption={FALLBACK_CAPTION}
      />
    );
  }

  return (
    <WatercolourComparison
      original={portrait}
      overlay={overlay}
      treatment="Jaw slimming"
      initial={15}
      focus={[50.73171, 50.2439]}
      handleY={69}
      closeUpHandleY={86}
      zoomScale={2.05}
      labels={["Broader jaw", "Softer taper"]}
      description="Watercolour of a woman with long dark hair and a sage green shirt. Move right to explore a softer taper at the jaw angles, with both sides kept in view. Move left to restore the broader jaw illustration."
    />
  );
}
