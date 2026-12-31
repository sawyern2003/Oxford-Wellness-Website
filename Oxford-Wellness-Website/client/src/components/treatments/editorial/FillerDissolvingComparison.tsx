import portrait from "@/assets/treatments/lip-fillers-portrait.webp";
import { privateComparisonUrl } from "@/lib/privateComparisonUrls";
import { WatercolourComparison, WatercolourPortrait } from "./WatercolourComparison";
import { STATIC_PORTRAIT_CAPTION } from "@/data/treatments/editorialCopy";

const COMPARISON_DISCLAIMER =
  "Illustration only. These fictional lip contours illustrate a difference in fullness. They do not show a patient result or predict an outcome.";

/** Private local-preview comparison. Do not import this module from production pages. */
export default function FillerDissolvingComparison() {
  const contour = privateComparisonUrl("filler-dissolving-contour.webp");
  const fullness = privateComparisonUrl("filler-dissolving-fullness.webp");

  if (!contour || !fullness) {
    return (
      <WatercolourPortrait
        src={portrait}
        alt="Watercolour portrait of a woman in a blue shirt with chestnut hair and a gold hoop earring"
        caption={STATIC_PORTRAIT_CAPTION}
      />
    );
  }

  return (
    <WatercolourComparison
      original={portrait}
      overlay={contour}
      startOverlay={fullness}
      treatment="Filler dissolving"
      initial={15}
      focus={[52.33333, 50.22222]}
      handleY={69}
      closeUpHandleY={86}
      zoomScale={4.5}
      labels={["More fullness", "Softer contour"]}
      disclaimer={COMPARISON_DISCLAIMER}
      description="Watercolour portrait illustrating a difference in lip fullness. Move right to explore a softer contour. Move left to restore more fullness. This does not promise restoration of a previous appearance."
    />
  );
}
