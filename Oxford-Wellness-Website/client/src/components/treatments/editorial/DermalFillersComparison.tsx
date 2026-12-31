import portrait from "@/assets/treatments/dermal-fillers-portrait.webp";
import { privateComparisonUrl } from "@/lib/privateComparisonUrls";
import { WatercolourComparison, WatercolourPortrait } from "./WatercolourComparison";

const FALLBACK_CAPTION =
  "Illustration only. This does not show a patient result or predict how your skin will respond.";

/** Private local-preview comparison. Do not import this module from production pages. */
export default function DermalFillersComparison() {
  const overlay = privateComparisonUrl("dermal-fillers-detail.webp");

  if (!overlay) {
    return (
      <WatercolourPortrait
        src={portrait}
        alt="Watercolour of a woman with dark hair in a low bun, a gold stud and a cream collared shirt"
        caption={FALLBACK_CAPTION}
      />
    );
  }

  return (
    <WatercolourComparison
      original={portrait}
      overlay={overlay}
      treatment="Dermal fillers"
      initial={15}
      focus={[44.82759, 45.51724]}
      handleY={69}
      closeUpHandleY={86}
      zoomScale={2.9}
      labels={["Original portrait", "Added fullness"]}
      description="Watercolour of a woman with dark hair in a low bun and a cream collared shirt. Move right to explore added fullness in the cheeks and lower face, keeping the original lips. Move left to restore the original portrait."
    />
  );
}
