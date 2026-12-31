const privateComparisonFiles = import.meta.glob<string>(
  "../assets/private/**/*.{png,webp}",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);

export function privateComparisonUrl(filename: string): string | undefined {
  const match = Object.entries(privateComparisonFiles).find(([path]) =>
    path.endsWith(`/${filename}`),
  );
  return match?.[1];
}
