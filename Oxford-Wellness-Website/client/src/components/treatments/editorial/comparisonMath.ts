export function clampSplit(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(100, Math.max(0, value));
}

export function splitFromPointer(
  clientX: number,
  rect: { left: number; width: number },
  offsetPx = 0,
): number {
  if (rect.width <= 0) return 0;
  return clampSplit((100 * (clientX - rect.left - offsetPx)) / rect.width);
}

export function comparisonEndpoint(split: number): "start" | "end" | null {
  const value = clampSplit(split);
  if (value <= 0) return "start";
  if (value >= 100) return "end";
  return null;
}

export function viewTransform(
  zoomed: boolean,
  focus: readonly [number, number],
  zoomScale: number,
  restScale = 1,
): string {
  const scale = zoomed ? zoomScale : restScale;
  const x = zoomed ? focus[0] : 50;
  const y = zoomed ? focus[1] : 50;
  return `translate(${50 - scale * x}%, ${50 - scale * y}%) scale(${scale})`;
}
