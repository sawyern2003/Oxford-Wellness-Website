import portrait from "@/assets/treatments/anti-wrinkle-portrait.webp";
import { privateComparisonUrl } from "@/lib/privateComparisonUrls";
import { WatercolourComparison, WatercolourPortrait } from "./WatercolourComparison";

const FALLBACK_CAPTION =
  "Illustration only. This does not show a patient result or predict how your skin will respond.";

/** Private local-preview comparison. Do not import this module from production pages. */
export default function AntiWrinkleComparison() {
  const overlay = privateComparisonUrl("anti-wrinkle-detail.webp");

  if (!overlay) {
    return (
      <WatercolourPortrait
        src={portrait}
        alt="Watercolour of a woman with light brown hair, pearl earrings and a pale blue shirt"
        caption={FALLBACK_CAPTION}
      />
    );
  }

  return (
    <WatercolourComparison
      original={portrait}
      overlay={overlay}
      treatment="Anti-wrinkle"
      initial={15}
      focus={[53, 31]}
      handleY={69}
      closeUpHandleY={86}
      zoomScale={2.6}
      labels={["Expression lines", "Softer lines"]}
      description="Watercolour of a woman with light brown hair and a pale blue shirt. Move right to explore softer forehead, frown and outer eye lines while keeping her expression. Move left to restore the starting illustration."
    />
  );
}
