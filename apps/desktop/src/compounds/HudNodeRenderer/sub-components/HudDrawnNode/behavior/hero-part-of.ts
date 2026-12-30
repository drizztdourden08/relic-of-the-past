/* @layer renderer-hud @kind logic */
import { placedById } from '@rotp/hud';
import type { PlacedNode } from '@rotp/hud';
import type { HeroPart } from './piece-spot.type';

const heroPartOf = (nodes: readonly PlacedNode[], hero: string | undefined): HeroPart | null => {
  const placed = hero === undefined ? undefined : placedById(nodes, hero);
  if (placed?.node.kind !== 'element' || placed.node.element.type !== 'hero') return null;
  return { placed, spec: placed.node.element };
};

export { heroPartOf };
