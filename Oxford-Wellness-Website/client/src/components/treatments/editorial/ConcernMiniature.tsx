import "@/assets/treatments/concerns.css";
import dehydratedCheek from "@/assets/treatments/dehydrated-cheek.webp";
import cheekVolumeSmileFold from "@/assets/treatments/cheek-volume-smile-fold.webp";
import templeUnderEyeHollowing from "@/assets/treatments/temple-under-eye-hollowing.webp";

export const SPRITE_MINIATURE_TOPICS = [
  "breakouts",
  "tone",
  "texture",
  "lines",
  "firmness",
  "jaw",
  "neck",
  "scars",
  "redness",
  "vessels",
  "sun",
  "dry-lips",
] as const;

export const SINGLE_MINIATURE_TOPICS = [
  "dehydrated-cheek",
  "cheek-volume-smile-fold",
  "temple-under-eye-hollowing",
] as const;

export const MINIATURE_TOPICS = [
  ...SPRITE_MINIATURE_TOPICS,
  ...SINGLE_MINIATURE_TOPICS,
] as const;

export type MiniatureTopic = (typeof MINIATURE_TOPICS)[number];
export type SingleMiniatureTopic = (typeof SINGLE_MINIATURE_TOPICS)[number];

const SINGLE_MINIATURE_SRC: Record<SingleMiniatureTopic, string> = {
  "dehydrated-cheek": dehydratedCheek,
  "cheek-volume-smile-fold": cheekVolumeSmileFold,
  "temple-under-eye-hollowing": templeUnderEyeHollowing,
};

export function isSingleMiniatureTopic(
  topic: MiniatureTopic,
): topic is SingleMiniatureTopic {
  return (SINGLE_MINIATURE_TOPICS as readonly string[]).includes(topic);
}

export function ConcernMiniature({ topic }: { topic: MiniatureTopic }) {
  if (isSingleMiniatureTopic(topic)) {
    return (
      <img
        aria-hidden="true"
        alt=""
        className="owd-detail owd-detail-single"
        src={SINGLE_MINIATURE_SRC[topic]}
        width={304}
        height={304}
      />
    );
  }

  return <span aria-hidden="true" className="owd-detail" data-topic={topic} />;
}
