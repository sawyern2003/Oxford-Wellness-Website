import portrait from "@/assets/treatments/chemical-peels-portrait.webp";
import { privateComparisonUrl } from "@/lib/privateComparisonUrls";
import { WatercolourComparison, WatercolourPortrait } from "./WatercolourComparison";

const FALLBACK_CAPTION =
  "Illustration only. This does not show a patient result or predict how your skin will respond.";

/** Private local-preview comparison. Do not import this module from production pages. */
export default function ChemicalPeelsComparison() {
  const marks = privateComparisonUrl("chemical-peels-marks.png");
  const tone = privateComparisonUrl("chemical-peels-tone.png");

  if (!tone) {
    return (
      <WatercolourPortrait
        src={portrait}
        alt="Watercolour portrait of a woman with dark hair and a sage blouse"
        caption={FALLBACK_CAPTION}
      />
    );
  }

  return (
    <WatercolourComparison
      original={portrait}
      marks={marks}
      overlay={tone}
      treatment="Chemical peels"
      maskClassName="peel-v4"
      initial={15}
      focus={[55, 48.5]}
      handleY={65}
      closeUpHandleY={90}
      zoomScale={1.95}
      labels={["Blemishes & marks", "More even tone"]}
      description="Watercolour of a woman with dark hair and a sage blouse, with small red blemishes, uneven texture and brown marks on her cheek and chin. Move right to explore a more even tone on her cheek and chin. Move left to restore the original."
    />
  );
}
