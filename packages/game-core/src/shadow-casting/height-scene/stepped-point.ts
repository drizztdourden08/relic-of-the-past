/* @layer bridge-wasm @kind logic */
import type { PartTier } from '../../shadow-casting-types';
import { LONGEST_RIM, RIM_TILT } from './height-scene.constants';
import type { PartPlace, SteppedPoint, TierEdge } from './height-scene.type';
import { tierEdge } from './tier-edge';

const rimLength = ({ covers }: PartPlace, x: number, y: number, { normalX, normalY }: TierEdge): number => {
  let reach = 0;
  while (reach < LONGEST_RIM && covers(Math.round(x + normalX * (reach + 1)), Math.round(y + normalY * (reach + 1)))) reach += 1;
  return reach;
};

const steppedPoint = (place: PartPlace, tiers: readonly PartTier[], x: number, y: number): SteppedPoint => {
  const { front, rise } = place.part;
  const edges = tiers.map((tier) => tierEdge(tier, x - place.x, y - place.y));
  const outside = edges.findIndex(({ far }) => far > 0), next = edges[outside];
  const reached = tiers.slice(0, outside < 0 ? tiers.length : outside).reduce((sum, tier) => sum + tier.rise, front + rise);
  if (outside !== 0 || !next) return { height: reached, normalX: 0, normalY: 0 };
  const out = rimLength(place, x, y, next), share = out / Math.max(1, out + next.far);
  const tilt = Math.min(RIM_TILT, rise / Math.max(1, out + next.far));
  return { height: front + rise * share, normalX: next.normalX * tilt, normalY: next.normalY * tilt };
};

export { steppedPoint };
