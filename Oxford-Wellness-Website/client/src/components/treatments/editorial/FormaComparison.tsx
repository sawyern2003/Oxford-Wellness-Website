import portrait from "@/assets/treatments/forma-portrait.webp";
import { privateComparisonUrl } from "@/lib/privateComparisonUrls";
import { WatercolourComparison, WatercolourPortrait } from "./WatercolourComparison";
import { STATIC_PORTRAIT_DISCLOSURE } from "@/data/treatments/editorialCopy";

/** Private local-preview comparison. Do not import this module from production pages. */
export default function FormaComparison() {
  const overlay = privateComparisonUrl("forma-overlay.webp");

  if (!overlay) {
    return (
      <WatercolourPortrait
        src={portrait}
        alt="Watercolour of a woman with silver hair, pearl earrings and navy clothing"
        caption={STATIC_PORTRAIT_DISCLOSURE}
      />
    );
  }

  return (
    <WatercolourComparison
      original={portrait}
      overlay={overlay}
      treatment="Forma"
      initial={15}
      focus={[40, 58]}
      handleY={68}
      closeUpHandleY={88}
      zoomScale={1.9}
      labels={["Softer contour", "Firmer appearance"]}
      description="Watercolour of a woman with silver hair and pearl earrings. Move right to explore a firmer lower face and neck. Move left to restore the original illustration."
    />
  );
}
