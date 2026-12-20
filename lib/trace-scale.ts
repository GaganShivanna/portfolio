/** Piecewise time scale: busy years get more width, quiet ones less, so spans stay readable. */
export type Stop = { m: number; x: number }; // month index -> percent
export function toX(m: number, stops: Stop[]): number {
  if (m <= stops[0].m) return stops[0].x;
  for (let i = 1; i < stops.length; i++) {
    const a = stops[i - 1], b = stops[i];
    if (m <= b.m) return a.x + ((m - a.m) / (b.m - a.m)) * (b.x - a.x);
  }
  return stops[stops.length - 1].x;
}
