/** Facts bands render only when two or more verified items remain. */
export function factsBandCount(count: number): 0 | 2 | 3 | 4 {
  if (count <= 1) return 0;
  if (count === 2) return 2;
  if (count === 3) return 3;
  return 4;
}
