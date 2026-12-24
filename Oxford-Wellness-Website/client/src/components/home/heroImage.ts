/** Shared by the paper theatre and the homepage-only prerender preload. */
export const heroImageAssetPaths = [
  "/images/visit/frontage-576.webp",
  "/images/visit/frontage.webp",
] as const;

export const heroImage = {
  src: heroImageAssetPaths[1],
  srcSet: `${heroImageAssetPaths[0]} 576w, ${heroImageAssetPaths[1]} 1024w`,
  sizes: "(min-width: 768px) min(48vw, 81svh), 83vw",
  alt: "Watercolour of Belsyre Court on Woodstock Road, North Oxford",
  width: 1024,
  height: 768,
} as const;
