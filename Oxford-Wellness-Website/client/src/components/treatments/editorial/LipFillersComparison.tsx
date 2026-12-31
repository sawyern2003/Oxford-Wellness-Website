import portrait from "@/assets/treatments/lip-fillers-portrait.webp";
import { privateComparisonUrl } from "@/lib/privateComparisonUrls";
import { WatercolourComparison, WatercolourPortrait } from "./WatercolourComparison";
import { STATIC_PORTRAIT_CAPTION } from "@/data/treatments/editorialCopy";

/** Private local-preview comparison. Do not import this module from production pages. */
export default function LipFillersComparison() {
  const overlay = privateComparisonUrl("lip-fillers-detail.webp");

  if (!overlay) {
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
      overlay={overlay}
      treatment="Lip fillers"
      initial={15}
      focus={[52.33333, 50.22222]}
      handleY={69}
      closeUpHandleY={86}
      zoomScale={4.5}
      labels={["Original portrait", "Fuller lips"]}
      description="Watercolour of a woman in a blue shirt with chestnut hair and a gold hoop earring. Move right to explore fuller lips. Move left to restore the original portrait."
    />
  );
}
