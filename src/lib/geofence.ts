export const SITE = { x: 50, y: 50, radius: 24 };

export interface Point {
  x: number;
  y: number;
}

/** Position is a percentage of the sample map. */
export const isOnSite = (p: Point) => Math.hypot(p.x - SITE.x, p.y - SITE.y) <= SITE.radius;

export const clampPoint = (p: Point): Point => ({
  x: Math.min(96, Math.max(4, p.x)),
  y: Math.min(96, Math.max(4, p.y)),
});
