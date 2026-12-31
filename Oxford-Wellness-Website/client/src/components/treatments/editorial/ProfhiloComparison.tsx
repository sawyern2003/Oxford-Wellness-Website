import portrait from "@/assets/treatments/profhilo-portrait.webp";
import { privateComparisonUrl } from "@/lib/privateComparisonUrls";
import { WatercolourComparison, WatercolourPortrait } from "./WatercolourComparison";

const FALLBACK_CAPTION =
  "Illustration only. This does not show a patient result or predict how your skin will respond.";

/** Private local-preview comparison. Do not import this module from production pages. */
export default function ProfhiloComparison() {
  const overlay = privateComparisonUrl("profhilo-detail.webp");

  if (!overlay) {
    return (
      <WatercolourPortrait
        src={portrait}
        alt="Watercolour of a woman with shoulder-length wavy brown hair, a gold hoop and a cream blouse"
        caption={FALLBACK_CAPTION}
      />
    );
  }

  return (
    <WatercolourComparison
      original={portrait}
      overlay={overlay}
      treatment="Profhilo"
      maskClassName="profhilo-v3"
      initial={15}
      focus={[50.5, 51.5]}
      handleY={69}
      closeUpHandleY={86}
      zoomScale={2.5}
      labels={["Visible fine lines", "Softer texture"]}
      description="Watercolour of a woman with shoulder-length wavy brown hair and a cream blouse. Move right to explore a softer illustrated texture. Move left to restore the visible fine lines."
    />
  );
}
